const cheerio = require("cheerio");
const fetchHTML = require("../utils/fetch");
const { BASE_URL } = require("../config/constants");

// CONFIRMED — port dari scrapeEpisode di samehadaku.js, TANPA Puppeteer/resolveStreamingUrls.
// Cukup ambil player default yang sudah ada di HTML + daftar nama server lain (info saja).
async function scrapeEpisode(slug) {
  const url = `${BASE_URL}/${slug}/`;
  const html = await fetchHTML(url);
  const $ = cheerio.load(html);

  const title = $("h1").first().text().trim() || "";
  const animeUrl = $("a").filter(function () { return $(this).text().trim() === "All Episode"; }).attr("href") || "";

  const defaultPlayerUrl =
    $("iframe.embed-embed").attr("src") ||
    $(".mirrorifram iframe").attr("src") ||
    $("iframe[src*='embed']").attr("src") ||
    $("iframe[src*='player']").attr("src") ||
    null;

  const availableServers = [];
  $(".east_player_option").each((i, el) => {
    const name = $(el).find("span").text().trim() || $(el).text().trim();
    if (name) availableServers.push(name);
  });

  const downloads = [];
  $(".download-eps").each((i, el) => {
    const $el = $(el);
    const format = $el.find("p b").text().trim() || "Unknown";
    const links = [];
    $el.find("ul li").each((j, li) => {
      const $li = $(li);
      const quality = $li.find("strong").text().trim();
      const providers = [];
      $li.find("span a").each((k, a) => {
        providers.push({ provider: $(a).text().trim(), url: $(a).attr("href") || "" });
      });
      if (quality) links.push({ quality, providers });
    });
    if (links.length) downloads.push({ format, links });
  });

  const episodeList = [];
  const seenEpUrls = new Set();
  $("a").each((i, el) => {
    const href = $(el).attr("href") || "";
    const text = $(el).text().trim();
    if (href.includes("episode") && text.match(/Episode\s+\d+/) && !seenEpUrls.has(href)) {
      seenEpUrls.add(href);
      episodeList.push({ title: text, url: href });
    }
  });

  return {
    title,
    anime_url: animeUrl,
    player: defaultPlayerUrl,
    available_servers: availableServers,
    downloads,
    episode_list: episodeList
  };
}

module.exports = scrapeEpisode;
