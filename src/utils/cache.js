const { Redis } = require("@upstash/redis");

const redis = Redis.fromEnv();

/**
 * Ambil dari cache kalau ada, kalau tidak jalankan fetcher() dan simpan hasilnya.
 * Hanya menyimpan hasil JSON yang sudah diparsing (bukan HTML mentah).
 */
async function getOrSet(key, ttlSeconds, fetcher) {
  const cached = await redis.get(key);
  if (cached) return cached;

  const fresh = await fetcher();
  await redis.set(key, fresh, { ex: ttlSeconds });
  return fresh;
}

module.exports = { redis, getOrSet };
