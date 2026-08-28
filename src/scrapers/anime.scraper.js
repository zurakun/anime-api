const cheerio = require("cheerio");
const fetchHTML = require("../utils/fetch");
const { BASE_URL } = require("../config/constants");

// CONFIRMED — port langsung dari scrapeDetailAnime di samehadaku.js
async function scrapeAnimeDetail(slug) {
  const url = `${BASE_URL}/anime/${slug}/`;
  const html = await fetchHTML(url);
  const $ = cheerio.load(html);

  let title = $("h1.titless, .animetitle-episode, h1").first().text().trim() || "";
  title = title.replace(/^(Tonton|Watch|Streaming|List Episode)\s+/i, "").trim();
  const image = $("img[class*='anmsa'], img[itemprop='image'], .thumb img").first().attr("src") || "";
  const synopsis = $(".series-synopsis, .desc, .sinopsis, .entry-content entry-content").first().text().trim() || "";

  const info = {};
  $(".infox .spe span, .spe span, .seriestuinfo span").each((i, el) => {
    const text = $(el).text().trim();
    if (text.includes(":")) {
      const [k, ...v] = text.split(":");
      info[k.trim()] = v.join(":").trim();
    }
  });

  const genres = [];
  $("a[href*='genre'], .seriestugenre a").each((i, el) => genres.push($(el).text().trim()));

  const episodes = [];
  const seenUrls = new Set();
  $(".eplister ul li a, a[href*='episode']").each((i, el) => {
    let epUrl = $(el).attr("href") || "";
    if (!epUrl.startsWith("http")) epUrl = BASE_URL + epUrl;
    if (seenUrls.has(epUrl) || !epUrl.includes("episode")) return;
    seenUrls.add(epUrl);
    episodes.push({ title: $(el).text().trim(), url: epUrl });
  });

  const recommendations = [];
  $(".rand-animesu li").each((i, el) => {
    const $el = $(el);
    const a = $el.find("a.series").first();
    let recUrl = a.attr("href") || "";
    if (!recUrl.startsWith("http")) recUrl = BASE_URL + recUrl;
    recommendations.push({
      title: $el.find(".judul").text().trim(),
      url: recUrl,
      image: $el.find("img").attr("src") || "",
      rating: $el.find(".rating").text().trim(),
      episode: $el.find(".episode").text().trim()
    });
  });

  const batchLinks = [];
  $(".mctbx .boxdownload a, .boxdl a").each((i, el) =>
    batchLinks.push({ title: $(el).text().trim(), url: $(el).attr("href") || "" })
  );

  return { title, image, synopsis, info, genres, episodes, recommendations, batch_links: batchLinks };
}

module.exports = scrapeAnimeDetail;
