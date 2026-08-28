const serverless = require("serverless-http");
const express = require("express");
const cors = require("cors");
const animeRoutes = require("../../src/routes/anime.routes");

const app = express();
app.use(cors());
app.use(express.json());

// Routes langsung di root (bukan /api) — prefix /api ditangani oleh redirect di netlify.toml
app.use("/", animeRoutes);

app.get("/ping", (req, res) => {
  res.json({
    status: true,
    message: "Fhmie API is running (Netlify)",
    version: "3.0.0",
    source: "Samehadaku"
  });
});

app.use((req, res) => {
  res.status(404).json({ status: false, message: "Endpoint tidak ditemukan" });
});

// basePath dipotong biar express liat path bersih ("/ongoing", "/ping", dst)
module.exports.handler = serverless(app, { basePath: "/.netlify/functions/api" });
