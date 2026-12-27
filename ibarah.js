<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Santri AI — Modul 02: ibarah.js</title>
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
        <h1>MODUL 02 · PENCARIAN IBARAT (ibarah.js)</h1>
        <p>Pratinjau penuh file <strong>ibarah.js</strong> bersih siap tempel ke repositori GitHub <strong>santri-ai-maktabahzuhry</strong>. Mendukung pencarian Arab/Indonesia dengan normalisasi penghapusan harakat, integrasi dinamis ke <code>window.APP_CONFIG.WORKER_URL</code> (<code>/api/search</code>), Audio TTS, Salin Ibarat, dan Simpan ke Google Drive.</p>
      </div>
      <button type="button" class="btn-copy" onclick="salinKodeIbarah()">📋 Salin Seluruh Kode ibarah.js</button>
    </div>

    <div id="copyToast" class="status-toast"></div>

    <div class="code-shell">
      <div class="code-bar">
        <span>📄 ibarah.js</span>
        <span class="badge">window.MZAI_MODULES.ibarah</span>
      </div>
      <pre><code id="codePreview"></code></pre>
    </div>
  </div>

  <!-- Sumber kode asli ibarah.js yang utuh dan bersih -->
  <script id="ibarahSource">
/* =========================================================================
   MODUL 02: PENCARIAN IBARAT (ARAB / INDONESIA + NORMALISASI HARAKAT + AI)
   File: ibarah.js
   Terintegrasi dengan window.APP_CONFIG.WORKER_URL & window.MZEditorTools
   ========================================================================= */

window.MZAI_MODULES = window.MZAI_MODULES || {};

(function () {
  "use strict";

  // Koleksi database ibarat bawaan sebagai fallback saat server AI offline
  var DATABASE_IBARAT_LOKAL = [
    {
      id: "ib-1",
      kitab: "Fathul Qarib Al-Mujib",
      bab: "Kitab Thaharah — Macam-Macam Air",
      halaman: "Hal. 3",
      teksArab: "الْمِيَاهُ الَّتِي يَجُوزُ بِهَا التَّطْهِيرُ سَبْعُ مِيَاهٍ: مَاءُ السَّمَاءِ، وَمَاءُ الْبَحْرِ، وَمَاءُ النَّهْرِ، وَمَاءُ الْبِئْرِ، وَمَاءُ الْعَيْنِ، وَمَاءُ الثَّلْجِ، وَمَاءُ الْبَرَدِ.",
      terjemahan: "Air yang sah digunakan untuk bersuci ada tujuh macam: air hujan, air laut, air sungai, air sumur, air mata air, air salju, dan air embun."
    },
    {
      id: "ib-2",
      kitab: "Safinatun Najah",
      bab: "Fasal Rukun Islam",
      halaman: "Hal. 1",
      teksArab: "أَرْكَانُ الْإِسْلَامِ خَمْسَةٌ: شَهَادَةُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامُ الصَّلَاةِ، وَإِيتَاءُ الزَّكَاةِ، وَصَوْمُ رَمَضَانَ، وَحَجُّ الْبَيْتِ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا.",
      terjemahan: "Rukun Islam ada lima: bersaksi bahwa tiada tuhan selain Allah dan Nabi Muhammad utusan Allah, mendirikan shalat, menunaikan zakat, berpuasa Ramadhan, dan berhaji bagi yang mampu."
    },
    {
      id: "ib-3",
      kitab: "Al-Muqaddimah Al-Hadramiyyah",
      bab: "Fasal Fardhu Wudhu",
      halaman: "Hal. 8",
      teksArab: "فُرُوضُ الْوُضُوءِ سِتَّةٌ: الْأَوَّلُ النِّيَّةُ، الثَّانِي غَسْلُ الْوَجْهِ، الثَّالِثُ غَسْلُ الْيَدَيْنِ مَعَ الْمِرْفَقَيْنِ، الرَّابِعُ مَسْحُ شَيْءٍ مِنَ الرَّأْسِ، الْخَامِسُ غَسْلُ الرِّجْلَيْنِ مَعَ الْكَعْبَيْنِ، السَّادِسُ التَّرْتِيبُ.",
      terjemahan: "Fardhu wudhu ada enam: niat, membasuh wajah, membasuh kedua tangan beserta siku, mengusap sebagian kepala, membasuh kedua kaki beserta mata kaki, dan tertib."
    },
    {
      id: "ib-4",
      kitab: "Matan Al-Ajurrumiyyah",
      bab: "Bab Al-Kalam",
      halaman: "Hal. 1",
      teksArab: "الْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ. وَأَقْسَامُهُ ثَلَاثَةٌ: اسْمٌ، وَفِعْلٌ، وَحَرْفٌ جَاءَ لِمَعْنًى.",
      terjemahan: "Kalam adalah lafadz yang tersusun, memberi faidah sempurna, dan sesuai dengan kaidah bahasa Arab. Pembagiannya ada tiga: isim, fi'il, dan huruf yang memiliki makna."
    },
    {
      id: "ib-5",
      kitab: "Al-Asybah wan Nazha'ir",
      bab: "Al-Qaidah Al-Ula (Al-Umuru bi Maqashidiha)",
      halaman: "Hal. 8",
      teksArab: "الْأُمُورُ بِمَقَاصِدِهَا.",
      terjemahan: "Segala sesuatu (perkara/ibadah/akad) bergantung pada niat atau tujuannya."
    }
  ];

  var state = {
    query: "",
    hasil: []
  };

  function safeEscape(str) {
    if (typeof window.escapeHTML === "function") return window.escapeHTML(str);
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Normalisasi teks Arab: menghapus harakat/tasykil & menyeragamkan alif/ya/ta marbuthah */
  function normalisasiArab(teks) {
    return String(teks || "")
      .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
      .replace(/[\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .toLowerCase()
      .trim();
  }

  function setStatus(pesan) {
    var el = document.getElementById("mzIbarahStatus");
    if (el) el.textContent = pesan;
  }

  function salinClipboard(teks, pesanSukses) {
    var isi = String(teks || "").trim();
    if (!isi) {
      setStatus("Belum ada teks ibarat untuk disalin.");
      return;
    }
    var ta = document.createElement("textarea");
    ta.value = isi;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      setStatus(pesanSukses || "Ibarat berhasil disalin ke clipboard.");
    } catch (err) {
      setStatus("Gagal menyalin teks: " + err.message);
    }
    document.body.removeChild(ta);
  }

  function cariLokal(kataKunci) {
    var qNorm = normalisasiArab(kataKunci);
    if (!qNorm) return DATABASE_IBARAT_LOKAL.slice();
    return DATABASE_IBARAT_LOKAL.filter(function (item) {
      var gabungan = [
        item.kitab || "",
        item.bab || "",
        item.teksArab || "",
        item.terjemahan || ""
      ].join(" ");
      return normalisasiArab(gabungan).indexOf(qNorm) !== -1;
    });
  }

  function renderKartuHasil() {
    var wadah = document.getElementById("mzIbarahResults");
    if (!wadah) return;

    if (!Array.isArray(state.hasil) || state.hasil.length === 0) {
      wadah.innerHTML = `
        <div class="question-box" style="text-align:center;margin-top:14px;">
          <p style="margin:0;">Tidak ditemukan ibarat yang cocok dengan kata kunci tersebut.</p>
        </div>
      `;
      return;
    }

    wadah.innerHTML = state.hasil.map(function (item, idx) {
      return `
        <div class="agent-card" style="margin-top:14px;text-align:left;align-items:flex-start;">
          <div style="width:100%;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;">
            <strong style="text-align:left;width:auto;margin:0;">${safeEscape(item.kitab || "Kitab Turats")}</strong>
            <span style="font-size:11.5px;opacity:0.85;">📖 ${safeEscape(item.bab || "")}${item.halaman ? " · " + safeEscape(item.halaman) : ""}</span>
          </div>

          <div dir="rtl" class="markdown-output" style="width:100%;margin-top:10px;padding:14px;border-radius:10px;background:rgba(0,0,0,0.22);border:1px solid rgba(228,199,134,0.25);font-family:'Amiri','Traditional Arabic',serif !important;font-size:20px !important;line-height:2.1 !important;text-align:right;">
            ${safeEscape(item.teksArab || "")}
          </div>

          <p style="width:100%;text-align:left;margin-top:10px;font-size:13px;line-height:1.7;">
            ${safeEscape(item.terjemahan || "")}
          </p>

          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
            <button type="button" class="back-button" style="padding:8px 12px;font-size:12px;" onclick="window.MZAI_IBARAH.salinIbarat(${idx})">📋 Salin Ibarat</button>
            <button type="button" class="back-button" style="padding:8px 12px;font-size:12px;" onclick="window.MZAI_IBARAH.bacakanIbarat(${idx})">🔊 Bacakan Audio</button>
            <button type="button" class="start-button" style="width:auto;margin-top:0;padding:8px 14px;font-size:12px;" onclick="window.MZAI_IBARAH.simpanKeDrive(${idx})">💾 Simpan ke Google Drive</button>
          </div>
        </div>
      `;
    }).join("");
  }

  /* -------------------------------------------------------------------------
     API PUBLIC MODUL PENCARIAN IBARAT
     ------------------------------------------------------------------------- */
  window.MZAI_IBARAH = {
    cari: async function () {
      var input = document.getElementById("mzIbarahQuery");
      var q = (input && input.value ? input.value : "").trim();
      state.query = q;

      if (!q) {
        state.hasil = DATABASE_IBARAT_LOKAL.slice();
        renderKartuHasil();
        setStatus("Menampilkan seluruh koleksi ibarat bawaan (" + state.hasil.length + " entri).");
        return;
      }

      setStatus("Menelusuri database ibarat (tanpa sensitif harakat) & AI...");

      var workerBase = (window.APP_CONFIG && window.APP_CONFIG.WORKER_URL)
        ? String(window.APP_CONFIG.WORKER_URL).replace(/\/+$/, "")
        : "";

      if (workerBase) {
        try {
          var res = await fetch(workerBase + "/api/search", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              query: q,
              normalizedQuery: normalisasiArab(q)
            })
          });
          if (!res.ok) throw new Error("HTTP " + res.status);
          var data = await res.json();
          var items = Array.isArray(data.results) ? data.results : (Array.isArray(data.items) ? data.items : []);
          if (items.length > 0) {
            state.hasil = items.map(function (it, i) {
              return {
                id: it.id || ("ai-" + i),
                kitab: it.kitab || it.book || it.title || "Referensi Kitab",
                bab: it.bab || it.chapter || "",
                halaman: it.halaman || it.page || "",
                teksArab: it.teksArab || it.arabic || it.text || "",
                terjemahan: it.terjemahan || it.translation || it.explanation || ""
              };
            });
            renderKartuHasil();
            setStatus("Ditemukan " + state.hasil.length + " ibarat dari pencarian cerdas AI.");
            return;
          }
        } catch (err) {
          var lokalFallback = cariLokal(q);
          state.hasil = lokalFallback;
          renderKartuHasil();
          setStatus("Server AI tidak merespons (" + err.message + "). Menampilkan " + lokalFallback.length + " hasil dari database lokal.");
          return;
        }
      }

      var lokal = cariLokal(q);
      state.hasil = lokal;
      renderKartuHasil();
      setStatus("Ditemukan " + lokal.length + " ibarat dari database lokal (normalisasi harakat aktif).");
    },

    reset: function () {
      var input = document.getElementById("mzIbarahQuery");
      if (input) input.value = "";
      state.query = "";
      state.hasil = DATABASE_IBARAT_LOKAL.slice();
      renderKartuHasil();
      setStatus("Pencarian direset. Menampilkan " + state.hasil.length + " ibarat bawaan.");
    },

    salinIbarat: function (idx) {
      var item = state.hasil[idx];
      if (!item) return;
      var gabungan =
        (item.kitab || "Kitab Turats") +
        (item.bab ? " — " + item.bab : "") +
        (item.halaman ? " (" + item.halaman + ")" : "") +
        "\n\n" + (item.teksArab || "") +
        (item.terjemahan ? "\n\nArtinya:\n" + item.terjemahan : "");
      salinClipboard(gabungan, "Ibarat dari " + (item.kitab || "kitab") + " berhasil disalin.");
    },

    bacakanIbarat: function (idx) {
      var item = state.hasil[idx];
      if (!item) return;
      if (window.MZEditorTools && typeof window.MZEditorTools.bacaAudio === "function") {
        window.MZEditorTools.bacaAudio(item.teksArab || item.terjemahan, {
          lang: item.teksArab ? "ar-SA" : "id-ID",
          statusEl: "mzIbarahStatus"
        });
      } else {
        setStatus("Utilitas audio (editor-tools.js) belum termuat.");
      }
    },

    simpanKeDrive: function (idx) {
      var item = state.hasil[idx];
      if (!item) return;
      var isi =
        "KITAB: " + (item.kitab || "") + "\n" +
        "BAB/HAL: " + (item.bab || "") + " " + (item.halaman || "") + "\n\n" +
        (item.teksArab || "") + "\n\n" +
        "TERJEMAHAN / PENJELASAN:\n" + (item.terjemahan || "");
      if (window.MZEditorTools && typeof window.MZEditorTools.simpanKeDrive === "function") {
        window.MZEditorTools.simpanKeDrive("Arsip_Ibarat", item.kitab || "Ibarat_Kitab", isi, "mzIbarahStatus").catch(function () {});
      } else {
        setStatus("Fungsi simpanKeDrive (editor-tools.js) belum termuat.");
      }
    }
  };

  /* -------------------------------------------------------------------------
     PENDAFTARAN MODUL KE SANTRI AI
     ------------------------------------------------------------------------- */
  window.MZAI_MODULES.ibarah = function (content) {
    if (!content) return;
    state.hasil = DATABASE_IBARAT_LOKAL.slice();

    content.innerHTML = `
      <div class="bahtsul-header">
        <h2>PENCARIAN IBARAT</h2>
        <p>Penelusuran teks Arab/Indonesia di database kitab turats dengan normalisasi harakat &amp; AI.</p>
        <div class="line"></div>
      </div>

      <div class="question-box">
        <label for="mzIbarahQuery">🔎 KATA KUNCI IBARAT (ARAB / INDONESIA)</label>
        <input type="text" id="mzIbarahQuery" dir="auto" placeholder="Ketik kata kunci dengan atau tanpa harakat (contoh: المياه / wudhu / niat)..." onkeydown="if(event.key==='Enter'){window.MZAI_IBARAH.cari();}">

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px;">
          <button type="button" class="start-button" style="margin-top:0;" onclick="window.MZAI_IBARAH.cari()">
            🔍 Cari Ibarat AI
          </button>
          <button type="button" class="back-button" style="padding:14px;" onclick="window.MZAI_IBARAH.reset()">
            ↺ Reset
          </button>
        </div>

        <div id="mzIbarahStatus" class="discussion-status" style="margin-top:12px;">
          Siap menelusuri ibarat. Menampilkan ${state.hasil.length} koleksi bawaan.
        </div>
      </div>

      <div id="mzIbarahResults"></div>
    `;

    renderKartuHasil();
  };
})();
  </script>

  <script>
    (function () {
      var src = document.getElementById("ibarahSource").textContent.trim();
      document.getElementById("codePreview").textContent = src;
    })();

    function salinKodeIbarah() {
      var src = document.getElementById("ibarahSource").textContent.trim();
      var toast = document.getElementById("copyToast");
      var ta = document.createElement("textarea");
      ta.value = src;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        toast.textContent = "✅ Berhasil Disalin! Seluruh kode ibarah.js siap ditempel ke repositori GitHub santri-ai-maktabahzuhry.";
      } catch (e) {
        toast.textContent = "❌ Gagal menyalin: " + e.message;
      }
      toast.style.display = "block";
      document.body.removeChild(ta);
    }
  </script>
</body>
</html>
