window.MZ_CONFIG = {
  APP_NAME: "Santri AI — Maktabah Zuhry",
  VERSION: "1.1.0-pwa",

  // Worker utama Santri AI (sudah terhubung ke brankaz-mz & HF Datasets)
  WORKER_API_URL: "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev",

  // Worker brankas terpusat Anda
  BRANKAS_URL: "https://brankaz-mz.maktabahzuhry.workers.dev",

  // Apps Script lama (opsional, khusus untuk database Drive & tombol WordCraft)
  GAS_WEBAPP_URL: "https://script.google.com/macros/s/AKfycbyeXQfWKLsCfEfjqvJk0Eq5r2UhUJoy-1sFxVncNQn136cFC5sCkUH3X8H49p5FTcJhQg/exec",

  // Token autentikasi opsional untuk gateway GAS (set juga MZ_API_TOKEN di Script Properties)
  // Kosongkan jika belum mengaktifkan kunci di backend.
  API_TOKEN: "",

  // Batas waktu request API (ms)
  REQUEST_TIMEOUT_MS: 45000,

  AUTO_DEMO_FALLBACK: true
};
