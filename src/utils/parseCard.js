const { BASE_URL } = require("../config/constants");

/**
 * Parse 1 card anime dari listing (genre page, search, archive).
 * Selector diambil dari pola yang sama dipakai scrapeDaftarBatch (article.animpost),
 * CONFIRMED cocok untuk halaman /genre/action/.
 */
function parseAnimeCard($, el) {
  const $el = $(el);
  let url = $el.find("a").first().attr("href") || "";
  if (!url.startsWith("http")) url = BASE_URL + url;

  const genres = [];
  $el.find(".genres a, .genre-info a, a[rel='tag']").each((j, g) => genres.push($(g).text().trim()));

  return {
    title: $el.find(".data .title h2, .data .title, h2").first().text().trim(),
    url,
    image: $el.find("img").attr("src") || "",
    score: $el.find(".score, .rating").first().text().trim(),
    type: $el.find(".type").first().text().trim(),
    status: $el.find(".status, .stat").first().text().trim(),
    synopsis: $el.find(".ttls, .sinopc, p").first().text().trim(),
    genres
  };
}

module.exports = { parseAnimeCard };
