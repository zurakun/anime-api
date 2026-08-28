const cheerio = require("cheerio");
const fetchHTML = require("../utils/fetch");
const { BASE_URL } = require("../config/constants");
const { parseAnimeCard } = require("../utils/parseCard");

/**
 * GET /?s=query
 * BEST EFFORT — pola pencarian WordPress standar, tapi belum bisa gw
 * verifikasi langsung apakah Samehadaku pakai endpoint ini persis atau ada
 * post_type filter tambahan. Cek manual setelah deploy; kalau hasil kosong,
 * coba tambahkan `&post_type=anime` di URL.
 */
async function scrapeSearch(query) {
  const url = `${BASE_URL}/?s=${encodeURIComponent(query)}`;
  const html = await fetchHTML(url);
  const $ = cheerio.load(html);
  const items = [];

  $("article.animpost, .relat article, .animepost").each((i, el) => {
    items.push(parseAnimeCard($, el));
  });

  return { query, count: items.length, items };
}

module.exports = scrapeSearch;
