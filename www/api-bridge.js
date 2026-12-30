/* =========================================================
   JEMBATAN API (api-bridge.js)
   Meniru google.script.run untuk frontend statis GitHub/PWA
   -> Semua data Google Drive (Maktabah_Zuhry_DB), Sheets, Arsip -> GAS_URL
   -> Endpoint AI debat/penelitian -> WORKER_URL (dari app-config.js)
========================================================= */
(function () {
  const CFG = window.MZ_CONFIG || {};
  const GAS_URL =
    CFG.GAS_WEBAPP_URL ||
    "https://script.google.com/macros/s/AKfycbyeXQfWKLsCfEfjqvJk0Eq5r2UhUJoy-1sFxVncNQn136cFC5sCkUH3X8H49p5FTcJhQg/exec";

  const USE_WORKER = true;
  const WORKER_URL =
    CFG.WORKER_API_URL ||
    "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev";
  const TIMEOUT_MS = Number(CFG.REQUEST_TIMEOUT_MS) || 45000;

  const WORKER_FUNCTIONS = [
    "jalankanSatuSesiBahtsul",
    "prosesKomparasiPendapatAI",
    "prosesTelusurReferensiAI",
    "prosesSusunKajianPustakaAI",
    "mulaiPenelitianIlmiah",
    "diskusiLanjutanIlmiah",
    "bacaHalamanKitabAI"
  ];

  // Semua aksi penyimpanan & baca database Google Drive (Maktabah_Zuhry_DB) wajib ke GAS
  const FORCE_GAS_FUNCTIONS = [
    "simpanTeksKeDrive",
    "simpanJsonKeDrive",
    "ambilDaftarFileDrive",
    "bacaFileDrive",
    "indeksOcrKeKoleksiKitab",
    "simpanCatatanSantriKeDrive",
    "ambilCatatanSantriDariDrive",
    "simpanEntriKamusKeDrive",
    "ambilDaftarKamusDariDrive",
    "verifikasiEntriKamusDrive",
    "simpanDokumenEditingKitab",
    "getKoleksiKitab",
    "getDaftarHalamanKitab",
    "getPaketHalamanKitab",
    "cariArsipMusyawarah",
    "ambilArsipMusyawarah",
    "simpanBackgroundKeDrive"
  ];

  function getAuthToken() {
    return "";
  }

  // Jika sedang berjalan di dalam iframe Apps Script asli, jangan ditimpa.
  if (window.google && window.google.script && window.google.script.run) {
    return;
  }

  function createRunner(successHandler, failureHandler, userObject) {
    const target = {
      withSuccessHandler(fn) {
        return createRunner(fn, failureHandler, userObject);
      },
      withFailureHandler(fn) {
        return createRunner(successHandler, fn, userObject);
      },
      withUserObject(obj) {
        return createRunner(successHandler, failureHandler, obj);
      }
    };

    return new Proxy(target, {
      get(obj, prop) {
        if (prop in obj) return obj[prop];
        if (typeof prop !== "string") return undefined;

        return async function (...args) {
          const forceGas = FORCE_GAS_FUNCTIONS.includes(prop);
          const isWorker = !forceGas && USE_WORKER && WORKER_FUNCTIONS.includes(prop);
          const endpoint = isWorker ? WORKER_URL : GAS_URL;
          const token = getAuthToken();

          const controller = typeof AbortController === "function" ? new AbortController() : null;
          const timer = controller ? setTimeout(() => controller.abort(), TIMEOUT_MS) : null;

          try {
            const payload = {
              action: prop,
              args: args
            };
            if (token) payload.token = token;

            const response = await fetch(endpoint, {
              method: "POST",
              redirect: "follow",
              signal: controller ? controller.signal : undefined,
              headers: {
                // Gunakan text/plain agar terhindar dari preflight CORS di Apps Script
                "Content-Type": "text/plain;charset=utf-8"
              },
              body: JSON.stringify(payload)
            });

            if (!response.ok) {
              throw new Error("HTTP " + response.status + " " + response.statusText);
            }

            const rawText = await response.text();
            let result;
            try {
              result = JSON.parse(rawText);
            } catch (parseErr) {
              throw new Error("Respons server bukan JSON valid: " + rawText.slice(0, 140));
            }

            if (result && result.ok === false) {
              throw new Error(result.error || "Permintaan gagal di server.");
            }

            const finalData = (result && "result" in result) ? result.result : result;
            if (typeof successHandler === "function") {
              successHandler(finalData, userObject);
            }
            return finalData;
          } catch (err) {
            const finalErr = (err && err.name === "AbortError")
              ? new Error("Koneksi ke server melewati batas waktu (" + Math.round(TIMEOUT_MS / 1000) + " detik).")
              : err;
            if (typeof failureHandler === "function") {
              failureHandler(finalErr, userObject);
            } else {
              console.error("[api-bridge]", prop, finalErr);
            }
          } finally {
            if (timer) clearTimeout(timer);
          }
        };
      }
    });
  }

  window.google = window.google || {};
  window.google.script = window.google.script || {};
  window.google.script.run = createRunner(null, null, null);
  window.mzGetApiToken = getAuthToken;
  window.mzCallWorker = async function (action, args, opts) {
    const options = opts || {};
    const token = getAuthToken();
    const timeoutMs = Number(options.timeoutMs) || TIMEOUT_MS;
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
      const payload = { action: action, args: Array.isArray(args) ? args : [] };
      if (token) payload.token = token;
      const headers = { "Content-Type": "text/plain;charset=utf-8" };
      if (token) headers["X-App-Token"] = token;
      const res = await fetch(WORKER_URL, {
        method: "POST",
        redirect: "follow",
        signal: controller ? controller.signal : undefined,
        headers: headers,
        body: JSON.stringify(payload)
      });
      const raw = await res.text();
      let data = null;
      try { data = JSON.parse(raw); } catch (e) {}
      if (!res.ok) {
        throw new Error((data && data.error) || ("HTTP " + res.status));
      }
      if (!data || data.ok === false) {
        throw new Error((data && data.error) || "Permintaan ke Worker gagal.");
      }
      const r = ("result" in data) ? data.result : data;
      if (r && typeof r === "object" && r.berhasil === false) {
        throw new Error(r.error || r.jawaban || "Server AI gagal memproses permintaan.");
      }
      return r;
    } finally {
      if (timer) clearTimeout(timer);
    }
  };
  window.MZ_API_BRIDGE = { GAS_URL, WORKER_URL, FORCE_GAS_FUNCTIONS, WORKER_FUNCTIONS, getAuthToken };
})();
