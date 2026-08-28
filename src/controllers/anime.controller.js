const svc = require("../services/anime.service");
const { getOrSet } = require("../utils/cache");

const ok = (res, data) => res.json({ status: true, ...data });
const fail = (res, err, code = 500) =>
  res.status(code).json({ status: false, message: err.message || err });

// GET /api/ongoing?page=1
const ongoing = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const data = await getOrSet(`ongoing:${page}`, 900, () => svc.getOngoing(page)); // 15 menit
    ok(res, data);
  } catch (e) { fail(res, e); }
};

// GET /api/complete?page=1
const complete = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const data = await getOrSet(`complete:${page}`, 3600, () => svc.getComplete(page)); // 1 jam
    ok(res, data);
  } catch (e) { fail(res, e); }
};

// GET /api/anime/:slug
const animeDetail = async (req, res) => {
  try {
    const { slug } = req.params;
    if (!slug) return fail(res, { message: "Slug anime diperlukan" }, 400);
    const data = await getOrSet(`anime:${slug}`, 1800, () => svc.getAnimeDetail(slug)); // 30 menit
    ok(res, { data });
  } catch (e) { fail(res, e); }
};

// GET /api/episode/:slug
const episode = async (req, res) => {
  try {
    const { slug } = req.params;
    if (!slug) return fail(res, { message: "Slug episode diperlukan" }, 400);
    const data = await getOrSet(`episode:${slug}`, 1200, () => svc.getEpisode(slug)); // 20 menit
    ok(res, { data });
  } catch (e) { fail(res, e); }
};

// GET /api/search?q=naruto (tidak di-cache lama-lama karena query bervariasi)
const search = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return fail(res, { message: "Parameter ?q= diperlukan" }, 400);
    const data = await getOrSet(`search:${q.toLowerCase()}`, 600, () => svc.searchAnime(q)); // 10 menit
    ok(res, data);
  } catch (e) { fail(res, e); }
};

// GET /api/genres -> list all genres
// GET /api/genres/:slug?page=1 -> anime by genre
const genres = async (req, res) => {
  try {
    const { slug } = req.params;
    if (slug) {
      const page = parseInt(req.query.page) || 1;
      const data = await getOrSet(`genre:${slug}:${page}`, 3600, () => svc.getGenreAnime(slug, page)); // 1 jam
      ok(res, data);
    } else {
      const data = await getOrSet("genres:all", 21600, () => svc.getGenres()); // 6 jam
      ok(res, data);
    }
  } catch (e) { fail(res, e); }
};

// GET /api/schedule
const schedule = async (req, res) => {
  try {
    const data = await getOrSet("schedule", 3600, () => svc.getSchedule()); // 1 jam
    ok(res, data);
  } catch (e) { fail(res, e); }
};

module.exports = { ongoing, complete, animeDetail, episode, search, genres, schedule };
