const cheerio = require("cheerio");
const fetchHTML = require("../utils/fetch");
const { BASE_URL } = require("../config/constants");

// CONFIRMED — port langsung dari scrapeJadwalRilis di samehadaku.js
async function scrapeSchedule() {
  const days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
  const dayNames = {
    monday: "Senin", tuesday: "Selasa", wednesday: "Rabu", thursday: "Kamis",
    friday: "Jumat", saturday: "Sabtu", sunday: "Minggu"
  };
  const result = {};

  for (const day of days) {
    try {
      const url = `${BASE_URL}/wp-json/custom/v1/all-schedule?perpage=20&day=${day}`;
      const html = await fetchHTML(url);
      const $ = cheerio.load(html);
      const jsonStr = $("pre").text() || html;
      const data = JSON.parse(jsonStr);
      result[dayNames[day]] = data.map(item => ({
        title: item.title,
        url: item.url,
        time: item.east_time || "",
        image: item.featured_img_src || "",
        score: item.east_score || "",
        type: item.east_type || "",
        genres: item.genre || ""
      }));
    } catch (e) {
      result[dayNames[day]] = [];
    }
  }
  return result;
}

module.exports = scrapeSchedule;
