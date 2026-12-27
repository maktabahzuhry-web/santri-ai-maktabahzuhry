<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Santri AI — Modul 05: arsip.js</title>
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
        radial-gradient(circle at 85% 95%, rgba(228, 199, 134, 0.10), transparent 42%),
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
        <h1>MODUL 05 · ARSIP MUSYAWARAH (arsip.js)</h1>
        <p>Pratinjau penuh file <strong>arsip.js</strong> bersih siap tempel ke repositori GitHub <strong>santri-ai-maktabahzuhry</strong>. Mencakup Daftar Arsip (Google Drive &amp; Lokal), Input Kamera/Foto Rujukan (AI OCR), dan Tambah Catatan/Keputusan Manual.</p>
      </div>
      <button type="button" class="btn-copy" onclick="salinKodeArsip()">📋 Salin Seluruh Kode arsip.js</button>
    </div>

    <div id="copyToast" class="status-toast"></div>

    <div class="code-shell">
      <div class="code-bar">
        <span>📄 arsip.js</span>
        <span class="badge">window.MZAI_MODULES.arsip</span>
      </div>
      <pre><code id="codePreview"></code></pre>
    </div>
  </div>

  <!-- Sumber kode asli arsip.js yang utuh dan bersih -->
  <script id="arsipSource">
/* =========================================================================
   MODUL 05: ARSIP MUSYAWARAH
   - Daftar Arsip (Google Drive & Lokal) + Filter + Audio TTS + Salin + Hapus
   - Input Kamera / Foto Rujukan (AI OCR -> Teks Editable -> Google Drive)
   - Tambah Catatan / Keputusan Manual -> Google Drive
   File: arsip.js
   ========================================================================= */

window.MZAI_MODULES = window.MZAI_MODULES || {};

(function () {
  "use strict";

  var STORAGE_KEY = "mzai_arsip_musyawarah_v1";

  var state = {
    tabAktif: "daftar",
    kataKunci: "",
    daftarArsip: [
      {
        id: "arsip-contoh-1",
        judul: "Keputusan Hukum Transaksi Dropshipping",
        kategori: "Bahtsul Masail",
        sumber: "Lokal",
        waktu: "Contoh Bawaan",
        isi: "Hasil musyawarah sementara: Transaksi dropshipping sah apabila menggunakan akad wakalah atau salam yang memenuhi kejelasan objek, harga, dan waktu serah terima serta terbebas dari unsur gharar yang membatalkan akad."
      },
      {
        id: "arsip-contoh-2",
        judul: "Ibarat Fathul Qarib — Macam-Macam Air",
        kategori: "Rujukan Kitab",
        sumber: "Google Drive",
        waktu: "Contoh Bawaan",
        isi: "الْمِيَاهُ الَّتِي يَجُوزُ بِهَا التَّطْهِيرُ سَبْعُ مِيَاهٍ: مَاءُ السَّمَاءِ، وَمَاءُ الْبَحْرِ، وَمَاءُ النَّهْرِ، وَمَاءُ الْبِئْرِ، وَمَاءُ الْعَيْنِ، وَمَاءُ الثَّلْجِ، وَمَاءُ الْبَرَدِ."
      }
    ]
  };

  function muatArsipLokal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          state.daftarArsip = parsed;
        }
      }
    } catch (e) {
      // Abaikan jika penyimpanan lokal tidak dapat dibaca
    }
  }

  function simpanArsipLokal() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.daftarArsip));
    } catch (e) {
      // Abaikan jika kuota penyimpanan penuh
    }
  }

  function safeEscape(str) {
    if (typeof window.escapeHTML === "function") return window.escapeHTML(str);
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function setStatus(id, pesan) {
    var el = document.getElementById(id);
    if (el) el.textContent = pesan;
  }

  function salinTeks(teks, statusId) {
    var isi = String(teks || "").trim();
    if (!isi) {
      setStatus(statusId, "Belum ada teks untuk disalin.");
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
      setStatus(statusId, "Teks berhasil disalin ke clipboard.");
    } catch (err) {
      setStatus(statusId, "Gagal menyalin teks: " + err.message);
    }
    document.body.removeChild(ta);
  }

  /* -------------------------------------------------------------------------
     TAB 1: DAFTAR ARSIP (GOOGLE DRIVE & LOKAL)
     ------------------------------------------------------------------------- */
  function renderDaftarKartu() {
    var q = String(state.kataKunci || "").toLowerCase().trim();
    var hasil = state.daftarArsip.filter(function (item) {
      if (!q) return true;
      return (item.judul || "").toLowerCase().indexOf(q) !== -1 ||
             (item.kategori || "").toLowerCase().indexOf(q) !== -1 ||
             (item.isi || "").toLowerCase().indexOf(q) !== -1;
    });

    if (hasil.length === 0) {
      return '<div class="question-box" style="text-align:center;"><p style="margin:0;">Tidak ada arsip yang cocok dengan pencarian.</p></div>';
    }

    return hasil.map(function (item) {
      return `
        <div class="agent-card" style="margin-top:12px;text-align:left;align-items:flex-start;">
          <div style="width:100%;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;">
            <strong style="text-align:left;width:auto;margin:0;">${safeEscape(item.judul)}</strong>
            <span style="font-size:11px;opacity:0.85;">📂 ${safeEscape(item.kategori || "Umum")} · ☁️ ${safeEscape(item.sumber || "Lokal")}</span>
          </div>
          <small style="opacity:0.75;margin-top:4px;display:block;">${safeEscape(item.waktu || "")}</small>
          <div class="markdown-output" dir="auto" style="margin-top:10px;width:100%;line-height:1.8;">${safeEscape(item.isi || "")}</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;">
            <button type="button" class="back-button" style="padding:8px 12px;font-size:12px;" onclick="window.MZAI_ARSIP.bacakanItem('${safeEscape(item.id)}')">🔊 Baca Audio</button>
            <button type="button" class="back-button" style="padding:8px 12px;font-size:12px;" onclick="window.MZAI_ARSIP.salinItem('${safeEscape(item.id)}')">📋 Salin Teks</button>
            <button type="button" class="back-button" style="padding:8px 12px;font-size:12px;border-color:#ef4444;color:#fca5a5;" onclick="window.MZAI_ARSIP.hapusItem('${safeEscape(item.id)}')">🗑 Hapus</button>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderTabDaftar() {
    return `
      <div class="question-box" style="margin-top:14px;">
        <label for="mzCariArsipInput">🔎 CARI JUDUL, KATEGORI, ATAU ISI ARSIP</label>
        <input type="text" id="mzCariArsipInput" value="${safeEscape(state.kataKunci)}" placeholder="Ketik kata kunci arsip..." oninput="window.MZAI_ARSIP.filterArsip(this.value)">
        <div id="mzArsipDaftarStatus" class="discussion-status" style="margin-top:12px;">
          Menampilkan ${state.daftarArsip.length} arsip tersimpan (Google Drive &amp; Lokal).
        </div>
      </div>
      <div id="mzArsipDaftarContainer">
        ${renderDaftarKartu()}
      </div>
    `;
  }

  /* -------------------------------------------------------------------------
     TAB 2: INPUT KAMERA / FOTO RUJUKAN (AI OCR)
     ------------------------------------------------------------------------- */
  function renderTabOcr() {
    return `
      <div class="question-box" style="margin-top:14px;">
        <label for="mzOcrArsipFile">📷 INPUT KAMERA / FOTO RUJUKAN (AI OCR)</label>
        <p style="font-size:12px;margin:0 0 12px;opacity:0.9;">
          Ambil foto dokumen, halaman kitab, atau catatan musyawarah untuk diubah menjadi teks yang bisa diedit, disalin, dibacakan, dan disimpan ke Google Drive.
        </p>

        <input type="file" id="mzOcrArsipFile" accept="image/*" capture="environment" style="width:100%;padding:10px;color:inherit;margin-bottom:10px;">

        <label for="mzOcrArsipLang">BAHASA OCR</label>
        <select id="mzOcrArsipLang" style="width:100%;padding:12px;border-radius:10px;background:rgba(0,0,0,0.3);color:inherit;border:1px solid rgba(228,199,134,0.4);margin-bottom:6px;">
          <option value="ara+ind" selected>Arab + Indonesia (ara+ind)</option>
          <option value="ara">Khusus Bahasa Arab (ara)</option>
          <option value="ind+eng">Indonesia + Inggris (ind+eng)</option>
        </select>

        <button type="button" class="start-button" onclick="window.MZAI_ARSIP.prosesOcr()">
          🔍 Baca Teks dari Foto Rujukan
        </button>

        <div id="mzOcrArsipStatus" class="discussion-status">Siap membaca foto rujukan.</div>

        <label for="mzOcrArsipJudul" style="margin-top:14px;">JUDUL RUJUKAN</label>
        <input type="text" id="mzOcrArsipJudul" placeholder="Contoh: Rujukan Fathul Muin - Bab Jual Beli">

        <label for="mzOcrArsipOutput" style="margin-top:14px;">HASIL TEKS OCR (BISA DIEDIT)</label>
        <textarea id="mzOcrArsipOutput" dir="auto" placeholder="Hasil ekstraksi teks dari foto rujukan akan muncul di sini..." style="min-height:200px;line-height:1.85;"></textarea>

        <div style="display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:10px;margin-top:12px;">
          <button type="button" class="back-button" style="padding:12px 8px;font-size:12px;" onclick="window.MZAI_ARSIP.salinOcr()">📋 Salin Teks</button>
          <button type="button" class="back-button" style="padding:12px 8px;font-size:12px;" onclick="window.MZAI_ARSIP.bacakanOcr()">🔊 Bacakan (Audio TTS)</button>
          <button type="button" class="start-button" style="margin-top:0;padding:12px 8px;font-size:12px;" onclick="window.MZAI_ARSIP.simpanOcrKeDrive()">💾 Simpan ke Google Drive</button>
        </div>
      </div>
    `;
  }

  /* -------------------------------------------------------------------------
     TAB 3: TAMBAH CATATAN / KEPUTUSAN MANUAL
     ------------------------------------------------------------------------- */
  function renderTabManual() {
    return `
      <div class="question-box" style="margin-top:14px;">
        <label for="mzManualJudul">JUDUL CATATAN / KEPUTUSAN</label>
        <input type="text" id="mzManualJudul" placeholder="Contoh: Keputusan Bahtsul Masail Malam Ahad">

        <label for="mzManualKategori" style="margin-top:14px;">KATEGORI</label>
        <select id="mzManualKategori" style="width:100%;padding:12px;border-radius:10px;background:rgba(0,0,0,0.3);color:inherit;border:1px solid rgba(228,199,134,0.4);">
          <option value="Bahtsul Masail">Bahtsul Masail</option>
          <option value="Rujukan Kitab">Rujukan Kitab</option>
          <option value="Catatan Kajian">Catatan Kajian</option>
        </select>

        <label for="mzManualIsi" style="margin-top:14px;">ISI KEPUTUSAN / CATATAN</label>
        <textarea id="mzManualIsi" dir="auto" placeholder="Tuliskan rumusan keputusan, dalil, ibarat kitab, atau catatan kajian di sini..." style="min-height:200px;line-height:1.85;"></textarea>

        <div id="mzManualStatus" class="discussion-status">Siap menyimpan catatan atau keputusan baru.</div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px;">
          <button type="button" class="back-button" style="padding:12px 8px;" onclick="window.MZAI_ARSIP.bacakanManual()">🔊 Bacakan</button>
          <button type="button" class="start-button" style="margin-top:0;padding:12px 8px;" onclick="window.MZAI_ARSIP.simpanManualKeDrive()">💾 Simpan ke Google Drive</button>
        </div>
      </div>
    `;
  }

  function renderHalamanArsip() {
    var container = document.getElementById("mzArsipContainer");
    if (!container) return;

    var tabHtml = `
      <div style="display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:8px;margin-bottom:16px;">
        <button type="button" class="${state.tabAktif === "daftar" ? "start-button" : "back-button"}" style="margin-top:0;padding:12px 6px;font-size:12px;" onclick="window.MZAI_ARSIP.gantiTab('daftar')">
          📚 Daftar Arsip
        </button>
        <button type="button" class="${state.tabAktif === "ocr" ? "start-button" : "back-button"}" style="margin-top:0;padding:12px 6px;font-size:12px;" onclick="window.MZAI_ARSIP.gantiTab('ocr')">
          📷 Foto Rujukan (OCR)
        </button>
        <button type="button" class="${state.tabAktif === "manual" ? "start-button" : "back-button"}" style="margin-top:0;padding:12px 6px;font-size:12px;" onclick="window.MZAI_ARSIP.gantiTab('manual')">
          ✍️ Tambah Manual
        </button>
      </div>
    `;

    var isi = "";
    if (state.tabAktif === "ocr") {
      isi = renderTabOcr();
    } else if (state.tabAktif === "manual") {
      isi = renderTabManual();
    } else {
      isi = renderTabDaftar();
    }

    container.innerHTML = tabHtml + isi;
  }

  /* -------------------------------------------------------------------------
     API PUBLIC MODUL ARSIP
     ------------------------------------------------------------------------- */
  window.MZAI_ARSIP = {
    gantiTab: function (namaTab) {
      state.tabAktif = namaTab;
      renderHalamanArsip();
    },

    filterArsip: function (kata) {
      state.kataKunci = String(kata || "");
      var listEl = document.getElementById("mzArsipDaftarContainer");
      if (listEl) listEl.innerHTML = renderDaftarKartu();
    },

    bacakanItem: function (id) {
      var item = state.daftarArsip.find(function (a) { return String(a.id) === String(id); });
      if (!item) return;
      if (window.MZEditorTools && typeof window.MZEditorTools.bacaAudio === "function") {
        window.MZEditorTools.bacaAudio(item.isi || item.judul, { statusEl: "mzArsipDaftarStatus" });
      } else {
        setStatus("mzArsipDaftarStatus", "Utilitas audio (editor-tools.js) belum termuat.");
      }
    },

    salinItem: function (id) {
      var item = state.daftarArsip.find(function (a) { return String(a.id) === String(id); });
      if (!item) return;
      salinTeks(item.isi || "", "mzArsipDaftarStatus");
    },

    hapusItem: function (id) {
      state.daftarArsip = state.daftarArsip.filter(function (a) { return String(a.id) !== String(id); });
      simpanArsipLokal();
      renderHalamanArsip();
      setStatus("mzArsipDaftarStatus", "Arsip berhasil dihapus dari tampilan lokal.");
    },

    prosesOcr: function () {
      var file = document.getElementById("mzOcrArsipFile") && document.getElementById("mzOcrArsipFile").files[0];
      var lang = (document.getElementById("mzOcrArsipLang") && document.getElementById("mzOcrArsipLang").value) || "ara+ind";
      if (!window.MZEditorTools || typeof window.MZEditorTools.ocrKeTarget !== "function") {
        setStatus("mzOcrArsipStatus", "Utilitas OCR (editor-tools.js) belum termuat.");
        return;
      }
      window.MZEditorTools.ocrKeTarget(file, "mzOcrArsipOutput", {
        lang: lang,
        statusEl: "mzOcrArsipStatus"
      });
    },

    salinOcr: function () {
      var el = document.getElementById("mzOcrArsipOutput");
      salinTeks(el ? el.value : "", "mzOcrArsipStatus");
    },

    bacakanOcr: function () {
      if (window.MZEditorTools && typeof window.MZEditorTools.bacaAudio === "function") {
        window.MZEditorTools.bacaAudio("mzOcrArsipOutput", { statusEl: "mzOcrArsipStatus" });
      } else {
        setStatus("mzOcrArsipStatus", "Utilitas audio (editor-tools.js) belum termuat.");
      }
    },

    simpanOcrKeDrive: function () {
      var judul = (document.getElementById("mzOcrArsipJudul") && document.getElementById("mzOcrArsipJudul").value.trim()) || "Rujukan_OCR";
      var isi = (document.getElementById("mzOcrArsipOutput") && document.getElementById("mzOcrArsipOutput").value) || "";
      if (!String(isi).trim()) {
        setStatus("mzOcrArsipStatus", "Belum ada teks OCR untuk disimpan.");
        return;
      }

      state.daftarArsip.unshift({
        id: "arsip-ocr-" + Date.now(),
        judul: judul,
        kategori: "Rujukan Kitab",
        sumber: "Google Drive",
        waktu: new Date().toLocaleString("id-ID"),
        isi: isi
      });
      simpanArsipLokal();

      if (window.MZEditorTools && typeof window.MZEditorTools.simpanKeDrive === "function") {
        window.MZEditorTools.simpanKeDrive("Arsip_Rujukan", judul, isi, "mzOcrArsipStatus").catch(function () {});
      } else {
        setStatus("mzOcrArsipStatus", "Tersimpan di tampilan lokal (bridge Google Drive belum aktif).");
      }
    },

    bacakanManual: function () {
      if (window.MZEditorTools && typeof window.MZEditorTools.bacaAudio === "function") {
        window.MZEditorTools.bacaAudio("mzManualIsi", { statusEl: "mzManualStatus" });
      } else {
        setStatus("mzManualStatus", "Utilitas audio (editor-tools.js) belum termuat.");
      }
    },

    simpanManualKeDrive: function () {
      var judul = (document.getElementById("mzManualJudul") && document.getElementById("mzManualJudul").value.trim()) || "Catatan_Musyawarah";
      var kategori = (document.getElementById("mzManualKategori") && document.getElementById("mzManualKategori").value) || "Bahtsul Masail";
      var isi = (document.getElementById("mzManualIsi") && document.getElementById("mzManualIsi").value) || "";
      if (!String(isi).trim()) {
        setStatus("mzManualStatus", "Isi keputusan atau catatan masih kosong.");
        return;
      }

      state.daftarArsip.unshift({
        id: "arsip-manual-" + Date.now(),
        judul: judul,
        kategori: kategori,
        sumber: "Google Drive",
        waktu: new Date().toLocaleString("id-ID"),
        isi: isi
      });
      simpanArsipLokal();

      if (window.MZEditorTools && typeof window.MZEditorTools.simpanKeDrive === "function") {
        window.MZEditorTools.simpanKeDrive("Arsip_Rujukan", judul, isi, "mzManualStatus").catch(function () {});
      } else {
        setStatus("mzManualStatus", "Tersimpan di tampilan lokal (bridge Google Drive belum aktif).");
      }
    }
  };

  /* -------------------------------------------------------------------------
     PENDAFTARAN MODUL KE SANTRI AI
     ------------------------------------------------------------------------- */
  window.MZAI_MODULES.arsip = function (content) {
    if (!content) return;
    muatArsipLokal();
    content.innerHTML = `
      <div class="bahtsul-header">
        <h2>ARSIP MUSYAWARAH</h2>
        <p>Dokumentasi Keputusan Bahtsul Masail, Rujukan Foto Kitab (AI OCR), dan Penyimpanan Google Drive.</p>
        <div class="line"></div>
      </div>
      <div id="mzArsipContainer"></div>
    `;
    renderHalamanArsip();
  };
})();
  </script>

  <script>
    (function () {
      var src = document.getElementById("arsipSource").textContent.trim();
      document.getElementById("codePreview").textContent = src;
    })();

    function salinKodeArsip() {
      var src = document.getElementById("arsipSource").textContent.trim();
      var toast = document.getElementById("copyToast");
      var ta = document.createElement("textarea");
      ta.value = src;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        toast.textContent = "✅ Berhasil Disalin! Seluruh kode arsip.js siap ditempel ke repositori GitHub santri-ai-maktabahzuhry.";
      } catch (e) {
        toast.textContent = "❌ Gagal menyalin: " + e.message;
      }
      toast.style.display = "block";
      document.body.removeChild(ta);
    }
  </script>
</body>
</html>
