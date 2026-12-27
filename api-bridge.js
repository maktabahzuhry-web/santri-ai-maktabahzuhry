/* =========================================================
   JEMBATAN API (api-bridge.js)
   Meniru google.script.run untuk frontend statis
   -> Data Google (Drive/Sheets/Arsip) ke Apps Script Web App
   -> Opsional: Endpoint AI ke Cloudflare Worker
========================================================= */
(function () {
  const GAS_URL =
    "https://script.google.com/macros/s/AKfycbyeXQfWKLsCfEfjqvJk0Eq5r2UhUJoy-1sFxVncNQn136cFC5sCkUH3X8H49p5FTcJhQg/exec";

  // Jika nanti sudah siap memakai Cloudflare Worker untuk endpoint AI,
  // ubah USE_WORKER menjadi true dan sesuaikan WORKER_URL / daftar fungsinya.
  const USE_WORKER = true;
  const WORKER_URL = "https://<url-worker-santri-ai-anda>.workers.dev";
  const WORKER_FUNCTIONS = [
    "jalankanSatuSesiBahtsul",
    "prosesKomparasiPendapatAI",
    "prosesTelusurReferensiAI",
    "prosesSusunKajianPustakaAI",
    "mulaiPenelitianIlmiah",
    "diskusiLanjutanIlmiah"
  ];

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
          const isWorker = USE_WORKER && WORKER_FUNCTIONS.includes(prop);
          const endpoint = isWorker ? WORKER_URL : GAS_URL;

          try {
            const response = await fetch(endpoint, {
              method: "POST",
              redirect: "follow",
              headers: {
                // Gunakan text/plain agar terhindar dari preflight CORS di Apps Script
                "Content-Type": "text/plain;charset=utf-8"
              },
              body: JSON.stringify({
                action: prop,
                args: args
              })
            });

            if (!response.ok) {
              throw new Error("HTTP " + response.status + " " + response.statusText);
            }

            const rawText = await response.text();
            let result;
            try {
              result = JSON.parse(rawText);
            } catch (parseErr) {
              throw new Error("Respons server bukan JSON yang valid: " + rawText.slice(0, 120));
            }

            // Mendukung format balasan { ok: false, error: "..." } atau { error: "..." }
            if (result && result.ok === false) {
              throw new Error(result.error || "Permintaan gagal di server.");
            }
            const data =
              result && typeof result === "object" && "data" in result && "ok" in result
                ? result.data
                : result;

            if (typeof successHandler === "function") {
              successHandler(data, userObject);
            }
          } catch (err) {
            if (typeof failureHandler === "function") {
              failureHandler(err, userObject);
            } else {
              console.error("[MZAI API Bridge Error] " + prop + ":", err);
            }
          }
        };
      }
    });
  }

  window.google = window.google || {};
  window.google.script = window.google.script || {};
  window.google.script.run = createRunner(null, null, undefined);
})();
