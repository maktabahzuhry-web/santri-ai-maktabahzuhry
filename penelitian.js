<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Santri AI — Modul 04: penelitian.js</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      background:
        radial-gradient(circle at 15% 0%, rgba(56, 189, 248, 0.14), transparent 42%),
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
        <h1>MODUL 04 · ASISTEN PENELITIAN (penelitian.js)</h1>
        <p>Pratinjau penuh file <strong>penelitian.js</strong> bersih siap tempel ke repositori GitHub <strong>santri-ai-maktabahzuhry</strong>. Mencakup Input Manual, Import PDF ke Teks, Foto/Kamera OCR ke Teks, Pilihan Jenis Analisis Ilmiah, Analisis AI (Worker / Apps Script), Audio TTS, Salin, dan Simpan ke Google Drive.</p>
      </div>
      <button type="button" class="btn-copy" onclick="salinKodePenelitian()">📋 Salin Seluruh Kode penelitian.js</button>
    </div>

    <div id="copyToast" class="status-toast"></div>

    <div class="code-shell">
      <div class="code-bar">
        <span>📄 penelitian.js</span>
        <span class="badge">window.MZAI_MODULES.penelitian</span>
      </div>
      <pre><code id="codePreview"></code></pre>
    </div>
  </div>

  <!-- Sumber kode asli penelitian.js yang utuh dan bersih -->
  <script id="penelitianSource">
/* =========================================================================
   MODUL 04: ASISTEN PENELITIAN
   - Input Bahan Kajian (Manual, Import PDF -> Teks, Foto/Kamera OCR -> Teks)
   - Pilihan Jenis Analisis Ilmiah (Dalil & Fiqih, Ushul Fiqh, Komparasi, Artikel)
   - Analisis AI via Cloudflare Worker (/api/research) atau google.script.run
   - Audio TTS (Bacakan / Stop), Salin Hasil, Simpan ke Google Drive
   File: penelitian.js
   ========================================================================= */

window.MZAI_MODULES = window.MZAI_MODULES || {};

(function () {
  "use strict";

  var JENIS_ANALISIS = [
    { value: "dalil_fiqih", label: "Analisis Dalil & Fiqih" },
    { value: "ushul_qawaid", label: "Kajian Ushul Fiqh & Qawaid" },
    { value: "komparasi_mazhab", label: "Komparasi Mazhab" },
    { value: "kerangka_artikel", label: "Kerangka Artikel Ilmiah" }
  ];

  var state = {
    jenisAktif: "dalil_fiqih",
    judulAktif: "",
    hasilTeksMentah: ""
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

  function safeRenderMarkdown(teks) {
    if (typeof window.renderMarkdown === "function") {
      return window.renderMarkdown(teks);
    }
    return safeEscape(teks).replace(/\n/g, "<br>");
  }

  function setStatus(id, pesan) {
    var el = document.getElementById(id);
    if (el) el.textContent = pesan;
  }

  function salinClipboard(teks, statusId) {
    var isi = String(teks || "").trim();
    if (!isi) {
      setStatus(statusId, "Belum ada teks hasil penelitian untuk disalin.");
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
      setStatus(statusId, "Hasil penelitian berhasil disalin ke clipboard.");
    } catch (err) {
      setStatus(statusId, "Gagal menyalin teks: " + err.message);
    }
    document.body.removeChild(ta);
  }

  function labelJenis(val) {
    var item = JENIS_ANALISIS.find(function (j) { return j.value === val; });
    return item ? item.label : val;
  }

  function renderOptionsJenis() {
    return JENIS_ANALISIS.map(function (j) {
      var sel = j.value === state.jenisAktif ? " selected" : "";
      return '<option value="' + safeEscape(j.value) + '"' + sel + '>' + safeEscape(j.label) + '</option>';
    }).join("");
  }

  function tampilkanHasil(teks) {
    state.hasilTeksMentah = String(teks || "").trim();
    var wadah = document.getElementById("mzPenelitianResultBox");
    var isiEl = document.getElementById("mzPenelitianResultOutput");
    if (!wadah || !isiEl) return;
    if (!state.hasilTeksMentah) {
      wadah.style.display = "none";
      isiEl.innerHTML = "";
      return;
    }
    isiEl.innerHTML = safeRenderMarkdown(state.hasilTeksMentah);
    wadah.style.display = "block";
  }

  function buatFallbackAnalisis(judul, bahan, jenis) {
    var label = labelJenis(jenis);
    var ringkasanBahan = String(bahan || "").slice(0, 260);
    return (
      "## " + label + "\n\n" +
      "**Topik / Judul:** " + (judul || "Kajian Ilmiah Santri AI") + "\n\n" +
      "### 1. Identifikasi Masalah\n" +
      "Berdasarkan bahan kajian yang dimasukkan: \"" + ringkasanBahan + (bahan.length > 260 ? "..." : "") + "\".\n\n" +
      "### 2. Kerangka Analisis (" + label + ")\n" +
      "- **Landasan Nash:** Menelusuri ayat Al-Qur'an dan Hadits yang relevan dengan pokok permasalahan.\n" +
      "- **Kaidah & Ushul:** Menerapkan qawa'id fiqhiyyah serta pertimbangan kemaslahatan.\n" +
      "- **Pendapat Ulama / Mazhab:** Membandingkan ibarat mu'tamad dalam literatur turats.\n\n" +
      "### 3. Rekomendasi Lanjutan\n" +
      "Server AI sedang tidak terjangkau. Gunakan hasil kerangka ini sebagai catatan awal, lalu simpan ke Google Drive atau ulangi analisis ketika koneksi Worker / Apps Script sudah aktif."
    );
  }

  /* -------------------------------------------------------------------------
     API PUBLIC MODUL PENELITIAN
     ------------------------------------------------------------------------- */
  window.MZAI_PENELITIAN = {
    ubahJenis: function (val) {
      state.jenisAktif = val || "dalil_fiqih";
    },

    importPdf: function () {
      var input = document.getElementById("mzPenelitianPdfFile");
      var file = input && input.files ? input.files[0] : null;
      if (!file) {
        setStatus("mzPenelitianInputStatus", "Pilih file PDF terlebih dahulu.");
        return;
      }
      if (!window.MZEditorTools || typeof window.MZEditorTools.pdfKeTarget !== "function") {
        setStatus("mzPenelitianInputStatus", "Utilitas PDF (editor-tools.js) belum termuat.");
        return;
      }
      window.MZEditorTools.pdfKeTarget(file, "mzPenelitianBahan", {
        statusEl: "mzPenelitianInputStatus"
      });
    },

    importOcr: function () {
      var input = document.getElementById("mzPenelitianOcrFile");
      var file = input && input.files ? input.files[0] : null;
      if (!file) {
        setStatus("mzPenelitianInputStatus", "Ambil foto atau pilih gambar kitab terlebih dahulu.");
        return;
      }
      if (!window.MZEditorTools || typeof window.MZEditorTools.ocrKeTarget !== "function") {
        setStatus("mzPenelitianInputStatus", "Utilitas OCR (editor-tools.js) belum termuat.");
        return;
      }
      window.MZEditorTools.ocrKeTarget(file, "mzPenelitianBahan", {
        lang: "ara+ind",
        statusEl: "mzPenelitianInputStatus"
      });
    },

    mulaiAnalisis: async function () {
      var judulEl = document.getElementById("mzPenelitianJudul");
      var bahanEl = document.getElementById("mzPenelitianBahan");
      var jenisEl = document.getElementById("mzPenelitianJenis");

      var judul = (judulEl && judulEl.value ? judulEl.value : "").trim();
      var bahan = (bahanEl && bahanEl.value ? bahanEl.value : "").trim();
      var jenis = (jenisEl && jenisEl.value) || state.jenisAktif;

      if (!bahan) {
        setStatus("mzPenelitianStatus", "Masukkan bahan kajian, import PDF, atau foto OCR terlebih dahulu.");
        return;
      }

      state.judulAktif = judul || ("Penelitian_" + labelJenis(jenis));
      state.jenisAktif = jenis;
      setStatus("mzPenelitianStatus", "AI sedang melakukan " + labelJenis(jenis) + "...");

      var workerUrl = (window.APP_CONFIG && window.APP_CONFIG.WORKER_URL) ||
        "https://brankaz-mz.maktabahzuhry.workers.dev";

      try {
        var res = await fetch(workerUrl.replace(/\/+$/, "") + "/api/research", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: state.judulAktif,
            topic: bahan,
            mode: jenis
          })
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
        var data = await res.json();
        var hasil = (data && (data.result || data.hasil || data.answer || data.jawaban)) || "";
        if (!String(hasil).trim()) throw new Error("Respons AI kosong");
        tampilkanHasil(hasil);
        setStatus("mzPenelitianStatus", "Analisis AI selesai (" + labelJenis(jenis) + ").");
      } catch (workerErr) {
        // Fallback ke Google Apps Script jika tersedia
        if (window.google && google.script && google.script.run && typeof google.script.run.analisisPenelitian === "function") {
          setStatus("mzPenelitianStatus", "Worker tidak merespons, mencoba Google Apps Script...");
          google.script.run
            .withSuccessHandler(function (gasRes) {
              var teksGas = (gasRes && (gasRes.hasil || gasRes.jawaban)) || gasRes || "";
              tampilkanHasil(String(teksGas));
              setStatus("mzPenelitianStatus", "Analisis selesai via Google Apps Script.");
            })
            .withFailureHandler(function (gasErr) {
              tampilkanHasil(buatFallbackAnalisis(state.judulAktif, bahan, jenis));
              setStatus("mzPenelitianStatus", "Offline (" + gasErr.message + "). Menampilkan kerangka kajian sementara.");
            })
            .analisisPenelitian(state.judulAktif, bahan, jenis);
        } else {
          tampilkanHasil(buatFallbackAnalisis(state.judulAktif, bahan, jenis));
          setStatus("mzPenelitianStatus", "Server AI belum aktif (" + workerErr.message + "). Menampilkan kerangka kajian sementara.");
        }
      }
    },

    bacakanHasil: function () {
      if (!state.hasilTeksMentah) {
        setStatus("mzPenelitianStatus", "Belum ada hasil penelitian untuk dibacakan.");
        return;
      }
      if (!window.MZEditorTools || typeof window.MZEditorTools.bacaAudio !== "function") {
        setStatus("mzPenelitianStatus", "Utilitas audio (editor-tools.js) belum termuat.");
        return;
      }
      var bersih = state.hasilTeksMentah.replace(/[#*_`>]/g, " ");
      window.MZEditorTools.bacaAudio(bersih, { statusEl: "mzPenelitianStatus" });
    },

    stopAudio: function () {
      if (window.MZEditorTools && typeof window.MZEditorTools.stopAudio === "function") {
        window.MZEditorTools.stopAudio("mzPenelitianStatus");
      }
    },

    salinHasil: function () {
      salinClipboard(state.hasilTeksMentah, "mzPenelitianStatus");
    },

    simpanDrive: function () {
      if (!state.hasilTeksMentah) {
        setStatus("mzPenelitianStatus", "Belum ada hasil penelitian untuk disimpan.");
        return;
      }
      if (!window.MZEditorTools || typeof window.MZEditorTools.simpanKeDrive !== "function") {
        setStatus("mzPenelitianStatus", "Fungsi simpanKeDrive (editor-tools.js) belum termuat.");
        return;
      }
      var judul = state.judulAktif || "Penelitian_Santri_AI";
      window.MZEditorTools.simpanKeDrive("Penelitian", judul, state.hasilTeksMentah, "mzPenelitianStatus").catch(function () {
        // Status error sudah diperbarui oleh MZEditorTools.simpanKeDrive
      });
    }
  };

  /* -------------------------------------------------------------------------
     PENDAFTARAN MODUL KE SANTRI AI
     ------------------------------------------------------------------------- */
  window.MZAI_MODULES.penelitian = function (content) {
    if (!content) return;

    content.innerHTML = `
      <div class="bahtsul-header">
        <h2>ASISTEN PENELITIAN</h2>
        <p>Analisis masalah, dalil, dan argumentasi ilmiah berbasis kitab turats &amp; AI.</p>
        <div class="line"></div>
      </div>

      <div class="question-box">
        <label for="mzPenelitianJudul">JUDUL / FOKUS PENELITIAN (OPSIONAL)</label>
        <input type="text" id="mzPenelitianJudul" placeholder="Contoh: Hukum Transaksi Digital dalam Perspektif Fiqih Muamalah">

        <label for="mzPenelitianBahan" style="margin-top:14px;">BAHAN KAJIAN (MANUAL / PDF / FOTO OCR)</label>
        <textarea id="mzPenelitianBahan" dir="auto" placeholder="Ketik atau tempel topik, ibarat kitab, atau hasil ekstraksi PDF/OCR di sini..." style="min-height:170px;line-height:1.8;"></textarea>

        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:10px;margin-top:12px;">
          <div style="padding:10px;border-radius:10px;border:1px solid rgba(228,199,134,0.28);background:rgba(0,0,0,0.18);">
            <small style="display:block;margin-bottom:6px;font-weight:700;">📄 Import PDF → Teks</small>
            <input type="file" id="mzPenelitianPdfFile" accept="application/pdf" style="width:100%;font-size:12px;color:inherit;margin-bottom:6px;">
            <button type="button" class="back-button" style="width:100%;padding:9px 10px;font-size:12px;" onclick="window.MZAI_PENELITIAN.importPdf()">
              Ekstrak PDF ke Input
            </button>
          </div>
          <div style="padding:10px;border-radius:10px;border:1px solid rgba(228,199,134,0.28);background:rgba(0,0,0,0.18);">
            <small style="display:block;margin-bottom:6px;font-weight:700;">📷 Foto / Kamera → OCR Teks</small>
            <input type="file" id="mzPenelitianOcrFile" accept="image/*" capture="environment" style="width:100%;font-size:12px;color:inherit;margin-bottom:6px;">
            <button type="button" class="back-button" style="width:100%;padding:9px 10px;font-size:12px;" onclick="window.MZAI_PENELITIAN.importOcr()">
              Baca Foto OCR ke Input
            </button>
          </div>
        </div>

        <div id="mzPenelitianInputStatus" class="discussion-status" style="margin-top:10px;">
          Siap menerima teks manual, file PDF, atau foto halaman kitab.
        </div>

        <label for="mzPenelitianJenis" style="margin-top:16px;">JENIS ANALISIS ILMIAH</label>
        <select id="mzPenelitianJenis" onchange="window.MZAI_PENELITIAN.ubahJenis(this.value)" style="width:100%;padding:12px;border-radius:10px;background:rgba(0,0,0,0.3);color:inherit;border:1px solid rgba(228,199,134,0.4);">
          ${renderOptionsJenis()}
        </select>

        <button type="button" class="start-button" style="margin-top:14px;" onclick="window.MZAI_PENELITIAN.mulaiAnalisis()">
          ✨ MULAI ANALISIS AI
        </button>

        <div id="mzPenelitianStatus" class="discussion-status">
          Masukkan bahan kajian lalu klik "MULAI ANALISIS AI".
        </div>
      </div>

      <div id="mzPenelitianResultBox" class="question-box" style="display:none;margin-top:16px;">
        <label>HASIL ANALISIS PENELITIAN</label>
        <div id="mzPenelitianResultOutput" class="markdown-output" dir="auto" style="line-height:1.85;margin-top:8px;"></div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(140px, 1fr));gap:8px;margin-top:14px;">
          <button type="button" class="back-button" style="padding:10px 8px;font-size:12px;" onclick="window.MZAI_PENELITIAN.bacakanHasil()">🔊 Bacakan Hasil</button>
          <button type="button" class="back-button" style="padding:10px 8px;font-size:12px;" onclick="window.MZAI_PENELITIAN.stopAudio()">⏹ Stop Audio</button>
          <button type="button" class="back-button" style="padding:10px 8px;font-size:12px;" onclick="window.MZAI_PENELITIAN.salinHasil()">📋 Salin Hasil</button>
          <button type="button" class="start-button" style="margin-top:0;padding:10px 8px;font-size:12px;" onclick="window.MZAI_PENELITIAN.simpanDrive()">💾 Simpan Google Drive</button>
        </div>
      </div>
    `;
  };
})();
  </script>

  <script>
    (function () {
      var src = document.getElementById("penelitianSource").textContent.trim();
      document.getElementById("codePreview").textContent = src;
    })();

    function salinKodePenelitian() {
      var src = document.getElementById("penelitianSource").textContent.trim();
      var toast = document.getElementById("copyToast");
      var ta = document.createElement("textarea");
      ta.value = src;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        toast.textContent = "✅ Berhasil Disalin! Seluruh kode penelitian.js siap ditempel ke repositori GitHub santri-ai-maktabahzuhry.";
      } catch (e) {
        toast.textContent = "❌ Gagal menyalin: " + e.message;
      }
      toast.style.display = "block";
      document.body.removeChild(ta);
    }
  </script>
</body>
</html>
