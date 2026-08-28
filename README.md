# 🌸 OtakuAPI — Anime REST API

Scraper API untuk data anime dari Otakudesu.

## Deploy ke Vercel

```bash
npm i -g vercel
vercel
```

## Jalankan Lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Endpoint

| Method | Path | Keterangan |
|--------|------|-----------|
| GET | /api/ongoing?page= | Anime ongoing |
| GET | /api/complete?page= | Anime tamat |
| GET | /api/anime/:slug | Detail anime |
| GET | /api/episode/:slug | Stream video + download |
| GET | /api/search?q= | Cari anime |
| GET | /api/genres | List genre |
| GET | /api/genres/:slug | Anime per genre |
| GET | /api/schedule | Jadwal rilis |
