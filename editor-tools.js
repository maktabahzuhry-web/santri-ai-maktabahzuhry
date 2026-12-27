/* =========================================================
   UTILITAS GLOBAL SANTRI AI: AUDIO TTS, OCR GAMBAR, PDF -> TEKS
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
    if ("value" in el) {
      el.value = teks;
    } else {
      el.textContent = teks;
    }
  }

  function setStatus(statusEl, pesan) {
    if (!statusEl) return;
    var el = typeof statusEl === "string" ? document.getElementById(statusEl) : statusEl;
    if (el) el.textContent = pesan;
  }

  window.MZEditorTools = {
    bacaAudio: function (targetAtauTeks, opsi) {
      var teks = String(ambilTeksTarget(targetAtauTeks)).trim();
      var cfg = opsi || {};
      var lang = cfg.lang || (/[\u0600-\u06FF]/.test(teks) ? "ar-SA" : "id-ID");
      var rate = Number(cfg.rate || 1);
      if (!teks) return;
      if (!("speechSynthesis" in window)) {
        setStatus(cfg.statusEl, "Browser tidak mendukung Web Speech API.");
        return;
      }
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(teks);
      u.lang = lang;
      u.rate = rate;
      u.onstart = function () { setStatus(cfg.statusEl, "Membacakan (" + lang + ")..."); };
      u.onend = function () { setStatus(cfg.statusEl, "Selesai."); };
      u.onerror = function (e) { setStatus(cfg.statusEl, "Error audio: " + e.error); };
      window.speechSynthesis.speak(u);
    },

    stopAudio: function (statusEl) {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      setStatus(statusEl, "Dihentikan.");
    },

    ocrKeTarget: async function (file, targetEl, opsi) {
      var cfg = opsi || {};
      if (!file) {
        setStatus(cfg.statusEl, "Pilih gambar terlebih dahulu.");
        return "";
      }
      try {
        setStatus(cfg.statusEl, "Memuat Tesseract OCR...");
        await muatCDN("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js");
        setStatus(cfg.statusEl, "Membaca teks...");
        var res = await window.Tesseract.recognize(file, cfg.lang || "ara+ind", {
          logger: function (m) {
            if (m.status === "recognizing text") {
              setStatus(cfg.statusEl, "OCR: " + Math.round((m.progress || 0) * 100) + "%");
            }
          }
        });
        var hasil = (res && res.data && res.data.text) ? res.data.text.trim() : "";
        if (targetEl) setTeksTarget(targetEl, hasil);
        setStatus(cfg.statusEl, "OCR selesai.");
        return hasil;
      } catch (err) {
        setStatus(cfg.statusEl, "Gagal OCR: " + err.message);
        throw err;
      }
    },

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
          setStatus(cfg.statusEl, "PDF halaman " + i + "/" + total + "...");
          var page = await pdf.getPage(i);
          var tc = await page.getTextContent();
          var baris = tc.items.map(function (it) { return it.str; }).join(" ");
          out += "\n\n--- Halaman " + i + " ---\n" + baris;
        }
        var hasil = out.trim();
        if (targetEl) setTeksTarget(targetEl, hasil);
        setStatus(cfg.statusEl, "PDF selesai (" + total + " hal).");
        return hasil;
      } catch (err) {
        setStatus(cfg.statusEl, "Gagal PDF: " + err.message);
        throw err;
      }
    },

    simpanLokal: function (jenis, isi) {
      var teks = String(isi || "").trim();
      if (!teks) return false;
      var key = "mzai_studio_arsip_v1";
      var list = [];
      try { list = JSON.parse(localStorage.getItem(key) || "[]"); } catch (e) {}
      list.unshift({ id: Date.now(), jenis: jenis, waktu: new Date().toLocaleString("id-ID"), isi: teks });
      localStorage.setItem(key, JSON.stringify(list.slice(0, 30)));
      return true;
    },

    ambilArsipLokal: function () {
      try { return JSON.parse(localStorage.getItem("mzai_studio_arsip_v1") || "[]"); }
      catch (e) { return []; }
    },

    debatAI: async function (topic, personaA, personaB) {
      var workerUrl = (window.APP_CONFIG && window.APP_CONFIG.WORKER_URL) ||
        "https://brankaz-mz.maktabahzuhry.workers.dev";
      var res = await fetch(workerUrl.replace(/\/+$/, "") + "/api/debate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: topic,
          personaA: personaA || "syafii",
          personaB: personaB || "muqarim"
        })
      });
      return res.json();
    }
  };
})();
