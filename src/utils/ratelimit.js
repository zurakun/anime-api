const { Ratelimit } = require("@upstash/ratelimit");
const { Redis } = require("@upstash/redis");

// 30 request per menit per IP — internal use, sesuaikan kalau perlu
const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(30, "1 m"),
  analytics: false
});

async function checkRateLimit(req, res) {
  const ip =
    req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
    req.socket?.remoteAddress ||
    "unknown";

  const { success } = await ratelimit.limit(ip);
  if (!success) {
    res.status(429).json({ status: false, message: "Terlalu banyak request, coba lagi sebentar." });
    return false;
  }
  return true;
}

module.exports = { ratelimit, checkRateLimit };
