window.MZ_CONFIG = {
  APP_NAME: "Santri AI — Maktabah Zuhry",
  VERSION: "3.6.0",
  WORKER_API_URL: "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev",
  BRANKAS_URL: "https://brankaz-mz.maktabahzuhry.workers.dev",
  GAS_WEBAPP_URL: "https://script.google.com/macros/s/AKfycbyeXQfWKLsCfEfjqvJk0Eq5r2UhUJoy-1sFxVncNQn136cFC5sCkUH3X8H49p5FTcJhQg/exec",
  GOOGLE_CLIENT_ID: "912190138838-721d4mi1mnc6m3ndtufjo0gqdb1ailkh.apps.googleusercontent.com",
  REQUEST_TIMEOUT_MS: 45000,
  AUTO_DEMO_FALLBACK: true
};


/* ===== INDIKATOR PROGRESS UPLOAD FILE BESAR (MAKTABAH · ARTIKEL · ARSIP) ===== */
(function () {
  function fmtBytes(b) {
    const n = Number(b || 0);
    if (n >= 1048576) return (n / 1048576).toFixed(2).replace(".", ",") + " MB";
    if (n >= 1024) return (n / 1024).toFixed(1).replace(".", ",") + " KB";
    return n + " B";
  }

  function ensureBox() {
    let box = document.getElementById("mzUploadProgressBox");
    if (box) return box;
    box = document.createElement("div");
    box.id = "mzUploadProgressBox";
    box.setAttribute("role", "status");
    box.setAttribute("aria-live", "polite");
    box.style.cssText = [
      "position:fixed",
      "right:16px",
      "bottom:16px",
      "z-index:100000",
      "width:min(340px,calc(100vw - 32px))",
      "padding:12px 14px",
      "border-radius:14px",
      "border:1px solid rgba(212,175,55,0.45)",
      "background:rgba(20,18,16,0.94)",
      "color:#f5efe2",
      "box-shadow:0 12px 32px rgba(0,0,0,0.45)",
      "backdrop-filter:blur(8px)",
      "font-family:system-ui,-apple-system,sans-serif",
      "font-size:12.5px",
      "transition:opacity .25s ease,transform .25s ease"
    ].join(";");
    box.innerHTML =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">' +
        '<strong id="mzUpTitle" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#f3cf7a;">Mengunggah...</strong>' +
        '<span id="mzUpPct" style="font-weight:700;font-variant-numeric:tabular-nums;">0%</span>' +
      '</div>' +
      '<div style="height:6px;width:100%;border-radius:999px;background:rgba(255,255,255,0.14);overflow:hidden;">' +
        '<div id="mzUpBar" style="height:100%;width:0%;border-radius:999px;background:linear-gradient(90deg,#c99a2e,#f3cf7a);transition:width .15s linear;"></div>' +
      '</div>' +
      '<div id="mzUpMeta" style="margin-top:6px;font-size:11px;opacity:.82;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Menyiapkan data...</div>';
    document.body.appendChild(box);
    return box;
  }

  let hideTimer = null;
  function updateBox(title, pct, meta, barColor) {
    if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
    const box = ensureBox();
    box.style.opacity = "1";
    box.style.transform = "translateY(0)";
    const tEl = document.getElementById("mzUpTitle");
    const pEl = document.getElementById("mzUpPct");
    const bEl = document.getElementById("mzUpBar");
    const mEl = document.getElementById("mzUpMeta");
    if (tEl) tEl.textContent = title;
    if (pEl) pEl.textContent = Math.max(0, Math.min(100, Math.round(pct))) + "%";
    if (bEl) {
      bEl.style.width = Math.max(0, Math.min(100, pct)) + "%";
      if (barColor) bEl.style.background = barColor;
      else bEl.style.background = "linear-gradient(90deg,#c99a2e,#f3cf7a)";
    }
    if (mEl) mEl.textContent = meta;
  }

  function scheduleHide(delayMs) {
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = setTimeout(function () {
      const box = document.getElementById("mzUploadProgressBox");
      if (box) {
        box.style.opacity = "0";
        box.style.transform = "translateY(10px)";
        setTimeout(function () { if (box && box.parentNode && box.style.opacity === "0") box.remove(); }, 280);
      }
    }, delayMs || 1800);
  }

  window.mzUpdateUploadBox = updateBox;
  window.mzHideUploadBox = scheduleHide;

  window.mzUploadJsonWithProgress = function (url, headers, bodyStr, label) {
    const textBody = typeof bodyStr === "string" ? bodyStr : JSON.stringify(bodyStr || {});
    const totalEst = textBody.length; // Hindari duplikasi RAM lewat new Blob([textBody]) untuk file besar
    const title = String(label || "Mengunggah data...");

    // Fallback bila XMLHttpRequest tidak tersedia
    if (typeof XMLHttpRequest === "undefined") {
      return fetch(url, { method: "POST", headers: headers || { "Content-Type": "application/json" }, body: textBody });
    }

    updateBox(title, 2, "0 B / " + fmtBytes(totalEst));

    return new Promise(function (resolve, reject) {
      const xhr = new XMLHttpRequest();
      xhr.open("POST", url, true);
      const hdrs = headers || {};
      Object.keys(hdrs).forEach(function (k) {
        if (hdrs[k] != null) xhr.setRequestHeader(k, String(hdrs[k]));
      });

      xhr.upload.onprogress = function (ev) {
        const total = ev.lengthComputable && ev.total > 0 ? ev.total : totalEst;
        const loaded = ev.loaded || 0;
        const pct = total > 0 ? Math.min(99, (loaded / total) * 100) : 50;
        if (loaded >= total && total > 0) {
          updateBox(title, 100, "Upload selesai · Menyimpan & mengindeks di server (HF + D1)...");
        } else {
          updateBox(title, pct, "Mengirim " + fmtBytes(loaded) + " / " + fmtBytes(total));
        }
      };

      xhr.upload.onload = function () {
        updateBox(title, 100, "Memproses & mengindeks di server (HF + D1)...");
      };

      xhr.onreadystatechange = function () {
        if (xhr.readyState !== 4) return;
        const status = xhr.status || 0;
        const raw = xhr.responseText || "";
        const ok = status >= 200 && status < 300;
        if (ok) {
          updateBox("✓ " + title, 100, "Berhasil tersimpan (" + fmtBytes(totalEst) + ")", "linear-gradient(90deg,#2fa36b,#57cc99)");
          scheduleHide(1800);
        } else {
          updateBox("✕ Gagal: " + title, 100, status ? ("Server merespons HTTP " + status) : "Koneksi terputus", "linear-gradient(90deg,#b83232,#e05a5a)");
          scheduleHide(3200);
        }
        resolve({
          ok: ok,
          status: status,
          text: function () { return Promise.resolve(raw); },
          json: function () {
            try { return Promise.resolve(JSON.parse(raw || "{}")); }
            catch (e) { return Promise.resolve(null); }
          }
        });
      };

      xhr.onerror = function () {
        updateBox("✕ Gagal: " + title, 100, "Koneksi jaringan terputus", "linear-gradient(90deg,#b83232,#e05a5a)");
        scheduleHide(3200);
        reject(new Error("Network error saat mengunggah file."));
      };

      xhr.send(textBody);
    });
  };
})();
