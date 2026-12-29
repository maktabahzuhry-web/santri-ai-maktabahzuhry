/* ============================================================================
   SANTRI AI — MAKTABAH ZUHRY
   pdf-studio.js — Pembaca & Studio PDF Mandiri (terinspirasi PDFCraft)
   Fitur (ringan, 100% di browser tanpa file WASM besar):
   - Tampilan PDF asli 100% presisi (logo, kop, font, tabel) via PDF.js
   - Blok/seleksi teks langsung di atas halaman PDF (textLayer)
   - Bar aksi cepat saat teks diblok: Kutip Otomatis, Sorot, Kirim ke Draf, Tanya AI
   - Daftar Kutipan & Sorotan tersimpan (klik langsung lompat ke halaman)
   - Cari kata di seluruh halaman PDF
   - Tanya AI langsung membaca isi PDF (RAG lokal + kutipan nomor halaman)
   - Baca halaman scan via OCR / Vision AI (bacaHalamanKitabAI di Worker)
   - Alat Kelola PDF (ala PDFCraft via pdf-lib): Gabung, Pisah/Ambil Halaman, Putar
   - Mode Gelap/Terang nyaman dibaca, Zoom, Thumbnail kartu halaman
============================================================================ */
(function () {
  var QUOTES_KEY = "mz_pdf_studio_quotes_v1";
  var PDF_LIB_CDN = "https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js";
  var PDFJS_CDN = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
  var PDFJS_WORKER = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

  var st = {
    open: false,
    pdfDoc: null,
    pdfBytes: null,
    fileName: "",
    numPages: 0,
    pageNum: 1,
    scale: 1.15,
    rotation: 0,
    darkPage: false,
    pageTexts: {},
    renderTask: null,
    activeSideTab: "ai", // ai | quotes | search | pages | tools
    quotes: loadQuotes()
  };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadQuotes() {
    try { return JSON.parse(localStorage.getItem(QUOTES_KEY) || "[]") || []; }
    catch (e) { return []; }
  }

  function saveQuotes() {
    try { localStorage.setItem(QUOTES_KEY, JSON.stringify(st.quotes)); } catch (e) {}
  }

  function toast(msg) {
    var el = document.getElementById("mzPdfToast");
    if (!el) return;
    el.textContent = msg;
    el.style.opacity = "1";
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.style.opacity = "0"; }, 2600);
  }

  function loadScript(src, checkFn) {
    if (checkFn()) return Promise.resolve();
    return new Promise(function (resolve, reject) {
      var exist = document.querySelector('script[data-mz-ps="' + src + '"]');
      if (exist) {
        exist.addEventListener("load", resolve);
        exist.addEventListener("error", function () { reject(new Error("Gagal memuat library.")); });
        return;
      }
      var s = document.createElement("script");
      s.src = src;
      s.setAttribute("data-mz-ps", src);
      s.onload = resolve;
      s.onerror = function () { reject(new Error("Gagal memuat " + src)); };
      document.head.appendChild(s);
    });
  }

  async function ensurePdfJs() {
    if (window.pdfjsLib) {
      if (!window.pdfjsLib.GlobalWorkerOptions.workerSrc) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
      }
      return window.pdfjsLib;
    }
    await loadScript(PDFJS_CDN, function () { return Boolean(window.pdfjsLib); });
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
    return window.pdfjsLib;
  }

  async function ensurePdfLib() {
    await loadScript(PDF_LIB_CDN, function () { return Boolean(window.PDFLib); });
    return window.PDFLib;
  }

  function injectStyles() {
    if (document.getElementById("mzPdfStudioCss")) return;
    var style = document.createElement("style");
    style.id = "mzPdfStudioCss";
    style.textContent = [
      "#mzPdfStudioOverlay{position:fixed;inset:0;z-index:99990;background:#0e1714;color:#f5efe0;display:flex;flex-direction:column;font-family:'Plus Jakarta Sans',system-ui,sans-serif;}",
      ".mzps-top{display:flex;align-items:center;gap:8px;padding:8px 12px;background:#13211c;border-bottom:1px solid rgba(228,199,134,0.28);flex-wrap:wrap;}",
      ".mzps-title{font-weight:800;font-size:13.5px;color:#e4c786;margin-right:auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:260px;}",
      ".mzps-btn{background:rgba(228,199,134,0.12);color:#f5efe0;border:1px solid rgba(228,199,134,0.34);border-radius:7px;padding:5px 10px;font-size:12px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:5px;white-space:nowrap;}",
      ".mzps-btn:hover{background:rgba(228,199,134,0.24);}",
      ".mzps-btn-gold{background:#a98142;color:#fff;border-color:#e4c786;}",
      ".mzps-btn-gold:hover{background:#c2954e;}",
      ".mzps-body{flex:1;display:flex;min-height:0;overflow:hidden;}",
      ".mzps-stage{flex:1;overflow:auto;background:#1a2220;padding:16px;display:flex;flex-direction:column;align-items:center;position:relative;}",
      ".mzps-page-wrap{position:relative;background:#fff;box-shadow:0 8px 28px rgba(0,0,0,0.45);border-radius:4px;overflow:hidden;}",
      ".mzps-page-wrap.is-dark canvas{filter:invert(0.92) hue-rotate(180deg);}",
      ".mzps-text-layer{position:absolute;inset:0;overflow:hidden;line-height:1;opacity:0.28;user-select:text;-webkit-user-select:text;cursor:text;}",
      ".mzps-text-layer span{color:transparent;position:absolute;white-space:pre;transform-origin:0% 0%;}",
      ".mzps-text-layer ::selection{background:rgba(245,158,11,0.58);color:transparent;}",
      ".mzps-side{width:320px;max-width:92vw;background:#13211c;border-left:1px solid rgba(228,199,134,0.25);display:flex;flex-direction:column;min-height:0;}",
      ".mzps-tabs{display:grid;grid-template-columns:repeat(5,1fr);border-bottom:1px solid rgba(228,199,134,0.22);}",
      ".mzps-tab{background:transparent;border:none;color:#cbd5d1;padding:8px 2px;font-size:11px;font-weight:700;cursor:pointer;border-bottom:2px solid transparent;}",
      ".mzps-tab.is-active{color:#e4c786;border-bottom-color:#e4c786;background:rgba(228,199,134,0.08);}",
      ".mzps-side-content{flex:1;overflow:auto;padding:10px;font-size:12.5px;line-height:1.55;}",
      ".mzps-card{background:rgba(255,255,255,0.06);border:1px solid rgba(228,199,134,0.2);border-radius:8px;padding:9px;margin-bottom:8px;}",
      ".mzps-input,.mzps-textarea{width:100%;box-sizing:border-box;background:#0c1512;color:#f5efe0;border:1px solid rgba(228,199,134,0.3);border-radius:7px;padding:7px 9px;font-size:12px;font-family:inherit;}",
      ".mzps-sel-bar{position:fixed;bottom:16px;left:50%;transform:translateX(-50%);z-index:100000;background:#13211c;border:1px solid #e4c786;border-radius:999px;padding:6px 10px;display:none;align-items:center;gap:6px;box-shadow:0 8px 26px rgba(0,0,0,0.5);flex-wrap:wrap;max-width:94vw;}",
      "#mzPdfToast{position:fixed;top:64px;left:50%;transform:translateX(-50%);z-index:100010;background:#0a3429;color:#f8e7b8;border:1px solid #e4c786;padding:7px 14px;border-radius:999px;font-size:12px;font-weight:700;opacity:0;pointer-events:none;transition:opacity .2s;}",
      ".mzps-empty{max-width:440px;margin:60px auto;text-align:center;padding:24px;border:1.5px dashed rgba(228,199,134,0.4);border-radius:14px;background:rgba(19,33,28,0.65);}",
      ".mzps-thumbs{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;}",
      ".mzps-thumb{border:1px solid rgba(228,199,134,0.22);border-radius:6px;padding:4px;cursor:pointer;text-align:center;background:#0d1714;}",
      ".mzps-thumb.is-active{border-color:#e4c786;background:rgba(228,199,134,0.14);}",
      ".mzps-thumb canvas{width:100%;height:auto;display:block;border-radius:3px;}",
      "@media(max-width:860px){.mzps-body{flex-direction:column;}.mzps-side{width:100%;max-width:100%;height:42vh;border-left:none;border-top:1px solid rgba(228,199,134,0.25);}}"
    ].join("");
    document.head.appendChild(style);
  }

  function buildOverlay() {
    injectStyles();
    if (document.getElementById("mzPdfStudioOverlay")) return;
    var el = document.createElement("div");
    el.id = "mzPdfStudioOverlay";
    el.innerHTML =
      '<div class="mzps-top">' +
        '<button type="button" class="mzps-btn" onclick="MZPdfStudio.tutup()">← Kembali</button>' +
        '<div class="mzps-title" id="mzpsDocTitle">📕 PDF Studio — Santri AI</div>' +
        '<label class="mzps-btn mzps-btn-gold" style="cursor:pointer;">📂 Buka PDF<input type="file" accept=".pdf,application/pdf" style="display:none" onchange="MZPdfStudio.muatFile(this.files[0]);this.value=\'\';"></label>' +
        '<button type="button" class="mzps-btn" onclick="MZPdfStudio.prevPage()">◀</button>' +
        '<span style="font-size:12px;font-weight:700;white-space:nowrap;"><input id="mzpsPageInput" type="number" min="1" value="1" style="width:46px;text-align:center;background:#0c1512;color:#f8e7b8;border:1px solid rgba(228,199,134,0.35);border-radius:5px;padding:3px;" onchange="MZPdfStudio.gotoPage(this.value)"> / <span id="mzpsTotalPages">0</span></span>' +
        '<button type="button" class="mzps-btn" onclick="MZPdfStudio.nextPage()">▶</button>' +
        '<button type="button" class="mzps-btn" onclick="MZPdfStudio.zoom(-0.2)" title="Perkecil">−</button>' +
        '<button type="button" class="mzps-btn" onclick="MZPdfStudio.zoom(0.2)" title="Perbesar">+</button>' +
        '<button type="button" class="mzps-btn" onclick="MZPdfStudio.rotate()" title="Putar 90°">↻</button>' +
        '<button type="button" class="mzps-btn" onclick="MZPdfStudio.toggleDark()" title="Mode Baca Gelap/Terang">🌙</button>' +
      '</div>' +
      '<div class="mzps-body">' +
        '<div class="mzps-stage" id="mzpsStage">' +
          '<div class="mzps-empty">' +
            '<div style="font-size:38px;margin-bottom:8px;">📕</div>' +
            '<div style="font-size:16px;font-weight:800;color:#e4c786;margin-bottom:6px;">PDF Studio Mandiri</div>' +
            '<div style="font-size:12.5px;color:#d6d0c0;line-height:1.6;margin-bottom:14px;">Buka PDF asli lengkap dengan logo, kop, dan tata letaknya. Anda bisa <strong>memblok teks</strong> untuk dikutip otomatis, meminta <strong>AI membaca &amp; mengutip halaman PDF</strong>, atau <strong>gabung/pisah/putar halaman</strong> ala PDFCraft.</div>' +
            '<label class="mzps-btn mzps-btn-gold" style="padding:9px 18px;font-size:13px;cursor:pointer;">📂 Pilih File PDF<input type="file" accept=".pdf,application/pdf" style="display:none" onchange="MZPdfStudio.muatFile(this.files[0]);this.value=\'\';"></label>' +
          '</div>' +
        '</div>' +
        '<div class="mzps-side">' +
          '<div class="mzps-tabs">' +
            '<button type="button" class="mzps-tab is-active" data-tab="ai" onclick="MZPdfStudio.setTab(\'ai\')">✨ AI</button>' +
            '<button type="button" class="mzps-tab" data-tab="quotes" onclick="MZPdfStudio.setTab(\'quotes\')">❝ Kutip</button>' +
            '<button type="button" class="mzps-tab" data-tab="search" onclick="MZPdfStudio.setTab(\'search\')">🔍 Cari</button>' +
            '<button type="button" class="mzps-tab" data-tab="pages" onclick="MZPdfStudio.setTab(\'pages\')">🗂 Hal</button>' +
            '<button type="button" class="mzps-tab" data-tab="tools" onclick="MZPdfStudio.setTab(\'tools\')">🛠 Alat</button>' +
          '</div>' +
          '<div class="mzps-side-content" id="mzpsSideContent"></div>' +
        '</div>' +
      '</div>' +
      '<div class="mzps-sel-bar" id="mzpsSelBar">' +
        '<button type="button" class="mzps-btn mzps-btn-gold" onclick="MZPdfStudio.aksiSeleksi(\'kutip\')">❝ Simpan Kutipan</button>' +
        '<button type="button" class="mzps-btn" onclick="MZPdfStudio.aksiSeleksi(\'draf\')">📝 Kirim ke Draf</button>' +
        '<button type="button" class="mzps-btn" onclick="MZPdfStudio.aksiSeleksi(\'tanya\')">✨ Tanya AI</button>' +
        '<button type="button" class="mzps-btn" onclick="MZPdfStudio.aksiSeleksi(\'salin\')">📋 Salin</button>' +
      '</div>' +
      '<div id="mzPdfToast"></div>';
    document.body.appendChild(el);
    document.addEventListener("selectionchange", onSelectionChange);
    renderSideTab();
  }

  function getSelectedTextClean() {
    var sel = window.getSelection ? window.getSelection() : null;
    if (!sel) return "";
    var txt = String(sel.toString() || "").replace(/\s+/g, " ").trim();
    if (!txt) return "";
    var stage = document.getElementById("mzpsStage");
    if (stage && sel.anchorNode && stage.contains(sel.anchorNode)) return txt;
    return "";
  }

  function onSelectionChange() {
    var bar = document.getElementById("mzpsSelBar");
    if (!bar || !st.open) return;
    var txt = getSelectedTextClean();
    bar.style.display = txt.length >= 3 ? "flex" : "none";
  }

  async function renderCurrentPage() {
    if (!st.pdfDoc) return;
    var stage = document.getElementById("mzpsStage");
    if (!stage) return;
    if (st.renderTask && typeof st.renderTask.cancel === "function") {
      try { st.renderTask.cancel(); } catch (e) {}
    }

    var page = await st.pdfDoc.getPage(st.pageNum);
    var vp = page.getViewport({ scale: st.scale, rotation: st.rotation });
    var dpr = Math.min(window.devicePixelRatio || 1, 2);

    stage.innerHTML = "";
    var wrap = document.createElement("div");
    wrap.className = "mzps-page-wrap" + (st.darkPage ? " is-dark" : "");
    wrap.style.width = Math.round(vp.width) + "px";
    wrap.style.height = Math.round(vp.height) + "px";

    var canvas = document.createElement("canvas");
    canvas.width = Math.round(vp.width * dpr);
    canvas.height = Math.round(vp.height * dpr);
    canvas.style.width = Math.round(vp.width) + "px";
    canvas.style.height = Math.round(vp.height) + "px";
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var textLayer = document.createElement("div");
    textLayer.className = "mzps-text-layer";
    wrap.appendChild(canvas);
    wrap.appendChild(textLayer);
    stage.appendChild(wrap);

    var pgIn = document.getElementById("mzpsPageInput");
    var totEl = document.getElementById("mzpsTotalPages");
    if (pgIn) pgIn.value = String(st.pageNum);
    if (totEl) totEl.textContent = String(st.numPages);

    st.renderTask = page.render({ canvasContext: ctx, viewport: vp });
    await st.renderTask.promise;

    // Render lapisan teks agar bisa diblok / diseleksi langsung
    var tc = await page.getTextContent();
    if (window.pdfjsLib && typeof window.pdfjsLib.renderTextLayer === "function") {
      try {
        await window.pdfjsLib.renderTextLayer({
          textContentSource: tc,
          container: textLayer,
          viewport: vp,
          textDivs: []
        }).promise;
      } catch (eTl) {
        fallbackTextLayer(tc, vp, textLayer);
      }
    } else {
      fallbackTextLayer(tc, vp, textLayer);
    }

    if (!st.pageTexts[st.pageNum]) {
      st.pageTexts[st.pageNum] = (tc.items || []).map(function (it) { return it.str + (it.hasEOL ? "\n" : " "); }).join("").replace(/\s+/g, " ").trim();
    }
  }

  function fallbackTextLayer(tc, vp, container) {
    var pdfjs = window.pdfjsLib;
    (tc.items || []).forEach(function (it) {
      if (!it || !it.str) return;
      var tx = pdfjs.Util.transform(vp.transform, it.transform);
      var span = document.createElement("span");
      span.textContent = it.str;
      var fontHeight = Math.hypot(tx[2], tx[3]);
      span.style.left = tx[4] + "px";
      span.style.top = (tx[5] - fontHeight) + "px";
      span.style.fontSize = Math.max(6, fontHeight) + "px";
      span.style.fontFamily = it.fontName || "sans-serif";
      container.appendChild(span);
    });
  }

  async function extractAllTextInBackground() {
    if (!st.pdfDoc) return;
    var maxP = Math.min(st.numPages, 80);
    for (var p = 1; p <= maxP; p++) {
      if (st.pageTexts[p] != null) continue;
      try {
        var page = await st.pdfDoc.getPage(p);
        var tc = await page.getTextContent();
        st.pageTexts[p] = (tc.items || []).map(function (it) { return it.str + (it.hasEOL ? "\n" : " "); }).join("").replace(/\s+/g, " ").trim();
      } catch (e) {
        st.pageTexts[p] = "";
      }
    }
  }

  async function muatFile(file) {
    if (!file) return;
    try {
      toast("Membuka PDF...");
      var pdfjs = await ensurePdfJs();
      var buf = await file.arrayBuffer();
      st.pdfBytes = buf.slice(0);
      st.fileName = file.name || "Dokumen.pdf";
      st.pageTexts = {};
      st.rotation = 0;
      st.pageNum = 1;
      st.pdfDoc = await pdfjs.getDocument({ data: buf }).promise;
      st.numPages = st.pdfDoc.numPages;

      var titleEl = document.getElementById("mzpsDocTitle");
      if (titleEl) titleEl.textContent = "📕 " + st.fileName;
      await renderCurrentPage();
      toast("PDF siap! Blok teks untuk mengutip atau tanya AI.");
      extractAllTextInBackground();
      if (st.activeSideTab === "pages") renderSideTab();
    } catch (err) {
      toast("Gagal membuka PDF: " + (err.message || err));
    }
  }

  async function muatBuffer(buf, displayName) {
    var pdfjs = await ensurePdfJs();
    st.pdfBytes = buf.slice(0);
    st.fileName = displayName || "Artikel.pdf";
    st.pageTexts = {};
    st.rotation = 0;
    st.pageNum = 1;
    st.pdfDoc = await pdfjs.getDocument({ data: buf }).promise;
    st.numPages = st.pdfDoc.numPages;
    var titleEl = document.getElementById("mzpsDocTitle");
    if (titleEl) titleEl.textContent = "📕 " + st.fileName;
    await renderCurrentPage();
    toast("PDF siap! Blok teks untuk mengutip atau tanya AI.");
    extractAllTextInBackground();
    if (st.activeSideTab === "pages") renderSideTab();
  }

  async function muatBlob(blob, displayName) {
    if (!blob) return;
    buka();
    try {
      toast("Membuka PDF...");
      var buf = await blob.arrayBuffer();
      await muatBuffer(buf, displayName || "Artikel.pdf");
    } catch (err) {
      toast("Gagal membuka PDF: " + (err.message || err));
    }
  }

  async function muatUrl(pdfUrl, displayName) {
    if (!pdfUrl) return;
    buka();
    try {
      toast("Membuka PDF online tanpa menyimpan...");
      var blob = null;
      try {
        var r1 = await fetch(pdfUrl, { redirect: "follow" });
        if (r1.ok) {
          var b1 = await r1.blob();
          if (b1 && b1.size > 1024 && (/pdf/i.test(b1.type || "") || /\.pdf(\?|$)/i.test(pdfUrl))) {
            blob = b1;
          }
        }
      } catch (e) {}
      if (!blob) {
        var cfg = window.MZ_CONFIG || {};
        var workerBase = String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").replace(/\/+$/, "");
        var mzToken = "";
        try { mzToken = (localStorage.getItem("mz_api_token") || cfg.API_TOKEN || "").trim(); } catch (e) {}
        var headers = { "Content-Type": "application/json" };
        if (mzToken) headers["X-App-Token"] = mzToken;
        var r2 = await fetch(workerBase + "/api/fetch-pdf", {
          method: "POST",
          headers: headers,
          body: JSON.stringify({ url: pdfUrl })
        });
        if (!r2.ok) throw new Error("HTTP " + r2.status);
        blob = await r2.blob();
      }
      var buf = await blob.arrayBuffer();
      await muatBuffer(buf, displayName || "Artikel_Online.pdf");
    } catch (err) {
      toast("Gagal membuka PDF online: " + (err.message || err));
    }
  }

  function formatCitation(text, pageNum, fileName) {
    var cleanName = String(fileName || "Dokumen PDF").replace(/\.pdf$/i, "");
    return '“' + text + '”\n— (' + cleanName + ', hlm. ' + pageNum + ')';
  }

  function kirimKeDraf(text) {
    var key = "mz_pn_draf_karya_v1";
    try {
      var draf = JSON.parse(localStorage.getItem(key) || "{}");
      draf.s4 = (draf.s4 ? draf.s4 + "\n\n" : "") + text;
      localStorage.setItem(key, JSON.stringify(draf));
      toast("Kutipan masuk ke Draf Karya (Pembahasan)!");
    } catch (e) {
      toast("Gagal menyimpan ke Draf.");
    }
  }

  async function aksiSeleksi(aksi) {
    var txt = getSelectedTextClean();
    if (!txt) { toast("Blok teks di halaman PDF dulu."); return; }
    var cite = formatCitation(txt, st.pageNum, st.fileName);

    if (aksi === "salin") {
      try { await navigator.clipboard.writeText(cite); toast("Kutipan disalin beserta nomor halaman!"); }
      catch (e) { toast("Salin manual: tekan Ctrl+C."); }
    } else if (aksi === "kutip") {
      st.quotes.unshift({
        id: "QT_" + Date.now(),
        file: st.fileName || "Dokumen.pdf",
        page: st.pageNum,
        text: txt,
        createdAt: new Date().toISOString()
      });
      saveQuotes();
      toast("Kutipan disimpan (hlm. " + st.pageNum + ")!");
      if (st.activeSideTab === "quotes") renderSideTab();
    } else if (aksi === "draf") {
      kirimKeDraf(cite);
    } else if (aksi === "tanya") {
      setTab("ai");
      setTimeout(function () {
        var inp = document.getElementById("mzpsAiInput");
        if (inp) inp.value = "Jelaskan dan buatkan kutipan akademik dari teks ini (hlm. " + st.pageNum + "):\n" + txt;
      }, 60);
    }
    var bar = document.getElementById("mzpsSelBar");
    if (bar) bar.style.display = "none";
  }

  function cariPotonganRelevan(pertanyaan, maxChunks) {
    var tokens = String(pertanyaan || "").toLowerCase().split(/\s+/).filter(function (w) { return w.length >= 3; });
    var scored = [];
    Object.keys(st.pageTexts).forEach(function (pgStr) {
      var pg = Number(pgStr);
      var txt = st.pageTexts[pg] || "";
      if (!txt) return;
      var low = txt.toLowerCase();
      var score = 0;
      tokens.forEach(function (t) {
        if (low.indexOf(t) >= 0) score += 1;
      });
      if (score > 0) scored.push({ page: pg, text: txt.slice(0, 1400), score: score });
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    if (!scored.length && st.pageTexts[st.pageNum]) {
      return [{ page: st.pageNum, text: st.pageTexts[st.pageNum].slice(0, 1800) }];
    }
    return scored.slice(0, maxChunks || 4);
  }

  async function callWorker(promptText) {
    var cfg = window.MZ_CONFIG || {};
    var workerUrl = String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").trim();
    var token = "";
    try { token = (localStorage.getItem("mz_api_token") || cfg.API_TOKEN || "").trim(); } catch (e) {}
    var payload = {
      action: "diskusiLanjutanIlmiah",
      args: [{
        pertanyaanAwal: "",
        jawabanAwal: "",
        referensi: [],
        riwayat: [],
        pertanyaanDiskusi: promptText,
        aiConfig: { style: "moderat", modelUtama: "gemini" }
      }]
    };
    if (token) payload.token = token;
    var r = await fetch(workerUrl, {
      method: "POST",
      redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    var d = await r.json().catch(function () { return null; });
    if (!r.ok || !d || d.ok === false) throw new Error((d && d.error) || ("HTTP " + r.status));
    var res = ("result" in d) ? d.result : d;
    if (res && res.berhasil === false) throw new Error(res.error || res.jawaban || "AI gagal merespons.");
    return String((res && (res.jawaban || res.text)) || "").trim();
  }

  async function tanyaAI() {
    var inp = document.getElementById("mzpsAiInput");
    var out = document.getElementById("mzpsAiOut");
    if (!inp || !out) return;
    var q = inp.value.trim();
    if (!q) { toast("Tulis pertanyaan dulu."); return; }
    if (!st.pdfDoc) { out.textContent = "Buka file PDF terlebih dahulu."; return; }
    out.textContent = "⏳ Mencari halaman relevan & bertanya ke AI...";
    await extractAllTextInBackground();
    var chunks = cariPotonganRelevan(q, 4);
    var contextText = chunks.map(function (c) { return "[Halaman " + c.page + "]\n" + c.text; }).join("\n\n");
    var prompt = "Anda adalah asisten riset akademik. Jawab pertanyaan pengguna HANYA berdasarkan kutipan PDF di bawah ini. " +
      "Sertakan kutipan kalimat penting beserta nomor halamannya (contoh: hlm. 3). Jika teks tidak tersedia, katakan bahwa halaman perlu dibaca OCR.\n\n" +
      "DOKUMEN: " + st.fileName + "\n\nKUTIPAN PDF:\n" + contextText + "\n\nPERTANYAAN:\n" + q;
    try {
      var ans = await callWorker(prompt);
      window._mzpsLastAiAns = ans;
      out.innerHTML = '<div style="white-space:pre-wrap;">' + esc(ans) + '</div>' +
        '<div style="margin-top:8px;display:flex;gap:6px;">' +
        '<button type="button" class="mzps-btn" onclick="MZPdfStudio.kirimAiKeDraf()">📝 Ke Draf</button>' +
        '<button type="button" class="mzps-btn" onclick="MZPdfStudio.salinLastAi()">📋 Salin</button></div>';
    } catch (err) {
      out.textContent = "⚠ Gagal: " + (err.message || err);
    }
  }

  async function ocrHalamanAktif() {
    var out = document.getElementById("mzpsAiOut");
    if (!st.pdfDoc) { toast("Buka PDF dulu."); return; }
    if (out) out.textContent = "⏳ Membaca halaman " + st.pageNum + " dengan Vision AI...";
    try {
      var page = await st.pdfDoc.getPage(st.pageNum);
      var vp = page.getViewport({ scale: 1.5, rotation: st.rotation });
      var c = document.createElement("canvas");
      c.width = Math.round(vp.width);
      c.height = Math.round(vp.height);
      await page.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise;
      var dataUrl = c.toDataURL("image/jpeg", 0.82);

      var cfg = window.MZ_CONFIG || {};
      var workerUrl = String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").trim();
      var payload = {
        action: "bacaHalamanKitabAI",
        args: [{ imageDataUrl: dataUrl, mimeType: "image/jpeg", judulKitab: st.fileName, halaman: st.pageNum }]
      };
      var r = await fetch(workerUrl, {
        method: "POST",
        redirect: "follow",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      var d = await r.json().catch(function () { return null; });
      var res = d && ("result" in d ? d.result : d);
      if (!r.ok || !res || res.berhasil === false || !(res.text || res.jawaban)) {
        throw new Error((res && res.error) || (d && d.error) || "Gagal membaca OCR.");
      }
      var hasil = String(res.text || res.jawaban).trim();
      st.pageTexts[st.pageNum] = hasil;
      window._mzpsLastAiAns = hasil;
      if (out) {
        out.innerHTML = '<div style="font-size:11px;color:#e4c786;margin-bottom:4px;">✓ Hasil baca halaman ' + st.pageNum + ' (disimpan untuk pencarian AI):</div>' +
          '<div style="white-space:pre-wrap;direction:auto;">' + esc(hasil) + '</div>' +
          '<div style="margin-top:8px;display:flex;gap:6px;">' +
          '<button type="button" class="mzps-btn" onclick="MZPdfStudio.kirimAiKeDraf()">📝 Ke Draf</button>' +
          '<button type="button" class="mzps-btn" onclick="MZPdfStudio.salinLastAi()">📋 Salin</button></div>';
      }
    } catch (err) {
      if (out) out.textContent = "⚠ Gagal OCR: " + (err.message || err);
    }
  }

  function cariKata() {
    var inp = document.getElementById("mzpsSearchInput");
    var out = document.getElementById("mzpsSearchOut");
    if (!inp || !out) return;
    var q = inp.value.trim().toLowerCase();
    if (!q) { out.innerHTML = ""; return; }
    var hits = [];
    Object.keys(st.pageTexts).forEach(function (pgStr) {
      var pg = Number(pgStr);
      var txt = st.pageTexts[pg] || "";
      var idx = txt.toLowerCase().indexOf(q);
      if (idx >= 0) {
        var snippet = txt.slice(Math.max(0, idx - 45), idx + q.length + 75);
        hits.push('<div class="mzps-card" style="cursor:pointer;" onclick="MZPdfStudio.gotoPage(' + pg + ')">' +
          '<div style="font-weight:700;color:#e4c786;margin-bottom:3px;">Halaman ' + pg + '</div>' +
          '<div style="font-size:11.5px;">...' + esc(snippet) + '...</div></div>');
      }
    });
    out.innerHTML = hits.length ? hits.join("") : '<div style="opacity:.75;">Tidak ditemukan. Untuk PDF scan, gunakan tombol Baca Halaman (OCR) di tab AI.</div>';
  }

  function downloadBytes(bytes, name) {
    var blob = new Blob([bytes], { type: "application/pdf" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    toast("Berhasil mengunduh: " + name);
  }

  function parsePageRange(str, total) {
    var set = {};
    String(str || "").split(",").forEach(function (part) {
      var p = part.trim();
      if (!p) return;
      var m = p.match(/^(\d+)\s*-\s*(\d+)$/);
      if (m) {
        var a = Math.max(1, Number(m[1])), b = Math.min(total, Number(m[2]));
        for (var i = a; i <= b; i++) set[i] = true;
      } else if (/^\d+$/.test(p)) {
        var n = Number(p);
        if (n >= 1 && n <= total) set[n] = true;
      }
    });
    return Object.keys(set).map(Number).sort(function (a, b) { return a - b; });
  }

  async function extractPagesTool() {
    if (!st.pdfBytes) { toast("Buka file PDF dulu."); return; }
    var rangeStr = (document.getElementById("mzpsRangeInput")?.value || "").trim();
    if (!rangeStr) { toast("Isi nomor halaman, contoh: 1-3, 5"); return; }
    try {
      toast("Memproses halaman PDF...");
      var PDFLib = await ensurePdfLib();
      var src = await PDFLib.PDFDocument.load(st.pdfBytes);
      var pages = parsePageRange(rangeStr, src.getPageCount());
      if (!pages.length) { toast("Rentang halaman tidak valid."); return; }
      var out = await PDFLib.PDFDocument.create();
      var copied = await out.copyPages(src, pages.map(function (p) { return p - 1; }));
      copied.forEach(function (cp) { out.addPage(cp); });
      var saved = await out.save();
      downloadBytes(saved, "Petikan_" + (st.fileName || "Dokumen.pdf"));
    } catch (e) {
      toast("Gagal memisah PDF: " + (e.message || e));
    }
  }

  async function mergePdfsTool(fileList) {
    if (!fileList || fileList.length < 2) { toast("Pilih minimal 2 file PDF untuk digabung."); return; }
    try {
      toast("Menggabung " + fileList.length + " file PDF...");
      var PDFLib = await ensurePdfLib();
      var merged = await PDFLib.PDFDocument.create();
      for (var i = 0; i < fileList.length; i++) {
        var buf = await fileList[i].arrayBuffer();
        var doc = await PDFLib.PDFDocument.load(buf);
        var copied = await merged.copyPages(doc, doc.getPageIndices());
        copied.forEach(function (cp) { merged.addPage(cp); });
      }
      var saved = await merged.save();
      downloadBytes(saved, "Gabungan_PDF_SantriAI.pdf");
    } catch (e) {
      toast("Gagal menggabung PDF: " + (e.message || e));
    }
  }

  async function renderThumbs() {
    var box = document.getElementById("mzpsThumbs");
    if (!box || !st.pdfDoc) return;
    box.innerHTML = "";
    var maxT = Math.min(st.numPages, 30);
    for (var p = 1; p <= maxT; p++) {
      (function (pageIdx) {
        var card = document.createElement("div");
        card.className = "mzps-thumb" + (pageIdx === st.pageNum ? " is-active" : "");
        card.onclick = function () { gotoPage(pageIdx); };
        var c = document.createElement("canvas");
        var lbl = document.createElement("div");
        lbl.style.fontSize = "11px";
        lbl.style.marginTop = "3px";
        lbl.textContent = "Hal. " + pageIdx;
        card.appendChild(c);
        card.appendChild(lbl);
        box.appendChild(card);
        st.pdfDoc.getPage(pageIdx).then(function (pg) {
          var vp = pg.getViewport({ scale: 0.22 });
          c.width = Math.round(vp.width);
          c.height = Math.round(vp.height);
          pg.render({ canvasContext: c.getContext("2d"), viewport: vp });
        }).catch(function () {});
      })(p);
    }
  }

  function renderSideTab() {
    var box = document.getElementById("mzpsSideContent");
    if (!box) return;
    document.querySelectorAll("#mzPdfStudioOverlay .mzps-tab").forEach(function (b) {
      b.classList.toggle("is-active", b.getAttribute("data-tab") === st.activeSideTab);
    });

    if (st.activeSideTab === "ai") {
      box.innerHTML =
        '<div style="font-size:11.5px;opacity:.85;margin-bottom:6px;">Tanyakan apa saja tentang PDF ini. AI akan mencari halaman relevan lalu menjawab beserta <strong>nomor halaman</strong>.</div>' +
        '<textarea id="mzpsAiInput" class="mzps-textarea" rows="3" placeholder="Contoh: Cari kutipan tentang syarat sah akad jual beli..."></textarea>' +
        '<div style="display:flex;gap:6px;margin:6px 0 8px;">' +
          '<button type="button" class="mzps-btn mzps-btn-gold" style="flex:1;justify-content:center;" onclick="MZPdfStudio.tanyaAI()">✨ Tanya AI &amp; Kutip</button>' +
          '<button type="button" class="mzps-btn" onclick="MZPdfStudio.ocrHalamanAktif()" title="Untuk PDF hasil scan">📷 OCR</button>' +
        '</div>' +
        '<div id="mzpsAiOut" class="mzps-card" style="min-height:90px;">Hasil jawaban &amp; kutipan AI akan tampil di sini.</div>';
      return;
    }

    if (st.activeSideTab === "quotes") {
      if (!st.quotes.length) {
        box.innerHTML = '<div style="opacity:.78;">Belum ada kutipan tersimpan. Blok kalimat mana saja di halaman PDF lalu pilih <strong>Simpan Kutipan</strong>.</div>';
        return;
      }
      box.innerHTML = st.quotes.map(function (q, i) {
        return '<div class="mzps-card">' +
          '<div style="font-size:11px;font-weight:700;color:#e4c786;margin-bottom:4px;cursor:pointer;" onclick="MZPdfStudio.gotoPage(' + Number(q.page || 1) + ')">' + esc(q.file) + ' · hlm. ' + q.page + '</div>' +
          '<div style="font-size:12px;margin-bottom:6px;">“' + esc(q.text) + '”</div>' +
          '<div style="display:flex;gap:5px;">' +
            '<button type="button" class="mzps-btn" onclick="MZPdfStudio.salinQuote(' + i + ')">📋 Salin</button>' +
            '<button type="button" class="mzps-btn" onclick="MZPdfStudio.drafQuote(' + i + ')">📝 Draf</button>' +
            '<button type="button" class="mzps-btn" onclick="MZPdfStudio.hapusQuote(' + i + ')">🗑</button>' +
          '</div></div>';
      }).join("");
      return;
    }

    if (st.activeSideTab === "search") {
      box.innerHTML =
        '<div style="display:flex;gap:6px;margin-bottom:8px;">' +
          '<input id="mzpsSearchInput" class="mzps-input" placeholder="Cari kata di seluruh halaman..." onkeydown="if(event.key===\'Enter\')MZPdfStudio.cariKata()">' +
          '<button type="button" class="mzps-btn mzps-btn-gold" onclick="MZPdfStudio.cariKata()">Cari</button>' +
        '</div>' +
        '<div id="mzpsSearchOut"></div>';
      return;
    }

    if (st.activeSideTab === "pages") {
      box.innerHTML = st.pdfDoc
        ? '<div class="mzps-thumbs" id="mzpsThumbs"></div>'
        : '<div style="opacity:.75;">Buka PDF terlebih dahulu untuk melihat daftar halaman.</div>';
      if (st.pdfDoc) renderThumbs();
      return;
    }

    if (st.activeSideTab === "tools") {
      box.innerHTML =
        '<div class="mzps-card">' +
          '<div style="font-weight:700;color:#e4c786;margin-bottom:4px;">✂️ Pisah / Ambil Halaman PDF</div>' +
          '<div style="font-size:11.5px;opacity:.82;margin-bottom:6px;">Contoh: <code>1-3, 5</code> untuk mengambil halaman 1, 2, 3, dan 5 saja.</div>' +
          '<input id="mzpsRangeInput" class="mzps-input" placeholder="1-3, 5" style="margin-bottom:6px;">' +
          '<button type="button" class="mzps-btn mzps-btn-gold" style="width:100%;justify-content:center;" onclick="MZPdfStudio.extractPagesTool()">Unduh Halaman Pilihan</button>' +
        '</div>' +
        '<div class="mzps-card">' +
          '<div style="font-weight:700;color:#e4c786;margin-bottom:4px;">📚 Gabung Beberapa PDF</div>' +
          '<div style="font-size:11.5px;opacity:.82;margin-bottom:6px;">Pilih 2 atau lebih file PDF untuk digabung menjadi satu file utuh.</div>' +
          '<label class="mzps-btn mzps-btn-gold" style="width:100%;justify-content:center;cursor:pointer;">Pilih File PDF untuk Digabung<input type="file" multiple accept=".pdf,application/pdf" style="display:none" onchange="MZPdfStudio.mergePdfsTool(this.files);this.value=\'\';"></label>' +
        '</div>' +
        '<div class="mzps-card" style="font-size:11.5px;opacity:.8;">Semua proses berjalan langsung di HP/browser Anda — aman, ringan, dan tidak ada file PDF yang diunggah ke server mana pun.</div>';
    }
  }

  function setTab(tab) { st.activeSideTab = tab; renderSideTab(); }
  function gotoPage(n) {
    if (!st.pdfDoc) return;
    var target = Math.max(1, Math.min(st.numPages, Number(n) || 1));
    if (target !== st.pageNum || !document.querySelector(".mzps-page-wrap")) {
      st.pageNum = target;
      renderCurrentPage();
    }
  }
  function prevPage() { gotoPage(st.pageNum - 1); }
  function nextPage() { gotoPage(st.pageNum + 1); }
  function zoom(delta) {
    st.scale = Math.max(0.55, Math.min(3.0, Math.round((st.scale + delta) * 100) / 100));
    renderCurrentPage();
  }
  function rotate() {
    st.rotation = (st.rotation + 90) % 360;
    renderCurrentPage();
  }
  function toggleDark() {
    st.darkPage = !st.darkPage;
    var wrap = document.querySelector(".mzps-page-wrap");
    if (wrap) wrap.classList.toggle("is-dark", st.darkPage);
  }
  function buka() {
    buildOverlay();
    st.open = true;
    var el = document.getElementById("mzPdfStudioOverlay");
    if (el) el.style.display = "flex";
  }
  function tutup() {
    st.open = false;
    var el = document.getElementById("mzPdfStudioOverlay");
    if (el) el.style.display = "none";
    var bar = document.getElementById("mzpsSelBar");
    if (bar) bar.style.display = "none";
  }

  window.MZPdfStudio = {
    buka: buka,
    tutup: tutup,
    muatFile: muatFile,
    muatBlob: muatBlob,
    muatUrl: muatUrl,
    prevPage: prevPage,
    nextPage: nextPage,
    gotoPage: gotoPage,
    zoom: zoom,
    rotate: rotate,
    toggleDark: toggleDark,
    setTab: setTab,
    aksiSeleksi: aksiSeleksi,
    tanyaAI: tanyaAI,
    ocrHalamanAktif: ocrHalamanAktif,
    cariKata: cariKata,
    extractPagesTool: extractPagesTool,
    mergePdfsTool: mergePdfsTool,
    salinLastAi: async function () {
      try { await navigator.clipboard.writeText(window._mzpsLastAiAns || ""); toast("Disalin!"); } catch (e) {}
    },
    kirimAiKeDraf: function () {
      if (window._mzpsLastAiAns) kirimKeDraf(window._mzpsLastAiAns);
    },
    salinQuote: async function (i) {
      var q = st.quotes[i];
      if (!q) return;
      try { await navigator.clipboard.writeText(formatCitation(q.text, q.page, q.file)); toast("Kutipan disalin!"); } catch (e) {}
    },
    drafQuote: function (i) {
      var q = st.quotes[i];
      if (!q) return;
      kirimKeDraf(formatCitation(q.text, q.page, q.file));
    },
    hapusQuote: function (i) {
      st.quotes.splice(i, 1);
      saveQuotes();
      renderSideTab();
    }
  };
})();
