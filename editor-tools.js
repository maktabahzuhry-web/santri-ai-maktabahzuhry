/* =========================================================
   UTILITAS GLOBAL SANTRI AI:
   - Audio TTS Multi-Suara (Moderator & Debat AI, pitch/rate berbeda)
   - OCR Gambar/Kamera Kitab -> Teks Editable (Tesseract.js ara+ind)
   - PDF -> Teks Editable (PDF.js)
   - Simpan & Baca Database Teks/JSON ke Google Drive (Maktabah_Zuhry_DB via GAS)
   File: editor-tools.js
========================================================= */
(function () {
  function muatCDN(url) {
    return new Promise(function (resolve, reject) {
      if (document.querySelector('script[src="' + url + '"]')) return resolve();
      var s = document.createElement("script");
      s.src = url;
      s.onload = resolve;
      s.onerror = function () { reject(new Error("Gagal memuat library: " + url)); };
      document.head.appendChild(s);
    });
  }

  function ambilTeksTarget(target) {
    if (!target) return "";
    if (typeof target === "string") {
      var el = document.getElementById(target);
      if (el) return ("value" in el ? el.value : el.innerText) || "";
      return target;
    }
    return ("value" in target ? target.value : target.innerText) || "";
  }

  function setTeksTarget(target, teks) {
    var el = typeof target === "string" ? document.getElementById(target) : target;
    if (!el) return;
    if ("value" in el) el.value = teks;
    else el.textContent = teks;
  }

  function setStatus(statusEl, pesan) {
    if (!statusEl) return;
    var el = typeof statusEl === "string" ? document.getElementById(statusEl) : statusEl;
    if (el) el.textContent = pesan;
  }

  // Profil karakter suara berbeda untuk Moderator & tiap agen debat
  var PROFIL_SUARA = {
    moderator: { pitch: 1.00, rate: 0.94, label: "Moderator AI" },
    agenA:     { pitch: 0.78, rate: 0.90, label: "AI A (Ahli Fikih / Syafi'i)" },
    agenB:     { pitch: 1.24, rate: 1.04, label: "AI B (Peneliti Turats / Muqarin)" },
    agenC:     { pitch: 0.90, rate: 1.08, label: "AI C (Analis Dalil / Ushul)" },
    agenD:     { pitch: 1.14, rate: 0.92, label: "AI D (Naqid / Kritikus)" },
    agenE:     { pitch: 0.74, rate: 1.05, label: "AI E (Tim Tarjih)" },
    agenF:     { pitch: 1.04, rate: 0.96, label: "AI Kesimpulan" }
  };

  var __mzVoicesCache = [];
  if ("speechSynthesis" in window) {
    try {
      __mzVoicesCache = window.speechSynthesis.getVoices() || [];
      window.speechSynthesis.addEventListener("voiceschanged", function () {
        __mzVoicesCache = window.speechSynthesis.getVoices() || [];
      });
    } catch (e) {}
  }

  function cariSuara(lang) {
    if (!("speechSynthesis" in window)) return null;
    var voices = (__mzVoicesCache && __mzVoicesCache.length) ? __mzVoicesCache : (window.speechSynthesis.getVoices() || []);
    if (!voices.length) return null;
    var exact = voices.find(function (v) { return v.lang && v.lang.toLowerCase() === lang.toLowerCase(); });
    if (exact) return exact;
    var prefix = lang.split("-")[0].toLowerCase();
    return voices.find(function (v) { return v.lang && v.lang.toLowerCase().startsWith(prefix); }) || null;
  }

  function bersihkanTeksAudio(teks) {
    return String(teks || "")
      .replace(/<[^>]+>/g, " ")
      .replace(/[#*`_~>|]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function panggilGasPromise(namaFungsi, args) {
    return new Promise(function (resolve, reject) {
      if (!(window.google && google.script && google.script.run)) {
        return reject(new Error("Koneksi Apps Script (api-bridge.js) belum aktif."));
      }
      var runner = google.script.run
        .withSuccessHandler(function (res) { resolve(res); })
        .withFailureHandler(function (err) { reject(err); });
      if (typeof runner[namaFungsi] !== "function") {
        return reject(new Error("Fungsi backend tidak tersedia: " + namaFungsi));
      }
      runner[namaFungsi].apply(runner, args || []);
    });
  }

  window.MZEditorTools = {
    PROFIL_SUARA: PROFIL_SUARA,

    // 1. Baca 1 teks dengan karakter suara tertentu
    bacaAudio: function (targetAtauTeks, opsi) {
      var teks = bersihkanTeksAudio(ambilTeksTarget(targetAtauTeks));
      var cfg = opsi || {};
      var peran = PROFIL_SUARA[cfg.peran] || PROFIL_SUARA.moderator;
      var lang = cfg.lang || (/[\u0600-\u06FF]/.test(teks) ? "ar-SA" : "id-ID");
      if (!teks) {
        setStatus(cfg.statusEl, "Tidak ada teks untuk dibacakan.");
        return;
      }
      if (!("speechSynthesis" in window)) {
        setStatus(cfg.statusEl, "Browser/perangkat tidak mendukung Web Speech API.");
        return;
      }

      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(teks);
      var voice = cariSuara(lang);
      if (voice) u.voice = voice;
      u.lang = lang;
      u.pitch = (typeof cfg.pitch === "number") ? cfg.pitch : peran.pitch;
      u.rate  = (typeof cfg.rate === "number")  ? cfg.rate  : peran.rate;
      u.onstart = function () { setStatus(cfg.statusEl, (cfg.speaker || peran.label) + " sedang berbicara (pitch " + u.pitch.toFixed(2) + ", rate " + u.rate.toFixed(2) + ")..."); };
      u.onend = function () { setStatus(cfg.statusEl, "Pembacaan selesai."); if (typeof cfg.onEnd === "function") cfg.onEnd(); };
      u.onerror = function (e) { setStatus(cfg.statusEl, "Error audio: " + (e.error || "tidak diketahui")); if (typeof cfg.onEnd === "function") cfg.onEnd(); };
      window.speechSynthesis.speak(u);
    },

    // 2. Bacakan seluruh giliran debat secara berurutan dengan suara berbeda
    putarDebatAudio: function (turns, statusEl, callbacks) {
      var cb = callbacks || {};
      if (!("speechSynthesis" in window)) {
        setStatus(statusEl, "Browser tidak mendukung Web Speech API.");
        return;
      }
      if (!Array.isArray(turns) || turns.length === 0) {
        setStatus(statusEl, "Belum ada giliran debat untuk dibacakan.");
        return;
      }

      window.speechSynthesis.cancel();
      var indeks = 0;

      function putarBerikutnya() {
        if (indeks >= turns.length) {
          setStatus(statusEl, "Seluruh sesi debat audio selesai.");
          if (typeof cb.onEnd === "function") cb.onEnd();
          return;
        }
        var currentIdx = indeks;
        var turn = turns[indeks++];
        var keyPeran = turn.peran || (currentIdx === 0 ? "moderator" : (currentIdx % 2 === 1 ? "agenA" : "agenB"));
        var profil = PROFIL_SUARA[keyPeran] || PROFIL_SUARA.moderator;
        var teksBersih = bersihkanTeksAudio(turn.message || turn.isi || "");
        if (!teksBersih) {
          putarBerikutnya();
          return;
        }
        var lang = turn.lang || (/[\u0600-\u06FF]/.test(teksBersih) ? "ar-SA" : "id-ID");

        var u = new SpeechSynthesisUtterance(teksBersih);
        var voice = cariSuara(lang);
        if (voice) u.voice = voice;
        u.lang = lang;
        u.pitch = (typeof turn.pitch === "number") ? turn.pitch : profil.pitch;
        u.rate  = (typeof turn.rate === "number")  ? turn.rate  : profil.rate;
        u.onstart = function () {
          setStatus(statusEl, "Giliran " + (turn.speaker || profil.label) + " berbicara (pitch " + u.pitch.toFixed(2) + ", rate " + u.rate.toFixed(2) + ")...");
          if (typeof cb.onTurnStart === "function") cb.onTurnStart(currentIdx, turn);
        };
        u.onend = putarBerikutnya;
        u.onerror = putarBerikutnya;
        window.speechSynthesis.speak(u);
      }

      putarBerikutnya();
    },

    stopAudio: function (statusEl) {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      setStatus(statusEl, "Audio dihentikan.");
    },

    // 3. OCR Gambar/Foto Kitab -> Teks Editable (untuk Maktabah, Penelitian, Arsip)
    ocrKeTarget: async function (file, targetEl, opsi) {
      var cfg = opsi || {};
      if (!file) {
        setStatus(cfg.statusEl, "Pilih atau ambil foto terlebih dahulu.");
        return "";
      }
      try {
        setStatus(cfg.statusEl, "Memuat mesin OCR (Tesseract.js)...");
        await muatCDN("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js");
        setStatus(cfg.statusEl, "AI sedang membaca teks dari foto...");
        var res = await window.Tesseract.recognize(file, cfg.lang || "ara+ind", {
          logger: function (m) {
            if (m && m.status === "recognizing text") {
              setStatus(cfg.statusEl, "Membaca teks: " + Math.round((m.progress || 0) * 100) + "%");
            }
          }
        });
        var hasil = (res && res.data && res.data.text) ? res.data.text.trim() : "";
        if (targetEl) setTeksTarget(targetEl, hasil);
        setStatus(cfg.statusEl, hasil
          ? "Selesai! Teks siap diedit, disalin, atau disimpan ke Google Drive (Maktabah_Zuhry_DB)."
          : "Teks tidak terdeteksi jelas. Coba foto ulang dengan pencahayaan lebih terang.");
        return hasil;
      } catch (err) {
        setStatus(cfg.statusEl, "Gagal membaca gambar: " + (err.message || err));
        throw err;
      }
    },

    // 4. PDF -> Teks Editable
    pdfKeTarget: async function (file, targetEl, opsi) {
      var cfg = opsi || {};
      if (!file) {
        setStatus(cfg.statusEl, "Pilih file PDF terlebih dahulu.");
        return "";
      }
      try {
        setStatus(cfg.statusEl, "Memuat PDF.js...");
        await muatCDN("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js");
        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
          "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
        var buf = await file.arrayBuffer();
        var pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
        var total = pdf.numPages;
        var outChunks = [];
        for (var i = 1; i <= total; i++) {
          if (i === 1 || i % 10 === 0 || i === total) {
            setStatus(cfg.statusEl, "Mengekstrak halaman " + i + "/" + total + "...");
            await new Promise(function (res) { setTimeout(res, 0); });
          }
          var page = await pdf.getPage(i);
          var tc = await page.getTextContent();
          var baris = tc.items.map(function (it) { return it.str; }).join(" ");
          outChunks.push("\n\n--- Halaman " + i + " ---\n" + baris);
          if (typeof page.cleanup === "function") page.cleanup();
        }
        var hasil = outChunks.join("").trim();
        if (targetEl) setTeksTarget(targetEl, hasil);
        setStatus(cfg.statusEl, "PDF selesai (" + total + " halaman). Siap diedit atau disimpan ke Google Drive.");
        return hasil;
      } catch (err) {
        setStatus(cfg.statusEl, "Gagal ekstrak PDF: " + (err.message || err));
        throw err;
      }
    },

    // 5a. Simpan Teks (.txt) langsung ke Google Drive (folder Maktabah_Zuhry_DB)
    simpanKeDrive: function (kategori, judul, isiTeks, statusEl) {
      var teks = String(isiTeks || "").trim();
      if (!teks) {
        setStatus(statusEl, "Teks masih kosong.");
        return Promise.reject(new Error("Teks kosong"));
      }
      setStatus(statusEl, "Menyimpan ke Google Drive (Maktabah_Zuhry_DB/" + kategori + ")...");
      return panggilGasPromise("simpanTeksKeDrive", [kategori, judul || "Dokumen", teks])
        .then(function (res) {
          var nama = (res && (res.namaFile || res.name)) || judul;
          setStatus(statusEl, "Tersimpan di Google Drive (Maktabah_Zuhry_DB): " + nama);
          return res;
        })
        .catch(function (err) {
          setStatus(statusEl, "Gagal simpan ke Drive: " + (err.message || err));
          throw err;
        });
    },

    // 5b. Simpan JSON terstruktur langsung ke Google Drive (folder Maktabah_Zuhry_DB)
    simpanJsonKeDrive: function (kategori, judul, dataObj, statusEl) {
      setStatus(statusEl, "Menyimpan JSON ke Google Drive (Maktabah_Zuhry_DB/" + kategori + ")...");
      var jsonStr = (typeof dataObj === "string") ? dataObj : JSON.stringify(dataObj, null, 2);
      return panggilGasPromise("simpanJsonKeDrive", [kategori, judul || "Data", jsonStr])
        .then(function (res) {
          var nama = (res && (res.namaFile || res.name)) || (judul + ".json");
          setStatus(statusEl, "Tersimpan JSON di Google Drive: " + nama);
          return res;
        })
        .catch(function (err) {
          setStatus(statusEl, "Gagal simpan JSON ke Drive: " + (err.message || err));
          throw err;
        });
    },

    // 5c. Ambil daftar file dari folder Maktabah_Zuhry_DB/<kategori>
    ambilDaftarDrive: function (kategori, statusEl) {
      setStatus(statusEl, "Memuat daftar file dari Google Drive...");
      return panggilGasPromise("ambilDaftarFileDrive", [kategori || ""])
        .then(function (res) {
          setStatus(statusEl, "Daftar file Drive berhasil dimuat.");
          return res;
        })
        .catch(function (err) {
          setStatus(statusEl, "Gagal memuat daftar Drive: " + (err.message || err));
          throw err;
        });
    },

    // 5d. Baca isi file dari Google Drive berdasarkan fileId
    bacaFileDrive: function (fileId, statusEl) {
      setStatus(statusEl, "Membuka file dari Google Drive...");
      return panggilGasPromise("bacaFileDrive", [fileId])
        .then(function (res) {
          setStatus(statusEl, "File berhasil dibuka dari Google Drive.");
          return res;
        })
        .catch(function (err) {
          setStatus(statusEl, "Gagal membaca file Drive: " + (err.message || err));
          throw err;
        });
    },

    // 6. Debat Antar Mesin AI (Moderator + AI A + AI B)
    debatAI: async function (topic, personaA, personaB) {
      var cfg = window.MZ_CONFIG || {};
      var workerUrl = cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev";
      var token = "";
      try { token = ("").trim(); } catch (e) {}
      var headers = { "Content-Type": "application/json" };
      if (token) headers["X-App-Token"] = token;
      var payload = {
        topic: topic,
        personaA: personaA || "syafii",
        personaB: personaB || "muqarin",
        withModerator: true
      };
      if (token) payload.token = token;
      var res = await fetch(workerUrl.replace(/\/+$/, "") + "/api/debate", {
        method: "POST",
        headers: headers,
        body: JSON.stringify(payload)
      });
      var data = await res.json().catch(function () { return null; });
      if (!res.ok || (data && data.ok === false)) {
        throw new Error((data && data.error) || ("HTTP " + res.status));
      }
      return data;
    },

    // 7. Helper salin teks ke clipboard
    salinTeks: async function (targetAtauTeks, statusEl) {
      var teks = ambilTeksTarget(targetAtauTeks);
      if (!teks) {
        setStatus(statusEl, "Tidak ada teks untuk disalin.");
        return;
      }
      try {
        await navigator.clipboard.writeText(teks);
        setStatus(statusEl, "Teks berhasil disalin ke clipboard.");
      } catch (e) {
        var el = typeof targetAtauTeks === "string" ? document.getElementById(targetAtauTeks) : targetAtauTeks;
        if (el && el.select) {
          el.focus();
          el.select();
          document.execCommand("copy");
          setStatus(statusEl, "Teks disalin.");
        }
      }
    }
  };
})();


/* =========================================================
   EKSTENSI TAHAP 2 — EDITOR TOOLS SANTRI AI
   - Pratinjau Foto Asli & Perapian Teks OCR (review sebelum simpan)
   - Toggle Hapus Harakat Arab
   - Ekspor PDF (Siap Cetak) & Word (.doc) berformat Pesantren RTL
   - Offline IndexedDB Cache untuk Kitab Favorit (MZOfflineDB)
   - Integrasi Indeks OCR -> RAG, Catatan Santri, & Draf Kamus
========================================================= */
(function () {
  var T = window.MZEditorTools;
  if (!T) return;

  // Pratinjau gambar asli untuk dibandingkan langsung dengan teks hasil OCR
  T.tampilkanPreviewGambar = function (file, imgId) {
    var img = document.getElementById(imgId);
    if (!img || !file) return;
    if (img.dataset && img.dataset.blobUrl) {
      try { URL.revokeObjectURL(img.dataset.blobUrl); } catch (e) {}
    }
    var url = URL.createObjectURL(file);
    if (img.dataset) img.dataset.blobUrl = url;
    img.src = url;
    img.style.display = "block";
    var wrap = img.closest(".mz-ocr-preview-wrap");
    if (wrap) wrap.style.display = "block";
  };

  // Rapikan spasi ganda, baris kosong berlebih, & karakter non-standar OCR
  T.rapikanTeksOCR = function (targetId, statusEl) {
    var el = document.getElementById(targetId);
    var st = typeof statusEl === "string" ? document.getElementById(statusEl) : statusEl;
    if (!el) return;
    var teks = String(el.value || "");
    var bersih = teks
      .replace(/[|~`^_]+/g, " ")
      .replace(/[ \t]{2,}/g, " ")
      .replace(/ *\n */g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
    el.value = bersih;
    if (st) st.textContent = "Teks OCR dirapikan. Silakan periksa kembali sebelum disimpan.";
  };

  // Hapus karakter aneh/artefak OCR selain huruf Arab, Latin, angka, tanda baca umum
  T.bersihkanArtefakOCR = function (targetId, statusEl) {
    var el = document.getElementById(targetId);
    var st = typeof statusEl === "string" ? document.getElementById(statusEl) : statusEl;
    if (!el) return;
    el.value = String(el.value || "")
      .replace(/[^\u0600-\u06FF\u0750-\u077F\u08A0-\u08FFa-zA-Z0-9\s.,:;!?()"'\-\[\]{}۝۞،؛؟]/g, "")
      .replace(/[ \t]{2,}/g, " ")
      .trim();
    if (st) st.textContent = "Karakter asing dibersihkan. Silakan verifikasi isi teks.";
  };

  // Hapus harakat Arab (tasykil) secara instan di browser
  T.hapusHarakat = function (teks) {
    return String(teks || "").replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, "");
  };

  // Helper escape HTML & sanitasi HTML ringan tanpa dependency eksternal
  T.escapeHtml = function (str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };

  T.sanitizeHtml = function (dirtyHtml) {
    var raw = String(dirtyHtml || "");
    if (!raw) return "";
    try {
      var tpl = document.createElement("template");
      tpl.innerHTML = raw;
      var forbidden = tpl.content.querySelectorAll("script, iframe, object, embed, link, meta, base, form");
      forbidden.forEach(function (el) { el.remove(); });
      tpl.content.querySelectorAll("*").forEach(function (el) {
        Array.from(el.attributes).forEach(function (attr) {
          var name = attr.name.toLowerCase();
          var val = String(attr.value || "").trim().toLowerCase();
          if (name.startsWith("on") || ((name === "href" || name === "src" || name === "xlink:href") && val.startsWith("javascript:"))) {
            el.removeAttribute(attr.name);
          }
        });
      });
      return tpl.innerHTML;
    } catch (e) {
      return T.escapeHtml(raw);
    }
  };

  // Helper baca konfigurasi AI, pendamping, profil & panelis kustom
  T.getAIConfig = function () {
    try { return JSON.parse(localStorage.getItem("mzai_multi_ai") || "{}"); } catch (e) { return {}; }
  };
  T.getPendampingAI = function () {
    try { return JSON.parse(localStorage.getItem("mzai_pendamping") || "{}"); } catch (e) { return {}; }
  };
  T.getProfilPengguna = function () {
    try { return JSON.parse(localStorage.getItem("mzai_profil_pengguna_v1") || "{}"); } catch (e) { return {}; }
  };
  T.getPanelisKustom = function () {
    try {
      var arr = JSON.parse(localStorage.getItem("mz_panelis_kustom_v1") || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  };

  // Batch OCR dengan reuse 1 worker Tesseract.js agar jauh lebih cepat
  T.batchOcrFiles = async function (files, opsi) {
    var cfg = opsi || {};
    var list = Array.from(files || []);
    var results = [];
    if (!list.length) return results;
    var worker = null;
    try {
      if (cfg.onStatus) cfg.onStatus("Memuat mesin OCR (Tesseract.js)...");
      await new Promise(function (resolve, reject) {
        var url = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
        if (document.querySelector('script[src="' + url + '"]') && window.Tesseract) return resolve();
        var s = document.createElement("script");
        s.src = url;
        s.onload = resolve;
        s.onerror = function () { reject(new Error("Gagal memuat Tesseract.js")); };
        document.head.appendChild(s);
      });
      if (window.Tesseract && typeof window.Tesseract.createWorker === "function") {
        worker = await window.Tesseract.createWorker(cfg.lang || "ara+ind");
      }
      for (var i = 0; i < list.length; i++) {
        if (cfg.shouldCancel && cfg.shouldCancel()) break;
        if (cfg.onStatus) cfg.onStatus("Memproses halaman " + (i + 1) + " dari " + list.length + " (" + list[i].name + ")...");
        try {
          var res = worker
            ? await worker.recognize(list[i])
            : await window.Tesseract.recognize(list[i], cfg.lang || "ara+ind");
          var teks = (res && res.data && res.data.text) ? res.data.text.trim() : "";
          var item = { halaman: i + 1, namaFile: list[i].name, teks: teks, error: null };
          results.push(item);
          if (cfg.onPageDone) cfg.onPageDone(item, i);
        } catch (pageErr) {
          var errItem = { halaman: i + 1, namaFile: list[i].name, teks: "", error: String(pageErr && pageErr.message ? pageErr.message : pageErr) };
          results.push(errItem);
          if (cfg.onPageDone) cfg.onPageDone(errItem, i);
        }
      }
    } finally {
      if (worker && typeof worker.terminate === "function") {
        try { await worker.terminate(); } catch (e) {}
      }
    }
    return results;
  };

  // Pratinjau & Ekspor PDF DI DALAM APLIKASI (tanpa keluar browser / popup diblokir)
  T.eksporCetakPDF = function (judul, isiHtmlAtauTeks, opsi) {
    var cfg = opsi || {};
    var safeTitle = T.escapeHtml(judul || "Dokumen Santri AI");
    var isHtml = cfg.isHtml !== false && /<[a-z][\s\S]*>/i.test(isiHtmlAtauTeks);
    var bodyContent = isHtml
      ? T.sanitizeHtml(isiHtmlAtauTeks)
      : "<pre style='white-space:pre-wrap;font-family:inherit;line-height:1.9;'>" +
        T.escapeHtml(isiHtmlAtauTeks || "") +
        "</pre>";

    var fullDoc =
      '<!DOCTYPE html><html lang="id"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>' + safeTitle + '</title>' +
      '<link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap" rel="stylesheet">' +
      '<style>' +
      'body{font-family:Georgia,Calibri,serif;color:#1b1a17;margin:24px auto;max-width:780px;padding:0 18px 40px;line-height:1.85;font-size:12.5pt;background:#fff;}' +
      '.header{border-bottom:2px solid #8a6933;padding-bottom:10px;margin-bottom:18px;text-align:center;}' +
      '.header h1{margin:0;font-size:17pt;color:#1c3b2f;}' +
      '.header p{margin:4px 0 0;font-size:9.5pt;color:#666;}' +
      '[dir="rtl"],.arab{font-family:"Amiri",serif;font-size:17pt;line-height:2.2;direction:rtl;text-align:justify;}' +
      '.turn{border:1px solid #d7c7a5;border-radius:8px;padding:12px 16px;margin:12px 0;page-break-inside:avoid;}' +
      '.turn h3{margin:0 0 6px;color:#1c3b2f;font-size:12pt;}' +
      '.footer{margin-top:26px;font-size:9pt;color:#777;text-align:center;border-top:1px solid #ddd;padding-top:8px;}' +
      '@media print{body{margin:14mm;max-width:none;padding:0;}}' +
      '</style></head><body>' +
      '<div class="header"><h1>' + safeTitle + '</h1>' +
      '<p>Santri AI — Maktabah Zuhry &bull; ' + new Date().toLocaleString("id-ID") + '</p></div>' +
      bodyContent +
      '<div class="footer">Dicetak dari Santri AI — Maktabah Zuhry</div>' +
      '</body></html>';

    var existing = document.getElementById("mzInAppPdfViewer");
    if (existing) existing.remove();

    var overlay = document.createElement("div");
    overlay.id = "mzInAppPdfViewer";
    overlay.style.cssText = "position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;background:#101715;color:#f5f1e6;";

    var bar = document.createElement("div");
    bar.style.cssText = "display:flex;align-items:center;gap:8px;padding:10px 12px;background:#172420;border-bottom:1.5px solid rgba(201,161,72,0.55);flex-shrink:0;padding-top:max(10px,env(safe-area-inset-top));";

    var btnBack = document.createElement("button");
    btnBack.type = "button";
    btnBack.textContent = "← Kembali";
    btnBack.style.cssText = "padding:8px 14px;border-radius:999px;border:1px solid #c9a148;background:#233731;color:#f7f2e4;font-weight:800;font-size:12px;cursor:pointer;white-space:nowrap;";
    btnBack.onclick = function () { overlay.remove(); };

    var titleEl = document.createElement("div");
    titleEl.textContent = judul || "Pratinjau Dokumen PDF";
    titleEl.style.cssText = "flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700;font-size:13px;color:#e8c97a;";

    var btnPrint = document.createElement("button");
    btnPrint.type = "button";
    btnPrint.textContent = "🖨 Cetak / PDF";
    btnPrint.style.cssText = "padding:8px 12px;border-radius:999px;border:1px solid #c9a148;background:linear-gradient(135deg,#c9a148,#9c7322);color:#111;font-weight:800;font-size:11.5px;cursor:pointer;white-space:nowrap;";

    var btnDl = document.createElement("button");
    btnDl.type = "button";
    btnDl.textContent = "⬇ Unduh";
    btnDl.style.cssText = "padding:8px 12px;border-radius:999px;border:1px solid rgba(201,161,72,0.55);background:transparent;color:#f5f1e6;font-weight:700;font-size:11.5px;cursor:pointer;white-space:nowrap;";

    var iframe = document.createElement("iframe");
    iframe.style.cssText = "flex:1;width:100%;border:0;background:#fff;";
    iframe.setAttribute("title", "Pratinjau PDF");
    iframe.srcdoc = fullDoc;

    btnPrint.onclick = function () {
      try {
        if (iframe.contentWindow && typeof iframe.contentWindow.print === "function") {
          iframe.contentWindow.focus();
          iframe.contentWindow.print();
          return;
        }
      } catch (e) {}
      try {
        window.print();
      } catch (e2) {
        alert("Perangkat tidak mendukung dialog cetak otomatis. Silakan tekan tombol Unduh.");
      }
    };

    btnDl.onclick = function () {
      try {
        var safeName = String(judul || "dokumen-santri-ai").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "dokumen-santri-ai";
        var blob = new Blob([fullDoc], { type: "text/html;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = safeName + ".html";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      } catch (e) {
        alert("Gagal mengunduh file: " + (e.message || e));
      }
    };

    bar.appendChild(btnBack);
    bar.appendChild(titleEl);
    bar.appendChild(btnPrint);
    bar.appendChild(btnDl);
    overlay.appendChild(bar);
    overlay.appendChild(iframe);
    document.body.appendChild(overlay);
  };

  // Ekspor Word (.doc) kompatibel Microsoft Word & WPS Office
  T.eksporWordDoc = function (judul, isiHtmlAtauTeks) {
    var safeTitle = String(judul || "Dokumen_Santri_AI").replace(/[^\w\- ]+/g, "_").slice(0, 60);
    var escapedTitle = T.escapeHtml(judul || "Dokumen Santri AI");
    var isHtml = /<[a-z][\s\S]*>/i.test(isiHtmlAtauTeks);
    var bodyContent = isHtml
      ? T.sanitizeHtml(isiHtmlAtauTeks)
      : "<pre style='white-space:pre-wrap;font-family:Calibri,Amiri,serif;line-height:1.9;'>" +
        T.escapeHtml(isiHtmlAtauTeks || "") +
        "</pre>";
    var docHtml =
      '<html xmlns:o="urn:schemas-microsoft-com:office:office" ' +
      'xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">' +
      '<head><meta charset="utf-8"><title>' + escapedTitle + '</title>' +
      '<style>body{font-family:Calibri,Amiri,serif;line-height:1.8;}[dir="rtl"]{font-family:Amiri,serif;direction:rtl;text-align:right;font-size:16pt;}</style>' +
      '</head><body><h2>' + escapedTitle + '</h2>' +
      '<p style="color:#555;font-size:10pt;">Santri AI — Maktabah Zuhry | ' + new Date().toLocaleString("id-ID") + '</p><hr>' +
      bodyContent + '</body></html>';
    var blob = new Blob(["\ufeff", docHtml], { type: "application/msword" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = safeTitle + ".doc";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  };

  // Wrapper GAS untuk Indeks RAG, Catatan Santri & Kamus
  function callGas(fnName, args, statusEl, okMsg) {
    var st = typeof statusEl === "string" ? document.getElementById(statusEl) : statusEl;
    return new Promise(function (resolve, reject) {
      if (!(window.google && google.script && google.script.run)) {
        if (st) st.textContent = "Koneksi Apps Script belum aktif.";
        return reject(new Error("GAS bridge belum siap"));
      }
      var r = google.script.run
        .withSuccessHandler(function (res) {
          if (st && okMsg) st.textContent = okMsg;
          resolve(res);
        })
        .withFailureHandler(function (err) {
          if (st) st.textContent = "Gagal: " + (err.message || err);
          reject(err);
        });
      r[fnName].apply(r, args || []);
    });
  }

  T.indeksOcrKeRAG = function (judul, halaman, teks, kategori, statusEl) {
    var st = typeof statusEl === "string" ? document.getElementById(statusEl) : statusEl;
    if (st) st.textContent = "Mengindeks teks ke database HALAMAN KITAB / Pencarian Ibarat...";
    return callGas("indeksOcrKeKoleksiKitab", [judul, halaman, teks, kategori || "Umum"], statusEl);
  };
  T.simpanCatatanSantri = function (idKitab, data, statusEl) {
    return callGas("simpanCatatanSantriKeDrive", [idKitab, data], statusEl, "Catatan & bookmark tersimpan di Google Drive.");
  };
  T.ambilCatatanSantri = function (idKitab, statusEl) {
    return callGas("ambilCatatanSantriDariDrive", [idKitab], statusEl);
  };
  T.simpanEntriKamus = function (entri, statusEl) {
    return callGas("simpanEntriKamusKeDrive", [entri], statusEl, "Kata berhasil ditambahkan ke Draf Kamus (Google Drive).");
  };
  T.ambilDaftarKamus = function (statusEl) {
    return callGas("ambilDaftarKamusDariDrive", [], statusEl);
  };

  // Offline IndexedDB store ringan untuk pin kitab favorit
  window.MZOfflineDB = {
    _open: function () {
      return new Promise(function (resolve, reject) {
        if (!window.indexedDB) return reject(new Error("IndexedDB tidak didukung"));
        var req = indexedDB.open("SantriAI_OfflineKitab_v1", 1);
        req.onupgradeneeded = function (e) {
          var db = e.target.result;
          if (!db.objectStoreNames.contains("halaman")) {
            db.createObjectStore("halaman", { keyPath: "key" });
          }
        };
        req.onsuccess = function (e) { resolve(e.target.result); };
        req.onerror = function (e) { reject(e.target.error); };
      });
    },
    simpanHalaman: function (idKitab, nomor, html) {
      return this._open().then(function (db) {
        return new Promise(function (resolve, reject) {
          var tx = db.transaction("halaman", "readwrite");
          tx.objectStore("halaman").put({
            key: String(idKitab) + "|" + String(nomor),
            idKitab: String(idKitab),
            nomor: nomor,
            html: html,
            savedAt: new Date().toISOString()
          });
          tx.oncomplete = function () { resolve(true); };
          tx.onerror = function (e) { reject(e.target.error); };
        });
      });
    },
    ambilHalaman: function (idKitab, nomor) {
      return this._open().then(function (db) {
        return new Promise(function (resolve) {
          var tx = db.transaction("halaman", "readonly");
          var req = tx.objectStore("halaman").get(String(idKitab) + "|" + String(nomor));
          req.onsuccess = function () { resolve(req.result || null); };
          req.onerror = function () { resolve(null); };
        });
      });
    },
    daftarKitabOffline: function () {
      return this._open().then(function (db) {
        return new Promise(function (resolve) {
          var tx = db.transaction("halaman", "readonly");
          var req = tx.objectStore("halaman").getAll();
          req.onsuccess = function () { resolve(req.result || []); };
          req.onerror = function () { resolve([]); };
        });
      });
    }
  };
})();


/* =========================================================
   EKSTENSI PEMBACA HALAMAN AI (PDF / GAMBAR <-> OCR)
   - Render halaman PDF ke gambar (PDF.js) + ekstrak teks tertanam
   - Baca halaman gambar/PDF dengan Gemini Vision / OpenRouter Vision
   - Koreksi/rapikan teks hasil OCR via AI Vision atau Worker
========================================================= */
(function () {
  var T = window.MZEditorTools;
  if (!T) return;

  function loadPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
      s.onload = function () {
        if (!window.pdfjsLib) return reject(new Error("PDF.js gagal dimuat."));
        window.pdfjsLib.GlobalWorkerOptions.workerSrc =
          "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
        resolve(window.pdfjsLib);
      };
      s.onerror = function () { reject(new Error("Gagal memuat PDF.js dari CDN.")); };
      document.head.appendChild(s);
    });
  }

  T.muatDokumenPdf = async function (file) {
    if (!file) throw new Error("File PDF tidak ditemukan.");
    var pdfjs = await loadPdfJs();
    var buf = await file.arrayBuffer();
    return pdfjs.getDocument({ data: buf }).promise;
  };

  T.renderPdfPageKeGambar = async function (pdfDoc, pageNum, opsi) {
    var cfg = opsi || {};
    var num = Math.max(1, Math.min(pdfDoc.numPages, parseInt(pageNum, 10) || 1));
    var page = await pdfDoc.getPage(num);
    var baseVp = page.getViewport({ scale: 1 });
    var targetScale = cfg.scale || 2.0;
    var maxDim = cfg.maxDim || 1800;
    var maxSide = Math.max(baseVp.width, baseVp.height) * targetScale;
    if (maxSide > maxDim) {
      targetScale = Math.max(1.0, maxDim / Math.max(baseVp.width, baseVp.height));
    }
    var vp = page.getViewport({ scale: targetScale });
    var canvas = document.createElement("canvas");
    canvas.width = Math.round(vp.width);
    canvas.height = Math.round(vp.height);
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport: vp }).promise;

    var embeddedText = "";
    try {
      var tc = await page.getTextContent();
      embeddedText = (tc.items || []).map(function (it) { return it.str || ""; }).join(" ").replace(/\s+/g, " ").trim();
    } catch (e) {}

    return {
      pageNum: num,
      totalPages: pdfDoc.numPages,
      dataUrl: canvas.toDataURL("image/jpeg", 0.86),
      mimeType: "image/jpeg",
      embeddedText: embeddedText
    };
  };

  T.fileKeDataUrl = function (file, maxDim) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error("Gagal membaca file gambar.")); };
      reader.onload = function (ev) {
        var rawUrl = ev.target.result;
        if (!maxDim) return resolve({ dataUrl: rawUrl, mimeType: file.type || "image/jpeg" });
        var img = new Image();
        img.onerror = function () { resolve({ dataUrl: rawUrl, mimeType: file.type || "image/jpeg" }); };
        img.onload = function () {
          var w = img.width, h = img.height;
          if (Math.max(w, h) <= maxDim) {
            return resolve({ dataUrl: rawUrl, mimeType: file.type || "image/jpeg" });
          }
          var ratio = maxDim / Math.max(w, h);
          var c = document.createElement("canvas");
          c.width = Math.round(w * ratio);
          c.height = Math.round(h * ratio);
          var cx = c.getContext("2d");
          cx.fillStyle = "#ffffff";
          cx.fillRect(0, 0, c.width, c.height);
          cx.drawImage(img, 0, 0, c.width, c.height);
          resolve({ dataUrl: c.toDataURL("image/jpeg", 0.86), mimeType: "image/jpeg" });
        };
        img.src = rawUrl;
      };
      reader.readAsDataURL(file);
    });
  };

  function getUserKeysSafe() {
    try { return JSON.parse(localStorage.getItem("mzai_user_api_keys_v1") || "{}"); }
    catch (e) { return {}; }
  }

  function buildVisionPrompt(opsi) {
    var cfg = opsi || {};
    var judul = (cfg.judulKitab || "").trim();
    var hal = cfg.halaman ? (" halaman " + cfg.halaman) : "";
    var p = "Anda adalah pembaca halaman kitab turats Arab & Indonesia profesional. " +
      "Transkripsikan SELURUH teks yang tampak pada gambar" + (judul ? (" dari kitab " + judul) : "") + hal +
      " secara akurat dan lengkap apa adanya.\n" +
      "Aturan ketat:\n" +
      "- Pertahankan teks Arab asli (termasuk harakat bila tertulis jelas), tanda baca, dan urutan matan/syarah/hasyiyah.\n" +
      "- Pertahankan teks Indonesia/Latin bila ada.\n" +
      "- Jangan meringkas, jangan menerjemahkan, jangan memberi komentar pembuka/penutup, dan jangan memakai markdown (``` atau # atau **).\n" +
      "- Jika ada bagian yang buram/terpotong, tulis seakurat mungkin sesuai konteks bahasa Arab kitab.";
    if (cfg.teksOcrAwal && cfg.teksOcrAwal.trim()) {
      p += "\n\nSebagai pembanding tambahan (bisa mengandung salah baca OCR), berikut draf teks OCR/PDF awal:\n" +
        cfg.teksOcrAwal.trim().slice(0, 3500);
    }
    return p;
  }

  T.bacaHalamanDenganAI = async function (input) {
    var cfg = input || {};
    var imageDataUrl = cfg.imageDataUrl || "";
    var mimeType = cfg.mimeType || "image/jpeg";
    var teksOcrAwal = (cfg.teksOcrAwal || "").trim();
    var judulKitab = (cfg.judulKitab || "").trim();
    var halaman = cfg.halaman || "";
    var keys = getUserKeysSafe();
    var geminiKey = String(keys.gemini || "").trim();
    var openRouterKey = String(keys.openrouter || "").trim();
    var promptText = buildVisionPrompt(cfg);

    // 1. PRIORITAS UTAMA: Cloudflare Worker -> brankaz-mz (tanpa perlu API Key di aplikasi)
    var appCfg = window.MZ_CONFIG || {};
    var workerUrl = String(appCfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").trim();
    var mzToken = "";
    try { mzToken = ("").trim(); } catch (e) {}

    var workerError = "";
    if (workerUrl && (imageDataUrl || teksOcrAwal)) {
      try {
        var workerPayload = {
          action: "bacaHalamanKitabAI",
          args: [{
            imageDataUrl: imageDataUrl,
            mimeType: mimeType,
            teksOcrAwal: teksOcrAwal,
            judulKitab: judulKitab,
            halaman: halaman,
            prompt: promptText
          }]
        };
        if (mzToken) workerPayload.token = mzToken;
        var wRes = await fetch(workerUrl, {
          method: "POST",
          redirect: "follow",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(workerPayload)
        });
        var wRaw = await wRes.text();
        var wData = null;
        try { wData = JSON.parse(wRaw); } catch (e) {}
        if (wRes.ok && wData && wData.ok !== false) {
          var wResult = ("result" in wData) ? wData.result : wData;
          if (wResult && wResult.berhasil !== false && (wResult.text || wResult.jawaban)) {
            return {
              ok: true,
              provider: "Worker (" + (wResult.provider || "brankaz-mz") + ")",
              text: String(wResult.text || wResult.jawaban).trim()
            };
          }
          if (wResult && wResult.error) workerError = String(wResult.error);
        } else if (wData && wData.error) {
          workerError = String(wData.error);
        } else {
          workerError = "HTTP " + wRes.status;
        }
      } catch (eW) {
        workerError = String((eW && eW.message) || eW);
      }
    }

    // 2. Fallback opsional: Gemini Vision langsung bila user menyimpan API Key pribadi
    if (imageDataUrl && geminiKey) {
      var commaIdx = imageDataUrl.indexOf(",");
      var b64 = commaIdx >= 0 ? imageDataUrl.slice(commaIdx + 1) : imageDataUrl;
      var mMatch = imageDataUrl.match(/^data:([^;]+);base64,/);
      var realMime = (mMatch && mMatch[1]) || mimeType;
      var resG = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=" + encodeURIComponent(geminiKey),
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{
              parts: [
                { text: promptText },
                { inline_data: { mime_type: realMime, data: b64 } }
              ]
            }],
            generationConfig: { temperature: 0.1 }
          })
        }
      );
      var dataG = await resG.json();
      var textG = dataG && dataG.candidates && dataG.candidates[0] &&
        dataG.candidates[0].content && dataG.candidates[0].content.parts &&
        dataG.candidates[0].content.parts[0] && dataG.candidates[0].content.parts[0].text;
      if (textG) return { ok: true, provider: "Gemini Vision", text: String(textG).trim() };
    }

    // 3. Fallback opsional: OpenRouter Vision langsung
    if (imageDataUrl && openRouterKey) {
      var resO = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + openRouterKey
        },
        body: JSON.stringify({
          model: "openrouter/free",
          temperature: 0.1,
          messages: [{
            role: "user",
            content: [
              { type: "text", text: promptText },
              { type: "image_url", image_url: { url: imageDataUrl } }
            ]
          }]
        })
      });
      var dataO = await resO.json();
      var textO = dataO && dataO.choices && dataO.choices[0] &&
        dataO.choices[0].message && dataO.choices[0].message.content;
      if (textO) return { ok: true, provider: "OpenRouter Vision", text: String(textO).trim() };
    }

    // 4. Fallback Worker teks lama (diskusiLanjutanIlmiah) bila hanya ada teks OCR untuk dirapikan
    if (teksOcrAwal && workerUrl) {
      var polishPrompt = "Rapikan dan perbaiki kesalahan baca OCR pada teks kitab Arab/Indonesia berikut. " +
        "Pertahankan makna dan struktur asli, jangan menambah komentar pembuka/penutup, jangan memakai simbol markdown.\n\n" +
        teksOcrAwal.slice(0, 6000);
      var payload = {
        action: "diskusiLanjutanIlmiah",
        args: [{
          pertanyaanAwal: "",
          jawabanAwal: "",
          referensi: [],
          riwayat: [],
          pertanyaanDiskusi: polishPrompt,
          aiConfig: { style: "ringkas", modelUtama: "gemini" }
        }]
      };
      if (mzToken) payload.token = mzToken;
      var wRes2 = await fetch(workerUrl, {
        method: "POST",
        redirect: "follow",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      var wData2 = await wRes2.json().catch(function () { return null; });
      var resObj2 = (wData2 && "result" in wData2) ? wData2.result : wData2;
      var jwb2 = resObj2 && (typeof resObj2 === "string" ? resObj2 : (resObj2.jawaban || resObj2.hasil || resObj2.response || resObj2.text));
      if (jwb2 && String(jwb2).trim() && !/^gagal mendapatkan respons ai/i.test(String(jwb2).trim())) {
        return { ok: true, provider: "Worker Koreksi Teks", text: String(jwb2).trim() };
      }
    }

    return {
      ok: false,
      needVisionKey: true,
      message: workerError
        ? ("Worker belum mendukung Vision (" + workerError + "). Perbarui kode Worker Cloudflare Anda dengan action bacaHalamanKitabAI.")
        : "Gagal membaca halaman dengan AI Vision."
    };
  };
})();


/* ===== GLOBAL DOWNLOAD HELPER WITH LOADING ANIMATION & FOLDER NOTIFICATION (v230) ===== */
(function () {
  if (typeof window.mzTriggerSmartDownload === "function") return;
  function ensureDlBanner() {
    let el = document.getElementById("mzGlobalDlBanner");
    if (!el) {
      el = document.createElement("div");
      el.id = "mzGlobalDlBanner";
      el.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:100001;background:#1e1620;color:#fff;border:1.5px solid #d4af37;border-radius:14px;padding:12px 18px;font-size:13px;font-weight:700;box-shadow:0 12px 32px rgba(0,0,0,0.45);display:none;align-items:center;gap:10px;max-width:92vw;line-height:1.45;";
      document.body.appendChild(el);
    }
    return el;
  }
  function showDlStatus(html, autoHideMs) {
    const el = ensureDlBanner();
    el.innerHTML = html;
    el.style.display = "flex";
    clearTimeout(el._hideTimer);
    if (autoHideMs > 0) {
      el._hideTimer = setTimeout(function () { el.style.display = "none"; }, autoHideMs);
    }
  }
  window.mzShowDlLoading = function (msg) {
    showDlStatus('<span style="display:inline-block;width:14px;height:14px;border:2px solid #fff;border-top-color:#d4af37;border-radius:50%;animation:mzDlSpin .7s linear infinite;"></span><span>' + String(msg || "Menyiapkan file unduhan...") + '</span>', 0);
    if (!document.getElementById("mzDlSpinStyle")) {
      const st = document.createElement("style");
      st.id = "mzDlSpinStyle";
      st.textContent = "@keyframes mzDlSpin{to{transform:rotate(360deg)}}";
      document.head.appendChild(st);
    }
  };
  window.mzShowDlDone = function (msg, folderNote) {
    showDlStatus('<span style="color:#6ee7b7;font-size:15px;">✓</span><span>' + String(msg || "Unduhan selesai") + (folderNote ? '<br><small style="font-weight:500;opacity:0.9;">Lokasi: ' + String(folderNote) + '</small>' : '') + '</span>', 5200);
  };
  window.mzTriggerSmartDownload = async function (blob, filename, label) {
    const safeFn = String(filename || "dokumen.txt");
    const desc = String(label || "Dokumen");
    window.mzShowDlLoading("Mengunduh " + safeFn + "...");

    // Prioritas 0 (UTAMA DI APK ANDROID): Simpan ASLI via MediaStore.Downloads (PkDownloadEngine.saveDataUrl)
    if (window.AndroidLauncher && typeof window.AndroidLauncher.saveBlobDataUrl === "function") {
      try {
        const dataUrl = await new Promise(function (resolve, reject) {
          const fr = new FileReader();
          fr.onload = function () { resolve(String(fr.result || "")); };
          fr.onerror = function () { reject(new Error("Gagal membaca data file")); };
          fr.readAsDataURL(blob);
        });
        const safeMime = (blob && blob.type ? blob.type.split(";")[0] : "") || "application/octet-stream";
        const rawRes = window.AndroidLauncher.saveBlobDataUrl(dataUrl, safeFn, safeMime);
        let parsed = {};
        try { parsed = typeof rawRes === "string" ? JSON.parse(rawRes) : (rawRes || {}); } catch (_) {}
        if (parsed && parsed.ok) {
          const loc = parsed.savedPath || ("Downloads/Santri AI_Maktabah Zuhry/" + (parsed.folder || "Arsip") + "/" + (parsed.name || safeFn));
          window.mzShowDlDone("File ASLI tersimpan: " + (parsed.name || safeFn), loc);
          return { ok: true, method: "native_mediastore", folder: loc, uri: parsed.uri || "" };
        }
        window.mzShowDlDone("Gagal simpan native: " + ((parsed && parsed.error) || "tidak diketahui"), "Mencoba metode cadangan...");
      } catch (natErr) {
        window.mzShowDlDone("Bridge native gagal: " + (natErr && natErr.message ? natErr.message : String(natErr)), "Mencoba metode cadangan...");
      }
    }

    // Di Android WebView / tablet, gunakan <a download> langsung agar tidak terpicu AbortError dari showSaveFilePicker
    const isTouchMobile = /Android|iPhone|iPad|iPod|wv/i.test(navigator.userAgent || "") || Boolean(window.Capacitor || window.AndroidLauncher);

    // Prioritas 1: File System Access API hanya di desktop (tanpa jeda setTimeout agar user-activation tidak hilang!)
    if (!isTouchMobile && typeof window.showSaveFilePicker === "function") {
      try {
        const extMatch = safeFn.match(/(\.[a-z0-9]+)$/i);
        const ext = extMatch ? extMatch[1].toLowerCase() : ".txt";
        const mime = (blob && blob.type ? blob.type.split(";")[0] : "") || "application/octet-stream";
        const accept = {};
        accept[mime] = [ext];
        const handle = await window.showSaveFilePicker({
          suggestedName: safeFn,
          types: [{ description: desc, accept: accept }]
        });
        const wr = await handle.createWritable();
        await wr.write(blob);
        await wr.close();
        window.mzShowDlDone("Berhasil disimpan: " + safeFn, "Folder yang Anda pilih di perangkat");
        return { ok: true, method: "picker", folder: "Folder pilihan Anda" };
      } catch (err) {
        if (err && err.name === "AbortError") {
          showDlStatus('<span>Unduhan dibatalkan.</span>', 2000);
          return { ok: false, aborted: true };
        }
      }
    }

    // Prioritas 1b: Web Share API dengan File di Android/iOS (benar-benar menyimpan file ke perangkat/Drive!)
    if (isTouchMobile && typeof navigator.share === "function" && typeof File === "function") {
      try {
        const shareFile = new File([blob], safeFn, { type: (blob && blob.type) || "text/plain" });
        if (!navigator.canShare || navigator.canShare({ files: [shareFile] })) {
          await navigator.share({ title: safeFn, files: [shareFile] });
          window.mzShowDlDone("File dibagikan/disimpan: " + safeFn, "Sesuai aplikasi/folder tujuan yang Anda pilih");
          return { ok: true, method: "share", folder: "Tujuan pilihan Anda" };
        }
      } catch (shErr) {
        if (shErr && shErr.name === "AbortError") {
          window.mzShowDlDone("Berbagi file dibatalkan.", "Gunakan tombol Salin Isi File jika ingin menyalin manual");
          return { ok: false, aborted: true };
        }
      }
    }

    // Prioritas 2: <a download> DOM-attached (berfungsi penuh di Chrome/Edge/Firefox browser)
    try {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = safeFn;
      a.rel = "noopener";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      setTimeout(function () {
        try { a.remove(); } catch (_) {}
        try { URL.revokeObjectURL(url); } catch (_) {}
      }, 3000);
      if (isTouchMobile && (window.Capacitor || window.AndroidLauncher || /\bwv\b/i.test(navigator.userAgent || ""))) {
        window.mzShowDlDone("File dikirim ke WebView: " + safeFn, "Jika tidak muncul di Folder Download, buka di Chrome atau tekan Salin Isi File (WebView APK memblokir unduhan blob langsung).");
      } else {
        window.mzShowDlDone("File diunduh: " + safeFn, "Folder Unduhan / Download perangkat Anda");
      }
      return { ok: true, method: "anchor", folder: "Folder Unduhan / Download perangkat Anda" };
    } catch (e) {
      window.mzShowDlDone("Gagal mengunduh langsung", "Gunakan tombol Salin Isi File");
      return { ok: false, error: e.message || String(e) };
    }
  };
})();
