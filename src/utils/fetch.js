const { shz: bycf } = require("bycf");

/**
 * Fetch HTML pakai bycf, bukan axios biasa.
 * Project versi lama pake axios polos dan sering ke-block (403) oleh sumbernya.
 * bycf menangani proteksi semacam itu di level fetcher-nya.
 */
const fetchHTML = async (url) => {
  try {
    const html = await bycf.source(url);
    if (!html) throw new Error("Response kosong dari sumber");
    return html;
  } catch (err) {
    throw new Error(`Gagal fetch: ${err.message}`);
  }
};

module.exports = fetchHTML;
