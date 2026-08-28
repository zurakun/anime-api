const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/anime.controller");

router.get("/ongoing",          ctrl.ongoing);
router.get("/complete",         ctrl.complete);
router.get("/anime/:slug",      ctrl.animeDetail);
router.get("/episode/:slug",    ctrl.episode);
router.get("/search",           ctrl.search);
router.get("/genres",           ctrl.genres);
router.get("/genres/:slug",     ctrl.genres);
router.get("/schedule",         ctrl.schedule);

module.exports = router;
