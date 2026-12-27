/* =========================================================================
   MODUL 01: MAKTABAH (DAFTAR KITAB, READER RTL, AI OCR FOTO, EKSTRAK PDF)
   File: maktabah.js
   Terintegrasi dengan window.MZEditorTools & 4 Tema (digital, jawa, arab, kreator)
   ========================================================================= */

window.MZAI_MODULES = window.MZAI_MODULES || {};

(function () {
  "use strict";

  // State internal modul Maktabah
  var state = {
    tabAktif: "daftar",
    fontSizeArab: 22,
    daftarKitab: [
      {
        id: "fathul-qorib",
        judul: "Fathul Qarib Al-Mujib",
        penulis: "Imam Muhammad bin Qasim Al-Ghazi",
        kategori: "Fiqih Syafi'i",
        teksArab: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ. الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ. كِتَابُ أَحْكَامِ الطَّهَارَةِ: الْمِيَاهُ الَّتِي يَجُوزُ بِهَا التَّطْهِيرُ سَبْعُ مِيَاهٍ: مَاءُ السَّمَاءِ، وَمَاءُ الْبَحْرِ، وَمَاءُ النَّهْرِ، وَمَاءُ الْبِئْرِ، وَمَاءُ الْعَيْنِ، وَمَاءُ الثَّلْجِ، وَمَاءُ الْبَرَدِ."
      },
      {
        id: "safinatun-najah",
        judul: "Safinatun Najah",
        penulis: "Syaikh Salim bin Sumair Al-Hadrami",
        kategori: "Fiqih Dasar",
        teksArab: "فَصْلٌ: أَرْكَانُ الْإِسْلَامِ خَمْسَةٌ: شَهَادَةُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامُ الصَّلَاةِ، وَإِيتَاءُ الزَّكَاةِ، وَصَوْمُ رَمَضَانَ، وَحَجُّ الْبَيْتِ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا."
      },
      {
        id: "taqrib-ibnu-hajar",
        judul: "Al-Muqaddimah Al-Hadramiyyah",
        penulis: "Imam Abdullah Bafadhal Al-Hadrami",
        kategori: "Fiqih Syafi'i",
        teksArab: "فَصْلٌ فِي فُرُوضِ الْوُضُوءِ: فُرُوضُ الْوُضُوءِ سِتَّةٌ: الْأَوَّلُ النِّيَّةُ، الثَّانِي غَسْلُ الْوَجْهِ، الثَّالِثُ غَسْلُ الْيَدَيْنِ مَعَ الْمِرْفَقَيْنِ، الرَّابِعُ مَسْحُ شَيْءٍ مِنَ الرَّأْسِ، الْخَامِسُ غَسْلُ الرِّجْلَيْنِ مَعَ الْكَعْبَيْنِ، السَّادِسُ التَّرْتِيبُ."
      },
      {
        id: "jurumiyah",
        judul: "Matan Al-Ajurrumiyyah",
        penulis: "Imam Ibnu Ajurrum",
        kategori: "Nahwu & Shorof",
        teksArab: "الْكَلَامُ هُوَ اللَّفْظُ الْمُرَكَّبُ الْمُفِيدُ بِالْوَضْعِ. وَأَقْسَامُهُ ثَلَاثَةٌ: اسْمٌ، وَفِعْلٌ، وَحَرْفٌ جَاءَ لِمَعْنًى."
      }
    ],
    kitabAktif: null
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

  function setStatus(id, pesan) {
    var el = document.getElementById(id);
    if (el) el.textContent = pesan;
  }

  function salinKeClipboard(targetId, statusId) {
    var el = document.getElementById(targetId);
    if (!el) return;
    var teks = ("value" in el ? el.value : el.innerText) || "";
    if (!String(teks).trim()) {
      setStatus(statusId, "Belum ada teks untuk disalin.");
      return;
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(teks).then(function () {
          setStatus(statusId, "Teks berhasil disalin ke clipboard.");
        }).catch(function () {
          fallbackCopy(teks, statusId);
        });
      } else {
        fallbackCopy(teks, statusId);
      }
    } catch (e) {
      fallbackCopy(teks, statusId);
    }
  }

  function fallbackCopy(teks, statusId) {
    var ta = document.createElement("textarea");
    ta.value = teks;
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
     1. RENDER TAB: DAFTAR & BACA KITAB
     ------------------------------------------------------------------------- */
  function renderTabDaftar() {
    if (state.kitabAktif) {
      return renderReaderKitab(state.kitabAktif);
    }
    return `
      <div class="question-box" style="margin-top:14px;">
        <label for="mzCariKitabInput">🔎 CARI KOLEKSI KITAB</label>
        <input type="text" id="mzCariKitabInput" placeholder="Ketik judul kitab, pengarang, atau kategori..." oninput="window.MZAI_MAKTABAH.filterKitab(this.value)">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px;">
          <button type="button" class="start-button" onclick="window.MZAI_MAKTABAH.muatDariServer()">↻ Muat Database Server</button>
          <button type="button" class="back-button" style="margin-top:12px;" onclick="window.MZAI_MAKTABAH.gantiTab('ocr')">📷 Tambah via Foto OCR</button>
        </div>
        <div id="mzDaftarStatus" class="discussion-status" style="margin-top:12px;">
          Menampilkan ${state.daftarKitab.length} kitab. Klik salah satu kartu untuk membaca.
        </div>
      </div>

      <div id="mzDaftarKitabGrid" class="agent-grid" style="margin-top:16px;">
        ${renderKartuKitab(state.daftarKitab)}
      </div>
    `;
  }

  function renderKartuKitab(list) {
    if (!Array.isArray(list) || list.length === 0) {
      return `<div class="question-box" style="grid-column:1 / -1;text-align:center;">
        <p style="margin:0;">Kitab tidak ditemukan.</p>
      </div>`;
    }
    return list.map(function (k) {
      return `
        <div class="agent-card" role="button" tabindex="0" onclick="window.MZAI_MAKTABAH.bukaKitab('${safeEscape(k.id)}')">
          <strong>${safeEscape(k.judul)}</strong>
          <p style="margin-top:6px;">${safeEscape(k.penulis || "Pengarang tidak diketahui")}</p>
          <p style="margin-top:4px;opacity:0.85;font-size:11px;">📂 ${safeEscape(k.kategori || "Umum")}</p>
        </div>
      `;
    }).join("");
  }

  function renderReaderKitab(kitab) {
    var htmlAnalisis = typeof window.tombolAnalisis === "function" ? window.tombolAnalisis() : "";
    return `
      <div class="question-box" style="margin-top:14px;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
          <button type="button" class="back-button" onclick="window.MZAI_MAKTABAH.tutupKitab()">← Daftar Kitab</button>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="back-button" style="padding:8px 12px;" onclick="window.MZAI_MAKTABAH.ubahUkuranFont(-2)">A−</button>
            <span id="mzUkuranFontLabel" style="font-size:12px;font-weight:700;">${state.fontSizeArab}px</span>
            <button type="button" class="back-button" style="padding:8px 12px;" onclick="window.MZAI_MAKTABAH.ubahUkuranFont(2)">A+</button>
          </div>
        </div>

        <h3 style="margin:6px 0 4px;">${safeEscape(kitab.judul)}</h3>
        <p style="margin:0 0 12px;opacity:0.85;font-size:12px;">
          ${safeEscape(kitab.penulis || "")} · ${safeEscape(kitab.kategori || "")}
        </p>

        <div id="mzReaderTeksArab" dir="rtl" class="markdown-output" style="font-family:'Amiri','Traditional Arabic',serif !important;font-size:${state.fontSizeArab}px !important;line-height:2.2 !important;padding:18px;border-radius:12px;background:rgba(0,0,0,0.22);border:1px solid rgba(228,199,134,0.28);text-align:right;user-select:text;">
          ${safeEscape(kitab.teksArab || "Belum ada isi teks kitab.")}
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px;">
          <button type="button" class="start-button" onclick="window.MZAI_MAKTABAH.bacakanKitab()">🔊 Bacakan Audio</button>
          <button type="button" class="back-button" style="margin-top:12px;" onclick="window.MZAI_MAKTABAH.stopAudioKitab()">⏹ Stop Audio</button>
        </div>

        <div id="mzReaderStatus" class="discussion-status" style="margin-top:12px;">
          Blok kata atau kalimat Arab di atas, lalu pilih tombol analisis di bawah.
        </div>

        ${htmlAnalisis}
        <div id="hasilAnalisisKitab"></div>
      </div>
    `;
  }

  /* -------------------------------------------------------------------------
     2. RENDER TAB: INPUT FOTO KITAB (KAMERA / AI OCR -> TEKS EDITABLE -> DRIVE)
     ------------------------------------------------------------------------- */
  function renderTabOcr() {
    return `
      <div class="question-box" style="margin-top:14px;">
        <label for="mzOcrKitabFile">📷 INPUT FOTO HALAMAN KITAB (KAMERA / AI OCR → TEKS EDITABLE)</label>
        <p style="font-size:12px;margin:0 0 12px;opacity:0.9;">
          Gunakan kamera atau pilih foto halaman kitab untuk mengubah teks Arab/Latin menjadi teks yang bisa diedit dan langsung disimpan ke Google Drive.
        </p>

        <input type="file" id="mzOcrKitabFile" accept="image/*" capture="environment" style="width:100%;padding:10px;color:inherit;margin-bottom:10px;">

        <label for="mzOcrKitabLang">BAHASA DOKUMEN / KITAB</label>
        <select id="mzOcrKitabLang" style="width:100%;padding:12px;border-radius:10px;background:rgba(0,0,0,0.3);color:inherit;border:1px solid rgba(228,199,134,0.4);margin-bottom:6px;">
          <option value="ara+ind" selected>Arab + Indonesia (ara+ind)</option>
          <option value="ara">Khusus Bahasa Arab (ara)</option>
          <option value="ind+eng">Indonesia + Inggris (ind+eng)</option>
        </select>

        <button type="button" class="start-button" onclick="window.MZAI_MAKTABAH.prosesOcrKitab()">
          🔍 Baca Teks dari Foto Kitab
        </button>

        <div id="mzOcrKitabStatus" class="discussion-status">Siap membaca foto halaman kitab.</div>

        <label for="mzOcrKitabJudul" style="margin-top:14px;">JUDUL KITAB &amp; BAB</label>
        <input type="text" id="mzOcrKitabJudul" placeholder="Contoh: Fathul Qarib - Bab Thaharah Hal 12">

        <label for="mzOcrKitabOutput" style="margin-top:14px;">HASIL TEKS KITAB (BISA DIEDIT)</label>
        <textarea id="mzOcrKitabOutput" dir="auto" placeholder="Hasil ekstraksi teks dari foto kitab akan muncul di sini dan siap Anda koreksi..." style="min-height:210px;font-family:'Amiri','Plus Jakarta Sans',serif;font-size:17px;line-height:1.9;"></textarea>

        <div style="display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:10px;margin-top:12px;">
          <button type="button" class="back-button" style="padding:12px 8px;" onclick="window.MZAI_MAKTABAH.bacakanOcr()">🔊 Bacakan</button>
          <button type="button" class="back-button" style="padding:12px 8px;" onclick="window.MZAI_MAKTABAH.salinOcr()">📋 Salin Teks</button>
          <button type="button" class="start-button" style="margin-top:0;padding:12px 8px;" onclick="window.MZAI_MAKTABAH.simpanOcrKeDrive()">💾 Simpan Drive</button>
        </div>
      </div>
    `;
  }

  /* -------------------------------------------------------------------------
     3. RENDER TAB: EKSTRAK PDF KE TEKS KITAB -> GOOGLE DRIVE
     ------------------------------------------------------------------------- */
  function renderTabPdf() {
    return `
      <div class="question-box" style="margin-top:14px;">
        <label for="mzPdfKitabFile">📄 EKSTRAK FILE PDF KITAB KE TEKS</label>
        <p style="font-size:12px;margin:0 0 12px;opacity:0.9;">
          Pilih file PDF kitab atau makalah untuk diekstrak menjadi teks yang bisa diedit, dibacakan, dan disimpan ke Google Drive.
        </p>

        <input type="file" id="mzPdfKitabFile" accept="application/pdf" style="width:100%;padding:10px;color:inherit;">

        <button type="button" class="start-button" onclick="window.MZAI_MAKTABAH.prosesPdfKitab()">
          📄 Konversi PDF ke Teks Kitab
        </button>

        <div id="mzPdfKitabStatus" class="discussion-status">Belum ada file PDF dipilih.</div>

        <label for="mzPdfKitabJudul" style="margin-top:14px;">JUDUL KITAB / DOKUMEN PDF</label>
        <input type="text" id="mzPdfKitabJudul" placeholder="Contoh: Kitab Fathul Muin - Bagian 1">

        <label for="mzPdfKitabOutput" style="margin-top:14px;">HASIL TEKS PDF (BISA DIEDIT)</label>
        <textarea id="mzPdfKitabOutput" dir="auto" placeholder="Hasil ekstraksi PDF akan muncul di sini..." style="min-height:220px;line-height:1.8;"></textarea>

        <div style="display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:10px;margin-top:12px;">
          <button type="button" class="back-button" style="padding:12px 8px;" onclick="window.MZAI_MAKTABAH.bacakanPdf()">🔊 Bacakan</button>
          <button type="button" class="back-button" style="padding:12px 8px;" onclick="window.MZAI_MAKTABAH.salinPdf()">📋 Salin Teks</button>
          <button type="button" class="start-button" style="margin-top:0;padding:12px 8px;" onclick="window.MZAI_MAKTABAH.simpanPdfKeDrive()">💾 Simpan Drive</button>
        </div>
      </div>
    `;
  }

  /* -------------------------------------------------------------------------
     RENDER UTAMA MODUL 01: MAKTABAH
     ------------------------------------------------------------------------- */
  function renderHalamanMaktabah() {
    var container = document.getElementById("mzMaktabahContainer");
    if (!container) return;

    var tabHtml = `
      <div style="display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:8px;margin-bottom:16px;">
        <button type="button" class="${state.tabAktif === "daftar" ? "start-button" : "back-button"}" style="margin-top:0;padding:12px 6px;font-size:12px;" onclick="window.MZAI_MAKTABAH.gantiTab('daftar')">
          📚 Daftar &amp; Baca
        </button>
        <button type="button" class="${state.tabAktif === "ocr" ? "start-button" : "back-button"}" style="margin-top:0;padding:12px 6px;font-size:12px;" onclick="window.MZAI_MAKTABAH.gantiTab('ocr')">
          📷 Foto / OCR
        </button>
        <button type="button" class="${state.tabAktif === "pdf" ? "start-button" : "back-button"}" style="margin-top:0;padding:12px 6px;font-size:12px;" onclick="window.MZAI_MAKTABAH.gantiTab('pdf')">
          📄 PDF ke Teks
        </button>
      </div>
    `;

    var isiTab = "";
    if (state.tabAktif === "ocr") {
      isiTab = renderTabOcr();
    } else if (state.tabAktif === "pdf") {
      isiTab = renderTabPdf();
    } else {
      isiTab = renderTabDaftar();
    }

    container.innerHTML = tabHtml + isiTab;
  }

  /* -------------------------------------------------------------------------
     API PUBLIC MODUL MAKTABAH
     ------------------------------------------------------------------------- */
  window.MZAI_MAKTABAH = {
    gantiTab: function (namaTab) {
      state.tabAktif = namaTab;
      if (namaTab !== "daftar") state.kitabAktif = null;
      renderHalamanMaktabah();
    },

    filterKitab: function (kataKunci) {
      var q = String(kataKunci || "").toLowerCase().trim();
      var hasil = state.daftarKitab.filter(function (k) {
        return (k.judul || "").toLowerCase().indexOf(q) !== -1 ||
               (k.penulis || "").toLowerCase().indexOf(q) !== -1 ||
               (k.kategori || "").toLowerCase().indexOf(q) !== -1;
      });
      var grid = document.getElementById("mzDaftarKitabGrid");
      if (grid) grid.innerHTML = renderKartuKitab(hasil);
      setStatus("mzDaftarStatus", "Ditemukan " + hasil.length + " kitab.");
    },

    muatDariServer: function () {
      setStatus("mzDaftarStatus", "Menghubungkan ke database server...");
      if (window.google && google.script && google.script.run && typeof google.script.run.ambilDaftarKitab === "function") {
        google.script.run
          .withSuccessHandler(function (res) {
            if (Array.isArray(res) && res.length > 0) {
              state.daftarKitab = res;
              renderHalamanMaktabah();
              setStatus("mzDaftarStatus", "Berhasil memuat " + res.length + " kitab dari Google Drive / Server.");
            } else {
              setStatus("mzDaftarStatus", "Database server kosong, menampilkan koleksi bawaan.");
            }
          })
          .withFailureHandler(function (err) {
            setStatus("mzDaftarStatus", "Gagal memuat dari server: " + err.message);
          })
          .ambilDaftarKitab();
      } else {
        setStatus("mzDaftarStatus", "Mode static preview aktif. Menampilkan " + state.daftarKitab.length + " koleksi bawaan.");
      }
    },

    bukaKitab: function (idKitab) {
      var ditemukan = state.daftarKitab.find(function (k) { return String(k.id) === String(idKitab); });
      if (!ditemukan) return;
      state.kitabAktif = ditemukan;
      renderHalamanMaktabah();
    },

    tutupKitab: function () {
      if (window.MZEditorTools && typeof window.MZEditorTools.stopAudio === "function") {
        window.MZEditorTools.stopAudio();
      }
      state.kitabAktif = null;
      renderHalamanMaktabah();
    },

    ubahUkuranFont: function (delta) {
      state.fontSizeArab = Math.max(16, Math.min(40, state.fontSizeArab + delta));
      var reader = document.getElementById("mzReaderTeksArab");
      var label = document.getElementById("mzUkuranFontLabel");
      if (reader) reader.style.setProperty("font-size", state.fontSizeArab + "px", "important");
      if (label) label.textContent = state.fontSizeArab + "px";
    },

    bacakanKitab: function () {
      if (!window.MZEditorTools || typeof window.MZEditorTools.bacaAudio !== "function") {
        setStatus("mzReaderStatus", "Utilitas audio (editor-tools.js) belum termuat.");
        return;
      }
      window.MZEditorTools.bacaAudio("mzReaderTeksArab", {
        lang: "ar-SA",
        statusEl: "mzReaderStatus"
      });
    },

    stopAudioKitab: function () {
      if (window.MZEditorTools && typeof window.MZEditorTools.stopAudio === "function") {
        window.MZEditorTools.stopAudio("mzReaderStatus");
      }
    },

    prosesOcrKitab: function () {
      var file = document.getElementById("mzOcrKitabFile") && document.getElementById("mzOcrKitabFile").files[0];
      var lang = (document.getElementById("mzOcrKitabLang") && document.getElementById("mzOcrKitabLang").value) || "ara+ind";
      if (!window.MZEditorTools || typeof window.MZEditorTools.ocrKeTarget !== "function") {
        setStatus("mzOcrKitabStatus", "Utilitas OCR (editor-tools.js) belum termuat.");
        return;
      }
      window.MZEditorTools.ocrKeTarget(file, "mzOcrKitabOutput", {
        lang: lang,
        statusEl: "mzOcrKitabStatus"
      });
    },

    bacakanOcr: function () {
      if (!window.MZEditorTools) return;
      window.MZEditorTools.bacaAudio("mzOcrKitabOutput", { statusEl: "mzOcrKitabStatus" });
    },

    salinOcr: function () {
      salinKeClipboard("mzOcrKitabOutput", "mzOcrKitabStatus");
    },

    simpanOcrKeDrive: function () {
      var judul = (document.getElementById("mzOcrKitabJudul") && document.getElementById("mzOcrKitabJudul").value.trim()) || "Kitab_OCR_Baru";
      var isi = (document.getElementById("mzOcrKitabOutput") && document.getElementById("mzOcrKitabOutput").value) || "";
      if (!window.MZEditorTools || typeof window.MZEditorTools.simpanKeDrive !== "function") {
        setStatus("mzOcrKitabStatus", "Fungsi simpanKeDrive (editor-tools.js) belum termuat.");
        return;
      }
      window.MZEditorTools.simpanKeDrive("Maktabah", judul, isi, "mzOcrKitabStatus").catch(function () {
        // Error sudah ditampilkan pada mzOcrKitabStatus
      });
    },

    prosesPdfKitab: function () {
      var file = document.getElementById("mzPdfKitabFile") && document.getElementById("mzPdfKitabFile").files[0];
      if (!window.MZEditorTools || typeof window.MZEditorTools.pdfKeTarget !== "function") {
        setStatus("mzPdfKitabStatus", "Utilitas PDF (editor-tools.js) belum termuat.");
        return;
      }
      window.MZEditorTools.pdfKeTarget(file, "mzPdfKitabOutput", {
        statusEl: "mzPdfKitabStatus"
      });
    },

    bacakanPdf: function () {
      if (!window.MZEditorTools) return;
      window.MZEditorTools.bacaAudio("mzPdfKitabOutput", { statusEl: "mzPdfKitabStatus" });
    },

    salinPdf: function () {
      salinKeClipboard("mzPdfKitabOutput", "mzPdfKitabStatus");
    },

    simpanPdfKeDrive: function () {
      var judul = (document.getElementById("mzPdfKitabJudul") && document.getElementById("mzPdfKitabJudul").value.trim()) || "Kitab_PDF_Baru";
      var isi = (document.getElementById("mzPdfKitabOutput") && document.getElementById("mzPdfKitabOutput").value) || "";
      if (!window.MZEditorTools || typeof window.MZEditorTools.simpanKeDrive !== "function") {
        setStatus("mzPdfKitabStatus", "Fungsi simpanKeDrive (editor-tools.js) belum termuat.");
        return;
      }
      window.MZEditorTools.simpanKeDrive("Maktabah", judul, isi, "mzPdfKitabStatus").catch(function () {
        // Error sudah ditampilkan pada mzPdfKitabStatus
      });
    }
  };

  /* -------------------------------------------------------------------------
     PENDAFTARAN MODUL KE SANTRI AI
     ------------------------------------------------------------------------- */
  window.MZAI_MODULES.maktabah = function (content) {
    if (!content) return;
    content.innerHTML = `
      <div class="bahtsul-header">
        <h2>MAKTABAH</h2>
        <p>Perpustakaan Kitab Turats · Input Foto OCR AI · Ekstrak PDF ke Google Drive</p>
        <div class="line"></div>
      </div>
      <div id="mzMaktabahContainer"></div>
    `;
    renderHalamanMaktabah();
  };
})();
