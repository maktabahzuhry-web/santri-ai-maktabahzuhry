<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Santri AI — Modul 06: pengaturan.js</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      background:
        radial-gradient(circle at 18% 0%, rgba(56, 189, 248, 0.14), transparent 42%),
        radial-gradient(circle at 85% 95%, rgba(228, 199, 134, 0.12), transparent 42%),
        linear-gradient(160deg, #020617 0%, #0f172a 100%);
      color: #f8fafc;
      font-family: "Plus Jakarta Sans", sans-serif;
      padding: 20px 14px 40px;
    }
    .wrap {
      max-width: 980px;
      margin: 0 auto;
    }
    .header-card {
      background: rgba(15, 23, 42, 0.9);
      border: 1px solid rgba(56, 189, 248, 0.35);
      border-radius: 16px;
      padding: 22px 24px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
    }
    .header-card h1 {
      margin: 0 0 6px;
      font-family: "Cinzel", serif;
      font-size: clamp(20px, 3.2vw, 26px);
      color: #e4c786;
      letter-spacing: 1.4px;
    }
    .header-card p {
      margin: 0;
      color: #cbd5e1;
      font-size: 13px;
      line-height: 1.55;
      max-width: 640px;
    }
    .btn-copy {
      padding: 13px 22px;
      border-radius: 11px;
      border: 1px solid #38bdf8;
      background: linear-gradient(135deg, #0284c7, #38bdf8);
      color: #020617;
      font-family: inherit;
      font-size: 13px;
      font-weight: 800;
      cursor: pointer;
      box-shadow: 0 4px 16px rgba(56, 189, 248, 0.35);
      transition: transform 0.15s ease, filter 0.15s ease;
    }
    .btn-copy:hover { filter: brightness(1.08); }
    .btn-copy:active { transform: translateY(2px); }
    .status-toast {
      margin-top: 12px;
      padding: 11px 15px;
      border-radius: 10px;
      background: rgba(56, 189, 248, 0.14);
      border: 1px solid rgba(56, 189, 248, 0.45);
      color: #bae6fd;
      font-size: 13px;
      font-weight: 600;
      display: none;
    }
    .code-shell {
      margin-top: 18px;
      border-radius: 14px;
      overflow: hidden;
      border: 1px solid rgba(228, 199, 134, 0.28);
      background: #020617;
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.6);
    }
    .code-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 16px;
      background: rgba(15, 23, 42, 0.95);
      border-bottom: 1px solid rgba(56, 189, 248, 0.25);
      font-size: 12px;
      color: #e4c786;
      font-weight: 700;
    }
    .code-bar span.badge {
      color: #38bdf8;
      font-family: "JetBrains Mono", monospace;
      font-weight: 500;
    }
    pre {
      margin: 0;
      padding: 16px;
      overflow-x: auto;
      font-family: "JetBrains Mono", monospace;
      font-size: 12.2px;
      line-height: 1.65;
      color: #e2e8f0;
      max-height: 68vh;
    }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="header-card">
      <div>
        <h1>MODUL 06 · PENGATURAN (pengaturan.js)</h1>
        <p>Pratinjau penuh file <strong>pengaturan.js</strong> bersih siap tempel ke repositori GitHub <strong>santri-ai-maktabahzuhry</strong>. Mencakup 4 tema (<code>digital</code>, <code>jawa</code>, <code>arab</code>, <code>kreator</code>), konfigurasi URL Worker dinamis, folder Google Drive, serta pengaturan Audio/TTS default.</p>
      </div>
      <button type="button" class="btn-copy" onclick="salinKodePengaturan()">📋 Salin Seluruh Kode pengaturan.js</button>
    </div>

    <div id="copyToast" class="status-toast"></div>

    <div class="code-shell">
      <div class="code-bar">
        <span>📄 pengaturan.js</span>
        <span class="badge">window.MZAI_MODULES.pengaturan</span>
      </div>
      <pre><code id="codePreview"></code></pre>
    </div>
  </div>

  <!-- Sumber kode asli pengaturan.js yang utuh dan bersih -->
  <script id="pengaturanSource">
/* =========================================================================
   MODUL 06: PENGATURAN SISTEM, 4 TEMA, AI WORKER, DRIVE & AUDIO TTS
   File: pengaturan.js
   Terintegrasi dengan index.html & window.MZEditorTools
   ========================================================================= */

window.MZAI_MODULES = window.MZAI_MODULES || {};

(function () {
  "use strict";

  const valid = ["digital", "jawa", "arab", "kreator"];

  var KEYS = {
    tema: "mzai_tema",
    workerUrl: "mzai_worker_url",
    driveFolder: "mzai_drive_folder",
    audioLang: "mzai_audio_lang",
    audioRate: "mzai_audio_rate"
  };

  var DEFAULT_DRIVE_FOLDER = "Maktabah_Zuhry_DB";
  var DEFAULT_AUDIO_LANG = "ar-SA";
  var DEFAULT_AUDIO_RATE = "0.95";

  var DAFTAR_TEMA = [
    {
      id: "digital",
      nama: "DIGITAL ISLAMIC",
      deskripsi: "Emerald & emas klasik bernuansa perpustakaan digital.",
      previewBg: "radial-gradient(circle at 70% 20%, rgba(228,199,134,0.45), transparent 45%), linear-gradient(145deg, #061c16, #0a3429 60%, #145b43)"
    },
    {
      id: "jawa",
      nama: "JAWA ISLAMIC",
      deskripsi: "Nuansa serat kayu jati, merah tua, dan aksen klasik Jawa.",
      previewBg: "radial-gradient(circle at 70% 20%, rgba(184,46,32,0.45), transparent 45%), linear-gradient(145deg, #2b180a, #543114 60%, #8c2216)"
    },
    {
      id: "arab",
      nama: "ARAB PARCHMENT",
      deskripsi: "Kertas perkamen krem hangat dengan ornamen emas turats.",
      previewBg: "radial-gradient(circle at 70% 20%, rgba(230,166,69,0.55), transparent 45%), linear-gradient(145deg, #f8eed8, #ebd5b0 60%, #c68238)"
    },
    {
      id: "kreator",
      nama: "STUDIO KREATOR",
      deskripsi: "Dark mode modern bernuansa editor dengan aksen biru elektrik.",
      previewBg: "radial-gradient(circle at 70% 20%, #38bdf8, transparent 40%), linear-gradient(145deg, #020617, #0f172a 60%, #312e81)"
    }
  ];

  function safeEscape(str) {
    if (typeof window.escapeHTML === "function") return window.escapeHTML(str);
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function setStatus(pesan) {
    var el = document.getElementById("mzPengaturanStatus");
    if (el) el.textContent = pesan;
  }

  function ambilWorkerDefault() {
    try {
      var tersimpan = localStorage.getItem(KEYS.workerUrl);
      if (tersimpan && tersimpan.trim()) return tersimpan.trim();
    } catch (e) {}
    if (window.APP_CONFIG && window.APP_CONFIG.WORKER_URL) {
      return String(window.APP_CONFIG.WORKER_URL).trim();
    }
    return "";
  }

  function ambilTemaAktif() {
    try {
      var t = localStorage.getItem(KEYS.tema) || document.body.getAttribute("data-theme") || "digital";
      return valid.indexOf(t) !== -1 ? t : "digital";
    } catch (e) {
      return "digital";
    }
  }

  function perbaruiHighlightKartuTema(temaAktif) {
    document.querySelectorAll(".mzt-theme-card[data-theme-card]").forEach(function (card) {
      var isAktif = card.getAttribute("data-theme-card") === temaAktif;
      card.style.outline = isAktif ? "2px solid var(--gold, #e4c786)" : "none";
      card.style.boxShadow = isAktif ? "0 0 0 2px rgba(228,199,134,0.35), 0 8px 20px rgba(0,0,0,0.35)" : "none";
      var btn = card.querySelector(".mzt-theme-button");
      if (btn) btn.textContent = isAktif ? "✓ TEMA AKTIF" : "PILIH TEMA";
    });
  }

  /* -------------------------------------------------------------------------
     FUNGSI GLOBAL: PILIH TEMA (digital, jawa, arab, kreator)
     ------------------------------------------------------------------------- */
  window.pilihTemaMZAI = function (namaTema) {
    const valid = ["digital", "jawa", "arab", "kreator"];
    var tema = String(namaTema || "").toLowerCase().trim();
    if (valid.indexOf(tema) === -1) tema = "digital";

    try {
      localStorage.setItem("mzai_tema", tema);
    } catch (e) {}

    document.body.setAttribute("data-theme", tema);

    if (typeof window.perbaruiWarnaSvgTema === "function") {
      window.perbaruiWarnaSvgTema(tema);
    }

    perbaruiHighlightKartuTema(tema);
    setStatus("Tema berhasil diubah ke: " + tema.toUpperCase());
  };

  /* -------------------------------------------------------------------------
     API PUBLIC MODUL PENGATURAN
     ------------------------------------------------------------------------- */
  window.MZAI_PENGATURAN = {
    simpanKonfigurasi: function () {
      var workerEl = document.getElementById("mzCfgWorkerUrl");
      var driveEl = document.getElementById("mzCfgDriveFolder");
      var langEl = document.getElementById("mzCfgAudioLang");
      var rateEl = document.getElementById("mzCfgAudioRate");

      var workerUrl = (workerEl && workerEl.value ? workerEl.value : "").trim();
      var driveFolder = (driveEl && driveEl.value ? driveEl.value : "").trim() || DEFAULT_DRIVE_FOLDER;
      var audioLang = (langEl && langEl.value) || DEFAULT_AUDIO_LANG;
      var audioRate = (rateEl && rateEl.value) || DEFAULT_AUDIO_RATE;

      try {
        if (workerUrl) {
          localStorage.setItem(KEYS.workerUrl, workerUrl);
        } else {
          localStorage.removeItem(KEYS.workerUrl);
        }
        localStorage.setItem(KEYS.driveFolder, driveFolder);
        localStorage.setItem(KEYS.audioLang, audioLang);
        localStorage.setItem(KEYS.audioRate, audioRate);
      } catch (e) {
        setStatus("Gagal menyimpan ke penyimpanan browser: " + e.message);
        return;
      }

      if (window.APP_CONFIG && workerUrl) {
        window.APP_CONFIG.WORKER_URL = workerUrl;
      }

      setStatus("Pengaturan Worker, Google Drive (" + driveFolder + "), dan Audio TTS berhasil disimpan.");
    },

    resetPengaturan: function () {
      try {
        localStorage.removeItem(KEYS.tema);
        localStorage.removeItem(KEYS.workerUrl);
        localStorage.removeItem(KEYS.driveFolder);
        localStorage.removeItem(KEYS.audioLang);
        localStorage.removeItem(KEYS.audioRate);
      } catch (e) {}

      window.pilihTemaMZAI("digital");

      var workerEl = document.getElementById("mzCfgWorkerUrl");
      var driveEl = document.getElementById("mzCfgDriveFolder");
      var langEl = document.getElementById("mzCfgAudioLang");
      var rateEl = document.getElementById("mzCfgAudioRate");
      var rateLbl = document.getElementById("mzCfgAudioRateLabel");

      if (workerEl) workerEl.value = (window.APP_CONFIG && window.APP_CONFIG.WORKER_URL) || "";
      if (driveEl) driveEl.value = DEFAULT_DRIVE_FOLDER;
      if (langEl) langEl.value = DEFAULT_AUDIO_LANG;
      if (rateEl) rateEl.value = DEFAULT_AUDIO_RATE;
      if (rateLbl) rateLbl.textContent = DEFAULT_AUDIO_RATE + "x";

      setStatus("Semua tema dan konfigurasi telah dikembalikan ke pengaturan awal.");
    },

    updateLabelRate: function (val) {
      var lbl = document.getElementById("mzCfgAudioRateLabel");
      if (lbl) lbl.textContent = val + "x";
    }
  };

  /* -------------------------------------------------------------------------
     PENDAFTARAN MODUL KE SANTRI AI
     ------------------------------------------------------------------------- */
  window.MZAI_MODULES.pengaturan = function (content) {
    if (!content) return;

    var temaAktif = ambilTemaAktif();
    var workerVal = ambilWorkerDefault();
    var driveFolder = DEFAULT_DRIVE_FOLDER;
    var audioLang = DEFAULT_AUDIO_LANG;
    var audioRate = DEFAULT_AUDIO_RATE;

    try {
      driveFolder = localStorage.getItem(KEYS.driveFolder) || DEFAULT_DRIVE_FOLDER;
      audioLang = localStorage.getItem(KEYS.audioLang) || DEFAULT_AUDIO_LANG;
      audioRate = localStorage.getItem(KEYS.audioRate) || DEFAULT_AUDIO_RATE;
    } catch (e) {}

    var kartuTemaHtml = DAFTAR_TEMA.map(function (t) {
      var previewClass = t.id === "kreator" ? "mzt-theme-preview mzt-preview-kreator" : "mzt-theme-preview";
      return `
        <div class="mzt-theme-card" data-theme-card="${safeEscape(t.id)}" style="padding:14px;border-radius:14px;border:1px solid rgba(228,199,134,0.3);background:rgba(0,0,0,0.22);display:flex;flex-direction:column;gap:8px;">
          <div class="${previewClass}" style="height:68px;border-radius:10px;background:${t.previewBg};border:1px solid rgba(255,255,255,0.18);display:flex;align-items:flex-end;padding:8px;">
            <div class="mzt-preview-panel" style="width:100%;height:18px;border-radius:6px;background:rgba(255,255,255,0.18);"></div>
          </div>
          <h4 style="margin:4px 0 0;font-size:13.5px;letter-spacing:0.6px;">${safeEscape(t.nama)}</h4>
          <p style="margin:0;font-size:12px;opacity:0.85;line-height:1.5;flex:1;">${safeEscape(t.deskripsi)}</p>
          <button type="button" class="mzt-theme-button back-button" style="width:100%;padding:10px;font-size:12px;" onclick="window.pilihTemaMZAI('${safeEscape(t.id)}')">
            PILIH TEMA
          </button>
        </div>
      `;
    }).join("");

    content.innerHTML = `
      <div class="bahtsul-header">
        <h2>PENGATURAN</h2>
        <p>Pengelolaan 4 Tema, Koneksi AI Worker, Folder Google Drive &amp; Audio TTS</p>
        <div class="line"></div>
      </div>

      <div class="question-box">
        <label>🎨 PILIHAN TEMA TAMPILAN (4 TEMA)</label>
        <div class="mzt-theme-grid" style="display:grid;grid-template-columns:repeat(auto-fit, minmax(210px, 1fr));gap:12px;margin-top:10px;">
          ${kartuTemaHtml}
        </div>
      </div>

      <div class="question-box" style="margin-top:16px;">
        <label for="mzCfgWorkerUrl">🌐 URL CLOUDFLARE WORKER (API AI)</label>
        <input type="text" id="mzCfgWorkerUrl" value="${safeEscape(workerVal)}" placeholder="Diambil dari APP_CONFIG.WORKER_URL atau isi URL Worker Anda...">

        <label for="mzCfgDriveFolder" style="margin-top:14px;">📁 NAMA FOLDER PENYIMPANAN GOOGLE DRIVE</label>
        <input type="text" id="mzCfgDriveFolder" value="${safeEscape(driveFolder)}" placeholder="Maktabah_Zuhry_DB">
      </div>

      <div class="question-box" style="margin-top:16px;">
        <label for="mzCfgAudioLang">🔊 PENGATURAN AUDIO / TTS DEFAULT</label>
        <select id="mzCfgAudioLang" style="width:100%;padding:12px;border-radius:10px;background:rgba(0,0,0,0.3);color:inherit;border:1px solid rgba(228,199,134,0.4);">
          <option value="ar-SA"${audioLang === "ar-SA" ? " selected" : ""}>Bahasa Arab (ar-SA)</option>
          <option value="id-ID"${audioLang === "id-ID" ? " selected" : ""}>Bahasa Indonesia (id-ID)</option>
        </select>

        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;">
          <label for="mzCfgAudioRate" style="margin:0;">KECEPATAN BACA (RATE)</label>
          <strong id="mzCfgAudioRateLabel" style="font-size:13px;">${safeEscape(audioRate)}x</strong>
        </div>
        <input type="range" id="mzCfgAudioRate" min="0.6" max="1.5" step="0.05" value="${safeEscape(audioRate)}" oninput="window.MZAI_PENGATURAN.updateLabelRate(this.value)" style="width:100%;margin-top:8px;">
      </div>

      <div class="question-box" style="margin-top:16px;">
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:10px;">
          <button type="button" class="start-button" style="margin-top:0;" onclick="window.MZAI_PENGATURAN.simpanKonfigurasi()">
            💾 SIMPAN PENGATURAN
          </button>
          <button type="button" class="back-button" style="width:100%;padding:14px;" onclick="window.MZAI_PENGATURAN.resetPengaturan()">
            ↺ RESET TEMA &amp; KONFIGURASI
          </button>
        </div>
        <div id="mzPengaturanStatus" class="discussion-status" style="margin-top:12px;">
          Tema aktif saat ini: ${safeEscape(temaAktif.toUpperCase())}.
        </div>
      </div>
    `;

    perbaruiHighlightKartuTema(temaAktif);
  };
})();
  </script>

  <script>
    (function () {
      var src = document.getElementById("pengaturanSource").textContent.trim();
      document.getElementById("codePreview").textContent = src;
    })();

    function salinKodePengaturan() {
      var src = document.getElementById("pengaturanSource").textContent.trim();
      var toast = document.getElementById("copyToast");
      var ta = document.createElement("textarea");
      ta.value = src;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        toast.textContent = "✅ Berhasil Disalin! Seluruh kode pengaturan.js siap ditempel ke repositori GitHub santri-ai-maktabahzuhry.";
      } catch (e) {
        toast.textContent = "❌ Gagal menyalin: " + e.message;
      }
      toast.style.display = "block";
      document.body.removeChild(ta);
    }
  </script>
</body>
</html>
