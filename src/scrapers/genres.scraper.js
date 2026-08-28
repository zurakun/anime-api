const cheerio = require("cheerio");
const fetchHTML = require("../utils/fetch");
const { BASE_URL } = require("../config/constants");
const { parseAnimeCard } = require("../utils/parseCard");

/**
 * GET /genre/ (daftar semua genre)
 * BEST EFFORT — genre per-item (scrapeGenreAnime) CONFIRMED strukturnya
 * (sudah dicek ke /genre/action/), tapi halaman index "semua genre" belum
 * gw cek langsung. Kalau /genre/ kosong, gw fallback ambil genre unik dari
 * link yang muncul di halaman /anime-terbaru/.
 */
async function scrapeGenres() {
  let html = await fetchHTML(`${BASE_URL}/genre/`);
  let $ = cheerio.load(html);
  let genres = [];

  $("a[href*='/genre/']").each((i, el) => {
    const href = $(el).attr("href") || "";
    const name = $(el).text().trim();
    if (name && href.includes("/genre/")) genres.push({ name, url: href });
  });

  // Fallback kalau halaman /genre/ tidak menghasilkan apa-apa
  if (genres.length === 0) {
    html = await fetchHTML(`${BASE_URL}/anime-terbaru/`);
    $ = cheerio.load(html);
    $("a[href*='/genre/']").each((i, el) => {
      const href = $(el).attr("href") || "";
      const name = $(el).text().trim();
      if (name) genres.push({ name, url: href });
    });
  }

  // Dedup by url
  const seen = new Set();
  genres = genres.filter(g => {
    if (seen.has(g.url)) return false;
    seen.add(g.url);
    return true;
  });

  return genres;
}

// GET /genre/:slug/page/N/ — CONFIRMED, sudah dicek ke /genre/action/
async function scrapeGenreAnime(slug, page = 1) {
  const url = page > 1
    ? `${BASE_URL}/genre/${slug}/page/${page}/`
    : `${BASE_URL}/genre/${slug}/`;

  const html = await fetchHTML(url);
  const $ = cheerio.load(html);
  const items = [];

  $("article.animpost, .relat article, .animepost").each((i, el) => {
    items.push(parseAnimeCard($, el));
  });

  const paginationText = $("body").text().match(/Page\s+(\d+)\s+of\s+(\d+)/i);
  const totalPages = paginationText ? parseInt(paginationText[2]) : null;

  return { genre: slug, page, total_pages: totalPages, items };
}

module.exports = { scrapeGenres, scrapeGenreAnime };
