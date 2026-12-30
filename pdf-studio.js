/* ============================================================================
   SANTRI AI — MAKTABAH ZUHRY
   pdf-studio.js — Ruang Baca Artikel 3 Kolom
   - Split Kiri  : Navigasi Halaman, Kutip/Catatan, Alat PDF, & AI PDF (bawah)
   - Tengah      : Bingkai Akademik PDF Asli (textLayer: bisa blok & kutip)
   - Split Kanan : Full AI Hub (diskusi bebas / Multi-AI)
   Catatan: Link PDF diisi di Identitas Artikel (menu Penelitian), bukan di sini.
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
    hubHistory: [],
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

  function stripMarkdown(s) {
    return String(s == null ? "" : s)
      .replace(/```[\s\S]*?```/g, function (m) { return m.replace(/```[a-zA-Z]*\n?/g, "").replace(/```/g, ""); })
      .replace(/^\s*#{1,6}\s*/gm, "")
      .replace(/^\s*[-*_]{3,}\s*$/gm, "")
      .replace(/^\s*\*\s+/gm, "• ")
      .replace(/^\s*-\s+/gm, "• ")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\*([^*\n]+)\*/g, "$1")
      .replace(/__([^_]+)__/g, "$1")
      .replace(/[`~]/g, "")
      .replace(/[#*]+/g, "")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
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
      "#mzPdfStudioOverlay{position:fixed;inset:0;width:100vw;height:100vh;z-index:99990;background:#f2e7d0;color:#2c1810;display:grid;grid-template-columns:270px minmax(0,1fr);padding-right:270px;box-sizing:border-box;font-family:'Plus Jakarta Sans',system-ui,sans-serif;overflow:hidden;}",
      "#mzPdfStudioOverlay.hide-right{padding-right:0;}",
      "html body.in-pdf-baca #pkAiHubPanel:not(.is-full){top:0 !important;right:0 !important;bottom:0 !important;left:auto !important;width:270px !important;max-width:270px !important;min-width:270px !important;height:100vh !important;max-height:100vh !important;border-radius:0 !important;border-left:1.5px solid #cdb78f !important;border-top:none !important;border-right:none !important;border-bottom:none !important;box-shadow:none !important;transform:none !important;margin:0 !important;}",
      "body.in-pdf-baca #pkAiHubFab{display:none !important;}",
      "@media(max-width:960px){#mzPdfStudioOverlay{padding-right:0;}body.in-pdf-baca #pkAiHubPanel:not(.is-full){width:100vw !important;max-width:100vw !important;min-width:0 !important;height:52vh !important;top:auto !important;bottom:0 !important;border-left:none !important;border-top:1.5px solid #cdb78f !important;}}",
      ".mzps-left{background:#efe2c6;border-right:1.5px solid #cdb78f;padding:10px;overflow-y:auto;display:flex;flex-direction:column;gap:7px;height:100vh;box-sizing:border-box;}",
      ".mzps-brand{background:#faf4e6;border:1.5px solid #8a5634;border-radius:12px;padding:7px 10px;text-align:center;font-weight:800;font-size:12px;color:#5c240c;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      ".mzps-sec-label{font-size:10px;font-weight:800;letter-spacing:.08em;color:#7c5b3e;text-transform:uppercase;margin:5px 2px 1px;}",
      ".mzps-grid2{display:grid;grid-template-columns:1fr 1fr;gap:6px;}",
      ".mzps-pill{background:#faf4e6;color:#4e220d;border:1.5px solid #7d4a29;border-radius:999px;padding:6px 8px;font-size:11.5px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:4px;white-space:nowrap;box-shadow:0 1px 2px rgba(44,24,16,.08);transition:background .15s;}",
      ".mzps-pill:hover{background:#f0e2c4;}",
      ".mzps-pill.is-primary{background:linear-gradient(135deg,#7a3415,#4b1d09);color:#fff8ea;border-color:#4b1d09;}",
      ".mzps-pill.is-primary:hover{background:linear-gradient(135deg,#8f3e19,#5c240c);}",
      ".mzps-page-badge{background:#faf4e6;border:1.5px solid #c9b288;border-radius:999px;padding:5px 10px;text-align:center;font-size:11.5px;font-weight:800;color:#5c240c;display:flex;align-items:center;justify-content:center;gap:5px;}",
      ".mzps-page-badge input{width:42px;text-align:center;border:1px solid #cdb78f;border-radius:6px;background:#fffdf7;color:#2c1810;font-weight:800;font-size:11.5px;padding:1px 2px;}",
      ".mzps-center{background:#f5ecd8;overflow:auto;padding:14px 18px 60px;display:flex;flex-direction:column;align-items:center;position:relative;height:100vh;min-width:0;min-height:0;box-sizing:border-box;}",
      ".mzps-acad-frame{width:100%;max-width:880px;background:#fffdf8;border:1.5px solid #cbb38a;border-radius:10px;box-shadow:0 8px 28px rgba(74,42,18,.12);padding:12px 14px 16px;display:flex;flex-direction:column;align-items:center;}",
      ".mzps-acad-head{width:100%;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #e2d3b5;padding-bottom:7px;margin-bottom:12px;font-size:11px;font-weight:700;color:#6c4c2f;letter-spacing:.04em;}",
      ".mzps-page-wrap{position:relative;background:#fff;border:1px solid #e6dcc6;border-radius:3px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.08);}",
      ".mzps-page-wrap.is-dark canvas{filter:invert(0.92) hue-rotate(180deg);}",
      ".mzps-text-layer{position:absolute;inset:0;overflow:hidden;line-height:1;opacity:0.32;user-select:text;-webkit-user-select:text;cursor:text;}",
      ".mzps-text-layer span{color:transparent;position:absolute;white-space:pre;transform-origin:0% 0%;}",
      ".mzps-text-layer ::selection{background:rgba(217,119,6,0.45);color:transparent;}",
      ".mzps-right{background:#efe2c6;border-left:1.5px solid #cdb78f;padding:10px;display:flex;flex-direction:column;gap:8px;min-height:0;overflow:hidden;}",
      "#mzPdfStudioOverlay.hide-right .mzps-right{display:none;}",
      ".mzps-r-head{display:flex;align-items:center;justify-content:space-between;gap:6px;border-bottom:1px solid #d4bf99;padding-bottom:7px;}",
      ".mzps-r-title{font-weight:800;font-size:12.5px;color:#5c240c;letter-spacing:.06em;}",
      ".mzps-hub-log{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding:4px 2px;min-height:0;}",
      ".mzps-msg{padding:8px 10px;border-radius:10px;font-size:12px;line-height:1.55;white-space:pre-wrap;word-break:break-word;}",
      ".mzps-msg.user{background:#7a3415;color:#fff8ea;align-self:flex-end;max-width:90%;}",
      ".mzps-msg.ai{background:#faf4e6;color:#2c1810;border:1px solid #d4bf99;align-self:flex-start;max-width:96%;}",
      ".mzps-card{background:#faf4e6;border:1px solid #d4bf99;border-radius:10px;padding:8px;font-size:11.5px;line-height:1.5;color:#2c1810;}",
      ".mzps-input,.mzps-textarea{width:100%;box-sizing:border-box;background:#fffdf7;color:#2c1810;border:1px solid #c9b288;border-radius:8px;padding:6px 8px;font-size:12px;font-family:inherit;}",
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
      // SPLIT KIRI — Navigasi, Kutip, Alat PDF, dan AI PDF di bagian bawah
      '<aside class="mzps-left">' +
        '<div class="mzps-brand" id="mzpsDocTitle">BACA ARTIKEL</div>' +
        '<div class="mzps-grid2">' +
          '<button type="button" class="mzps-pill is-primary" onclick="MZPdfStudio.tutup()">← Kembali</button>' +
          '<button type="button" class="mzps-pill is-primary" onclick="MZPdfStudio.toggleRight()">✦ AI Hub</button>' +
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

        // AI PDF di Split Kiri Bagian Bawah (mengisi seluruh sisa ruang kiri)
        '<div style="flex:1;min-height:220px;display:flex;flex-direction:column;gap:5px;margin-top:6px;padding-top:8px;border-top:1px solid #d4bf99;">' +
          '<div class="mzps-sec-label" style="margin:0;">✨ AI PDF (Baca &amp; Kutip)</div>' +
          '<div class="mzps-card" style="flex:1;min-height:0;display:flex;flex-direction:column;padding:7px;gap:5px;">' +
            '<textarea id="mzpsAiInput" class="mzps-textarea" rows="2" placeholder="Tanyakan isi PDF ini..." style="flex-shrink:0;"></textarea>' +
            '<div class="mzps-grid2" style="flex-shrink:0;">' +
              '<button type="button" class="mzps-pill is-primary" onclick="MZPdfStudio.tanyaAI()">✨ Tanya</button>' +
              '<button type="button" class="mzps-pill" onclick="MZPdfStudio.tanyaAI(\'Ringkas poin utama artikel ini (Pendahuluan, Metode, Hasil/Pembahasan, Kesimpulan) beserta kutipan nomor halamannya. Jawab teks biasa tanpa simbol pagar, bintang, atau markdown.\')">📄 IMRAD</button>' +
            '</div>' +
            '<div id="mzpsAiOut" style="flex:1;min-height:0;overflow-y:auto;font-size:11.5px;line-height:1.5;color:#2c1810;padding:4px 2px;">Hasil kutipan AI tampil di sini.</div>' +
          '</div>' +
        '</div>' +
      '</aside>' +

      // TENGAH — Bingkai Akademik PDF Asli
      '<div class="mzps-center" id="mzpsStageWrap">' +
        '<div class="mzps-acad-frame">' +
          '<div class="mzps-acad-head">' +
            '<span id="mzpsFrameJournal">PUSTAKA ARTIKEL &amp; PENELITIAN</span>' +
            '<span id="mzpsFrameMeta">HAL. 1</span>' +
          '</div>' +
          '<div id="mzpsStage" style="width:100%;display:flex;justify-content:center;">' +
            '<div class="mzps-empty">' +
              '<div style="font-size:34px;margin-bottom:6px;">📖</div>' +
              '<div style="font-size:15px;font-weight:800;color:#5c240c;margin-bottom:6px;">Ruang Baca Artikel</div>' +
              '<div style="font-size:12px;line-height:1.6;">Buka artikel melalui kartu <strong>Identitas Artikel</strong> di menu Penelitian (link PDF diisi di data artikel, bukan di sini).</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="mzps-sel-bar" id="mzpsSelBar">' +
        '<button type="button" class="mzps-pill is-primary" onclick="MZPdfStudio.aksiSeleksi(\'kutip\')">❝ Kutip</button>' +
        '<button type="button" class="mzps-pill" onclick="MZPdfStudio.aksiSeleksi(\'draf\')">📝 + Draf</button>' +
        '<button type="button" class="mzps-pill" onclick="MZPdfStudio.aksiSeleksi(\'tanya\')">✨ AI PDF</button>' +
        '<button type="button" class="mzps-pill" onclick="MZPdfStudio.aksiSeleksi(\'salin\')">📋 Salin</button>' +
      '</div>' +
      '<div id="mzPdfToast"></div>';

    document.body.appendChild(el);
    document.addEventListener("selectionchange", onSelectionChange);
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
    toast("Artikel siap dibaca! Blok teks untuk mengutip.");
    extractAllTextInBackground();
    if (st.leftPanel === "pages") renderLeftExtra();
  }

  async function muatBase64(b64, displayName, artMeta) {
    if (!b64) return;
    buka();
    try {
      var clean = String(b64).replace(/^data:[^;]+;base64,/i, "").replace(/\s+/g, "");
      var bin = atob(clean);
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      await muatBuffer(bytes.buffer, displayName || "Artikel.pdf", artMeta);
    } catch (err) {
      toast("Gagal membuka PDF dari Browser Mengambang: " + (err.message || err));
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

  function parseDriveId(url) {
    var m1 = String(url || "").match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i);
    if (m1) return m1[1];
    var m2 = String(url || "").match(/drive\.google\.com\/open\?[^#]*id=([a-zA-Z0-9_-]+)/i);
    if (m2) return m2[1];
    var m3 = String(url || "").match(/drive\.google\.com\/uc\?[^#]*id=([a-zA-Z0-9_-]+)/i);
    if (m3) return m3[1];
    return "";
  }

  function isPdfMagic(buf) {
    try {
      var bytes = new Uint8Array(buf.slice(0, 5));
      return bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46 && bytes[4] === 0x2d;
    } catch (e) { return false; }
  }

  function showEmbedFallback(rawUrl, displayName, reason) {
    var stage = document.getElementById("mzpsStage");
    var titleEl = document.getElementById("mzpsDocTitle");
    if (titleEl && displayName) titleEl.textContent = String(displayName).replace(/\.pdf$/i, "");
    var driveId = parseDriveId(rawUrl);
    var frameUrl = driveId
      ? ("https://drive.google.com/file/d/" + driveId + "/preview")
      : ("https://docs.google.com/gview?embedded=true&url=" + encodeURIComponent(rawUrl));
    var hasNative = Boolean(window.AndroidLauncher && typeof window.AndroidLauncher.openOwnBrowser === "function");
    var safeRaw = esc(rawUrl);
    var safeFrame = esc(frameUrl);
    if (!stage) return;
    stage.innerHTML =
      '<div style="width:100%;display:flex;flex-direction:column;gap:8px;">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;background:#faf4e6;border:1px solid #d4bf99;border-radius:10px;padding:7px 10px;font-size:11.5px;color:#4e220d;">' +
          '<span style="flex:1;min-width:160px;">Pratinjau langsung' + (reason ? ' (' + esc(reason) + ')' : '') + '. Jika kosong/terkunci:</span>' +
          (hasNative ? '<button type="button" class="mzps-pill is-primary" id="mzpsBtnFloatWin" style="padding:4px 10px;font-size:11px;">🪟 Browser Mengambang</button>' : '') +
          '<a class="mzps-pill" style="padding:4px 10px;font-size:11px;text-decoration:none;" href="' + safeRaw + '" target="_blank" rel="noopener">↗ Buka Tab Baru</a>' +
          '<button type="button" class="mzps-pill" style="padding:4px 10px;font-size:11px;" onclick="MZPdfStudio.pilihFileLokal()">📂 File PDF Lokal</button>' +
        '</div>' +
        '<iframe src="' + safeFrame + '" style="width:100%;height:74vh;border:1px solid #d4bf99;border-radius:8px;background:#fff;" allow="autoplay"></iframe>' +
      '</div>';
    var floatBtn = document.getElementById("mzpsBtnFloatWin");
    if (floatBtn) floatBtn.onclick = function () { window.AndroidLauncher.openOwnBrowser(rawUrl); };
    toast("Dibuka dalam mode pratinjau link.");
  }

  function pilihFileLokal() {
    var inp = document.createElement("input");
    inp.type = "file";
    inp.accept = "application/pdf,.pdf";
    inp.onchange = function () {
      var f = inp.files && inp.files[0];
      if (f) muatBlob(f, f.name, st.artMeta);
    };
    inp.click();
  }

  async function muatUrl(pdfUrl, displayName, artMeta) {
    var rawUrl = String(pdfUrl || "").trim();
    if (!rawUrl) return;
    buka();
    st.artMeta = artMeta || null;
    st.fileName = displayName || "Artikel.pdf";
    var titleEl = document.getElementById("mzpsDocTitle");
    if (titleEl) titleEl.textContent = String(st.fileName).replace(/\.pdf$/i, "");
    var stage = document.getElementById("mzpsStage");
    if (stage) {
      stage.innerHTML =
        '<div class="mzps-empty">' +
          '<div style="font-size:28px;margin-bottom:6px;">⏳</div>' +
          '<div style="font-size:13.5px;font-weight:800;color:#5c240c;">Membuka PDF artikel...</div>' +
          '<div style="font-size:11.5px;margin-top:4px;opacity:.75;">Menarik file PDF agar bisa diblok, dikutip, dan dibaca AI PDF.</div>' +
        '</div>';
    }

    var driveId = parseDriveId(rawUrl);
    var fetchTarget = driveId ? ("https://drive.google.com/uc?export=download&id=" + driveId) : rawUrl;

    try {
      var buf = null;
      // 1) Coba fetch langsung
      try {
        var r1 = await fetch(fetchTarget, { redirect: "follow" });
        if (r1.ok) {
          var b1 = await r1.arrayBuffer();
          if (b1 && b1.byteLength > 1024 && isPdfMagic(b1)) {
            buf = b1;
          }
        }
      } catch (e) {}

      // 2) Fallback lewat Cloudflare Worker proxy (/api/fetch-pdf)
      if (!buf) {
        var cfg = window.MZ_CONFIG || {};
        var workerBase = String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").replace(/\/+$/, "");
        var mzToken = "";
        try { mzToken = ("").trim(); } catch (e) {}
        var headers = { "Content-Type": "application/json" };
        if (mzToken) headers["X-App-Token"] = mzToken;
        var r2 = await fetch(workerBase + "/api/fetch-pdf", {
          method: "POST",
          headers: headers,
          body: JSON.stringify({ url: fetchTarget })
        });
        if (r2.ok) {
          var b2 = await r2.arrayBuffer();
          if (b2 && b2.byteLength > 1024 && isPdfMagic(b2)) {
            buf = b2;
          }
        } else {
          var ej = await r2.json().catch(function () { return null; });
          throw new Error((ej && ej.error) || ("HTTP " + r2.status));
        }
      }

      if (buf) {
        await muatBuffer(buf, st.fileName, artMeta);
        return;
      }
      showEmbedFallback(rawUrl, st.fileName, "format HTML / bukan PDF langsung");
    } catch (err) {
      showEmbedFallback(rawUrl, st.fileName, err.message || "CORS / perlu akses langsung");
    }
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
      var inp = document.getElementById("mzpsAiInput");
      if (inp) {
        inp.value = "Jelaskan dan kutip (hlm. " + st.pageNum + "):\n" + txt;
        inp.focus();
      }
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

  async function callWorker(promptText, riwayat) {
    var cfg = window.MZ_CONFIG || {};
    var workerUrl = String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").trim();
    var token = "";
    try { token = ("").trim(); } catch (e) {}
    var activeEng = (typeof window.mzGetActiveEngine === "function") ? window.mzGetActiveEngine() : "gemini";
    var payload = {
      action: "diskusiLanjutanIlmiah",
      args: [{
        pertanyaanAwal: "",
        jawabanAwal: "",
        referensi: [],
        riwayat: Array.isArray(riwayat) ? riwayat : [],
        pertanyaanDiskusi: promptText,
        aiConfig: { style: "moderat", modelUtama: activeEng }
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
    if (!q) { toast("Tulis pertanyaan di AI PDF dulu."); return; }
    if (!st.pdfDoc) { out.textContent = "Buka artikel PDF terlebih dahulu."; return; }
    out.textContent = "⏳ Membaca & mengutip PDF...";
    await extractAllTextInBackground();
    var chunks = cariPotonganRelevan(q, 4);
    var contextText = chunks.map(function (c) { return "[Halaman " + c.page + "]\n" + c.text; }).join("\n\n");
    var prompt = "Anda adalah asisten riset akademik. Jawab berdasarkan kutipan PDF berikut beserta nomor halamannya (contoh: hlm. 3). Jika teks belum terbaca, sarankan tombol OCR Hal.\n\n" +
      "DOKUMEN: " + st.fileName + "\n\nKUTIPAN PDF:\n" + contextText + "\n\nPERTANYAAN:\n" + q;
    try {
      var ans = await callWorker(prompt, []);
      ans = stripMarkdown(ans);
      window._mzpsLastAiAns = ans;
      out.innerHTML = '<div style="white-space:pre-wrap;">' + esc(ans) + '</div>' +
        '<div style="margin-top:5px;display:flex;gap:4px;">' +
        '<button type="button" class="mzps-pill" style="padding:2px 7px;font-size:10px;" onclick="MZPdfStudio.kirimAiKeDraf()">+ Draf</button>' +
        '<button type="button" class="mzps-pill" style="padding:2px 7px;font-size:10px;" onclick="MZPdfStudio.salinLastAi()">Salin</button></div>';
    } catch (err) {
      out.textContent = "⚠ Gagal: " + (err.message || err);
    }
  }

  async function ocrHalamanAktif() {
    var out = document.getElementById("mzpsAiOut");
    if (!st.pdfDoc) { toast("Buka PDF dulu."); return; }
    if (out) out.textContent = "⏳ Membaca halaman " + st.pageNum + " (OCR)...";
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
      var token = "";
      try { token = ("").trim(); } catch (e) {}
      var payloadOcr = {
        action: "bacaHalamanKitabAI",
        args: [{ imageDataUrl: dataUrl, mimeType: "image/jpeg", judulKitab: st.fileName, halaman: st.pageNum }]
      };
      if (token) payloadOcr.token = token;
      var headersOcr = { "Content-Type": "text/plain;charset=utf-8" };
      if (token) headersOcr["X-App-Token"] = token;
      var r = await fetch(workerUrl, {
        method: "POST",
        redirect: "follow",
        headers: headersOcr,
        body: JSON.stringify(payloadOcr)
      });
      var d = await r.json().catch(function () { return null; });
      var res = d && ("result" in d ? d.result : d);
      if (!r.ok || !d || d.ok === false || !res || res.berhasil === false || !(res.text || res.jawaban)) {
        throw new Error((res && res.error) || (d && d.error) || ("HTTP " + r.status + " Gagal membaca OCR."));
      }
      var hasil = String(res.text || res.jawaban).trim();
      st.pageTexts[st.pageNum] = hasil;
      hasil = stripMarkdown(hasil);
      window._mzpsLastAiAns = hasil;
      if (out) {
        out.innerHTML = '<div style="font-weight:700;color:#5c240c;margin-bottom:3px;">✓ OCR Hal. ' + st.pageNum + ':</div>' +
          '<div style="white-space:pre-wrap;direction:auto;">' + esc(hasil) + '</div>' +
          '<div style="margin-top:5px;display:flex;gap:4px;">' +
          '<button type="button" class="mzps-pill" style="padding:2px 7px;font-size:10px;" onclick="MZPdfStudio.kirimAiKeDraf()">+ Draf</button>' +
          '<button type="button" class="mzps-pill" style="padding:2px 7px;font-size:10px;" onclick="MZPdfStudio.salinLastAi()">Salin</button></div>';
      }
    } catch (err) {
      if (out) out.textContent = "⚠ Gagal OCR: " + (err.message || err);
    }
  }

  // Split Kanan: Full AI Hub
  async function kirimAiHub() {
    var inp = document.getElementById("mzpsHubInput");
    var log = document.getElementById("mzpsHubLog");
    if (!inp || !log) return;
    var q = inp.value.trim();
    if (!q) return;
    inp.value = "";
    var uDiv = document.createElement("div");
    uDiv.className = "mzps-msg user";
    uDiv.textContent = q;
    log.appendChild(uDiv);

    var aDiv = document.createElement("div");
    aDiv.className = "mzps-msg ai";
    aDiv.textContent = "⏳ Menjawab...";
    log.appendChild(aDiv);
    log.scrollTop = log.scrollHeight;

    try {
      var ans = await callWorker(q, st.hubHistory.slice(-4));
      aDiv.textContent = ans;
      st.hubHistory.push({ pertanyaan: q, jawaban: ans });
    } catch (err) {
      aDiv.textContent = "⚠ Gagal: " + (err.message || err);
    }
    log.scrollTop = log.scrollHeight;
  }

  function bersihkanHub() {
    st.hubHistory = [];
    var log = document.getElementById("mzpsHubLog");
    if (log) log.innerHTML = '<div class="mzps-msg ai">Obrolan dibersihkan. Silakan tanya apa saja.</div>';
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
        hits.push('<div class="mzps-card" style="cursor:pointer;padding:6px;margin-bottom:4px;" onclick="MZPdfStudio.gotoPage(' + pg + ')">' +
          '<div style="font-weight:800;color:#5c240c;font-size:10.5px;">Hal. ' + pg + '</div>' +
          '<div style="font-size:10.5px;">...' + esc(snippet) + '...</div></div>');
      }
    });
    out.innerHTML = hits.length ? hits.join("") : '<div style="font-size:10.5px;opacity:.75;">Tidak ditemukan.</div>';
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
    if (!st.pdfBytes) { toast("Buka PDF dulu."); return; }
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
        '<div class="mzps-card">' +
          '<div style="display:flex;gap:4px;margin-bottom:5px;">' +
            '<input id="mzpsSearchInput" class="mzps-input" placeholder="Cari kata..." onkeydown="if(event.key===\'Enter\')MZPdfStudio.cariKata()">' +
            '<button type="button" class="mzps-pill is-primary" onclick="MZPdfStudio.cariKata()">Go</button>' +
          '</div>' +
          '<div id="mzpsSearchOut" style="max-height:140px;overflow-y:auto;"></div>' +
        '</div>';
    } else if (st.leftPanel === "quotes") {
      if (!st.quotes.length) {
        box.innerHTML = '<div class="mzps-card" style="font-size:11px;">Belum ada kutipan tersimpan.</div>';
      } else {
        box.innerHTML = '<div style="max-height:170px;overflow-y:auto;">' +
          st.quotes.slice(0, 15).map(function (q, i) {
            return '<div class="mzps-card" style="padding:5px;margin-bottom:4px;">' +
              '<div style="font-size:10px;font-weight:800;color:#5c240c;cursor:pointer;" onclick="MZPdfStudio.gotoPage(' + Number(q.page || 1) + ')">Hal. ' + q.page + '</div>' +
              '<div style="font-size:10.5px;margin:2px 0;">“' + esc(q.text.slice(0, 90)) + (q.text.length > 90 ? "…" : "") + '”</div>' +
              '<div style="display:flex;gap:3px;">' +
                '<button type="button" class="mzps-pill" style="padding:2px 6px;font-size:9.5px;" onclick="MZPdfStudio.salinQuote(' + i + ')">Salin</button>' +
                '<button type="button" class="mzps-pill" style="padding:2px 6px;font-size:9.5px;" onclick="MZPdfStudio.drafQuote(' + i + ')">Draf</button>' +
                '<button type="button" class="mzps-pill" style="padding:2px 6px;font-size:9.5px;" onclick="MZPdfStudio.hapusQuote(' + i + ')">✕</button>' +
              '</div></div>';
          }).join("") + '</div>';
      }
    } else if (st.leftPanel === "pages") {
      box.innerHTML = st.pdfDoc
        ? '<div class="mzps-card" style="max-height:190px;overflow-y:auto;"><div class="mzps-thumbs" id="mzpsThumbs"></div></div>'
        : '<div class="mzps-card" style="font-size:11px;">Buka PDF dulu.</div>';
      if (st.pdfDoc) renderThumbs();
    } else if (st.leftPanel === "tools") {
      box.innerHTML =
        '<div class="mzps-card">' +
          '<div style="font-weight:800;font-size:11px;margin-bottom:4px;color:#5c240c;">Pisah / Ambil Halaman</div>' +
          '<input id="mzpsRangeInput" class="mzps-input" placeholder="Misal: 1-3, 5" style="margin-bottom:5px;">' +
          '<button type="button" class="mzps-pill is-primary" style="width:100%;" onclick="MZPdfStudio.extractPagesTool()">Unduh Pilihan</button>' +
        '</div>';
    } else {
      box.innerHTML = "";
    }
  }

  function setLeftPanel(p) {
    st.leftPanel = (st.leftPanel === p) ? "utama" : p;
    renderLeftExtra();
  }
  function syncAiHubSplit(show) {
    var ov = document.getElementById("mzPdfStudioOverlay");
    if (ov) ov.classList.toggle("hide-right", !show);
    if (typeof window.pkAiHubToggle === "function") {
      window.pkAiHubToggle(show);
    } else {
      var p = document.getElementById("pkAiHubPanel");
      if (p) p.hidden = !show;
    }
  }
  function toggleRight() {
    st.rightOpen = !st.rightOpen;
    syncAiHubSplit(st.rightOpen);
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
    document.body.classList.add("in-pdf-baca");
    var el = document.getElementById("mzPdfStudioOverlay");
    if (el) el.style.display = "grid";
    st.rightOpen = true;
    syncAiHubSplit(true);
  }
  function tutup() {
    st.open = false;
    document.body.classList.remove("in-pdf-baca");
    var el = document.getElementById("mzPdfStudioOverlay");
    if (el) el.style.display = "none";
    var bar = document.getElementById("mzpsSelBar");
    if (bar) bar.style.display = "none";
    if (typeof window.pkAiHubToggle === "function") window.pkAiHubToggle(false);
  }

  try {
    var _aiObs = new MutationObserver(function () {
      if (!st.open) return;
      var p = document.getElementById("pkAiHubPanel");
      var ov = document.getElementById("mzPdfStudioOverlay");
      if (!p || !ov) return;
      var isHidden = Boolean(p.hidden);
      st.rightOpen = !isHidden;
      ov.classList.toggle("hide-right", isHidden);
    });
    document.addEventListener("DOMContentLoaded", function () {
      var p = document.getElementById("pkAiHubPanel");
      if (p) _aiObs.observe(p, { attributes: true, attributeFilter: ["hidden"] });
    });
    var _pNow = document.getElementById("pkAiHubPanel");
    if (_pNow) _aiObs.observe(_pNow, { attributes: true, attributeFilter: ["hidden"] });
  } catch (e) {}

  window.MZPdfStudio = {
    buka: buka,
    tutup: tutup,
    muatBlob: muatBlob,
    muatUrl: muatUrl,
    muatBase64: muatBase64,
    prevPage: prevPage,
    nextPage: nextPage,
    gotoPage: gotoPage,
    zoom: zoom,
    rotate: rotate,
    toggleDark: toggleDark,
    setLeftPanel: setLeftPanel,
    toggleRight: toggleRight,
    pilihFileLokal: pilihFileLokal,
    aksiSeleksi: aksiSeleksi,
    tanyaAI: tanyaAI,
    ocrHalamanAktif: ocrHalamanAktif,
    kirimAiHub: kirimAiHub,
    bersihkanHub: bersihkanHub,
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
