const express = require("express");
const cors = require("cors");
const path = require("path");
const animeRoutes = require("./routes/anime.routes");
const { checkRateLimit } = require("./utils/ratelimit");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Rate limit semua request ke /api
app.use("/api", async (req, res, next) => {
  const ok = await checkRateLimit(req, res);
  if (ok) next();
});

// Static files — selalu aktif, Vercel baca dari public/
app.use(express.static(path.join(__dirname, "../public")));

// API routes
app.use("/api", animeRoutes);

// Health check
app.get("/ping", (req, res) => {
  res.json({
    status: true,
    message: "Fhmie API is running",
    version: "3.0.0",
    creator: "Mizuhara",
    source: "Samehadaku",
    endpoints: [
      "GET /api/ongoing?page=",
      "GET /api/complete?page=",
      "GET /api/anime/:slug",
      "GET /api/episode/:slug",
      "GET /api/search?q=",
      "GET /api/genres",
      "GET /api/genres/:slug?page=",
      "GET /api/schedule",
    ],
  });
});

// Root → index.html (fallback eksplisit buat Vercel)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// 404
app.use((req, res) => {
  res.status(404).json({ status: false, message: "Endpoint tidak ditemukan" });
});

// Export untuk Vercel serverless
module.exports = app;

// Jalankan lokal
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`\n  Fhmie API (Samehadaku) → http://localhost:${PORT}\n`);
  });
}
