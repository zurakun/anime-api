const cheerio = require("cheerio");
const fetchHTML = require("../utils/fetch");
const { BASE_URL } = require("../config/constants");
const { parseAnimeCard } = require("../utils/parseCard");

/**
 * GET /anime/page/N/?status=Completed&order=update
 * BEST EFFORT — belum bisa 100% diverifikasi query filternya kefilter beneran
 * atau nggak (butuh dites manual setelah deploy). Kalau hasilnya campur
 * ongoing+completed, kemungkinan perlu filter manual di sisi kita:
 * `.filter(item => item.status.toLowerCase().includes("completed"))`
 */
async function scrapeComplete(page = 1) {
  const url = page > 1
    ? `${BASE_URL}/anime/page/${page}/?status=Completed&order=update`
    : `${BASE_URL}/anime/?status=Completed&order=update`;

  const html = await fetchHTML(url);
  const $ = cheerio.load(html);
  const items = [];

  $("article.animpost, .relat article, .animepost").each((i, el) => {
    items.push(parseAnimeCard($, el));
  });

  const paginationText = $("body").text().match(/Page\s+(\d+)\s+of\s+(\d+)/i);
  const totalPages = paginationText ? parseInt(paginationText[2]) : null;

  return { page, total_pages: totalPages, items };
}

module.exports = scrapeComplete;
