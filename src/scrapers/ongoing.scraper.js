const cheerio = require("cheerio");
const fetchHTML = require("../utils/fetch");
const { BASE_URL } = require("../config/constants");

/**
 * GET /anime-terbaru/ (page 1) atau /anime-terbaru/page/N/ (page > 1)
 * CONFIRMED: sudah dicek langsung ke situs, struktur h2.entry-title per item.
 */
async function scrapeOngoing(page = 1) {
  const url = page > 1
    ? `${BASE_URL}/anime-terbaru/page/${page}/`
    : `${BASE_URL}/anime-terbaru/`;

  const html = await fetchHTML(url);
  const $ = cheerio.load(html);
  const items = [];

  $("h2.entry-title").each((i, el) => {
    const a = $(el).find("a").first();
    const title = $(el).text().trim();
    let animeUrl = a.attr("href") || "";
    if (!animeUrl.startsWith("http")) animeUrl = BASE_URL + animeUrl;
    const li = $(el).closest("li");
    items.push({
      title,
      url: animeUrl,
      image: li.find(".thumb img").attr("src") || li.find("img").first().attr("src") || "",
      episode: li.find(".dtla span").first().text().trim(),
      posted_by: li.find(".dtla .author").text().trim(),
      released_on: li.find(".dtla span").last().text().trim()
    });
  });

  // "Page X of Y" ada di footer pagination
  const paginationText = $("body").text().match(/Page\s+(\d+)\s+of\s+(\d+)/i);
  const totalPages = paginationText ? parseInt(paginationText[2]) : null;

  return { page, total_pages: totalPages, items };
}

module.exports = scrapeOngoing;
