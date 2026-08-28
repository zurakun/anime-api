const scrapeOngoing = require("../scrapers/ongoing.scraper");
const scrapeComplete = require("../scrapers/complete.scraper");
const scrapeAnimeDetail = require("../scrapers/anime.scraper");
const scrapeEpisode = require("../scrapers/episode.scraper");
const scrapeSearch = require("../scrapers/search.scraper");
const { scrapeGenres, scrapeGenreAnime } = require("../scrapers/genres.scraper");
const scrapeSchedule = require("../scrapers/schedule.scraper");

module.exports = {
  getOngoing: (page) => scrapeOngoing(page),
  getComplete: (page) => scrapeComplete(page),
  getAnimeDetail: (slug) => scrapeAnimeDetail(slug),
  getEpisode: (slug) => scrapeEpisode(slug),
  searchAnime: (query) => scrapeSearch(query),
  getGenres: () => scrapeGenres(),
  getGenreAnime: (slug, page) => scrapeGenreAnime(slug, page),
  getSchedule: () => scrapeSchedule(),
};
