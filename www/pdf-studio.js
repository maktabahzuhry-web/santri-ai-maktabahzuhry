/* ============================================================================
   SANTRI AI — MAKTABAH ZUHRY
   pdf-studio.js — Pembaca PDF Akademik 3 Kolom (Split Kiri: Fitur PDF | Tengah: PDF Asli | Split Kanan: Asisten AI)
   Khusus Artikel Jurnal / Menu Penelitian (tidak menyentuh Maktabah).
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
    artMeta: null,
    numPages: 0,
    pageNum: 1,
    scale: 1.12,
    rotation: 0,
    darkPage: false,
    pageTexts: {},
    renderTask: null,
    leftPanel: "utama", // utama | quotes | search | pages | tools
    rightOpen: true,
    rightMode: "ai", // ai | hub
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
      "#mzPdfStudioOverlay{position:fixed;inset:0;z-index:99990;background:#f2e7d0;color:#2c1810;display:grid;grid-template-columns:250px 1fr 315px;font-family:'Plus Jakarta Sans',system-ui,sans-serif;overflow:hidden;}",
      "#mzPdfStudioOverlay.hide-right{grid-template-columns:250px 1fr;}",
      ".mzps-left{background:#efe2c6;border-right:1.5px solid #cdb78f;padding:10px;overflow-y:auto;display:flex;flex-direction:column;gap:8px;}",
      ".mzps-brand{background:#faf4e6;border:1.5px solid #8a5634;border-radius:12px;padding:7px 10px;text-align:center;font-weight:800;font-size:12px;color:#5c240c;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      ".mzps-sec-label{font-size:10px;font-weight:800;letter-spacing:.08em;color:#7c5b3e;text-transform:uppercase;margin:6px 2px 2px;}",
      ".mzps-grid2{display:grid;grid-template-columns:1fr 1fr;gap:6px;}",
      ".mzps-pill{background:#faf4e6;color:#4e220d;border:1.5px solid #7d4a29;border-radius:999px;padding:6px 8px;font-size:11.5px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:4px;white-space:nowrap;box-shadow:0 1px 2px rgba(44,24,16,.08);transition:background .15s;}",
      ".mzps-pill:hover{background:#f0e2c4;}",
      ".mzps-pill.is-primary{background:linear-gradient(135deg,#7a3415,#4b1d09);color:#fff8ea;border-color:#4b1d09;}",
      ".mzps-pill.is-primary:hover{background:linear-gradient(135deg,#8f3e19,#5c240c);}",
      ".mzps-page-badge{background:#faf4e6;border:1.5px solid #c9b288;border-radius:999px;padding:5px 10px;text-align:center;font-size:11.5px;font-weight:800;color:#5c240c;display:flex;align-items:center;justify-content:center;gap:5px;}",
      ".mzps-page-badge input{width:42px;text-align:center;border:1px solid #cdb78f;border-radius:6px;background:#fffdf7;color:#2c1810;font-weight:800;font-size:11.5px;padding:1px 2px;}",
      ".mzps-center{background:#f5ecd8;overflow:auto;padding:14px 18px 60px;display:flex;flex-direction:column;align-items:center;position:relative;}",
      ".mzps-acad-frame{width:100%;max-width:880px;background:#fffdf8;border:1.5px solid #cbb38a;border-radius:10px;box-shadow:0 8px 28px rgba(74,42,18,.12);padding:12px 14px 16px;display:flex;flex-direction:column;align-items:center;}",
      ".mzps-acad-head{width:100%;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #e2d3b5;padding-bottom:7px;margin-bottom:12px;font-size:11px;font-weight:700;color:#6c4c2f;letter-spacing:.04em;}",
      ".mzps-page-wrap{position:relative;background:#fff;border:1px solid #e6dcc6;border-radius:3px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.08);}",
      ".mzps-page-wrap.is-dark canvas{filter:invert(0.92) hue-rotate(180deg);}",
      ".mzps-text-layer{position:absolute;inset:0;overflow:hidden;line-height:1;opacity:0.32;user-select:text;-webkit-user-select:text;cursor:text;}",
      ".mzps-text-layer span{color:transparent;position:absolute;white-space:pre;transform-origin:0% 0%;}",
      ".mzps-text-layer ::selection{background:rgba(217,119,6,0.45);color:transparent;}",
      ".mzps-right{background:#efe2c6;border-left:1.5px solid #cdb78f;padding:10px;display:flex;flex-direction:column;gap:8px;min-height:0;overflow:hidden;}",
      "#mzPdfStudioOverlay.hide-right .mzps-right{display:none;}",
      ".mzps-r-head{display:flex;align-items:center;justify-content:space-between;gap:6px;}",
      ".mzps-r-title{font-weight:800;font-size:12.5px;color:#5c240c;letter-spacing:.05em;}",
      ".mzps-r-tabs{display:grid;grid-template-columns:1fr 1fr;gap:5px;}",
      ".mzps-r-body{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:8px;min-height:0;}",
      ".mzps-card{background:#faf4e6;border:1px solid #d4bf99;border-radius:10px;padding:9px;font-size:12px;line-height:1.55;color:#2c1810;}",
      ".mzps-input,.mzps-textarea{width:100%;box-sizing:border-box;background:#fffdf7;color:#2c1810;border:1px solid #c9b288;border-radius:8px;padding:7px 9px;font-size:12px;font-family:inherit;}",
      ".mzps-sel-bar{position:fixed;bottom:16px;left:50%;transform:translateX(-50%);z-index:100000;background:#4b1d09;border:1.5px solid #e4c786;border-radius:999px;padding:6px 10px;display:none;align-items:center;gap:6px;box-shadow:0 8px 26px rgba(0,0,0,0.35);flex-wrap:wrap;max-width:94vw;}",
      "#mzPdfToast{position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:100010;background:#4b1d09;color:#fff8ea;border:1.5px solid #e4c786;padding:7px 16px;border-radius:999px;font-size:12px;font-weight:700;opacity:0;pointer-events:none;transition:opacity .2s;}",
      ".mzps-thumbs{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;}",
      ".mzps-thumb{border:1.5px solid #d4bf99;border-radius:7px;padding:3px;cursor:pointer;text-align:center;background:#faf4e6;}",
      ".mzps-thumb.is-active{border-color:#7a3415;background:#f3e3c2;}",
      ".mzps-thumb canvas{width:100%;height:auto;display:block;border-radius:3px;}",
      ".mzps-empty{max-width:440px;margin:40px auto;text-align:center;padding:24px;border:1.5px dashed #b99968;border-radius:12px;background:#faf4e6;color:#3d2314;}",
      "@media(max-width:960px){#mzPdfStudioOverlay,#mzPdfStudioOverlay.hide-right{grid-template-columns:1fr;grid-template-rows:auto 1fr auto;overflow-y:auto;}.mzps-left{border-right:none;border-bottom:1.5px solid #cdb78f;}.mzps-right{border-left:none;border-top:1.5px solid #cdb78f;max-height:48vh;}}"
    ].join("");
    document.head.appendChild(style);
  }

  function buildOverlay() {
    injectStyles();
    if (document.getElementById("mzPdfStudioOverlay")) return;
    var el = document.createElement("div");
    el.id = "mzPdfStudioOverlay";
    el.innerHTML =
      // SPLIT KIRI — Seluruh fitur PDF
      '<aside class="mzps-left">' +
        '<div class="mzps-brand" id="mzpsDocTitle">JURNAL AKADEMIK</div>' +
        '<div class="mzps-grid2">' +
          '<button type="button" class="mzps-pill is-primary" onclick="MZPdfStudio.tutup()">← Kembali</button>' +
          '<button type="button" class="mzps-pill is-primary" onclick="MZPdfStudio.toggleRight()">✦ Asisten AI</button>' +
        '</div>' +
        '<div class="mzps-sec-label">Halaman</div>' +
        '<div class="mzps-page-badge">HAL. <input id="mzpsPageInput" type="number" min="1" value="1" onchange="MZPdfStudio.gotoPage(this.value)"> / <span id="mzpsTotalPages">0</span></div>' +
        '<div class="mzps-grid2">' +
          '<button type="button" class="mzps-pill" onclick="MZPdfStudio.prevPage()">← Sblm</button>' +
          '<button type="button" class="mzps-pill" onclick="MZPdfStudio.nextPage()">→ Brkt</button>' +
          '<button type="button" class="mzps-pill" onclick="MZPdfStudio.zoom(-0.18)">− Zoom</button>' +
          '<button type="button" class="mzps-pill" onclick="MZPdfStudio.zoom(0.18)">+ Zoom</button>' +
          '<button type="button" class="mzps-pill" onclick="MZPdfStudio.rotate()">↻ Putar</button>' +
          '<button type="button" class="mzps-pill" onclick="MZPdfStudio.toggleDark()">🌙 Kertas</button>' +
        '</div>' +
        '<div class="mzps-sec-label">Sumber PDF</div>' +
        '<div class="mzps-grid2">' +
          '<label class="mzps-pill is-primary" style="cursor:pointer;">📂 File PDF<input type="file" accept=".pdf,application/pdf" style="display:none" onchange="MZPdfStudio.muatFile(this.files[0]);this.value=\'\';"></label>' +
          '<button type="button" class="mzps-pill" onclick="MZPdfStudio.bukaPromptUrl()">🔗 Link PDF</button>' +
        '</div>' +
        '<div class="mzps-sec-label">Kutip &amp; Catatan</div>' +
        '<div class="mzps-grid2">' +
          '<button type="button" class="mzps-pill" onclick="MZPdfStudio.aksiSeleksi(\'kutip\')">❝ Kutip</button>' +
          '<button type="button" class="mzps-pill" onclick="MZPdfStudio.aksiSeleksi(\'draf\')">📝 + Draf</button>' +
          '<button type="button" class="mzps-pill" onclick="MZPdfStudio.setLeftPanel(\'quotes\')">📚 Daftar (' + st.quotes.length + ')</button>' +
          '<button type="button" class="mzps-pill" onclick="MZPdfStudio.ocrHalamanAktif()">📷 OCR Hal</button>' +
        '</div>' +
        '<div class="mzps-sec-label">Alat PDF</div>' +
        '<div class="mzps-grid2">' +
          '<button type="button" class="mzps-pill" onclick="MZPdfStudio.setLeftPanel(\'search\')">🔍 Cari</button>' +
          '<button type="button" class="mzps-pill" onclick="MZPdfStudio.setLeftPanel(\'pages\')">🗂 Halaman</button>' +
          '<button type="button" class="mzps-pill" onclick="MZPdfStudio.setLeftPanel(\'tools\')">✂ Pisah</button>' +
          '<label class="mzps-pill" style="cursor:pointer;">📚 Gabung<input type="file" multiple accept=".pdf,application/pdf" style="display:none" onchange="MZPdfStudio.mergePdfsTool(this.files);this.value=\'\';"></label>' +
        '</div>' +
        '<div id="mzpsLeftExtra"></div>' +
      '</aside>' +

      // TENGAH — Bingkai Akademik PDF Asli
      '<main class="mzps-center" id="mzpsStageWrap">' +
        '<div class="mzps-acad-frame">' +
          '<div class="mzps-acad-head">' +
            '<span id="mzpsFrameJournal">PUSTAKA ARTIKEL &amp; PENELITIAN</span>' +
            '<span id="mzpsFrameMeta">HAL. 1</span>' +
          '</div>' +
          '<div id="mzpsStage" style="width:100%;display:flex;justify-content:center;">' +
            '<div class="mzps-empty">' +
              '<div style="font-size:34px;margin-bottom:6px;">📕</div>' +
              '<div style="font-size:15px;font-weight:800;color:#5c240c;margin-bottom:6px;">Ruang Baca PDF Akademik</div>' +
              '<div style="font-size:12px;line-height:1.6;margin-bottom:12px;">Buka file PDF dari perangkat atau tempel link PDF jurnal. Teks bisa langsung <strong>diblok &amp; dikutip</strong>, dan <strong>Asisten AI</strong> di kolom kanan siap membaca serta mengutip beserta nomor halaman.</div>' +
              '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">' +
                '<label class="mzps-pill is-primary" style="padding:8px 14px;cursor:pointer;">📂 Pilih File PDF<input type="file" accept=".pdf,application/pdf" style="display:none" onchange="MZPdfStudio.muatFile(this.files[0]);this.value=\'\';"></label>' +
                '<button type="button" class="mzps-pill" style="padding:8px 14px;" onclick="MZPdfStudio.bukaPromptUrl()">🔗 Buka Link PDF</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</main>' +

      // SPLIT KANAN — Asisten AI
      '<aside class="mzps-right">' +
        '<div class="mzps-r-head">' +
          '<div class="mzps-r-title">ASISTEN AI</div>' +
          '<button type="button" class="mzps-pill" style="padding:3px 9px;" onclick="MZPdfStudio.toggleRight()">✕</button>' +
        '</div>' +
        '<div class="mzps-r-tabs">' +
          '<button type="button" class="mzps-pill is-primary" id="mzpsRTabAi" onclick="MZPdfStudio.setRightMode(\'ai\')">✨ AI PDF</button>' +
          '<button type="button" class="mzps-pill" id="mzpsRTabHub" onclick="MZPdfStudio.setRightMode(\'hub\')">✦ AI Hub</button>' +
        '</div>' +
        '<div class="mzps-r-body" id="mzpsRightBody"></div>' +
      '</aside>' +

      '<div class="mzps-sel-bar" id="mzpsSelBar">' +
        '<button type="button" class="mzps-pill is-primary" onclick="MZPdfStudio.aksiSeleksi(\'kutip\')">❝ Kutip</button>' +
        '<button type="button" class="mzps-pill" onclick="MZPdfStudio.aksiSeleksi(\'draf\')">📝 + Draf</button>' +
        '<button type="button" class="mzps-pill" onclick="MZPdfStudio.aksiSeleksi(\'tanya\')">✨ Tanya AI</button>' +
        '<button type="button" class="mzps-pill" onclick="MZPdfStudio.aksiSeleksi(\'salin\')">📋 Salin</button>' +
      '</div>' +
      '<div id="mzPdfToast"></div>';

    document.body.appendChild(el);
    document.addEventListener("selectionchange", onSelectionChange);
    renderRightPanel();
    renderLeftExtra();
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
    bar.style.display = getSelectedTextClean().length >= 3 ? "flex" : "none";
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
    var fmEl = document.getElementById("mzpsFrameMeta");
    if (pgIn) pgIn.value = String(st.pageNum);
    if (totEl) totEl.textContent = String(st.numPages);
    if (fmEl) fmEl.textContent = "HAL. " + st.pageNum + " / " + st.numPages;

    st.renderTask = page.render({ canvasContext: ctx, viewport: vp });
    await st.renderTask.promise;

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

  function applyHeaderMeta(displayName, artMeta) {
    st.artMeta = artMeta || null;
    st.fileName = displayName || (artMeta && artMeta.judul) || "Artikel.pdf";
    var t = document.getElementById("mzpsDocTitle");
    var fj = document.getElementById("mzpsFrameJournal");
    if (t) t.textContent = (artMeta && artMeta.judul) ? artMeta.judul : st.fileName;
    if (fj) {
      fj.textContent = artMeta
        ? ([artMeta.jurnal, artMeta.tahun].filter(Boolean).join(" · ") || "PUSTAKA ARTIKEL & PENELITIAN").toUpperCase()
        : "PUSTAKA ARTIKEL & PENELITIAN";
    }
  }

  async function muatBuffer(buf, displayName, artMeta) {
    var pdfjs = await ensurePdfJs();
    st.pdfBytes = buf.slice(0);
    st.pageTexts = {};
    st.rotation = 0;
    st.pageNum = 1;
    applyHeaderMeta(displayName, artMeta);
    st.pdfDoc = await pdfjs.getDocument({ data: buf }).promise;
    st.numPages = st.pdfDoc.numPages;
    await renderCurrentPage();
    toast("PDF siap! Blok teks untuk kutip atau tanya AI.");
    extractAllTextInBackground();
    if (st.leftPanel === "pages") renderLeftExtra();
  }

  async function muatFile(file) {
    if (!file) return;
    buka();
    try {
      toast("Membuka PDF...");
      var buf = await file.arrayBuffer();
      await muatBuffer(buf, file.name || "Artikel.pdf", null);
    } catch (err) {
      toast("Gagal membuka PDF: " + (err.message || err));
    }
  }

  async function muatBlob(blob, displayName, artMeta) {
    if (!blob) return;
    buka();
    try {
      toast("Membuka PDF...");
      var buf = await blob.arrayBuffer();
      await muatBuffer(buf, displayName || "Artikel.pdf", artMeta);
    } catch (err) {
      toast("Gagal membuka PDF: " + (err.message || err));
    }
  }

  async function muatUrl(pdfUrl, displayName, artMeta) {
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
        if (!r2.ok) {
          var ej = await r2.json().catch(function () { return null; });
          throw new Error((ej && ej.error) || ("HTTP " + r2.status));
        }
        blob = await r2.blob();
      }
      var buf = await blob.arrayBuffer();
      await muatBuffer(buf, displayName || "Artikel_Online.pdf", artMeta);
    } catch (err) {
      toast("Gagal membuka link PDF: " + (err.message || err));
    }
  }

  function bukaPromptUrl() {
    var url = prompt("Tempel link PDF jurnal (contoh: https://.../artikel.pdf):");
    if (!url || !url.trim()) return;
    muatUrl(url.trim(), "Artikel Jurnal.pdf", null);
  }

  function formatCitation(text, pageNum, fileName) {
    var m = st.artMeta;
    if (m && (m.penulis || m.tahun)) {
      return '“' + text + '”\n— (' + (m.penulis || m.judul || "Penulis") + ", " + (m.tahun || "t.t.") + ", hlm. " + pageNum + ")";
    }
    var cleanName = String(fileName || "Dokumen PDF").replace(/\.pdf$/i, "");
    return '“' + text + '”\n— (' + cleanName + ', hlm. ' + pageNum + ')';
  }

  function kirimKeDraf(text) {
    var key = "mz_pn_draf_karya_v1";
    try {
      var draf = JSON.parse(localStorage.getItem(key) || "{}");
      draf.s4 = (draf.s4 ? draf.s4 + "\n\n" : "") + text;
      localStorage.setItem(key, JSON.stringify(draf));
      toast("Kutipan masuk ke Draf Karya!");
    } catch (e) {
      toast("Gagal menyimpan ke Draf.");
    }
  }

  async function aksiSeleksi(aksi) {
    var txt = getSelectedTextClean();
    if (!txt) { toast("Blok kalimat di halaman PDF terlebih dahulu."); return; }
    var cite = formatCitation(txt, st.pageNum, st.fileName);

    if (aksi === "salin") {
      try { await navigator.clipboard.writeText(cite); toast("Kutipan disalin beserta nomor halaman!"); }
      catch (e) { toast("Salin manual: tekan Ctrl+C."); }
    } else if (aksi === "kutip") {
      st.quotes.unshift({
        id: "QT_" + Date.now(),
        file: (st.artMeta && st.artMeta.judul) || st.fileName || "Artikel.pdf",
        page: st.pageNum,
        text: txt,
        createdAt: new Date().toISOString()
      });
      saveQuotes();
      toast("Kutipan disimpan (hlm. " + st.pageNum + ")!");
      if (st.leftPanel === "quotes") renderLeftExtra();
    } else if (aksi === "draf") {
      kirimKeDraf(cite);
    } else if (aksi === "tanya") {
      st.rightOpen = true;
      st.rightMode = "ai";
      var ov = document.getElementById("mzPdfStudioOverlay");
      if (ov) ov.classList.remove("hide-right");
      renderRightPanel();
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
      tokens.forEach(function (t) { if (low.indexOf(t) >= 0) score += 1; });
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

  async function tanyaAI(presetPrompt) {
    var inp = document.getElementById("mzpsAiInput");
    var out = document.getElementById("mzpsAiOut");
    if (!out) return;
    var q = presetPrompt || (inp ? inp.value.trim() : "");
    if (!q) { toast("Tulis pertanyaan dulu."); return; }
    if (!st.pdfDoc) { out.textContent = "Buka file/link PDF terlebih dahulu."; return; }
    out.textContent = "⏳ Mencari halaman relevan & membaca PDF...";
    await extractAllTextInBackground();
    var chunks = cariPotonganRelevan(q, 4);
    var contextText = chunks.map(function (c) { return "[Halaman " + c.page + "]\n" + c.text; }).join("\n\n");
    var prompt = "Anda adalah asisten riset akademik. Jawab pertanyaan berdasarkan kutipan PDF berikut. " +
      "Sertakan kutipan kalimat penting beserta nomor halamannya (contoh: hlm. 3). Jika teks tidak tersedia, sampaikan agar pengguna menekan OCR Hal.\n\n" +
      "DOKUMEN: " + st.fileName + "\n\nKUTIPAN PDF:\n" + contextText + "\n\nPERTANYAAN:\n" + q;
    try {
      var ans = await callWorker(prompt);
      window._mzpsLastAiAns = ans;
      out.innerHTML = '<div style="white-space:pre-wrap;">' + esc(ans) + '</div>' +
        '<div style="margin-top:8px;display:flex;gap:6px;">' +
        '<button type="button" class="mzps-pill" onclick="MZPdfStudio.kirimAiKeDraf()">📝 + Draf</button>' +
        '<button type="button" class="mzps-pill" onclick="MZPdfStudio.salinLastAi()">📋 Salin</button></div>';
    } catch (err) {
      out.textContent = "⚠ Gagal: " + (err.message || err);
    }
  }

  async function ocrHalamanAktif() {
    st.rightOpen = true;
    st.rightMode = "ai";
    var ov = document.getElementById("mzPdfStudioOverlay");
    if (ov) ov.classList.remove("hide-right");
    renderRightPanel();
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
      var r = await fetch(workerUrl, {
        method: "POST",
        redirect: "follow",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "bacaHalamanKitabAI",
          args: [{ imageDataUrl: dataUrl, mimeType: "image/jpeg", judulKitab: st.fileName, halaman: st.pageNum }]
        })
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
        out.innerHTML = '<div style="font-size:11px;font-weight:700;color:#5c240c;margin-bottom:4px;">✓ Teks halaman ' + st.pageNum + ' siap dikutip AI:</div>' +
          '<div style="white-space:pre-wrap;direction:auto;">' + esc(hasil) + '</div>' +
          '<div style="margin-top:8px;display:flex;gap:6px;">' +
          '<button type="button" class="mzps-pill" onclick="MZPdfStudio.kirimAiKeDraf()">📝 + Draf</button>' +
          '<button type="button" class="mzps-pill" onclick="MZPdfStudio.salinLastAi()">📋 Salin</button></div>';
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
        var snippet = txt.slice(Math.max(0, idx - 35), idx + q.length + 55);
        hits.push('<div class="mzps-card" style="cursor:pointer;padding:6px;" onclick="MZPdfStudio.gotoPage(' + pg + ')">' +
          '<div style="font-weight:800;color:#5c240c;font-size:11px;">Hal. ' + pg + '</div>' +
          '<div style="font-size:11px;">...' + esc(snippet) + '...</div></div>');
      }
    });
    out.innerHTML = hits.length ? hits.join("") : '<div style="font-size:11px;opacity:.75;">Tidak ditemukan.</div>';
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
      downloadBytes(await out.save(), "Petikan_" + (st.fileName || "Artikel.pdf"));
    } catch (e) {
      toast("Gagal memisah PDF: " + (e.message || e));
    }
  }

  async function mergePdfsTool(fileList) {
    if (!fileList || fileList.length < 2) { toast("Pilih minimal 2 file PDF."); return; }
    try {
      toast("Menggabung PDF...");
      var PDFLib = await ensurePdfLib();
      var merged = await PDFLib.PDFDocument.create();
      for (var i = 0; i < fileList.length; i++) {
        var doc = await PDFLib.PDFDocument.load(await fileList[i].arrayBuffer());
        var copied = await merged.copyPages(doc, doc.getPageIndices());
        copied.forEach(function (cp) { merged.addPage(cp); });
      }
      downloadBytes(await merged.save(), "Gabungan_Artikel_SantriAI.pdf");
    } catch (e) {
      toast("Gagal menggabung PDF: " + (e.message || e));
    }
  }

  async function renderThumbs() {
    var box = document.getElementById("mzpsThumbs");
    if (!box || !st.pdfDoc) return;
    box.innerHTML = "";
    var maxT = Math.min(st.numPages, 24);
    for (var p = 1; p <= maxT; p++) {
      (function (pageIdx) {
        var card = document.createElement("div");
        card.className = "mzps-thumb" + (pageIdx === st.pageNum ? " is-active" : "");
        card.onclick = function () { gotoPage(pageIdx); };
        var c = document.createElement("canvas");
        var lbl = document.createElement("div");
        lbl.style.fontSize = "10px";
        lbl.textContent = "Hal. " + pageIdx;
        card.appendChild(c);
        card.appendChild(lbl);
        box.appendChild(card);
        st.pdfDoc.getPage(pageIdx).then(function (pg) {
          var vp = pg.getViewport({ scale: 0.18 });
          c.width = Math.round(vp.width);
          c.height = Math.round(vp.height);
          pg.render({ canvasContext: c.getContext("2d"), viewport: vp });
        }).catch(function () {});
      })(p);
    }
  }

  function renderLeftExtra() {
    var box = document.getElementById("mzpsLeftExtra");
    if (!box) return;
    if (st.leftPanel === "search") {
      box.innerHTML =
        '<div class="mzps-card" style="margin-top:4px;">' +
          '<div style="display:flex;gap:4px;margin-bottom:6px;">' +
            '<input id="mzpsSearchInput" class="mzps-input" placeholder="Cari kata..." onkeydown="if(event.key===\'Enter\')MZPdfStudio.cariKata()">' +
            '<button type="button" class="mzps-pill is-primary" onclick="MZPdfStudio.cariKata()">Go</button>' +
          '</div>' +
          '<div id="mzpsSearchOut" style="max-height:200px;overflow-y:auto;"></div>' +
        '</div>';
    } else if (st.leftPanel === "quotes") {
      if (!st.quotes.length) {
        box.innerHTML = '<div class="mzps-card" style="margin-top:4px;font-size:11px;">Belum ada kutipan tersimpan.</div>';
      } else {
        box.innerHTML = '<div style="max-height:240px;overflow-y:auto;margin-top:4px;">' +
          st.quotes.slice(0, 15).map(function (q, i) {
            return '<div class="mzps-card" style="padding:6px;margin-bottom:5px;">' +
              '<div style="font-size:10px;font-weight:800;color:#5c240c;cursor:pointer;" onclick="MZPdfStudio.gotoPage(' + Number(q.page || 1) + ')">Hal. ' + q.page + '</div>' +
              '<div style="font-size:11px;margin:2px 0;">“' + esc(q.text.slice(0, 100)) + (q.text.length > 100 ? "…" : "") + '”</div>' +
              '<div style="display:flex;gap:4px;">' +
                '<button type="button" class="mzps-pill" style="padding:2px 6px;font-size:10px;" onclick="MZPdfStudio.salinQuote(' + i + ')">Salin</button>' +
                '<button type="button" class="mzps-pill" style="padding:2px 6px;font-size:10px;" onclick="MZPdfStudio.drafQuote(' + i + ')">Draf</button>' +
                '<button type="button" class="mzps-pill" style="padding:2px 6px;font-size:10px;" onclick="MZPdfStudio.hapusQuote(' + i + ')">✕</button>' +
              '</div></div>';
          }).join("") + '</div>';
      }
    } else if (st.leftPanel === "pages") {
      box.innerHTML = st.pdfDoc
        ? '<div class="mzps-card" style="margin-top:4px;max-height:260px;overflow-y:auto;"><div class="mzps-thumbs" id="mzpsThumbs"></div></div>'
        : '<div class="mzps-card" style="margin-top:4px;font-size:11px;">Buka PDF dulu.</div>';
      if (st.pdfDoc) renderThumbs();
    } else if (st.leftPanel === "tools") {
      box.innerHTML =
        '<div class="mzps-card" style="margin-top:4px;">' +
          '<div style="font-weight:800;font-size:11px;margin-bottom:4px;color:#5c240c;">Pisah / Ambil Halaman</div>' +
          '<input id="mzpsRangeInput" class="mzps-input" placeholder="Misal: 1-3, 5" style="margin-bottom:6px;">' +
          '<button type="button" class="mzps-pill is-primary" style="width:100%;" onclick="MZPdfStudio.extractPagesTool()">Unduh Pilihan</button>' +
        '</div>';
    } else {
      box.innerHTML = "";
    }
  }

  function renderRightPanel() {
    var body = document.getElementById("mzpsRightBody");
    var tAi = document.getElementById("mzpsRTabAi");
    var tHub = document.getElementById("mzpsRTabHub");
    if (tAi) tAi.classList.toggle("is-primary", st.rightMode === "ai");
    if (tHub) tHub.classList.toggle("is-primary", st.rightMode === "hub");
    if (!body) return;

    if (st.rightMode === "hub") {
      body.innerHTML =
        '<div class="mzps-card">' +
          '<div style="font-weight:800;color:#5c240c;margin-bottom:4px;">✦ AI Hub (Gemini / Multi-AI)</div>' +
          '<div style="font-size:11.5px;margin-bottom:8px;">Buka panel AI Hub lengkap untuk berdiskusi bebas sambil membaca artikel ini di tengah.</div>' +
          '<button type="button" class="mzps-pill is-primary" style="width:100%;" onclick="var fab=document.getElementById(\'pkAiHubFab\');if(fab)fab.click();else alert(\'AI Hub belum dimuat.\');">Buka Panel AI Hub</button>' +
        '</div>';
      return;
    }

    body.innerHTML =
      '<div class="mzps-card">' +
        '<div style="font-size:11px;color:#6c4c2f;margin-bottom:6px;">AI langsung membaca isi PDF dan mengutip lengkap dengan <strong>nomor halaman</strong>.</div>' +
        '<textarea id="mzpsAiInput" class="mzps-textarea" rows="3" placeholder="Tanyakan isi artikel atau minta kutipan..."></textarea>' +
        '<div class="mzps-grid2" style="margin-top:6px;">' +
          '<button type="button" class="mzps-pill is-primary" onclick="MZPdfStudio.tanyaAI()">✨ Tanya AI</button>' +
          '<button type="button" class="mzps-pill" onclick="MZPdfStudio.tanyaAI(\'Ringkas poin utama artikel ini (Pendahuluan, Metode, Hasil/Pembahasan, Kesimpulan) beserta kutipan nomor halamannya.\')">📄 IMRAD</button>' +
        '</div>' +
      '</div>' +
      '<div id="mzpsAiOut" class="mzps-card" style="flex:1;overflow-y:auto;min-height:140px;">Jawaban &amp; kutipan AI akan tampil di sini.</div>';
  }

  function setLeftPanel(p) {
    st.leftPanel = (st.leftPanel === p) ? "utama" : p;
    renderLeftExtra();
  }
  function setRightMode(m) {
    st.rightMode = m;
    renderRightPanel();
  }
  function toggleRight() {
    st.rightOpen = !st.rightOpen;
    var ov = document.getElementById("mzPdfStudioOverlay");
    if (ov) ov.classList.toggle("hide-right", !st.rightOpen);
  }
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
  function rotate() { st.rotation = (st.rotation + 90) % 360; renderCurrentPage(); }
  function toggleDark() {
    st.darkPage = !st.darkPage;
    var wrap = document.querySelector(".mzps-page-wrap");
    if (wrap) wrap.classList.toggle("is-dark", st.darkPage);
  }
  function buka() {
    buildOverlay();
    st.open = true;
    var el = document.getElementById("mzPdfStudioOverlay");
    if (el) el.style.display = "grid";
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
    bukaPromptUrl: bukaPromptUrl,
    prevPage: prevPage,
    nextPage: nextPage,
    gotoPage: gotoPage,
    zoom: zoom,
    rotate: rotate,
    toggleDark: toggleDark,
    setLeftPanel: setLeftPanel,
    setRightMode: setRightMode,
    toggleRight: toggleRight,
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
      renderLeftExtra();
    }
  };
})();
