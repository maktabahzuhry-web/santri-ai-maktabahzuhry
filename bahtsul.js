<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Santri AI — Modul 03: bahtsul.js</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      background: radial-gradient(circle at 20% 0%, #0d4032 0%, #061c16 55%, #020c09 100%);
      color: #f5f0e5;
      font-family: "Plus Jakarta Sans", sans-serif;
      padding: 20px 14px 40px;
    }
    .wrap {
      max-width: 980px;
      margin: 0 auto;
    }
    .header-card {
      background: rgba(5, 32, 25, 0.85);
      border: 1px solid rgba(228, 199, 134, 0.35);
      border-radius: 16px;
      padding: 22px 24px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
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
      letter-spacing: 1.5px;
    }
    .header-card p {
      margin: 0;
      color: #c5c0b3;
      font-size: 13px;
      line-height: 1.5;
    }
    .btn-copy {
      padding: 12px 20px;
      border-radius: 11px;
      border: 1px solid #f7df9b;
      background: linear-gradient(110deg, #f5dfa5, #c29b5b);
      color: #061c16;
      font-family: inherit;
      font-size: 13px;
      font-weight: 800;
      cursor: pointer;
      box-shadow: 0 4px 0 #765a31, 0 8px 18px rgba(0, 0, 0, 0.35);
      transition: transform 0.15s ease;
    }
    .btn-copy:active { transform: translateY(2px); }
    .status-toast {
      margin-top: 12px;
      padding: 10px 14px;
      border-radius: 10px;
      background: rgba(228, 199, 134, 0.12);
      border: 1px solid rgba(228, 199, 134, 0.28);
      color: #f5dfa5;
      font-size: 12.5px;
      display: none;
    }
    .code-shell {
      margin-top: 18px;
      border-radius: 14px;
      overflow: hidden;
      border: 1px solid rgba(228, 199, 134, 0.28);
      background: #04130f;
      box-shadow: 0 16px 38px rgba(0, 0, 0, 0.55);
    }
    .code-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px 16px;
      background: rgba(10, 52, 41, 0.9);
      border-bottom: 1px solid rgba(228, 199, 134, 0.22);
      font-size: 12px;
      color: #e4c786;
      font-weight: 700;
    }
    pre {
      margin: 0;
      padding: 16px;
      overflow-x: auto;
      font-family: "JetBrains Mono", monospace;
      font-size: 12.2px;
      line-height: 1.65;
      color: #e9f2ee;
      max-height: 68vh;
    }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="header-card">
      <div>
        <h1>MODUL 03 · BAHTSUL MASAIL (bahtsul.js)</h1>
        <p>File JavaScript utuh siap tempel ke repositori GitHub <strong>santri-ai-maktabahzuhry</strong>. Sudah dilengkapi Debat Antar AI, Moderator AI, Audio Multi-Suara Bergiliran, Simpan ke Google Drive, dan Fallback Simulasi.</p>
      </div>
      <button type="button" class="btn-copy" onclick="salinKodeBahtsul()">📋 Salin Seluruh Kode bahtsul.js</button>
    </div>

    <div id="copyToast" class="status-toast"></div>

    <div class="code-shell">
      <div class="code-bar">
        <span>📄 bahtsul.js</span>
        <span>window.MZAI_MODULES.bahtsul</span>
      </div>
      <pre id="codePreview"></pre>
    </div>
  </div>

  <!-- Kode asli bahtsul.js yang dapat langsung disalin ke GitHub -->
  <script id="bahtsulSource">
/* =========================================================================
   MODUL 03: BAHTSUL MASAIL (DEBAT ANTAR MESIN AI + MODERATOR + AUDIO)
   File: bahtsul.js
   Terintegrasi dengan window.MZEditorTools & 4 Tema (digital, jawa, arab, kreator)
   ========================================================================= */

window.MZAI_MODULES = window.MZAI_MODULES || {};

(function () {
  "use strict";

  // State penyimpanan hasil debat terakhir agar bisa diputar ulang & disimpan
  var state = {
    topikAktif: "",
    personaA: "syafii",
    personaB: "muqarim",
    turns: []
  };

  var CONTOH_KASUS = [
    {
      label: "Dropshipping Tanpa Stok",
      teks: "Bagaimana hukum transaksi dropshipping di marketplace ketika penjual belum memiliki barang secara fisik saat akad jual beli berlangsung dalam perspektif Fikih Syafi'i dan perbandingan mazhab?"
    },
    {
      label: "Zakat Penghasilan Digital",
      teks: "Apakah pendapatan kreator konten dan afiliasi digital wajib dizakati dengan qiyas zakat tijarah atau zakat mustafad?"
    },
    {
      label: "Shalat Menggunakan Smartwatch",
      teks: "Apa hukum melirik notifikasi pada smartwatch saat sedang shalat dan apakah gerakan tersebut membatalkan shalat?"
    }
  ];

  var DAFTAR_PERAN = [
    { value: "syafii", label: "Mazhab Syafi'i (Qoul Mu'tamad)" },
    { value: "muqarim", label: "Muqarin (Perbandingan Mazhab)" },
    { value: "ushul", label: "Ushul Fiqh & Qawa'id Fiqhiyyah" },
    { value: "maqashid", label: "Maqashid Syari'ah" },
    { value: "hanafi", label: "Mazhab Hanafi" },
    { value: "maliki", label: "Mazhab Maliki" },
    { value: "hanbali", label: "Mazhab Hanbali" }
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

  function labelPeran(val) {
    var item = DAFTAR_PERAN.find(function (p) { return p.value === val; });
    return item ? item.label : val;
  }

  function setStatus(pesan) {
    var el = document.getElementById("bahtsulStatus");
    if (el) el.textContent = pesan;
  }

  function renderOptionsPeran(selectedValue) {
    return DAFTAR_PERAN.map(function (p) {
      var sel = p.value === selectedValue ? " selected" : "";
      return '<option value="' + safeEscape(p.value) + '"' + sel + '>' + safeEscape(p.label) + '</option>';
    }).join("");
  }

  function buatSimulasiFallback(topic, personaA, personaB) {
    var namaA = labelPeran(personaA);
    var namaB = labelPeran(personaB);
    return [
      {
        peran: "moderator",
        speaker: "Moderator AI",
        ref: "Pembukaan Majelis",
        message: "Bismillahirrahmanirrahim. Selamat datang di Majelis Bahtsul Masail Santri AI - Maktabah Zuhry. Hari ini kita membahas permasalahan: \"" + safeEscape(topic) + "\". Kepada " + safeEscape(namaA) + " dipersilakan menyampaikan pandangan awal."
      },
      {
        peran: "agenA",
        speaker: "Agen A · " + namaA,
        ref: "Dalil & Kerangka Dasar",
        message: "Terima kasih Moderator. Dalam kaidah " + safeEscape(namaA) + ", kita meninjau rukun, syarat, dan kejelasan akad terlebih dahulu. ﴿يَا أَيُّهَا الَّذِينَ آمَنُوا أَوْفُوا بِالْعُقُودِ﴾. Setiap transaksi yang memenuhi kejelasan objek, kepemilikan atau izin syar'i, serta bebas dari gharar berlebih dapat dinilai sah sesuai skema yang tepat seperti akad salam atau wakalah."
      },
      {
        peran: "agenB",
        speaker: "Agen B · " + namaB,
        ref: "Tanggapan & Komparasi",
        message: "Menanggapi pemaparan Agen A, dari sudut pandang " + safeEscape(namaB) + " perlu kita cermati aspek kemaslahatan dan praktik riil di masyarakat modern. Selama tidak melanggar nash qath'i, tidak mengandung riba, dan ada mekanisme perlindungan hak kedua belah pihak, akad tersebut dapat diformulasikan sebagai jalan keluar yang aman dan adil."
      },
      {
        peran: "moderator",
        speaker: "Moderator AI",
        ref: "Kesimpulan Sementara",
        message: "Terima kasih kepada kedua agen AI. Kesimpulan sementara majelis: masalah ini membutuhkan ketelitian dalam akad serta kepatuhan pada syarat syar'i. Silakan gunakan tombol Simpan ke Google Drive atau Putar Debat Audio untuk kajian lanjutan. Wallahu a'lam bish-shawab."
      }
    ];
  }

  function renderHasilDebat() {
    var wadah = document.getElementById("bahtsulResult");
    if (!wadah) return;

    if (!Array.isArray(state.turns) || state.turns.length === 0) {
      wadah.innerHTML = "";
      return;
    }

    wadah.innerHTML = state.turns.map(function (t, idx) {
      var peran = t.peran || (idx === 0 ? "moderator" : (idx % 2 === 1 ? "agenA" : "agenB"));
      var speaker = t.speaker || (peran === "moderator" ? "Moderator AI" : "Agen AI");
      var ref = t.ref || peran;
      return `
        <div class="agent-card" style="margin-top:14px;text-align:left;align-items:flex-start;">
          <strong style="text-align:left;">${safeEscape(speaker)} <span style="opacity:0.8;font-weight:500;">· ${safeEscape(ref)}</span></strong>
          <div class="markdown-output" dir="auto" style="margin-top:8px;width:100%;line-height:1.85;">${t.message || ""}</div>
          <button type="button" class="back-button" style="margin-top:12px;padding:9px 14px;font-size:12px;"
            onclick="window.MZAI_BAHTSUL.bacakanTurn(${idx})">
            🔊 Bacakan (${safeEscape(peran)})
          </button>
        </div>
      `;
    }).join("");
  }

  function gabungkanTeksDebat() {
    if (!state.turns || state.turns.length === 0) return "";
    var header = "TOPIK BAHTSUL MASAIL:\n" + state.topikAktif + "\n\n";
    var isi = state.turns.map(function (t) {
      var bersih = String(t.message || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      return "[" + (t.speaker || "AI") + " - " + (t.ref || "") + "]\n" + bersih;
    }).join("\n\n---\n\n");
    return header + isi;
  }

  function salinClipboard(teks) {
    if (!teks) {
      setStatus("Belum ada hasil debat untuk disalin.");
      return;
    }
    var ta = document.createElement("textarea");
    ta.value = teks;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      setStatus("Seluruh teks debat berhasil disalin ke clipboard.");
    } catch (e) {
      setStatus("Gagal menyalin teks: " + e.message);
    }
    document.body.removeChild(ta);
  }

  /* -------------------------------------------------------------------------
     API PUBLIC MODUL BAHTSUL MASAIL
     ------------------------------------------------------------------------- */
  window.MZAI_BAHTSUL = {
    isiContoh: function (idx) {
      var kasus = CONTOH_KASUS[idx];
      var input = document.getElementById("bahtsulTopic");
      if (kasus && input) {
        input.value = kasus.teks;
        setStatus("Contoh kasus dimuat: " + kasus.label);
      }
    },

    mulaiDebat: async function () {
      var topicEl = document.getElementById("bahtsulTopic");
      var pAEl = document.getElementById("bahtsulPersonaA");
      var pBEl = document.getElementById("bahtsulPersonaB");

      var topic = (topicEl && topicEl.value ? topicEl.value : "").trim();
      var personaA = (pAEl && pAEl.value) || "syafii";
      var personaB = (pBEl && pBEl.value) || "muqarim";

      if (!topic) {
        setStatus("Silakan masukkan topik atau permasalahan Bahtsul Masail terlebih dahulu.");
        return;
      }

      state.topikAktif = topic;
      state.personaA = personaA;
      state.personaB = personaB;
      state.turns = [];
      renderHasilDebat();
      setStatus("Moderator AI sedang membuka majelis dan menghubungi mesin AI...");

      try {
        if (!window.MZEditorTools || typeof window.MZEditorTools.debatAI !== "function") {
          throw new Error("MZEditorTools.debatAI belum tersedia");
        }
        var data = await window.MZEditorTools.debatAI(topic, personaA, personaB);
        if (data && Array.isArray(data.turns) && data.turns.length > 0) {
          state.turns = data.turns;
          renderHasilDebat();
          setStatus("Debat selesai (" + state.turns.length + " giliran). Klik 'Putar Debat Audio Bergiliran' untuk mendengarkan.");
        } else {
          throw new Error("Respons Worker kosong");
        }
      } catch (err) {
        state.turns = buatSimulasiFallback(topic, personaA, personaB);
        renderHasilDebat();
        setStatus("Server AI offline/tidak merespons (" + err.message + "). Menampilkan simulasi debat agar fitur Audio Multi-Suara tetap dapat diuji.");
      }
    },

    bacakanTurn: function (idx) {
      var turn = state.turns[idx];
      if (!turn) return;
      var peran = turn.peran || (idx === 0 ? "moderator" : (idx % 2 === 1 ? "agenA" : "agenB"));
      var bersih = String(turn.message || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      if (window.MZEditorTools && typeof window.MZEditorTools.bacaAudio === "function") {
        window.MZEditorTools.bacaAudio(bersih, { peran: peran, statusEl: "bahtsulStatus" });
      } else {
        setStatus("Utilitas audio (editor-tools.js) belum termuat.");
      }
    },

    putarSemuaAudio: function () {
      if (!state.turns || state.turns.length === 0) {
        setStatus("Belum ada hasil debat. Klik 'Mulai Debat AI' terlebih dahulu.");
        return;
      }
      if (window.MZEditorTools && typeof window.MZEditorTools.putarDebatAudio === "function") {
        window.MZEditorTools.putarDebatAudio(state.turns, "bahtsulStatus");
      } else {
        setStatus("Utilitas putarDebatAudio (editor-tools.js) belum termuat.");
      }
    },

    stopAudio: function () {
      if (window.MZEditorTools && typeof window.MZEditorTools.stopAudio === "function") {
        window.MZEditorTools.stopAudio("bahtsulStatus");
      }
    },

    simpanDrive: function () {
      var teks = gabungkanTeksDebat();
      if (!teks) {
        setStatus("Belum ada hasil debat untuk disimpan ke Google Drive.");
        return;
      }
      var judul = (state.topikAktif || "Bahtsul_Masail").slice(0, 45);
      if (window.MZEditorTools && typeof window.MZEditorTools.simpanKeDrive === "function") {
        window.MZEditorTools.simpanKeDrive("Bahtsul_Masail", judul, teks, "bahtsulStatus").catch(function () {});
      } else {
        setStatus("Fungsi simpanKeDrive (editor-tools.js) belum termuat.");
      }
    },

    salinSemua: function () {
      salinClipboard(gabungkanTeksDebat());
    }
  };

  /* -------------------------------------------------------------------------
     PENDAFTARAN MODUL KE SANTRI AI
     ------------------------------------------------------------------------- */
  window.MZAI_MODULES.bahtsul = function (content) {
    if (!content) return;

    var tombolContoh = CONTOH_KASUS.map(function (k, i) {
      return '<button type="button" class="back-button" style="padding:7px 12px;font-size:11.5px;margin:4px 4px 0 0;" onclick="window.MZAI_BAHTSUL.isiContoh(' + i + ')">' + safeEscape(k.label) + '</button>';
    }).join("");

    content.innerHTML = `
      <div class="bahtsul-header">
        <h2>BAHTSUL MASAIL</h2>
        <p>Forum Diskusi Intensif &amp; Debat Antar Mesin AI dengan Moderator AI</p>
        <div class="line"></div>
      </div>

      <div class="question-box">
        <label for="bahtsulTopic">MASALAH / TOPIK BAHTSUL MASAIL</label>
        <textarea id="bahtsulTopic" placeholder="Tuliskan pertanyaan fikih atau waqi'ah yang akan dimusyawarahkan..."></textarea>
        <div style="margin-top:8px;">
          <small style="opacity:0.85;display:block;margin-bottom:4px;">Contoh Kasus Cepat:</small>
          ${tombolContoh}
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:12px;margin-top:16px;">
          <div>
            <label for="bahtsulPersonaA">PERAN AGEN A (PEMBICARA 1)</label>
            <select id="bahtsulPersonaA" style="width:100%;padding:12px;border-radius:10px;background:rgba(0,0,0,0.3);color:inherit;border:1px solid rgba(228,199,134,0.4);">
              ${renderOptionsPeran(state.personaA)}
            </select>
          </div>
          <div>
            <label for="bahtsulPersonaB">PERAN AGEN B (PEMBICARA 2)</label>
            <select id="bahtsulPersonaB" style="width:100%;padding:12px;border-radius:10px;background:rgba(0,0,0,0.3);color:inherit;border:1px solid rgba(228,199,134,0.4);">
              ${renderOptionsPeran(state.personaB)}
            </select>
          </div>
        </div>

        <button type="button" class="start-button" style="margin-top:16px;" onclick="window.MZAI_BAHTSUL.mulaiDebat()">
          ⚖️ MULAI DEBAT AI (MODERATOR + AGEN)
        </button>

        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(150px, 1fr));gap:8px;margin-top:10px;">
          <button type="button" class="back-button" style="padding:11px 8px;font-size:12px;" onclick="window.MZAI_BAHTSUL.putarSemuaAudio()">
            🔊 Putar Debat Audio
          </button>
          <button type="button" class="back-button" style="padding:11px 8px;font-size:12px;" onclick="window.MZAI_BAHTSUL.stopAudio()">
            ⏹ Hentikan Audio
          </button>
          <button type="button" class="back-button" style="padding:11px 8px;font-size:12px;" onclick="window.MZAI_BAHTSUL.simpanDrive()">
            💾 Simpan Drive
          </button>
          <button type="button" class="back-button" style="padding:11px 8px;font-size:12px;" onclick="window.MZAI_BAHTSUL.salinSemua()">
            📋 Salin Debat
          </button>
        </div>

        <div id="bahtsulStatus" class="discussion-status">
          Siap memulai majelis Bahtsul Masail. Masukkan topik lalu klik "MULAI DEBAT AI".
        </div>
      </div>

      <div id="bahtsulResult"></div>
    `;

    renderHasilDebat();
  };
})();
  </script>

  <script>
    (function () {
      var src = document.getElementById("bahtsulSource").textContent.trim();
      document.getElementById("codePreview").textContent = src;
    })();

    function salinKodeBahtsul() {
      var src = document.getElementById("bahtsulSource").textContent.trim();
      var toast = document.getElementById("copyToast");
      var ta = document.createElement("textarea");
      ta.value = src;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        toast.textContent = "✅ Seluruh kode bahtsul.js berhasil disalin! Silakan tempel ke file bahtsul.js di GitHub Anda.";
      } catch (e) {
        toast.textContent = "❌ Gagal menyalin: " + e.message;
      }
      toast.style.display = "block";
      document.body.removeChild(ta);
    }
  </script>
</body>
</html>
