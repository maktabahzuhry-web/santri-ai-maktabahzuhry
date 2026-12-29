/* ============================================================================
   SANTRI AI — MAKTABAH ZUHRY
   doc-converter.js — Konverter Dokumen Lengkap & Import/Export Database JSON
   - Input  : .docx (batch/multi-file via Mammoth.js), .pdf (PDF.js), .txt, .md,
              .html, .htm, .csv, .json
   - Output : .json (skema Maktabah Zuhry DB), .txt, .md, .html, .doc (Word RTL),
              .csv, Cetak/PDF
   - Import : Upload file .json -> Tambah langsung ke Database lokal & Google Drive
============================================================================ */
(function () {
  var DB_STORAGE_KEY = "mz_custom_json_db_v1";
  var LAST_CONVERTED_KEY = "__mzDocConvState";

  function getState() {
    if (!window[LAST_CONVERTED_KEY]) {
      window[LAST_CONVERTED_KEY] = {
        mode: "maktabah",
        dokumen: [],
        sumberNama: ""
      };
    }
    return window[LAST_CONVERTED_KEY];
  }

  function escapeHtmlSafe(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function hapusHarakat(text) {
    if (window.MZEditorTools && typeof window.MZEditorTools.hapusHarakat === "function") {
      return window.MZEditorTools.hapusHarakat(String(text || ""));
    }
    return String(text || "").replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, "");
  }

  function deteksiBahasa(text) {
    var hasArab = /[\u0600-\u06FF]/.test(text);
    var hasLatin = /[A-Za-z]{4,}/.test(text);
    if (hasArab && hasLatin) return "Campuran";
    if (hasArab) return "Arab";
    return "Indonesia";
  }

  function splitHalaman(rawText) {
    var txt = String(rawText || "").replace(/\r\n/g, "\n").trim();
    if (!txt) return [];
    // Deteksi penanda halaman eksplisit (--- Halaman X --- atau form feed \f)
    var chunks = txt.split(/\f|\n\s*---+\s*Halaman\s+\d+\s*---+\s*\n/i)
      .map(function (c) { return c.trim(); })
      .filter(Boolean);
    if (chunks.length > 1) {
      return chunks.map(function (c, idx) {
        return { nomor: idx + 1, teks: c, teksGundul: hapusHarakat(c) };
      });
    }
    // Jika satu blok panjang, pecah per ~1800 karakter pada batas paragraf
    var paras = txt.split(/\n{2,}/).map(function (p) { return p.trim(); }).filter(Boolean);
    var pages = [];
    var buf = "";
    for (var i = 0; i < paras.length; i++) {
      var candidate = buf ? (buf + "\n\n" + paras[i]) : paras[i];
      if (candidate.length > 1800 && buf) {
        pages.push({ nomor: pages.length + 1, teks: buf, teksGundul: hapusHarakat(buf) });
        buf = paras[i];
      } else {
        buf = candidate;
      }
    }
    if (buf) pages.push({ nomor: pages.length + 1, teks: buf, teksGundul: hapusHarakat(buf) });
    return pages;
  }

  function loadCdnScript(src, globalCheck) {
    if (globalCheck()) return Promise.resolve();
    return new Promise(function (resolve, reject) {
      var existing = document.querySelector('script[data-mz-cdn="' + src + '"]');
      if (existing) {
        existing.addEventListener("load", function () { resolve(); });
        existing.addEventListener("error", function () { reject(new Error("Gagal memuat library dari CDN.")); });
        return;
      }
      var s = document.createElement("script");
      s.src = src;
      s.setAttribute("data-mz-cdn", src);
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error("Gagal memuat: " + src)); };
      document.head.appendChild(s);
    });
  }

  function makeId(prefix, idx) {
    var stamp = new Date().toISOString().replace(/[-:TZ.]/g, "").slice(0, 14);
    var rand = Math.random().toString(36).slice(2, 6).toUpperCase();
    return (prefix || "DOC") + "_" + stamp + "_" + (idx + 1) + "_" + rand;
  }

  function mapPdfFontFamily(rawName, isArabic) {
    var s = String(rawName || "").toLowerCase();
    if (isArabic) return "'Amiri', 'Traditional Arabic', 'Times New Roman', serif";
    if (/mono|courier|consolas|code/.test(s)) return "'Courier New', Courier, monospace";
    if (/sans|arial|helvetica|calibri|roboto|inter|verdana|tahoma|gothic/.test(s)) {
      return "'Plus Jakarta Sans', Arial, Helvetica, sans-serif";
    }
    return "'Times New Roman', Georgia, serif";
  }

  function teksDominanArab(str) {
    var s = String(str || "");
    var arab = (s.match(/[\u0600-\u06FF]/g) || []).length;
    var latin = (s.match(/[A-Za-z]/g) || []).length;
    return arab > 0 && arab >= latin;
  }

  function getPdfModeTerpilih() {
    var el = document.getElementById("mzConvPdfMode");
    var val = el ? String(el.value || "presisi") : "presisi";
    if (val === "replika" || val === "presisi" || val === "ringkas") return val;
    return "presisi";
  }

  async function renderPdfPageImage(page, targetMaxWidth, quality) {
    var baseVp = page.getViewport({ scale: 1 });
    var scale = Math.min(2, Math.max(0.8, (targetMaxWidth || 1080) / Math.max(1, baseVp.width)));
    var vp = page.getViewport({ scale: scale });
    var canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(vp.width));
    canvas.height = Math.max(1, Math.round(vp.height));
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport: vp }).promise;
    var dataUrl = "";
    try {
      dataUrl = canvas.toDataURL("image/webp", quality || 0.78);
      if (!/^data:image\/webp/i.test(dataUrl)) {
        dataUrl = canvas.toDataURL("image/jpeg", quality || 0.78);
      }
    } catch (e) {
      dataUrl = canvas.toDataURL("image/jpeg", quality || 0.78);
    }
    return dataUrl;
  }

  async function cekAdaGambarDiHalaman(page) {
    try {
      if (typeof page.getOperatorList !== "function" || !window.pdfjsLib || !window.pdfjsLib.OPS) return false;
      var ops = await page.getOperatorList();
      var OPS = window.pdfjsLib.OPS;
      var targets = [
        OPS.paintImageXObject,
        OPS.paintInlineImageXObject,
        OPS.paintJpegXObject,
        OPS.paintImageMaskXObject
      ].filter(Boolean);
      for (var i = 0; i < ops.fnArray.length; i++) {
        if (targets.indexOf(ops.fnArray[i]) >= 0) return true;
      }
    } catch (e) {}
    return false;
  }

  async function renderPotonganAtasPdf(page, ratioHeight, targetMaxWidth, quality) {
    var baseVp = page.getViewport({ scale: 1 });
    var scale = Math.min(1.8, Math.max(0.9, (targetMaxWidth || 900) / Math.max(1, baseVp.width)));
    var vp = page.getViewport({ scale: scale });
    var fullCanvas = document.createElement("canvas");
    fullCanvas.width = Math.max(1, Math.round(vp.width));
    fullCanvas.height = Math.max(1, Math.round(vp.height));
    var fctx = fullCanvas.getContext("2d");
    fctx.fillStyle = "#ffffff";
    fctx.fillRect(0, 0, fullCanvas.width, fullCanvas.height);
    await page.render({ canvasContext: fctx, viewport: vp }).promise;

    var cropH = Math.max(40, Math.round(fullCanvas.height * (ratioHeight || 0.2)));
    var crop = document.createElement("canvas");
    crop.width = fullCanvas.width;
    crop.height = cropH;
    crop.getContext("2d").drawImage(fullCanvas, 0, 0, crop.width, cropH, 0, 0, crop.width, cropH);
    try {
      var webp = crop.toDataURL("image/webp", quality || 0.78);
      if (/^data:image\/webp/i.test(webp)) return webp;
    } catch (e) {}
    return crop.toDataURL("image/jpeg", quality || 0.78);
  }

  function renderHtmlDariBlokLayout(pg) {
    var pageW = Math.max(200, Number(pg.lebarHalaman) || 595);
    var pageH = Math.max(200, Number(pg.tinggiHalaman) || 842);
    var mLeft = Number(pg.marginKiri) || 40;
    var mRight = Number(pg.marginKanan) || 40;

    // Mode Replika 1:1 (Gambar halaman asli + layer teks transparan bisa diseleksi & dicari)
    if (pg.gambarLatar) {
      var overlay = "";
      if (Array.isArray(pg.blokLayout) && pg.blokLayout.length) {
        overlay = pg.blokLayout.map(function (b) {
          var topPct = b.yTop != null ? ((b.yTop / pageH) * 100).toFixed(2) : null;
          var leftPct = b.x != null ? ((b.x / pageW) * 100).toFixed(2) : null;
          if (topPct == null || leftPct == null) return "";
          var wPct = b.lebar ? ((b.lebar / pageW) * 100).toFixed(2) + "%" : "auto";
          return '<div style="position:absolute;top:' + topPct + '%;left:' + leftPct + '%;width:' + wPct +
            ';color:transparent;font-size:' + Math.max(7, Math.round(Number(b.ukuranFont) || 11)) + 'px;line-height:1.1;white-space:pre-wrap;">' +
            escapeHtmlSafe(b.teks || "") + '</div>';
        }).join("");
      }
      return (
        '<div style="position:relative;width:100%;max-width:' + Math.round(pageW * 1.15) + 'px;margin:0 auto 14px;background:#fff;border:1px solid #d5cfc2;border-radius:6px;overflow:hidden;box-shadow:0 3px 10px rgba(0,0,0,0.08);">' +
          '<img src="' + pg.gambarLatar + '" alt="Halaman ' + (pg.nomor || 1) + '" style="display:block;width:100%;height:auto;">' +
          '<div style="position:absolute;inset:0;pointer-events:auto;user-select:text;">' + overlay + '</div>' +
          '<div style="position:absolute;bottom:4px;right:8px;background:rgba(0,0,0,0.55);color:#fff;font-size:10px;padding:2px 6px;border-radius:4px;">Hal. ' + (pg.nomor || 1) + '</div>' +
        '</div>'
      );
    }

    // Mode Presisi Terstruktur (Teks + Format + Rata Kanan-Kiri + Menjorok + Potongan Logo/Kop)
    var padLR = Math.max(12, Math.min(48, Math.round((mLeft + mRight) / 2.2)));
    var kopHtml = pg.gambarKop
      ? '<div style="margin:-14px -' + padLR + 'px 10px;border-bottom:1px solid #e6dfd1;"><img src="' + pg.gambarKop + '" alt="Kop / Logo" style="display:block;width:100%;height:auto;"></div>'
      : "";
    var blocksHtml = "";
    if (Array.isArray(pg.blokLayout) && pg.blokLayout.length) {
      blocksHtml = pg.blokLayout.map(function (b) {
        var isRtl = b.arah === "rtl" || teksDominanArab(b.teks || "");
        var align = b.rata || (isRtl ? "right" : "left");
        var fs = Math.max(9, Math.min(34, Number(b.ukuranFont) || 12));
        var indentPx = b.indent ? Math.max(18, Math.min(48, Number(b.indentPx) || 26)) : 0;
        var fontFam = b.fontFamily || mapPdfFontFamily(b.font || "", isRtl);
        var mt = b.jenis === "judul" ? 10 : (b.paragrafBaru ? 7 : 2);
        var mb = b.jenis === "judul" ? 5 : 2;
        var borderStyle = (b.jenis === "header" || b.jenis === "footer")
          ? "color:#64748b;font-size:" + Math.max(9, fs - 1) + "px;"
          : "color:#111827;";
        var inner = "";
        if (Array.isArray(b.spans) && b.spans.length) {
          inner = b.spans.map(function (sp) {
            var fw = sp.tebal ? "700" : "400";
            var fst = sp.miring ? "italic" : "normal";
            var sfs = Number(sp.ukuran) || fs;
            return '<span style="font-weight:' + fw + ';font-style:' + fst + ';font-size:' + sfs + 'px;">' +
              escapeHtmlSafe(sp.teks || "") + '</span>';
          }).join(" ");
        } else {
          inner = escapeHtmlSafe(b.teks || "");
        }
        return '<p dir="' + (isRtl ? "rtl" : "ltr") + '" style="margin:' + mt + 'px 0 ' + mb + 'px;text-align:' + align +
          ';text-indent:' + indentPx + 'px;font-family:' + fontFam + ';font-size:' + fs +
          'px;line-height:1.65;font-weight:' + (b.tebal ? "700" : "400") + ';font-style:' + (b.miring ? "italic" : "normal") +
          ';' + borderStyle + '">' + inner + '</p>';
      }).join("");
    } else {
      blocksHtml = '<div dir="auto" style="white-space:pre-wrap;line-height:1.7;color:#111827;font-family:\'Times New Roman\',serif;font-size:13px;">' +
        escapeHtmlSafe(pg.teks || "") + '</div>';
    }
    return (
      '<div style="background:#fff;color:#111827;border:1px solid #d5cfc2;border-radius:6px;padding:18px ' + padLR + 'px;margin:0 auto 14px;max-width:' + Math.round(pageW * 1.15) + 'px;box-shadow:0 2px 8px rgba(0,0,0,0.06);">' +
        kopHtml +
        blocksHtml +
        '<div style="text-align:right;font-size:10px;color:#64748b;border-top:1px dashed #e2e8f0;margin-top:10px;padding-top:4px;">Halaman ' + (pg.nomor || 1) + '</div>' +
      '</div>'
    );
  }

  function setStatus(msg) {
    var el = document.getElementById("mzConvStatus");
    if (el) el.textContent = msg;
  }

  function buildDocObject(meta, rawText, pagesOverride) {
    var text = String(rawText || "").trim();
    var pages = Array.isArray(pagesOverride) && pagesOverride.length ? pagesOverride : splitHalaman(text);
    return {
      id: meta.id || makeId(meta.jenis === "artikel" ? "ART" : "KTB", meta.idx || 0),
      judul: String(meta.judul || "Dokumen Tanpa Judul").trim(),
      pengarang: String(meta.pengarang || "").trim(),
      kategori: String(meta.kategori || "Umum").trim(),
      jenis: meta.jenis || "kitab",
      sumberFile: String(meta.sumberFile || "").trim(),
      bahasa: deteksiBahasa(text),
      totalHalaman: pages.length,
      halaman: pages,
      teksLengkap: text,
      dibuatPada: meta.dibuatPada || new Date().toISOString()
    };
  }

  async function extractSingleFile(file, idx, opts) {
    var name = file.name || ("dokumen_" + (idx + 1));
    var ext = (name.split(".").pop() || "").toLowerCase();
    var baseTitle = name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
    var baseMeta = {
      judul: opts.judulDefault && opts.totalFiles === 1 ? opts.judulDefault : baseTitle,
      pengarang: opts.pengarang || "",
      kategori: opts.kategori || "Umum",
      jenis: opts.jenis || "kitab",
      sumberFile: name,
      idx: idx
    };

    if (ext === "docx") {
      await loadCdnScript(
        "https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.8.0/mammoth.browser.min.js",
        function () { return Boolean(window.mammoth); }
      );
      var buf = await file.arrayBuffer();
      var res = await window.mammoth.extractRawText({ arrayBuffer: buf });
      return [buildDocObject(baseMeta, (res && res.value) || "")];
    }

    if (ext === "pdf") {
      if (!window.MZEditorTools || typeof window.MZEditorTools.muatDokumenPdf !== "function") {
        throw new Error("PDF.js belum siap (pastikan editor-tools.js termuat).");
      }
      var pdfMode = getPdfModeTerpilih();
      var pdf = await window.MZEditorTools.muatDokumenPdf(file);
      var pages = [];
      var allText = [];
      for (var p = 1; p <= pdf.numPages; p++) {
        var labelMode = pdfMode === "replika"
          ? "sama persis (gambar + teks)"
          : (pdfMode === "presisi" ? "rapi dengan format & logo" : "teks ringkas");
        setStatus("⏳ Membaca PDF " + name + " halaman " + p + "/" + pdf.numPages + " (" + labelMode + ")...");
        var page = await pdf.getPage(p);
        var vp = page.getViewport({ scale: 1 });
        var tc = await page.getTextContent();
        var styles = tc.styles || {};
        var rawItems = (tc.items || []).filter(function (it) { return it && String(it.str || "").trim(); });

        // Kelompokkan potongan teks ke dalam baris berdasarkan posisi vertikal (Y)
        var lines = [];
        rawItems.forEach(function (it) {
          var tr = it.transform || [1, 0, 0, 1, 0, 0];
          var x = Number(tr[4] || 0);
          var y = Number(tr[5] || 0);
          var fs = Math.max(6, Math.round(Math.hypot(tr[0] || 0, tr[1] || 0) || Math.abs(tr[3] || 0) || 11));
          var styleInfo = styles[it.fontName] || {};
          var fname = String((it.fontName || "") + " " + (styleInfo.fontFamily || ""));
          var isBold = /bold|black|heavy|semibold|demi|\b[789]00\b/i.test(fname);
          var isItalic = /italic|oblique|slanted/i.test(fname);

          var lineObj = null;
          for (var li = lines.length - 1; li >= 0; li--) {
            if (Math.abs(lines[li].y - y) <= Math.max(3, fs * 0.42)) {
              lineObj = lines[li];
              break;
            }
          }
          if (!lineObj) {
            lineObj = {
              y: y,
              minX: x,
              maxX: x + (it.width || 0),
              fontSize: fs,
              boldCount: 0,
              italicCount: 0,
              totalCount: 0,
              primaryFont: styleInfo.fontFamily || it.fontName || "",
              items: []
            };
            lines.push(lineObj);
          }
          lineObj.minX = Math.min(lineObj.minX, x);
          lineObj.maxX = Math.max(lineObj.maxX, x + (it.width || 0));
          lineObj.fontSize = Math.max(lineObj.fontSize, fs);
          lineObj.totalCount++;
          if (isBold) lineObj.boldCount++;
          if (isItalic) lineObj.italicCount++;
          lineObj.items.push({
            x: x,
            str: it.str,
            tebal: isBold,
            miring: isItalic,
            ukuran: fs,
            font: styleInfo.fontFamily || it.fontName || ""
          });
        });

        // Urutkan baris dari atas ke bawah
        lines.sort(function (a, b) { return b.y - a.y; });

        // Hitung ukuran huruf utama & margin kiri/kanan halaman
        var fsCount = {};
        var minXs = [];
        var maxXs = [];
        lines.forEach(function (ln) {
          fsCount[ln.fontSize] = (fsCount[ln.fontSize] || 0) + 1;
          minXs.push(Math.round(ln.minX));
          maxXs.push(Math.round(ln.maxX));
        });
        var bodyFs = 11, maxFsFreq = 0;
        Object.keys(fsCount).forEach(function (k) {
          if (fsCount[k] > maxFsFreq) { maxFsFreq = fsCount[k]; bodyFs = Number(k); }
        });
        minXs.sort(function (a, b) { return a - b; });
        maxXs.sort(function (a, b) { return a - b; });
        var leftMargin = minXs.length ? minXs[Math.floor(minXs.length * 0.15)] : 40;
        var rightEdge = maxXs.length ? maxXs[Math.floor(maxXs.length * 0.85)] : (vp.width - 40);
        var rightMargin = Math.max(12, Math.round(vp.width - rightEdge));
        var contentWidth = Math.max(120, rightEdge - leftMargin);

        var blokLayout = [];
        var pageTextLines = [];
        lines.forEach(function (ln, idx) {
          var sampleStr = ln.items.map(function (z) { return z.str; }).join(" ");
          var isRtl = teksDominanArab(sampleStr);
          ln.items.sort(function (a, b) { return isRtl ? (b.x - a.x) : (a.x - b.x); });
          var teksBaris = ln.items.map(function (z) { return z.str; }).join(" ").replace(/\s+/g, " ").trim();
          if (!teksBaris) return;

          var isBoldLine = ln.boldCount >= Math.max(1, Math.ceil(ln.totalCount * 0.6));
          var isItalicLine = ln.italicCount >= Math.max(1, Math.ceil(ln.totalCount * 0.6));
          var isHeader = ln.y > vp.height * 0.91 && ln.fontSize <= bodyFs + 1;
          var isFooter = ln.y < vp.height * 0.08 && ln.fontSize <= bodyFs + 1;
          var isTitle = !isHeader && !isFooter && (ln.fontSize >= bodyFs + 2 || (isBoldLine && teksBaris.length < 110));
          var indentOffset = isRtl ? (rightEdge - ln.maxX) : (ln.minX - leftMargin);
          var isIndent = !isHeader && !isFooter && !isTitle && indentOffset >= 12;
          var prevGap = idx > 0 ? (lines[idx - 1].y - ln.y) : 0;
          var newPara = idx > 0 && (isIndent || isTitle || prevGap > bodyFs * 1.85);

          var jenis = isHeader ? "header" : (isFooter ? "footer" : (isTitle ? "judul" : "paragraf"));
          var lineW = Math.max(0, ln.maxX - ln.minX);
          var centerApprox = (ln.minX + ln.maxX) / 2;
          var isCentered = Math.abs(centerApprox - vp.width / 2) < vp.width * 0.08 && lineW < vp.width * 0.72;
          var isJustified = !isCentered && !isTitle && !isHeader && !isFooter &&
            lineW >= contentWidth * 0.86 && Math.abs(ln.minX - leftMargin) <= 14 && (rightEdge - ln.maxX) <= 18;
          var isRight = !isCentered && !isJustified && (isRtl || ((ln.minX - leftMargin) > contentWidth * 0.35 && (rightEdge - ln.maxX) <= 18));
          var rata = isCentered ? "center" : (isJustified ? "justify" : (isRight ? "right" : "left"));

          var blok = {
            jenis: jenis,
            tebal: Boolean(isBoldLine || isTitle),
            miring: Boolean(isItalicLine),
            indent: isIndent,
            indentPx: isIndent ? Math.round(indentOffset) : 0,
            paragrafBaru: Boolean(newPara),
            rata: rata,
            arah: isRtl ? "rtl" : "ltr",
            ukuranFont: ln.fontSize,
            fontFamily: mapPdfFontFamily(ln.primaryFont, isRtl),
            x: Math.round(ln.minX),
            yTop: Math.round(Math.max(0, vp.height - ln.y - ln.fontSize)),
            lebar: Math.round(lineW),
            teks: teksBaris
          };

          if (pdfMode !== "ringkas") {
            blok.spans = ln.items
              .filter(function (z) { return String(z.str || "").trim(); })
              .map(function (z) {
                return {
                  teks: String(z.str || "").trim(),
                  tebal: Boolean(z.tebal),
                  miring: Boolean(z.miring),
                  ukuran: z.ukuran
                };
              });
          }

          blokLayout.push(blok);

          if (newPara) pageTextLines.push("");
          pageTextLines.push((isIndent ? "    " : "") + teksBaris);
        });

        var pageText = pageTextLines.join("\n").trim();
        var pageObj = {
          nomor: p,
          modeKonversi: pdfMode,
          lebarHalaman: Math.round(vp.width),
          tinggiHalaman: Math.round(vp.height),
          marginKiri: Math.round(leftMargin),
          marginKanan: rightMargin,
          teks: pageText,
          teksGundul: hapusHarakat(pageText),
          blokLayout: blokLayout
        };

        if (pdfMode === "replika") {
          try {
            pageObj.gambarLatar = await renderPdfPageImage(page, 1080, 0.78);
          } catch (eImg) {}
        } else if (pdfMode === "presisi" && p === 1) {
          // Ambil potongan bagian atas (kop/logo) di halaman 1 bila halaman memiliki gambar/logo
          var adaGambar = await cekAdaGambarDiHalaman(page);
          if (adaGambar) {
            try {
              pageObj.gambarKop = await renderPotonganAtasPdf(page, 0.2, 920, 0.8);
            } catch (eKop) {}
          }
        }

        if (pageText || blokLayout.length || pageObj.gambarLatar) {
          pages.push(pageObj);
          allText.push("--- Halaman " + p + " ---\n" + pageText);
        }
      }
      return [buildDocObject(baseMeta, allText.join("\n\n"), pages)];
    }

    if (ext === "json") {
      var rawJson = String(await file.text() || "").replace(/^\uFEFF/, "").trim();
      if (!rawJson) {
        throw new Error("File JSON (" + name + ") kosong.");
      }
      if (/^<!doctype\s+html|^<html/i.test(rawJson) || rawJson.charAt(0) === "<") {
        throw new Error(
          "File " + name + " ternyata berisi halaman HTML, bukan JSON asli " +
          "(biasanya karena terunduh dari halaman web Google Drive / GitHub, bukan file Raw JSON)."
        );
      }
      var parsed;
      try {
        parsed = JSON.parse(rawJson);
      } catch (jErr) {
        throw new Error("Format JSON pada " + name + " tidak valid: " + (jErr.message || jErr));
      }
      return normalizeImportedJson(parsed, baseMeta);
    }

    if (ext === "html" || ext === "htm") {
      var rawHtml = await file.text();
      var doc = new DOMParser().parseFromString(rawHtml, "text/html");
      var plain = (doc.body && (doc.body.innerText || doc.body.textContent)) || rawHtml;
      return [buildDocObject(baseMeta, plain)];
    }

    if (ext === "csv") {
      var csvText = await file.text();
      return parseCsvToDocs(csvText, baseMeta);
    }

    // Default: .txt, .md, atau teks polos lain
    var txt = await file.text();
    return [buildDocObject(baseMeta, txt)];
  }

  function normalizeImportedJson(parsed, baseMeta) {
    var list = [];
    if (Array.isArray(parsed)) {
      list = parsed;
    } else if (parsed && Array.isArray(parsed.dokumen)) {
      list = parsed.dokumen;
    } else if (parsed && Array.isArray(parsed.data)) {
      list = parsed.data;
    } else if (parsed && typeof parsed === "object") {
      list = [parsed];
    }

    return list.map(function (item, idx) {
      if (typeof item === "string") {
        return buildDocObject({
          judul: baseMeta.judul + " #" + (idx + 1),
          pengarang: baseMeta.pengarang,
          kategori: baseMeta.kategori,
          jenis: baseMeta.jenis,
          sumberFile: baseMeta.sumberFile,
          idx: idx
        }, item);
      }
      var teks = item.teksLengkap || item.text || item.TEKS || item.isi || item.ISI || item.ibarat || item.IBARAT || "";
      var pages = Array.isArray(item.halaman) ? item.halaman : null;
      if (!teks && pages && pages.length) {
        teks = pages.map(function (pg) {
          return typeof pg === "string" ? pg : (pg.teks || pg.text || "");
        }).join("\n\n");
      }
      return buildDocObject({
        id: item.id || item.id_kitab || item.ID_KITAB,
        judul: item.judul || item.JUDUL || item.judul_kitab || item.JUDUL_KITAB || item.kitab || item.KITAB || (baseMeta.judul + " #" + (idx + 1)),
        pengarang: item.pengarang || item.PENGARANG || item.penulis || baseMeta.pengarang || "",
        kategori: item.kategori || item.KATEGORI || item.bab || baseMeta.kategori || "Umum",
        jenis: item.jenis || baseMeta.jenis || "kitab",
        sumberFile: item.sumberFile || baseMeta.sumberFile || "",
        dibuatPada: item.dibuatPada || item.created_at,
        idx: idx
      }, teks, pages);
    }).filter(function (d) { return Boolean(d.teksLengkap || (d.halaman && d.halaman.length) || d.judul); });
  }

  function parseCsvToDocs(csvText, baseMeta) {
    var rows = csvText.replace(/\r\n/g, "\n").split("\n").filter(function (r) { return r.trim(); });
    if (rows.length < 2) return [buildDocObject(baseMeta, csvText)];
    var splitLine = function (line) {
      var out = [], cur = "", inQ = false;
      for (var i = 0; i < line.length; i++) {
        var ch = line[i];
        if (ch === '"') {
          if (inQ && line[i + 1] === '"') { cur += '"'; i++; }
          else inQ = !inQ;
        } else if (ch === "," && !inQ) {
          out.push(cur); cur = "";
        } else {
          cur += ch;
        }
      }
      out.push(cur);
      return out;
    };
    var headers = splitLine(rows[0]).map(function (h) { return h.trim().toLowerCase(); });
    var docs = [];
    for (var r = 1; r < rows.length; r++) {
      var cols = splitLine(rows[r]);
      var obj = {};
      headers.forEach(function (h, i) { obj[h] = (cols[i] || "").trim(); });
      docs.push(buildDocObject({
        id: obj.id || obj.id_kitab,
        judul: obj.judul || obj.judul_kitab || obj.kitab || (baseMeta.judul + " #" + r),
        pengarang: obj.pengarang || obj.penulis || baseMeta.pengarang,
        kategori: obj.kategori || baseMeta.kategori,
        jenis: baseMeta.jenis,
        sumberFile: baseMeta.sumberFile,
        idx: r - 1
      }, obj.teks || obj.text || obj.isi || cols.join(" ")));
    }
    return docs;
  }

  function buildExportEnvelope(dokumen) {
    return {
      format: "maktabah-zuhry-db",
      versi: "1.0",
      dieksportPada: new Date().toISOString(),
      totalDokumen: dokumen.length,
      dokumen: dokumen
    };
  }

  function triggerDownload(content, filename, mime) {
    var blob = new Blob([content], { type: mime });
    // Di dalam APK Android WebView, <a download="blob:..."> sering diabaikan.
    // Gunakan bridge native AndroidLauncher.saveBlobDataUrl agar langsung masuk
    // ke Downloads/Santri AI_Maktabah Zuhry/<Subfolder>/!
    if (window.AndroidLauncher && typeof window.AndroidLauncher.saveBlobDataUrl === "function") {
      try {
        var reader = new FileReader();
        reader.onloadend = function () {
          try {
            var dataUrl = String(reader.result || "");
            var rawRes = window.AndroidLauncher.saveBlobDataUrl(dataUrl, filename, mime);
            var parsed = null;
            try { parsed = JSON.parse(rawRes); } catch (e) {}
            if (parsed && parsed.ok) {
              setStatus("✅ Tersimpan di HP: " + (parsed.savedPath || ("Downloads/Santri AI_Maktabah Zuhry/" + filename)));
            } else {
              setStatus("⚠ Gagal simpan ke penyimpanan HP: " + ((parsed && parsed.error) || rawRes || "tidak diketahui"));
            }
          } catch (err) {
            setStatus("⚠ Gagal panggil penyimpanan APK: " + (err.message || err));
          }
        };
        reader.readAsDataURL(blob);
        return;
      } catch (e) {}
    }

    // Fallback browser web / desktop
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  function csvCell(v) {
    var s = String(v == null ? "" : v);
    if (/[",\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function refreshPreview() {
    var st = getState();
    var ta = document.getElementById("mzConvPreview");
    var countEl = document.getElementById("mzConvCount");
    var totalHal = st.dokumen.reduce(function (acc, d) { return acc + (d.totalHalaman || 0); }, 0);
    if (countEl) {
      countEl.textContent = st.dokumen.length
        ? (st.dokumen.length + " dokumen · " + totalHal + " halaman siap dikonversi / diimpor")
        : "Belum ada file dimuat.";
    }
    if (ta) {
      ta.value = st.dokumen.length ? JSON.stringify(buildExportEnvelope(st.dokumen), null, 2) : "";
    }
    var vis = document.getElementById("mzConvVisualPreview");
    if (vis) {
      if (!st.dokumen.length) {
        vis.innerHTML = '<div style="padding:14px;text-align:center;color:#64748b;font-size:12px;">Belum ada dokumen untuk ditampilkan. Pilih file PDF / DOCX / lainnya terlebih dahulu.</div>';
      } else {
        vis.innerHTML = st.dokumen.map(function (d) {
          var halHtml = (d.halaman || []).slice(0, 12).map(renderHtmlDariBlokLayout).join("");
          var sisa = Math.max(0, (d.halaman || []).length - 12);
          return '<div style="margin-bottom:16px;">' +
            '<div style="font-weight:700;font-size:12px;margin-bottom:8px;color:var(--pk-accent,#7d3616);">📘 ' + escapeHtmlSafe(d.judul) + ' (' + (d.totalHalaman || 0) + ' halaman)</div>' +
            halHtml +
            (sisa > 0 ? '<div style="text-align:center;font-size:11px;color:#64748b;padding:6px;">+ ' + sisa + ' halaman lainnya tersimpan di dalam file JSON.</div>' : "") +
          '</div>';
        }).join("");
      }
    }
  }

  function mzConvSwitchPreview(tab) {
    var vis = document.getElementById("mzConvVisualPreview");
    var ta = document.getElementById("mzConvPreview");
    var bVis = document.getElementById("mzConvTabVis");
    var bJson = document.getElementById("mzConvTabJson");
    var showVis = tab === "visual";
    if (vis) vis.style.display = showVis ? "block" : "none";
    if (ta) ta.style.display = showVis ? "none" : "block";
    if (bVis) bVis.style.opacity = showVis ? "1" : "0.65";
    if (bJson) bJson.style.opacity = showVis ? "0.65" : "1";
    if (showVis) refreshPreview();
  }

  function bacaFormMeta() {
    return {
      judulDefault: (document.getElementById("mzConvJudul")?.value || "").trim(),
      pengarang: (document.getElementById("mzConvPengarang")?.value || "").trim(),
      kategori: (document.getElementById("mzConvKategori")?.value || "Umum").trim(),
      jenis: getState().mode === "penelitian" ? "artikel" : "kitab"
    };
  }

  async function mzConvMuatFiles(fileList) {
    if (!fileList || !fileList.length) return;
    var files = Array.prototype.slice.call(fileList);
    var meta = bacaFormMeta();
    meta.totalFiles = files.length;
    var st = getState();
    var hasil = [];
    try {
      for (var i = 0; i < files.length; i++) {
        setStatus("⏳ Memproses (" + (i + 1) + "/" + files.length + "): " + files[i].name + "...");
        var extracted = await extractSingleFile(files[i], i, meta);
        hasil = hasil.concat(extracted);
      }
      st.dokumen = hasil;
      st.sumberNama = files.length === 1 ? files[0].name.replace(/\.[^.]+$/, "") : ("Batch_" + files.length + "_Dokumen");
      refreshPreview();
      setStatus("✅ Selesai! " + hasil.length + " dokumen berhasil dibaca dan diubah ke format database JSON.");
    } catch (err) {
      setStatus("❌ Gagal konversi: " + (err.message || err));
    }
  }

  function mzConvDariTeksManual() {
    var ta = document.getElementById("mzConvPreview");
    var raw = (ta ? ta.value : "").trim();
    if (!raw) {
      setStatus("Tempel teks atau JSON terlebih dahulu di kotak pratinjau.");
      return;
    }
    var meta = bacaFormMeta();
    var st = getState();
    try {
      var parsed = JSON.parse(raw);
      st.dokumen = normalizeImportedJson(parsed, {
        judul: meta.judulDefault || "Impor_JSON",
        pengarang: meta.pengarang,
        kategori: meta.kategori,
        jenis: meta.jenis,
        sumberFile: "input_manual.json"
      });
      setStatus("✅ JSON valid (" + st.dokumen.length + " dokumen).");
    } catch (e) {
      st.dokumen = [buildDocObject({
        judul: meta.judulDefault || "Dokumen_Manual",
        pengarang: meta.pengarang,
        kategori: meta.kategori,
        jenis: meta.jenis,
        sumberFile: "input_manual.txt",
        idx: 0
      }, raw)];
      setStatus("✅ Teks berhasil diubah menjadi format JSON.");
    }
    refreshPreview();
  }

  function mzConvExport(format) {
    var st = getState();
    if (!st.dokumen.length) {
      setStatus("Belum ada dokumen yang dimuat. Unggah file DOCX/PDF/TXT/JSON terlebih dahulu.");
      return;
    }
    var prefixMenu = st.mode === "penelitian" ? "Penelitian_" : "Maktabah_";
    var rawBase = (document.getElementById("mzConvJudul")?.value || st.sumberNama || "Dokumen")
      .trim().replace(/[\\/:*?"<>|]+/g, "_");
    var base = rawBase.toLowerCase().indexOf(prefixMenu.toLowerCase()) === 0 ? rawBase : (prefixMenu + rawBase);
    var docs = st.dokumen;

    if (format === "json") {
      triggerDownload(JSON.stringify(buildExportEnvelope(docs), null, 2), base + ".json", "application/json;charset=utf-8");
      setStatus("✅ File JSON database berhasil diunduh: " + base + ".json");
      return;
    }
    if (format === "txt") {
      var txt = docs.map(function (d) {
        return "=== " + d.judul + (d.pengarang ? " (" + d.pengarang + ")" : "") + " ===\n" +
          d.teksLengkap;
      }).join("\n\n\n");
      triggerDownload(txt, base + ".txt", "text/plain;charset=utf-8");
      setStatus("✅ File TXT berhasil diunduh: " + base + ".txt");
      return;
    }
    if (format === "md") {
      var md = docs.map(function (d) {
        return "# " + d.judul + "\n" +
          (d.pengarang ? "- **Pengarang**: " + d.pengarang + "\n" : "") +
          "- **Kategori**: " + d.kategori + "\n\n" +
          d.teksLengkap;
      }).join("\n\n---\n\n");
      triggerDownload(md, base + ".md", "text/markdown;charset=utf-8");
      setStatus("✅ File Markdown berhasil diunduh: " + base + ".md");
      return;
    }
    if (format === "csv") {
      var lines = ["id,judul,pengarang,kategori,halaman,teks,teks_gundul"];
      docs.forEach(function (d) {
        (d.halaman || []).forEach(function (pg) {
          lines.push([
            csvCell(d.id),
            csvCell(d.judul),
            csvCell(d.pengarang),
            csvCell(d.kategori),
            csvCell(pg.nomor),
            csvCell(pg.teks),
            csvCell(pg.teksGundul)
          ].join(","));
        });
      });
      triggerDownload("\uFEFF" + lines.join("\n"), base + ".csv", "text/csv;charset=utf-8");
      setStatus("✅ File CSV (siap Excel/Supabase) berhasil diunduh: " + base + ".csv");
      return;
    }
    if (format === "html" || format === "doc") {
      var body = docs.map(function (d) {
        var dir = d.bahasa === "Arab" ? "rtl" : "auto";
        return '<section style="margin-bottom:28px;">' +
          '<h2>' + escapeHtmlSafe(d.judul) + '</h2>' +
          '<p style="color:#555;font-size:13px;">' + escapeHtmlSafe([d.pengarang, d.kategori].filter(Boolean).join(" · ")) + '</p>' +
          '<div dir="' + dir + '" style="white-space:pre-wrap;line-height:2;font-size:15px;">' + escapeHtmlSafe(d.teksLengkap) + '</div>' +
          '</section>';
      }).join("");
      var html = '<!doctype html><html lang="id"><head><meta charset="utf-8"><title>' + escapeHtmlSafe(base) +
        '</title><style>body{font-family:"Amiri","Times New Roman",serif;max-width:820px;margin:24px auto;padding:0 16px;color:#1a1a1a;}</style></head><body>' +
        body + '</body></html>';
      if (format === "doc") {
        triggerDownload("\uFEFF" + html, base + ".doc", "application/msword;charset=utf-8");
        setStatus("✅ File Word (.doc) berhasil diunduh: " + base + ".doc");
      } else {
        triggerDownload(html, base + ".html", "text/html;charset=utf-8");
        setStatus("✅ File HTML berhasil diunduh: " + base + ".html");
      }
      return;
    }
    if (format === "pdf") {
      var w = window.open("", "_blank");
      if (!w) { setStatus("Popup diblokir browser — izinkan popup untuk cetak PDF."); return; }
      var pBody = docs.map(function (d) {
        var dir = d.bahasa === "Arab" ? "rtl" : "auto";
        return '<section style="page-break-after:always;"><h2>' + escapeHtmlSafe(d.judul) + '</h2>' +
          '<div dir="' + dir + '" style="white-space:pre-wrap;line-height:2;font-size:14pt;">' + escapeHtmlSafe(d.teksLengkap) + '</div></section>';
      }).join("");
      w.document.open();
      w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>' + escapeHtmlSafe(base) +
        '</title></head><body style="font-family:Amiri,serif;padding:24px;">' + pBody +
        '<script>setTimeout(function(){window.print();},400);</script></body></html>');
      w.document.close();
      setStatus("✅ Jendela cetak PDF dibuka.");
    }
  }

  // Penyimpanan besar memakai IndexedDB (kapasitas ratusan MB - GB, bebas batas ~5 MB localStorage)
  function openConverterIdb() {
    return new Promise(function (resolve, reject) {
      if (!window.indexedDB) return reject(new Error("IndexedDB tidak didukung di perangkat ini."));
      var req = window.indexedDB.open("SantriAI_DocConverter_DB", 1);
      req.onupgradeneeded = function (ev) {
        var db = ev.target.result;
        if (!db.objectStoreNames.contains("dokumen")) {
          db.createObjectStore("dokumen", { keyPath: "id" });
        }
      };
      req.onsuccess = function (ev) { resolve(ev.target.result); };
      req.onerror = function () { reject(req.error || new Error("Gagal membuka IndexedDB.")); };
    });
  }

  function saveDocsToIdb(docs) {
    return openConverterIdb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction("dokumen", "readwrite");
        var store = tx.objectStore("dokumen");
        docs.forEach(function (d) {
          if (d && d.id) store.put(d);
        });
        tx.oncomplete = function () {
          var countReq = db.transaction("dokumen", "readonly").objectStore("dokumen").count();
          countReq.onsuccess = function () { resolve(countReq.result || docs.length); };
          countReq.onerror = function () { resolve(docs.length); };
        };
        tx.onerror = function () { reject(tx.error || new Error("Gagal menyimpan ke IndexedDB.")); };
      });
    });
  }

  function loadAllDocsFromIdb() {
    return openConverterIdb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction("dokumen", "readonly");
        var req = tx.objectStore("dokumen").getAll();
        req.onsuccess = function () { resolve(req.result || []); };
        req.onerror = function () { reject(req.error || new Error("Gagal membaca IndexedDB.")); };
      });
    });
  }

  async function mzConvImporKeDatabase() {
    var st = getState();
    if (!st.dokumen.length) {
      setStatus("Belum ada data dokumen/JSON. Unggah file .json / .docx / .pdf terlebih dahulu.");
      return;
    }
    setStatus("⏳ Menyimpan ke penyimpanan besar aplikasi (IndexedDB)...");
    try {
      var totalStored = await saveDocsToIdb(st.dokumen);

      // Simpan indeks metadata ringan saja di localStorage (tidak melebihi kuota 5 MB)
      try {
        var metaIdx = [];
        try { metaIdx = JSON.parse(localStorage.getItem(DB_STORAGE_KEY + "_index") || "[]") || []; } catch (e) { metaIdx = []; }
        var seen = {};
        metaIdx.forEach(function (m) { if (m && m.id) seen[m.id] = true; });
        st.dokumen.forEach(function (d) {
          if (d && d.id && !seen[d.id]) {
            metaIdx.unshift({
              id: d.id,
              judul: d.judul,
              pengarang: d.pengarang,
              kategori: d.kategori,
              jenis: d.jenis,
              totalHalaman: d.totalHalaman,
              dibuatPada: d.dibuatPada
            });
            seen[d.id] = true;
          }
        });
        localStorage.setItem(DB_STORAGE_KEY + "_index", JSON.stringify(metaIdx));
      } catch (e) {}

      // Sinkronkan ringkasan ke katalog Penelitian bila mode penelitian (dengan aman bila kuota penuh)
      if (st.mode === "penelitian") {
        try {
          var pnKey = "mz_penelitian_articles_v1";
          var pnRaw = localStorage.getItem(pnKey);
          var pnList = pnRaw ? JSON.parse(pnRaw) : null;
          if (Array.isArray(pnList)) {
            st.dokumen.forEach(function (d) {
              if (!pnList.some(function (a) { return (a.judul || a.JUDUL) === d.judul; })) {
                pnList.unshift({
                  id: d.id,
                  judul: d.judul,
                  penulis: d.pengarang || "Impor JSON",
                  jurnal: d.sumberFile || "Database JSON",
                  tahun: new Date().getFullYear(),
                  kategori: d.kategori || "Umum",
                  folder: d.kategori || "Umum",
                  abstrak: (d.teksLengkap || "").slice(0, 260),
                  isi: (d.teksLengkap || "").slice(0, 20000),
                  status: "Belum Dibaca"
                });
              }
            });
            localStorage.setItem(pnKey, JSON.stringify(pnList));
          }
        } catch (e) {}
      }

      setStatus("✅ Berhasil disimpan di aplikasi (IndexedDB: " + st.dokumen.length + " dokumen baru; total tersimpan: " + totalStored + "). Bebas batas 5 MB!");
    } catch (err) {
      setStatus("❌ Gagal menyimpan ke aplikasi: " + (err.message || err));
    }
  }

  function mzConvSimpanJsonKeDrive() {
    var st = getState();
    if (!st.dokumen.length) {
      setStatus("Belum ada dokumen untuk disimpan ke Google Drive.");
      return;
    }
    if (!window.MZEditorTools || typeof window.MZEditorTools.simpanJsonKeDrive !== "function") {
      setStatus("Bridge Google Drive (MZEditorTools) belum tersedia.");
      return;
    }
    var judul = (document.getElementById("mzConvJudul")?.value || st.sumberNama || "Maktabah_Zuhry_DB").trim();
    var folder = st.mode === "penelitian" ? "Penelitian" : "Maktabah";
    var statusEl = document.getElementById("mzConvStatus");
    window.MZEditorTools.simpanJsonKeDrive(folder, judul, buildExportEnvelope(st.dokumen), statusEl);
  }

  function buatHtmlPanelKonverter(mode) {
    getState().mode = mode === "penelitian" ? "penelitian" : "maktabah";
    return (
      '<div id="panelKonverterDokumen" class="mz-exp-ocr-clean">' +
        '<div class="mz-exp-ocr-desc">' +
          'Ubah file <strong>PDF, Word (.docx), TXT, atau lainnya</strong> menjadi <strong>data JSON</strong> (dan bisa juga disimpan sebagai TXT, MD, HTML, Word, CSV, atau PDF). Anda juga bisa <strong>mengunggah file .json</strong> untuk langsung masuk ke aplikasi.' +
        '</div>' +
        '<div style="margin:6px 0 8px;padding:8px 10px;border:1px solid rgba(228,199,134,0.35);border-radius:8px;background:rgba(0,0,0,0.12);">' +
          '<label for="mzConvPdfMode" style="display:block;font-size:11.5px;font-weight:700;margin-bottom:4px;color:var(--pk-accent,#e4c786);">Pilih Bentuk Hasil PDF:</label>' +
          '<select id="mzConvPdfMode" style="width:100%;padding:7px 9px;border-radius:6px;border:1px solid rgba(228,199,134,0.4);background:rgba(255,255,255,0.94);color:#111827;font-size:12px;">' +
            '<option value="presisi" selected>Rapi &amp; Bisa Diedit (tulisan tebal, menjorok, rata kanan-kiri, logo ikut)</option>' +
            '<option value="replika">Sama Persis Seperti Aslinya (gambar halaman + teks, ukuran lebih besar)</option>' +
            '<option value="ringkas">Teks Ringkas Saja (paling hemat ruang untuk kitab tebal)</option>' +
          '</select>' +
          '<div style="font-size:10.5px;opacity:0.82;margin-top:4px;line-height:1.4;">Tip: pilih <strong>Sama Persis</strong> jika ada banyak logo, tabel, atau desain khusus. Pilih <strong>Rapi &amp; Bisa Diedit</strong> jika ingin ringan &amp; mudah disalin.</div>' +
        '</div>' +
        '<div class="mz-exp-ocr-inputs">' +
          '<input id="mzConvJudul" type="text" placeholder="Judul / nama file hasil (opsional)...">' +
          '<input id="mzConvKategori" type="text" placeholder="Kategori" value="' + (mode === "penelitian" ? "Penelitian" : "Fikih") + '">' +
        '</div>' +
        '<div class="mz-exp-ocr-inputs" style="grid-template-columns:1fr;">' +
          '<input id="mzConvPengarang" type="text" placeholder="Pengarang / Penulis (opsional)...">' +
        '</div>' +
        '<div class="mz-exp-ocr-row mz-exp-ocr-row-2">' +
          '<label class="mz-exp-ocr-btn">' +
            '<span>📥</span><span>Pilih DOCX / PDF / TXT / MD / CSV</span>' +
            '<input type="file" multiple accept=".docx,.pdf,.txt,.md,.html,.htm,.csv,.json" style="display:none" onchange="mzConvMuatFiles(this.files); this.value=\'\';">' +
          '</label>' +
          '<label class="mz-exp-ocr-btn">' +
            '<span>🗄️</span><span>Upload JSON ke Database</span>' +
            '<input type="file" multiple accept=".json,application/json" style="display:none" onchange="mzConvMuatFiles(this.files); this.value=\'\';">' +
          '</label>' +
        '</div>' +
        '<div id="mzConvStatus" class="mz-exp-ocr-status">Status: Siap menerima file DOCX, PDF, TXT, MD, HTML, CSV, atau JSON.</div>' +
        '<div id="mzConvCount" style="font-size:11.5px;font-weight:700;color:var(--pk-accent,#7d3616);margin:2px 0 6px;">Belum ada file dimuat.</div>' +
        '<div class="mz-exp-ocr-row mz-exp-ocr-row-4" style="margin-bottom:6px;">' +
          '<button type="button" class="mz-exp-ocr-btn mz-exp-ocr-btn-sub" onclick="mzConvExport(\'json\')">{} JSON</button>' +
          '<button type="button" class="mz-exp-ocr-btn mz-exp-ocr-btn-sub" onclick="mzConvExport(\'txt\')">📄 TXT</button>' +
          '<button type="button" class="mz-exp-ocr-btn mz-exp-ocr-btn-sub" onclick="mzConvExport(\'md\')">📝 MD</button>' +
          '<button type="button" class="mz-exp-ocr-btn mz-exp-ocr-btn-sub" onclick="mzConvExport(\'csv\')">📊 CSV</button>' +
        '</div>' +
        '<div class="mz-exp-ocr-row mz-exp-ocr-row-3" style="margin-bottom:6px;">' +
          '<button type="button" class="mz-exp-ocr-btn mz-exp-ocr-btn-sub" onclick="mzConvExport(\'doc\')">📘 Word (.doc)</button>' +
          '<button type="button" class="mz-exp-ocr-btn mz-exp-ocr-btn-sub" onclick="mzConvExport(\'html\')">🌐 HTML</button>' +
          '<button type="button" class="mz-exp-ocr-btn mz-exp-ocr-btn-sub" onclick="mzConvExport(\'pdf\')">🖨️ PDF</button>' +
        '</div>' +
        '<div class="mz-exp-ocr-row mz-exp-ocr-row-2" style="margin-bottom:6px;">' +
          '<button id="mzConvTabVis" type="button" class="mz-exp-ocr-btn mz-exp-ocr-btn-sub" onclick="mzConvSwitchPreview(\'visual\')">👁️ Lihat Tampilan</button>' +
          '<button id="mzConvTabJson" type="button" class="mz-exp-ocr-btn mz-exp-ocr-btn-sub" style="opacity:0.65;" onclick="mzConvSwitchPreview(\'json\')">{} Lihat Data JSON</button>' +
        '</div>' +
        '<div id="mzConvVisualPreview" style="display:none;max-height:360px;overflow:auto;padding:10px;border-radius:8px;border:1px solid rgba(228,199,134,0.35);background:#f3f0e8;margin-bottom:8px;"></div>' +
        '<textarea id="mzConvPreview" dir="auto" placeholder="Pratinjau data JSON, atau tempel teks biasa di sini lalu klik Ubah Teks ke JSON..." class="mz-exp-ocr-textarea"></textarea>' +
        '<div class="mz-exp-ocr-row mz-exp-ocr-row-3">' +
          '<button type="button" class="mz-exp-ocr-btn" onclick="mzConvDariTeksManual()">🧩 Ubah Teks ke JSON</button>' +
          '<button type="button" class="mz-exp-ocr-btn" onclick="mzConvImporKeDatabase()">💾 Simpan ke Aplikasi</button>' +
          '<button type="button" class="mz-exp-ocr-btn" onclick="mzConvSimpanJsonKeDrive()">☁️ Simpan ke Drive</button>' +
        '</div>' +
      '</div>'
    );
  }

  function mzBukaPanelKonverter(mode) {
    var targetMode = mode === "penelitian" ? "penelitian" : "maktabah";
    if (targetMode === "penelitian") {
      if (typeof window.mzPnTutupPanelInline === "function") window.mzPnTutupPanelInline();
      var prev = document.getElementById("mzPnPreviewScroll");
      var pTitle = document.getElementById("mzPnPreviewTitle");
      if (!prev) return;
      if (pTitle) pTitle.textContent = "KONVERTER DOKUMEN & JSON";
      prev.innerHTML =
        '<div class="mz-exp-ocr-header">' +
          '<h3>KONVERTER DOKUMEN &amp; JSON</h3>' +
          '<div class="mz-exp-ocr-subtitle">DOCX / PDF / TXT / MD / CSV ↔ Database JSON</div>' +
        '</div>' +
        buatHtmlPanelKonverter("penelitian");
      var btnPn = document.getElementById("mzPnCmdConv");
      if (btnPn) {
        document.querySelectorAll("#mzPnRoot .mz-exp-cmd.is-active, .mz-pn-explorer .mz-exp-cmd.is-active").forEach(function (b) {
          b.classList.remove("is-active");
        });
        btnPn.classList.add("is-active");
      }
      return;
    }

    var daftar = document.getElementById("daftarKitab");
    var mTitle = document.getElementById("mzExpPreviewTitle");
    if (!daftar) return;
    if (mTitle) mTitle.textContent = "KONVERTER DOKUMEN & JSON";
    daftar.innerHTML =
      '<div class="mz-exp-ocr-header">' +
        '<h3>KONVERTER DOKUMEN &amp; JSON</h3>' +
        '<div class="mz-exp-ocr-subtitle">DOCX / PDF / TXT / MD / CSV ↔ Database JSON</div>' +
      '</div>' +
      buatHtmlPanelKonverter("maktabah");
    var btnMk = document.getElementById("mzExpCmdConv");
    if (btnMk) {
      document.querySelectorAll(".mz-exp-cmd.is-active").forEach(function (b) {
        b.classList.remove("is-active");
      });
      btnMk.classList.add("is-active");
    }
  }

  window.MZDocConverter = {
    DB_STORAGE_KEY: DB_STORAGE_KEY,
    getLocalDatabase: function () {
      try { return JSON.parse(localStorage.getItem(DB_STORAGE_KEY) || "[]") || []; }
      catch (e) { return []; }
    },
    getLocalDatabaseAsync: loadAllDocsFromIdb,
    buatHtmlPanelKonverter: buatHtmlPanelKonverter,
    bukaPanel: mzBukaPanelKonverter
  };
  window.mzBukaPanelKonverter = mzBukaPanelKonverter;
  window.mzConvMuatFiles = mzConvMuatFiles;
  window.mzConvDariTeksManual = mzConvDariTeksManual;
  window.mzConvExport = mzConvExport;
  window.mzConvSwitchPreview = mzConvSwitchPreview;
  window.mzConvImporKeDatabase = mzConvImporKeDatabase;
  window.mzConvSimpanJsonKeDrive = mzConvSimpanJsonKeDrive;
})();
