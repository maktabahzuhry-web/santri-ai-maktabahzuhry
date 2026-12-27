/* =========================================================
   UTILITAS GLOBAL SANTRI AI:
   - Audio TTS Multi-Suara (Moderator & Debat AI)
   - OCR Gambar Kitab -> Teks Editable (Tesseract.js)
   - PDF -> Teks (PDF.js)
   - Simpan Database Teks ke Google Drive (via GAS)
   File: editor-tools.js
========================================================= */
(function () {
  function muatCDN(url) {
    return new Promise(function (resolve, reject) {
      if (document.querySelector('script[src="' + url + '"]')) return resolve();
      var s = document.createElement("script");
      s.src = url;
      s.onload = resolve;
      s.onerror = function () { reject(new Error("Gagal memuat: " + url)); };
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

  // Profil karakter suara berbeda untuk simulasi debat
  var PROFIL_SUARA = {
    moderator: { pitch: 1.0, rate: 0.95, label: "Moderator AI" },
    agenA:     { pitch: 0.82, rate: 0.92, label: "AI A (Syafi'i)" },
    agenB:     { pitch: 1.18, rate: 1.02, label: "AI B (Muqarin)" },
    agenC:     { pitch: 0.92, rate: 1.05, label: "AI C (Ushul)" }
  };

  function cariSuara(lang) {
    if (!("speechSynthesis" in window)) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    var exact = voices.find(function (v) { return v.lang && v.lang.toLowerCase() === lang.toLowerCase(); });
    if (exact) return exact;
    var prefix = lang.split("-")[0].toLowerCase();
    return voices.find(function (v) { return v.lang && v.lang.toLowerCase().startsWith(prefix); }) || null;
  }

  window.MZEditorTools = {
    // 1. Baca 1 teks dengan karakter suara tertentu
    bacaAudio: function (targetAtauTeks, opsi) {
      var teks = String(ambilTeksTarget(targetAtauTeks)).trim();
      var cfg = opsi || {};
      var peran = PROFIL_SUARA[cfg.peran] || PROFIL_SUARA.moderator;
      var lang = cfg.lang || (/[\u0600-\u06FF]/.test(teks) ? "ar-SA" : "id-ID");
      if (!teks || !("speechSynthesis" in window)) return;

      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(teks);
      var voice = cariSuara(lang);
      if (voice) u.voice = voice;
      u.lang = lang;
      u.pitch = cfg.pitch || peran.pitch;
      u.rate = cfg.rate || peran.rate;
      u.onstart = function () { setStatus(cfg.statusEl, peran.label + " sedang berbicara..."); };
      u.onend = function () { setStatus(cfg.statusEl, "Selesai."); };
      u.onerror = function (e) { setStatus(cfg.statusEl, "Error audio: " + e.error); };
      window.speechSynthesis.speak(u);
    },

    // 2. Bacakan seluruh giliran debat secara berurutan dengan suara berbeda
    putarDebatAudio: function (turns, statusEl) {
      if (!("speechSynthesis" in window)) {
        setStatus(statusEl, "Browser tidak mendukung Web Speech API.");
        return;
      }
      if (!Array.isArray(turns) || turns.length === 0) return;

      window.speechSynthesis.cancel();
      var indeks = 0;

      function putarBerikutnya() {
        if (indeks >= turns.length) {
          setStatus(statusEl, "Seluruh sesi debat audio selesai.");
          return;
        }
        var turn = turns[indeks++];
        var keyPeran = turn.peran || (indeks === 1 ? "moderator" : (indeks % 2 === 0 ? "agenA" : "agenB"));
        var profil = PROFIL_SUARA[keyPeran] || PROFIL_SUARA.moderator;
        var teksBersih = String(turn.message || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
        var lang = turn.lang || (/[\u0600-\u06FF]/.test(teksBersih) ? "ar-SA" : "id-ID");

        var u = new SpeechSynthesisUtterance(teksBersih);
        var voice = cariSuara(lang);
        if (voice) u.voice = voice;
        u.lang = lang;
        u.pitch = profil.pitch;
        u.rate = profil.rate;
        u.onstart = function () {
          setStatus(statusEl, "Giliran " + (turn.speaker || profil.label) + " sedang berbicara...");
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
        setStatus(cfg.statusEl, "Pilih foto halaman kitab terlebih dahulu.");
        return "";
      }
      try {
        setStatus(cfg.statusEl, "Memuat mesin OCR...");
        await muatCDN("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js");
        setStatus(cfg.statusEl, "AI sedang membaca teks dari foto...");
        var res = await window.Tesseract.recognize(file, cfg.lang || "ara+ind", {
          logger: function (m) {
            if (m.status === "recognizing text") {
              setStatus(cfg.statusEl, "Membaca teks: " + Math.round((m.progress || 0) * 100) + "%");
            }
          }
        });
        var hasil = (res && res.data && res.data.text) ? res.data.text.trim() : "";
        if (targetEl) setTeksTarget(targetEl, hasil);
        setStatus(cfg.statusEl, "Selesai! Teks siap diedit atau disimpan ke Google Drive.");
        return hasil;
      } catch (err) {
        setStatus(cfg.statusEl, "Gagal membaca gambar: " + err.message);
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
        var out = "";
        for (var i = 1; i <= total; i++) {
          setStatus(cfg.statusEl, "Mengekstrak halaman " + i + "/" + total + "...");
          var page = await pdf.getPage(i);
          var tc = await page.getTextContent();
          var baris = tc.items.map(function (it) { return it.str; }).join(" ");
          out += "\n\n--- Halaman " + i + " ---\n" + baris;
        }
        var hasil = out.trim();
        if (targetEl) setTeksTarget(targetEl, hasil);
        setStatus(cfg.statusEl, "PDF selesai (" + total + " halaman). Siap disimpan ke Google Drive.");
        return hasil;
      } catch (err) {
        setStatus(cfg.statusEl, "Gagal ekstrak PDF: " + err.message);
        throw err;
      }
    },

    // 5. Simpan Teks Data Kitab / Arsip Langsung ke Google Drive (via Apps Script)
    simpanKeDrive: function (kategori, judul, isiTeks, statusEl) {
      var teks = String(isiTeks || "").trim();
      if (!teks) {
        setStatus(statusEl, "Teks masih kosong.");
        return Promise.reject(new Error("Teks kosong"));
      }
      setStatus(statusEl, "Menyimpan ke Google Drive...");
      return new Promise(function (resolve, reject) {
        if (window.google && google.script && google.script.run) {
          google.script.run
            .withSuccessHandler(function (res) {
              setStatus(statusEl, "Tersimpan di Google Drive: " + (res.namaFile || judul));
              resolve(res);
            })
            .withFailureHandler(function (err) {
              setStatus(statusEl, "Gagal simpan ke Drive: " + err.message);
              reject(err);
            })
            .simpanTeksKeDrive(kategori, judul, teks);
        } else {
          setStatus(statusEl, "Koneksi Apps Script belum aktif.");
          reject(new Error("GAS bridge belum siap"));
        }
      });
    },

    // 6. Debat Antar Mesin AI (Moderator + AI A + AI B)
    debatAI: async function (topic, personaA, personaB) {
      var workerUrl = (window.APP_CONFIG && window.APP_CONFIG.WORKER_URL) ||
        "https://brankaz-mz.maktabahzuhry.workers.dev";
      var res = await fetch(workerUrl.replace(/\/+$/, "") + "/api/debate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: topic,
          personaA: personaA || "syafii",
          personaB: personaB || "muqarim",
          withModerator: true
        })
      });
      return res.json();
    }
  };
})();
