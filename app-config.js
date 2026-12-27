window.MZ_CONFIG = {
  APP_NAME: "Santri AI — Maktabah Zuhry",
  VERSION: "1.0.0-pwa",

  // URL Cloudflare Worker (jembatan aman ke R2 20GB & Hugging Face)
  WORKER_API_URL: "", // contoh: "https://maktabah-api.maktabahzuhry.workers.dev"

  // URL Hugging Face Space (mesin AI & debat multi-AI)
  HF_SPACE_URL: "", // contoh: "https://maktabahzuhryai-santri-ai.hf.space"

  // URL Web App Apps Script (opsional, hanya untuk sinkronisasi Google Sheets)
  GAS_WEBAPP_URL: "https://script.google.com/macros/s/AKfycbyeXQfWKLsCfEfjqvJk0Eq5r2UhUJoy-1sFxVncNQn136cFC5sCkUH3X8H49p5FTcJhQg/exec",

  // Mode demo aktif otomatis jika WORKER_API_URL belum diisi
  AUTO_DEMO_FALLBACK: true
};
