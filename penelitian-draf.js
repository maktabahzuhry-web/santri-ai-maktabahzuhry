/* =========================================================
   PENELITIAN PRO SUITE v88
   1. Catatan Kutipan & Stabilo
   2. DOI Auto-Fill (CrossRef)
   3. Pengelola Daftar Pustaka (APA / Chicago / Turabian / BibTeX)
   4. Ringkas IMRAD & Tanya AI di Ruang Baca
   5. Template Draf Karya Ilmiah
========================================================= */
(function initPenelitianProV88() {
  const KUNCI_ARTIKEL = "mzai_artikel_jurnal_v1";
  const KUNCI_KUTIPAN = "mzai_penelitian_kutipan_v1";
  const KUNCI_DRAF = "mzai_penelitian_draf_v1";

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; }
  }
  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function toast(m) {
    if (typeof mzShowToast === "function") mzShowToast(m);
    else alert(m);
  }
  function stripTags(s) {
    return String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }
  function cleanMd(txt) {
    if (typeof window.mzCleanRenderAiOutput === "function") return window.mzCleanRenderAiOutput(txt);
    if (typeof renderMarkdown === "function") return renderMarkdown(txt);
    return esc(txt).replace(/\n/g, "<br>");
  }

  async function callAiWorker(promptText) {
    const cfg = window.MZ_CONFIG || {};
    const workerUrl = String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").trim();
    const token = (function () { try { return ("").trim(); } catch (e) { return ""; } })();
    const activeEng = (typeof window.mzGetActiveEngine === "function") ? window.mzGetActiveEngine() : "gemini";
    const cands = [activeEng, "gemini", "groq", "openrouter"].filter(function (v, i, a) { return v && a.indexOf(v) === i; });
    let lastErr = null;
    for (let i = 0; i < cands.length; i++) {
      const payload = {
        action: "diskusiLanjutanIlmiah",
        args: [{
          pertanyaanAwal: "",
          jawabanAwal: "",
          referensi: [],
          riwayat: [],
          pertanyaanDiskusi: promptText,
          aiConfig: { style: "ringkas", modelUtama: cands[i] }
        }]
      };
      if (token) payload.token = token;
      try {
        const res = await fetch(workerUrl, {
          method: "POST",
          redirect: "follow",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        });
        const data = await res.json().catch(function () { return null; });
        if (!res.ok || !data || data.ok === false) {
          throw new Error((data && data.error) || ("HTTP " + res.status));
        }
        const r = ("result" in data) ? data.result : data;
        if (r && typeof r === "object" && r.berhasil === false) {
          throw new Error(r.error || r.jawaban || "Server AI gagal merespons.");
        }
        const txt = r && (typeof r === "string" ? r : (r.jawaban || r.hasil || r.text || r.response));
        if (txt) return String(txt).trim();
      } catch (e) {
        lastErr = e;
      }
    }
    throw new Error((lastErr && lastErr.message) || "Gagal terhubung ke server AI.");
  }
  window.mzPnCallAiWorker = callAiWorker;

  /* ---- 1. KUTIPAN & STABILO ---- */
  window.mzPnRenderQuotesForArticle = function (artId) {
    const box = document.getElementById("mzPnQuoteList");
    if (!box) return;
    const all = loadJson(KUNCI_KUTIPAN, []).filter(function (q) { return q.artId === artId; });
    if (!all.length) {
      box.innerHTML = `<div style="opacity:.75;font-size:12px;">Belum ada kutipan tersimpan. Blok kalimat penting di artikel lalu tekan tombol <b>🟡 Kutip</b>.</div>`;
      return;
    }
    box.innerHTML = all.map(function (q) {
      return `
        <div class="mz-pn-quote-item">
          <div class="mz-pn-quote-text">"${esc(q.teks)}"</div>
          ${q.catatan ? `<div class="mz-pn-quote-note">Catatan: ${esc(q.catatan)}</div>` : ""}
          <div class="mz-pn-quote-meta">
            <span>${esc(q.ref || q.judul || "")}</span>
            <div style="display:flex;gap:5px;">
              <button type="button" onclick="mzPnKirimKutipanKeDraf('${esc(q.id)}')">➕ Draf</button>
              <button type="button" onclick="mzPnHapusKutipan('${esc(q.id)}','${esc(artId)}')">Hapus</button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  };

  window.mzPnSimpanKutipanAktif = function (art) {
    const sel = (window.getSelection ? window.getSelection().toString() : "").trim();
    const teks = sel || (prompt("Tulis atau tempel kalimat kutipan penting dari artikel:") || "").trim();
    if (!teks) return;
    const catatan = (prompt("Catatan / komentar singkat (opsional):") || "").trim();
    const list = loadJson(KUNCI_KUTIPAN, []);
    list.unshift({
      id: "qt_" + Date.now(),
      artId: art.id,
      judul: art.judul,
      ref: (art.penulis || "Penulis") + " (" + (art.tahun || "t.t.") + ")",
      teks: teks,
      catatan: catatan,
      waktu: new Date().toLocaleString("id-ID")
    });
    saveJson(KUNCI_KUTIPAN, list.slice(0, 300));
    window.mzPnRenderQuotesForArticle(art.id);
    const drawer = document.getElementById("mzPnQuoteDrawer");
    if (drawer) drawer.style.display = "block";
    toast("Kutipan berhasil disimpan!");
  };

  window.mzPnHapusKutipan = function (qId, artId) {
    const list = loadJson(KUNCI_KUTIPAN, []).filter(function (q) { return q.id !== qId; });
    saveJson(KUNCI_KUTIPAN, list);
    window.mzPnRenderQuotesForArticle(artId);
  };

  window.mzPnKirimKutipanKeDraf = function (qId) {
    const q = loadJson(KUNCI_KUTIPAN, []).find(function (x) { return x.id === qId; });
    if (!q) return;
    const draf = loadJson(KUNCI_DRAF, { judul: "", penulis: "", template: "imrad", s1: "", s2: "", s3: "", s4: "", s5: "", s6: "" });
    const snippet = '"' + q.teks + '" (' + (q.ref || q.judul) + ')' + (q.catatan ? ' — ' + q.catatan : '');
    draf.s2 = (draf.s2 ? draf.s2 + "\n\n" : "") + snippet;
    saveJson(KUNCI_DRAF, draf);
    toast("Kutipan dimasukkan ke Tinjauan Pustaka Draf Karya!");
  };

  /* ---- 2. DOI AUTO-FILL (CrossRef + OpenAlex + DataCite + Daftar Pustaka + PDF Open Access) ---- */
  function reconstructOpenAlexAbstract(inv) {
    if (!inv || typeof inv !== "object") return "";
    const pairs = [];
    Object.keys(inv).forEach(function (word) {
      const positions = inv[word];
      if (Array.isArray(positions)) {
        positions.forEach(function (pos) {
          pairs.push([Number(pos), word]);
        });
      }
    });
    pairs.sort(function (a, b) { return a[0] - b[0]; });
    return pairs.map(function (p) { return p[1]; }).join(" ").replace(/\s+/g, " ").trim();
  }

  function formatCrossRefReferences(refs) {
    if (!Array.isArray(refs) || !refs.length) return "";
    return refs.slice(0, 60).map(function (r, idx) {
      if (r.unstructured) return (idx + 1) + ". " + stripTags(String(r.unstructured)).trim();
      const parts = [];
      if (r.author) parts.push(String(r.author).trim());
      if (r.year) parts.push("(" + String(r.year).trim() + ")");
      if (r["article-title"]) parts.push('"' + stripTags(String(r["article-title"])).trim() + '"');
      if (r["journal-title"]) parts.push(stripTags(String(r["journal-title"])).trim());
      if (r.volume) parts.push("Vol. " + r.volume);
      if (r.issue) parts.push("No. " + r.issue);
      if (r["first-page"]) parts.push("hlm. " + r["first-page"]);
      if (r.DOI) parts.push("https://doi.org/" + String(r.DOI).trim());
      return parts.length ? ((idx + 1) + ". " + parts.join(". ")) : "";
    }).filter(Boolean).join("\n");
  }

  function rapikanStrukturArtikel(rawText, meta, daftarPustaka) {
    let text = String(rawText || "").replace(/\r\n/g, "\n").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
    const headingPatterns = [
      { re: /^\s*(?:\d+\.?\s*|[IVX]+\.\s*)?(PENDAHULUAN|INTRODUCTION|LATAR BELAKANG)\s*$/gim, label: "\n=== PENDAHULUAN ===" },
      { re: /^\s*(?:\d+\.?\s*|[IVX]+\.\s*)?(METODE(?: PENELITIAN)?|METODOLOGI|METHODOLOGY|METHODS?)\s*$/gim, label: "\n=== METODE PENELITIAN ===" },
      { re: /^\s*(?:\d+\.?\s*|[IVX]+\.\s*)?(HASIL(?: DAN| &)? PEMBAHASAN|PEMBAHASAN|RESULTS?(?: AND DISCUSSION)?|DISCUSSION|ANALISIS)\s*$/gim, label: "\n=== PEMBAHASAN ===" },
      { re: /^\s*(?:\d+\.?\s*|[IVX]+\.\s*)?(PENUTUP|KESIMPULAN|SIMPULAN|CONCLUSION(?:S)?)\s*$/gim, label: "\n=== PENUTUP & KESIMPULAN ===" },
      { re: /^\s*(?:\d+\.?\s*|[IVX]+\.\s*)?(DAFTAR PUSTAKA|REFERENSI|BIBLIOGRAFI|REFERENCES)\s*$/gim, label: "\n=== DAFTAR PUSTAKA ===" }
    ];
    headingPatterns.forEach(function (hp) {
      text = text.replace(hp.re, hp.label);
    });
    const headerLines = [];
    if (meta && meta.journal) headerLines.push(meta.journal.toUpperCase() + (meta.vol ? " | " + meta.vol : "") + (meta.year ? " (" + meta.year + ")" : ""));
    if (meta && meta.title) headerLines.push(meta.title);
    if (meta && meta.authors) headerLines.push("Penulis: " + meta.authors);
    if (meta && meta.doi) headerLines.push("DOI: https://doi.org/" + meta.doi);
    const header = headerLines.length ? (headerLines.join("\n") + "\n" + "=".repeat(36) + "\n\n") : "";
    const absSection = (meta && meta.abs && !/ABSTRAK/i.test(text.slice(0, 400)))
      ? ("=== ABSTRAK ===\n" + meta.abs + "\n\n")
      : "";
    const refSection = (daftarPustaka && !/=== DAFTAR PUSTAKA ===/i.test(text))
      ? ("\n\n=== DAFTAR PUSTAKA ===\n" + daftarPustaka)
      : "";
    return (header + absSection + text + refSection).trim();
  }

  window.mzPnDoiLastState = null;

  window.mzPnTarikPdfDariDoi = async function (pdfUrl) {
    const st = document.getElementById("mzPnDoiStatus");
    const isiEl = document.getElementById("mzPnNewIsi");
    if (!pdfUrl) return;
    if (!window.MZEditorTools || typeof window.MZEditorTools.muatDokumenPdf !== "function") {
      if (st) st.textContent = "PDF.js belum siap. Silakan unduh PDF lalu klik Ekstrak PDF/TXT.";
      return;
    }
    if (st) st.textContent = "⏳ Mengunduh PDF Open Access gratis...";
    let blob = null;
    try {
      const rDirect = await fetch(pdfUrl, { redirect: "follow" });
      if (rDirect.ok) {
        const b = await rDirect.blob();
        if (b && b.size > 1024 && (/pdf/i.test(b.type || "") || /\.pdf(\?|$)/i.test(pdfUrl))) {
          blob = b;
        }
      }
    } catch (e) {}

    if (!blob) {
      try {
        if (st) st.textContent = "⏳ Situs jurnal membatasi akses langsung, mencoba lewat Worker...";
        const cfg = window.MZ_CONFIG || {};
        const workerBase = String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").replace(/\/+$/, "");
        const mzToken = (function () { try { return ("").trim(); } catch (e) { return ""; } })();
        const headers = { "Content-Type": "application/json" };
        if (mzToken) headers["X-App-Token"] = mzToken;
        const rProxy = await fetch(workerBase + "/api/fetch-pdf", {
          method: "POST",
          headers: headers,
          body: JSON.stringify({ url: pdfUrl })
        });
        if (!rProxy.ok) {
          const errJson = await rProxy.json().catch(function () { return null; });
          throw new Error((errJson && errJson.error) || ("HTTP " + rProxy.status));
        }
        blob = await rProxy.blob();
      } catch (err) {
        if (st) {
          st.innerHTML = "⚠ Gagal menarik PDF otomatis: " + esc(err.message || err) +
            ' — <a href="' + esc(pdfUrl) + '" target="_blank" rel="noopener" style="color:var(--pk-accent);font-weight:700;">Buka PDF Manual</a> lalu unggah lewat tombol Ekstrak PDF/TXT.';
        }
        return;
      }
    }

    try {
      if (st) st.textContent = "⏳ Membaca & merapikan isi artikel (Pendahuluan, Pembahasan, Penutup, Daftar Pustaka)...";
      const fileObj = new File([blob], "artikel_doi.pdf", { type: "application/pdf" });
      const pdf = await window.MZEditorTools.muatDokumenPdf(fileObj);
      const chunks = [];
      const maxPages = Math.min(pdf.numPages, 40);
      for (let p = 1; p <= maxPages; p++) {
        const page = await pdf.getPage(p);
        const tc = await page.getTextContent();
        const pageTxt = (tc.items || []).map(function (it) { return it.str + (it.hasEOL ? "\n" : " "); }).join("");
        chunks.push(pageTxt.trim());
      }
      const last = window.mzPnDoiLastState || {};
      const formatted = rapikanStrukturArtikel(chunks.join("\n\n"), last.meta || {}, last.refs || "");
      if (isiEl) isiEl.value = formatted;
      if (st) st.textContent = "✓ Berhasil! " + maxPages + " halaman artikel sudah masuk & dirapikan otomatis.";
      toast("Isi artikel Open Access berhasil ditarik!");
    } catch (ePdf) {
      if (st) st.textContent = "⚠ PDF berhasil diunduh tapi gagal dibaca: " + (ePdf.message || ePdf);
    }
  };

  window.mzPnFetchDoiKeForm = async function () {
    const raw = (document.getElementById("mzPnNewDoi")?.value || "").trim();
    const st = document.getElementById("mzPnDoiStatus");
    if (!raw) { if (st) st.textContent = "Tempel nomor DOI terlebih dahulu."; return; }
    // Bersihkan format DOI (hapus URL doi.org, awalan "doi:", spasi, titik/koma di akhir)
    const doiMatch = raw.match(/10\.\d{4,9}\/[^\s"'<>]+/i);
    const doi = (doiMatch ? doiMatch[0] : raw.replace(/^https?:\/\/(dx\.)?doi\.org\//i, "").replace(/^doi:\s*/i, ""))
      .replace(/[.,;)\]]+$/, "")
      .trim();
    if (!/^10\.\d{4,9}\//.test(doi)) {
      if (st) st.textContent = "Format DOI tidak valid. Contoh benar: 10.15642/ahkam.2024.14.1.1-20";
      return;
    }

    const fillForm = function (data, sourceName) {
      if (data.title && document.getElementById("mzPnNewJudul")) document.getElementById("mzPnNewJudul").value = stripTags(data.title);
      if (data.authors && document.getElementById("mzPnNewPenulis")) document.getElementById("mzPnNewPenulis").value = data.authors;
      if (data.journal && document.getElementById("mzPnNewJurnal")) document.getElementById("mzPnNewJurnal").value = data.journal;
      if (data.year && document.getElementById("mzPnNewTahun")) document.getElementById("mzPnNewTahun").value = String(data.year);
      if (data.vol && document.getElementById("mzPnNewVol")) document.getElementById("mzPnNewVol").value = data.vol;
      if (data.keywords && document.getElementById("mzPnNewKey")) document.getElementById("mzPnNewKey").value = data.keywords;
      if (data.abs && document.getElementById("mzPnNewAbs")) document.getElementById("mzPnNewAbs").value = data.abs;
      if (data.pdfUrl && document.getElementById("mzPnNewPdfUrl")) document.getElementById("mzPnNewPdfUrl").value = data.pdfUrl;

      const isiEl = document.getElementById("mzPnNewIsi");
      if (isiEl && (!isiEl.value.trim() || data.refs)) {
        const templateParts = [];
        if (data.journal || data.vol || data.year) {
          templateParts.push((data.journal || "JURNAL ILMIAH").toUpperCase() + (data.vol ? " | " + data.vol : "") + (data.year ? " (" + data.year + ")" : ""));
        }
        if (data.title) templateParts.push(stripTags(data.title));
        if (data.authors) templateParts.push("Penulis: " + data.authors);
        templateParts.push("DOI: https://doi.org/" + doi);
        templateParts.push("====================================");
        if (data.abs) templateParts.push("\n=== ABSTRAK ===\n" + data.abs);
        if (data.refs) templateParts.push("\n=== DAFTAR PUSTAKA ===\n" + data.refs);
        if (!isiEl.value.trim()) {
          isiEl.value = templateParts.join("\n");
        } else if (data.refs && !/DAFTAR PUSTAKA/i.test(isiEl.value)) {
          isiEl.value = isiEl.value.trim() + "\n\n=== DAFTAR PUSTAKA ===\n" + data.refs;
        }
      }

      window.mzPnDoiLastState = {
        meta: Object.assign({}, data, { doi: doi }),
        refs: data.refs || "",
        pdfUrl: data.pdfUrl || ""
      };

      if (st) {
        const extras = [];
        if (data.abs) extras.push("Abstrak");
        if (data.keywords) extras.push("Kata Kunci");
        if (data.refs) extras.push("Daftar Pustaka");
        let msg = "✓ Terisi otomatis dari " + sourceName + (extras.length ? " (termasuk " + extras.join(", ") + ")." : ".");
        if (data.pdfUrl) {
          st.innerHTML = esc(msg) +
            ' <button type="button" class="mz-exp-cover-edit-btn" style="margin-top:6px;display:inline-flex;align-items:center;gap:4px;" onclick="mzPnTarikPdfDariDoi(\'' + esc(data.pdfUrl).replace(/'/g, "&#39;") + '\')">📥 Tarik Isi Artikel Otomatis (Gratis/Open Access)</button>';
        } else {
          st.textContent = msg + " (Isi PDF penuh tidak tersedia gratis via DOI; unggah lewat tombol Ekstrak PDF/TXT bila diperlukan.)";
        }
      }
    };

    if (st) st.textContent = "⏳ Mengambil metadata, abstrak, daftar pustaka, dan cek PDF gratis (" + doi + ")...";
    let merged = { title: "", authors: "", journal: "", year: "", vol: "", abs: "", keywords: "", refs: "", pdfUrl: "" };
    let sources = [];

    // 1. CrossRef (metadata + abstrak + daftar pustaka + link PDF)
    try {
      const res = await fetch("https://api.crossref.org/works/" + encodeURIComponent(doi));
      if (res.ok) {
        const json = await res.json();
        const m = json && json.message ? json.message : {};
        const volParts = [];
        if (m.volume) volParts.push("Vol. " + m.volume);
        if (m.issue) volParts.push("No. " + m.issue);
        if (m.page) volParts.push("hlm. " + m.page);
        merged.title = Array.isArray(m.title) ? m.title[0] : (m.title || "");
        merged.authors = Array.isArray(m.author) ? m.author.map(function (a) { return [a.given, a.family].filter(Boolean).join(" "); }).join(", ") : "";
        merged.journal = Array.isArray(m["container-title"]) ? m["container-title"][0] : "";
        merged.year = (m.issued && m.issued["date-parts"] && m.issued["date-parts"][0] && m.issued["date-parts"][0][0]) || "";
        merged.vol = volParts.join(", ");
        merged.abs = m.abstract ? stripTags(m.abstract) : "";
        if (Array.isArray(m.subject) && m.subject.length) merged.keywords = m.subject.slice(0, 6).join(", ");
        if (Array.isArray(m.reference) && m.reference.length) merged.refs = formatCrossRefReferences(m.reference);
        if (Array.isArray(m.link)) {
          const pdfLinkObj = m.link.find(function (l) { return /pdf/i.test(String(l["content-type"] || "")) && l.URL; });
          if (pdfLinkObj) merged.pdfUrl = pdfLinkObj.URL;
        }
        sources.push("CrossRef");
      }
    } catch (e) {}

    // 2. OpenAlex (lengkapi abstrak inverted index, kata kunci, dan tautan PDF Open Access!)
    try {
      const resOA = await fetch("https://api.openalex.org/works/https://doi.org/" + encodeURIComponent(doi));
      if (resOA.ok) {
        const w = await resOA.json();
        if (!merged.title) merged.title = w.title || w.display_name || "";
        if (!merged.authors && Array.isArray(w.authorships)) {
          merged.authors = w.authorships.map(function (a) { return a && a.author && a.author.display_name; }).filter(Boolean).join(", ");
        }
        if (!merged.journal) merged.journal = (w.primary_location && w.primary_location.source && w.primary_location.source.display_name) || "";
        if (!merged.year) merged.year = w.publication_year || "";
        if (!merged.vol) {
          const bib = w.biblio || {};
          const volParts = [];
          if (bib.volume) volParts.push("Vol. " + bib.volume);
          if (bib.issue) volParts.push("No. " + bib.issue);
          if (bib.first_page) volParts.push("hlm. " + bib.first_page + (bib.last_page ? "-" + bib.last_page : ""));
          merged.vol = volParts.join(", ");
        }
        if (!merged.abs && w.abstract_inverted_index) {
          merged.abs = reconstructOpenAlexAbstract(w.abstract_inverted_index);
        }
        if (!merged.keywords && Array.isArray(w.keywords) && w.keywords.length) {
          merged.keywords = w.keywords.slice(0, 6).map(function (k) { return k.display_name; }).filter(Boolean).join(", ");
        }
        const oaPdf = (w.best_oa_location && w.best_oa_location.pdf_url) ||
          (w.primary_location && w.primary_location.is_oa && w.primary_location.pdf_url) ||
          (w.open_access && w.open_access.oa_url && /\.pdf(\?|$)/i.test(w.open_access.oa_url) ? w.open_access.oa_url : "");
        if (oaPdf) merged.pdfUrl = oaPdf;
        sources.push("OpenAlex");
      }
    } catch (e) {}

    if (sources.length) {
      fillForm(merged, sources.join(" + "));
      return;
    }

    // 3. Fallback DataCite (Zenodo, repositori kampus, dll.)
    try {
      const resDC = await fetch("https://api.datacite.org/dois/" + encodeURIComponent(doi));
      if (resDC.ok) {
        const dc = await resDC.json();
        const attr = (dc && dc.data && dc.data.attributes) || {};
        const desc = Array.isArray(attr.descriptions) && attr.descriptions[0] ? attr.descriptions[0].description : "";
        fillForm({
          title: Array.isArray(attr.titles) && attr.titles[0] ? attr.titles[0].title : "",
          authors: Array.isArray(attr.creators) ? attr.creators.map(function (c) { return c.name; }).filter(Boolean).join(", ") : "",
          journal: attr.publisher || "",
          year: attr.publicationYear || "",
          vol: "",
          keywords: Array.isArray(attr.subjects) ? attr.subjects.slice(0, 6).map(function (s) { return s.subject; }).filter(Boolean).join(", ") : "",
          abs: desc ? stripTags(desc) : "",
          refs: "",
          pdfUrl: ""
        }, "DataCite");
        return;
      }
    } catch (e) {}

    if (st) st.textContent = "DOI tidak ditemukan di CrossRef, OpenAlex, maupun DataCite. Cek kembali nomor DOI atau isi metadata manual.";
  };

  /* ---- 4. AI ARTIKEL DI RUANG BACA ---- */
  window.mzPnJalankanAIArtikel = async function (mode) {
    const art = window.mzPnActiveReaderArt;
    const out = document.getElementById("mzPnArtAIOutput");
    if (!art || !out) return;
    const teksRingkas = String(art.isi || art.abstrak || "").slice(0, 5500);
    let tugas = "";
    if (mode === "imrad") {
      tugas = "Buat ringkasan terstruktur IMRAD yang padat (Pendahuluan/Tujuan, Metode, Hasil Utama, Kesimpulan) dari artikel berikut.";
    } else if (mode === "gap") {
      tugas = "Analisis kekuatan argumen, keterbatasan metodologi, dan 3 peluang celah riset lanjutan (novelty) dari artikel berikut.";
    } else if (mode === "turats") {
      tugas = "Tinjau artikel berikut dari perspektif kitab turats & ushul fikih klasik: bagian mana yang sejalan, mana yang perlu dikritisi, dan rujukan kitab klasik apa yang relevan?";
    } else {
      const q = (document.getElementById("mzPnArtAIInput")?.value || "").trim();
      if (!q) { out.innerHTML = "Tulis pertanyaan terlebih dahulu."; return; }
      tugas = "Jawab pertanyaan peneliti berikut berdasarkan isi artikel: " + q;
    }
    out.innerHTML = "⏳ Sedang menganalisis artikel...";
    try {
      const prompt = "ATURAN: Jawab langsung ke inti, rapi, tanpa simbol # atau *.\n\nJUDUL: " + art.judul +
        "\nPENULIS: " + (art.penulis || "-") + "\nJURNAL: " + (art.jurnal || "-") + " (" + (art.tahun || "-") + ")" +
        "\nABSTRAK: " + (art.abstrak || "-") + "\n\nISI ARTIKEL:\n" + teksRingkas + "\n\nTUGAS:\n" + tugas;
      const ans = await callAiWorker(prompt);
      window.mzPnLastArtAI = ans;
      out.innerHTML = cleanMd(ans) +
        `<div style="margin-top:8px;"><button type="button" class="mz-exp-cover-edit-btn" onclick="mzPnSalinHasilAIKeDraf()">➕ Simpan ke Draf Pembahasan</button></div>`;
    } catch (e) {
      out.innerHTML = "Gagal menganalisis: " + esc(e.message || e);
    }
  };

  window.mzPnSalinHasilAIKeDraf = function () {
    if (!window.mzPnLastArtAI) return;
    const draf = loadJson(KUNCI_DRAF, { judul: "", penulis: "", template: "imrad", s1: "", s2: "", s3: "", s4: "", s5: "", s6: "" });
    draf.s4 = (draf.s4 ? draf.s4 + "\n\n" : "") + window.mzPnLastArtAI;
    saveJson(KUNCI_DRAF, draf);
    toast("Hasil AI ditambahkan ke Pembahasan Draf Karya!");
  };

  /* ---- 3. PENGELOLA DAFTAR PUSTAKA & 5. DRAF KARYA ILMIAH ---- */
  function fmtBib(art, style) {
    const pen = art.penulis || "Anonim";
    const thn = art.tahun || "t.t.";
    const jdl = art.judul || "Tanpa Judul";
    const jrn = art.jurnal || "Jurnal";
    const vol = art.vol ? (", " + art.vol) : "";
    const doi = art.doi ? (" " + art.doi) : "";
    if (style === "chicago") return pen + '. "' + jdl + '." ' + jrn + (art.vol ? " " + art.vol : "") + " (" + thn + ")." + doi;
    if (style === "turabian") return pen + ". " + thn + '. "' + jdl + '." ' + jrn + vol + "." + doi;
    if (style === "bibtex") {
      const key = (pen.split(/\s+/)[0] || "ref").replace(/[^a-zA-Z]/g, "").toLowerCase() + String(thn).replace(/\D/g, "");
      return "@article{" + key + ",\n  author = {" + pen + "},\n  title = {" + jdl + "},\n  journal = {" + jrn + "},\n  year = {" + thn + "}," + (art.vol ? "\n  note = {" + art.vol + "}," : "") + (art.doi ? "\n  doi = {" + art.doi + "}" : "") + "\n}";
    }
    return pen + " (" + thn + "). " + jdl + ". " + jrn + vol + "." + doi;
  }

  window.mzPnBukaProPanel = function (mode) {
    const grid = document.querySelector(".mz-exp-root .mz-exp-grid");
    const searchBar = document.getElementById("mzPnSearchBar");
    const wrap = document.getElementById("mzPnInlineToolWrap");
    const titleEl = document.getElementById("mzPnInlineToolTitle");
    const statusEl = document.getElementById("statusPenelitian");
    const bodyEl = document.getElementById("isiModulPenelitian");
    const bc = document.getElementById("mzPnBreadcrumb");
    if (!wrap || !bodyEl) return;

    if (grid) { grid.classList.add("mz-pn-grid-hidden"); grid.style.setProperty("display", "none", "important"); }
    if (searchBar) searchBar.style.display = "none";
    wrap.style.setProperty("display", "flex", "important"); wrap.scrollTop = 0;

    ["mzPnCmdKoleksi","mzPnCmdPusat","mzPnCmdLab","mzPnCmdRef","mzPnCmdPustaka","mzPnCmdDraf","mzPnCmdMatriks","mzPnCmdOnline","mzPnCmdBackup","mzPnCmdMulti","mzPnCmdPeta","mzPnCmdPublik","mzPnCmdStudio","mzPnCmdStatistik","mzPnCmdAngket"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.classList.toggle("is-active", (mode === "pustaka" && id === "mzPnCmdPustaka") || (mode === "draf" && id === "mzPnCmdDraf"));
    });

    if (mode === "pustaka") {
      if (titleEl) titleEl.textContent = "PENGELOLA DAFTAR PUSTAKA & BIBTEX";
      if (statusEl) statusEl.textContent = "PILIH ARTIKEL & FORMAT SITASI (APA 7 / CHICAGO / TURABIAN / BIBTEX)";
      if (bc) bc.innerHTML = `<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Daftar Pustaka</strong>`;
      renderPustakaPanel(bodyEl);
    } else if (mode === "draf") {
      if (titleEl) titleEl.textContent = "TEMPLATE DRAF KARYA ILMIAH";
      if (statusEl) statusEl.textContent = "OTOMATIS TERSIMPAN · TERHUBUNG KE KUTIPAN, AI ARTIKEL & PUSTAKA";
      if (bc) bc.innerHTML = `<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Draf Karya Ilmiah</strong>`;
      renderDrafPanel(bodyEl);
    }
  };

  function renderPustakaPanel(bodyEl) {
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const checks = arts.map(function (a, i) {
      return `<label class="mz-pn-bib-check"><input type="checkbox" class="mz-pn-bib-cb" value="${esc(a.id)}" checked> <span><b>${esc(a.judul)}</b> — <small>${esc(a.penulis || "-")} (${esc(a.tahun || "-")})</small></span></label>`;
    }).join("") || `<div style="opacity:.75;">Belum ada artikel di pustaka.</div>`;

    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card">
        <div class="mz-pn-pro-toolbar">
          <select id="mzPnBibStyle" onchange="mzPnUpdateBibPreview()">
            <option value="apa">APA 7th Edition</option>
            <option value="chicago">Chicago Style</option>
            <option value="turabian">Turabian Style</option>
            <option value="bibtex">BibTeX (.bib)</option>
          </select>
          <button type="button" onclick="mzPnToggleAllBib(true)">Pilih Semua</button>
          <button type="button" onclick="mzPnToggleAllBib(false)">Kosongkan</button>
          <button type="button" class="is-gold" onclick="mzPnSalinBib()">📋 Salin Semua</button>
          <button type="button" onclick="mzPnEksporBib('pdf')">🖨 PDF</button>
          <button type="button" onclick="mzPnEksporBib('word')">📝 Word</button>
          <button type="button" onclick="mzPnEksporBib('bib')">⬇ .bib</button>
          <label class="mz-exp-cover-reset-btn" style="cursor:pointer;display:inline-flex;align-items:center;padding:6px 11px;border-radius:999px;font-size:11.5px;">
            ⬆ Impor .bib/.ris
            <input type="file" accept=".bib,.ris,.txt" style="display:none;" onchange="mzPnImporBibRis(this)">
          </label>
        </div>
        <div class="mz-pn-bib-list">${checks}</div>
        <h4 style="margin:12px 0 6px;">PRATINJAU DAFTAR PUSTAKA (URUT A–Z)</h4>
        <pre id="mzPnBibPreview" class="mz-pn-bib-preview"></pre>
      </div>
    `;
    bodyEl.querySelectorAll(".mz-pn-bib-cb").forEach(function (cb) {
      cb.addEventListener("change", window.mzPnUpdateBibPreview);
    });
    window.mzPnUpdateBibPreview();
  }

  function getSelectedBibText(styleOverride) {
    const style = styleOverride || (document.getElementById("mzPnBibStyle")?.value || "apa");
    const ids = Array.from(document.querySelectorAll(".mz-pn-bib-cb:checked")).map(function (c) { return c.value; });
    const arts = loadJson(KUNCI_ARTIKEL, []).filter(function (a) { return ids.indexOf(a.id) !== -1; });
    arts.sort(function (a, b) { return String(a.penulis || a.judul).localeCompare(String(b.penulis || b.judul)); });
    return arts.map(function (a) { return fmtBib(a, style); }).join(style === "bibtex" ? "\n\n" : "\n\n");
  }

  window.mzPnUpdateBibPreview = function () {
    const pre = document.getElementById("mzPnBibPreview");
    if (!pre) return;
    pre.textContent = getSelectedBibText() || "(Pilih minimal 1 artikel di atas)";
  };
  window.mzPnToggleAllBib = function (on) {
    document.querySelectorAll(".mz-pn-bib-cb").forEach(function (c) { c.checked = Boolean(on); });
    window.mzPnUpdateBibPreview();
  };
  window.mzPnSalinBib = function () {
    const txt = getSelectedBibText();
    if (!txt) { toast("Pilih minimal 1 artikel."); return; }
    navigator.clipboard && navigator.clipboard.writeText(txt).then(function () { toast("Daftar pustaka disalin!"); });
  };
  window.mzPnEksporBib = function (kind) {
    if (kind === "bib") {
      const bib = getSelectedBibText("bibtex");
      const blob = new Blob([bib], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = "daftar-pustaka-santri-ai.bib";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1200);
      return;
    }
    const style = document.getElementById("mzPnBibStyle")?.value || "apa";
    const lines = getSelectedBibText(style).split(/\n{2,}/).filter(Boolean).map(function (l) {
      return '<p style="padding-left:28px;text-indent:-28px;margin:0 0 10px;">' + esc(l).replace(/\n/g, "<br>") + '</p>';
    }).join("");
    if (kind === "pdf") {
      window.MZEditorTools && window.MZEditorTools.eksporCetakPDF("Daftar Pustaka (" + style.toUpperCase() + ")", lines, { isHtml: true });
    } else {
      window.MZEditorTools && window.MZEditorTools.eksporWordDoc("Daftar Pustaka (" + style.toUpperCase() + ")", lines);
    }
  };

  /* ===== KATALOG 120+ TEMPLATE JURNAL & KARYA ILMIAH ===== */
  const DRAF_TEMPLATE_KATALOG = (function () {
    const list = [];
    const add = function (id, nama, kat, desk, labels) {
      list.push({ id: id, nama: nama, kat: kat, desk: desk, labels: labels });
    };

    const lblImrad = [
      "1. Introduction — Latar Belakang, Gap & Tujuan",
      "2. Literature Review — Tinjauan Pustaka & Teori",
      "3. Methodology — Metode, Sampel & Instrumen",
      "4. Results & Discussion — Temuan & Diskusi Kritis",
      "5. Conclusion — Simpulan, Keterbatasan & Implikasi",
      "6. References — Daftar Pustaka"
    ];
    const lblMakalah = [
      "1. Bab I — Latar Belakang & Rumusan Masalah",
      "2. Bab II — Landasan Teori & Tinjauan Pustaka",
      "3. Bab III — Pendekatan & Kerangka Kajian",
      "4. Bab IV — Pembahasan & Analisis",
      "5. Bab V — Penutup (Simpulan & Saran)",
      "6. Daftar Pustaka"
    ];
    const lblSkripsi = [
      "1. Bab I — Latar Belakang, Rumusan & Tujuan Penelitian",
      "2. Bab II — Kajian Pustaka, Penelitian Terdahulu & Teori",
      "3. Bab III — Metodologi, Sumber Data & Teknik Analisis",
      "4. Bab IV — Hasil Penelitian & Pembahasan",
      "5. Bab V — Kesimpulan, Implikasi & Saran",
      "6. Daftar Pustaka"
    ];
    const lblReview = [
      "1. Background & Review Objective",
      "2. Search Strategy & Eligibility Criteria",
      "3. Study Selection & Quality Appraisal (PRISMA)",
      "4. Synthesis of Findings & Comparative Matrix",
      "5. Research Gaps & Future Directions",
      "6. References"
    ];
    const lblCase = [
      "1. Pendahuluan & Konteks Kasus",
      "2. Tinjauan Literatur Terkait",
      "3. Desain Studi Kasus & Pengumpulan Data",
      "4. Deskripsi Temuan & Analisis Kasus",
      "5. Pelajaran Kunci & Rekomendasi",
      "6. Daftar Pustaka"
    ];
    const lblTurats = [
      "1. Muqaddimah — Isu Kontemporer & Signifikansi Kajian",
      "2. Ibarat Kitab Turats & Qawaid Fiqhiyyah Terkait",
      "3. Manhaj Istinbath & Metode Takhrij/Tarjih",
      "4. Munaqasyah — Perbandingan Mazhab & Analisis Hukum",
      "5. Natijah / Keputusan Hukum & Rekomendasi",
      "6. Maraji' / Daftar Pustaka Kitab & Jurnal"
    ];
    const lblHukum = [
      "1. Latar Belakang & Rumusan Isu Hukum",
      "2. Kerangka Teori, Asas & Dasar Peraturan",
      "3. Metode Penelitian Hukum (Normatif / Empiris)",
      "4. Pembahasan, Putusan & Analisis Yuridis",
      "5. Kesimpulan & Rekomendasi Kebijakan",
      "6. Daftar Pustaka & Bahan Hukum"
    ];
    const lblTafsir = [
      "1. Pendahuluan & Fokus Ayat / Hadis",
      "2. Kajian Tafsir/Syarah Klasik & Kontemporer",
      "3. Metode (Tahlili / Maudhu'i / Takhrij Sanad)",
      "4. Analisis Kontekstual & Makna Lintas Era",
      "5. Simpulan & Relevansi Praktis",
      "6. Daftar Pustaka"
    ];
    const lblEkonomi = [
      "1. Latar Belakang & Isu Ekonomi/Keuangan",
      "2. Landasan Teori & Kerangka Konseptual",
      "3. Data, Variabel & Model Analisis",
      "4. Hasil Estimasi & Pembahasan Empiris",
      "5. Simpulan & Implikasi Kebijakan/Industri",
      "6. Daftar Pustaka"
    ];

    // 3 Template Utama (tetap kompatibel dengan kode lama)
    add("imrad", "Artikel Jurnal Nasional (IMRAD / SINTA)", "Jurnal Nasional (Umum)", "Format standar jurnal ilmiah nasional OJS / SINTA (Pendahuluan–Metode–Hasil–Simpulan).", lblImrad);
    add("makalah", "Makalah Akademik", "Akademik & Skripsi", "Struktur Bab I–V untuk makalah kuliah, seminar, atau diskusi ilmiah.", lblMakalah);
    add("skripsi", "Proposal Skripsi (Bab I–III + Kerangka)", "Akademik & Skripsi", "Format baku proposal skripsi perguruan tinggi Indonesia.", lblSkripsi);

    // Kategori 1: Jurnal Keislaman & Pesantren (36 template)
    const islamNames = [
      "Jurnal Fikih Klasik & Turats", "Jurnal Fikih Kontemporer (Waqi'iyyah)", "Jurnal Ushul Fikih & Maqasid Syariah",
      "Jurnal Bahtsul Masail Ilmiah", "Jurnal Perbandingan Mazhab (Muqaran)", "Jurnal Qawaid Fiqhiyyah",
      "Jurnal Fatwa & Lembaga Ifta'", "Jurnal Hukum Keluarga Islam (Ahwal Syakhshiyyah)", "Jurnal Zakat, Infaq & Wakaf",
      "Jurnal Fikih Muamalah Maliyah", "Jurnal Fikih Siyasah & Tata Negara", "Jurnal Fikih Jinayah & Pidana Islam",
      "Jurnal Fikih Lingkungan (Fiqh al-Bi'ah)", "Jurnal Fikih Medis & Bioetika Islam", "Jurnal Fikih Digital & AI",
      "Jurnal Ilmu Falak & Hisab Rukyat", "Jurnal Filologi & Manuskrip Pesantren", "Jurnal Tradisi & Kurikulum Pesantren",
      "Jurnal Pemikiran Islam Nusantara", "Jurnal Kiai, Sanad & Jaringan Ulama", "Jurnal Studi Islam Interdisipliner",
      "Jurnal Moderasi Beragama", "Jurnal Peradaban & Sejarah Islam", "Jurnal Tasawuf & Psikoterapi Islam",
      "Jurnal Akhlak & Pendidikan Karakter Islami", "Jurnal Aqidah & Ilmu Kalam", "Jurnal Filsafat Islam",
      "Jurnal Dakwah & Komunikasi Islam", "Jurnal Manajemen Dakwah", "Jurnal Bimbingan Konseling Islam",
      "Jurnal Pengembangan Masyarakat Islam", "Jurnal Pariwisata Halal", "Jurnal Industri & Sertifikasi Halal",
      "Jurnal Wakaf Produktif & Filantropi", "Jurnal Kajian Gender dalam Islam", "Jurnal Hukum Positif & Syariah"
    ];
    islamNames.forEach(function (n, i) {
      add("isl_" + (i + 1), n, "Keislaman & Pesantren", "Template jurnal studi keislaman & turats terstruktur 6 bagian.", lblTurats);
    });

    // Kategori 2: Tafsir, Hadis & Bahasa Arab (20 template)
    const tafsirNames = [
      "Jurnal Ilmu Al-Qur'an & Tafsir", "Jurnal Tafsir Maudhu'i (Tematik)", "Jurnal Tafsir Tahlili & Muqaran",
      "Jurnal Living Qur'an", "Jurnal Qira'at & Rasm Utsmani", "Jurnal Ulumul Qur'an",
      "Jurnal Ilmu Hadis & Musthalah", "Jurnal Takhrij & Naqd al-Sanad", "Jurnal Syarah Hadis Kontemporer",
      "Jurnal Living Hadis", "Jurnal Studi Sunnah & Sirah Nabawiyah", "Jurnal Nahwu & Shorof",
      "Jurnal Balaghah & Stilistika Arab", "Jurnal Sastra Arab Klasik & Modern", "Jurnal Pendidikan Bahasa Arab (PBA)",
      "Jurnal Leksikografi & Kamus Arab", "Jurnal Penerjemahan Arab–Indonesia", "Jurnal Semantik Al-Qur'an",
      "Jurnal Hermeneutika Teks Keagamaan", "Jurnal Linguistik Terapan Arab"
    ];
    tafsirNames.forEach(function (n, i) {
      add("tfh_" + (i + 1), n, "Tafsir, Hadis & Arab", "Struktur analisis teks ayat, hadis, sanad, atau bahasa Arab.", lblTafsir);
    });

    // Kategori 3A: Format Jurnal Nasional PTN & Umum Indonesia (36 template)
    const ptnNames = [
      "Universitas Indonesia (UI) — Jurnal Nasional OJS",
      "Universitas Gadjah Mada (UGM) — Jurnal Nasional OJS",
      "Institut Teknologi Bandung (ITB) — Jurnal Nasional",
      "IPB University — Jurnal Nasional OJS",
      "Universitas Airlangga (UNAIR) — Jurnal Nasional",
      "Universitas Diponegoro (UNDIP) — Jurnal Nasional",
      "Universitas Padjadjaran (UNPAD) — Jurnal Nasional",
      "Institut Teknologi Sepuluh Nopember (ITS) — Jurnal",
      "Universitas Brawijaya (UB) — Jurnal Nasional",
      "Universitas Sebelas Maret (UNS) — Jurnal Nasional",
      "Universitas Hasanuddin (UNHAS) — Jurnal Nasional",
      "Universitas Sumatera Utara (USU) — Jurnal Nasional",
      "Universitas Andalas (UNAND) — Jurnal Nasional",
      "Universitas Pendidikan Indonesia (UPI) — Jurnal",
      "Universitas Negeri Yogyakarta (UNY) — Jurnal",
      "Universitas Negeri Malang (UM) — Jurnal Nasional",
      "Universitas Negeri Semarang (UNNES) — Jurnal",
      "Universitas Negeri Surabaya (UNESA) — Jurnal",
      "Universitas Negeri Jakarta (UNJ) — Jurnal",
      "Universitas Negeri Medan (UNIMED) — Jurnal",
      "Universitas Negeri Padang (UNP) — Jurnal",
      "Universitas Negeri Makassar (UNM) — Jurnal",
      "Universitas Lampung (UNILA) — Jurnal Nasional",
      "Universitas Riau (UNRI) — Jurnal Nasional",
      "Universitas Sriwijaya (UNSRI) — Jurnal Nasional",
      "Universitas Bengkulu (UNIB) — Jurnal Nasional",
      "Universitas Jambi (UNJA) — Jurnal Nasional",
      "Universitas Syiah Kuala (USK Aceh) — Jurnal",
      "Universitas Jenderal Soedirman (UNSOED) — Jurnal",
      "Universitas Jember (UNEJ) — Jurnal Nasional",
      "Universitas Udayana (UNUD Bali) — Jurnal",
      "Universitas Mataram (UNRAM) — Jurnal Nasional",
      "Universitas Mulawarman (UNMUL) — Jurnal",
      "Universitas Lambung Mangkurat (ULM) — Jurnal",
      "Universitas Tanjungpura (UNTAN) — Jurnal",
      "Universitas Halu Oleo (UHO) — Jurnal Nasional"
    ];
    ptnNames.forEach(function (n, i) {
      add("ptn_" + (i + 1), n, "Kampus PTN Indonesia", "Template artikel jurnal OJS/SINTA standar PTN Indonesia.", lblImrad);
    });

    // Kategori 3B: Jurnal PTKIN (UIN, IAIN & STAIN Seluruh Indonesia) (42 template)
    const ptkinNames = [
      "UIN Syarif Hidayatullah Jakarta — Jurnal",
      "UIN Sunan Kalijaga Yogyakarta — Jurnal",
      "UIN Maulana Malik Ibrahim Malang — Jurnal",
      "UIN Sunan Ampel Surabaya — Jurnal",
      "UIN Sunan Gunung Djati Bandung — Jurnal",
      "UIN Walisongo Semarang — Jurnal",
      "UIN Raden Intan Lampung — Jurnal",
      "UIN Alauddin Makassar — Jurnal",
      "UIN Imam Bonjol Padang — Jurnal",
      "UIN Ar-Raniry Banda Aceh — Jurnal",
      "UIN Antasari Banjarmasin — Jurnal",
      "UIN Raden Fatah Palembang — Jurnal",
      "UIN Sumatera Utara Medan — Jurnal",
      "UIN Sultan Syarif Kasim Riau — Jurnal",
      "UIN Mataram — Jurnal Keislaman",
      "UIN Datokarama Palu — Jurnal",
      "UIN Prof. K.H. Saifuddin Zuhri Purwokerto — Jurnal",
      "UIN K.H. Abdurrahman Wahid Pekalongan — Jurnal",
      "UIN Raden Mas Said Surakarta — Jurnal",
      "UIN Salatiga — Jurnal Keislaman",
      "UIN Sayyid Ali Rahmatullah Tulungagung — Jurnal",
      "UIN KHAS Jember — Jurnal Keislaman",
      "UIN Fatmawati Sukarno Bengkulu — Jurnal",
      "UIN Sulthan Thaha Saifuddin Jambi — Jurnal",
      "UIN Mahmud Yunus Batusangkar — Jurnal",
      "UIN Sjech M. Djamil Djambek Bukittinggi — Jurnal",
      "UIN Syekh Ali Hasan Ahmad Addary Padangsidimpuan",
      "UIN Sultan Maulana Hasanuddin Banten — Jurnal",
      "UIN Sultan Aji Muhammad Idris Samarinda — Jurnal",
      "IAIN Kudus — Jurnal Keislaman & Pesantren",
      "IAIN Kediri — Jurnal Keislaman",
      "IAIN Madura — Jurnal Keislaman",
      "IAIN Ponorogo — Jurnal Keislaman",
      "IAIN Syekh Nurjati Cirebon — Jurnal",
      "IAIN Metro Lampung — Jurnal",
      "IAIN Parepare — Jurnal Keislaman",
      "IAIN Kendari — Jurnal Keislaman",
      "IAIN Manado — Jurnal Keislaman",
      "IAIN Ambon — Jurnal Keislaman",
      "IAIN Ternate — Jurnal Keislaman",
      "IAIN Bone — Jurnal Keislaman",
      "IAIN Lhokseumawe & Langsa — Jurnal"
    ];
    ptkinNames.forEach(function (n, i) {
      add("ptkin_" + (i + 1), n, "Kampus PTKIN (UIN/IAIN)", "Template jurnal OJS/SINTA PTKIN dengan struktur kajian keislaman & turats.", lblTurats);
    });

    // Kategori 3C: Jurnal PTS, Muhammadiyah, NU & Pesantren Indonesia (28 template)
    const ptsNames = [
      "Universitas Islam Indonesia (UII) — Jurnal",
      "Universitas Muhammadiyah Yogyakarta (UMY) — Jurnal",
      "Universitas Muhammadiyah Surakarta (UMS) — Jurnal",
      "Universitas Muhammadiyah Malang (UMM) — Jurnal",
      "Universitas Ahmad Dahlan (UAD) — Jurnal",
      "Universitas Muhammadiyah Prof. Dr. HAMKA (UHAMKA)",
      "Universitas Muhammadiyah Sumatera Utara (UMSU)",
      "Universitas Muhammadiyah Purwokerto (UMP)",
      "Universitas Islam Sultan Agung (UNISSULA)",
      "Universitas Islam Malang (UNISMA) — Jurnal",
      "Universitas Wahid Hasyim (UNWAHAS Semarang)",
      "Universitas Nahdlatul Ulama Surabaya (UNUSA)",
      "Universitas Nahdlatul Ulama Indonesia (UNUSIA)",
      "Universitas Sains Al-Qur'an (UNSIQ Wonosobo)",
      "Universitas Darussalam Gontor (UNIDA) — Jurnal",
      "Universitas Hasyim Asy'ari (UNHASY Tebuireng)",
      "Universitas Nurul Jadid (UNUJA Probolinggo)",
      "Universitas Ibrahimy (UNIB Sukorejo Situbondo)",
      "Universitas Islam Nusantara (UNINUS Bandung)",
      "Universitas Islam Bandung (UNISBA) — Jurnal",
      "Universitas Islam Riau (UIR) — Jurnal",
      "Universitas Muslim Indonesia (UMI Makassar)",
      "STAI Al-Anwar Sarang Rembang — Jurnal Turats",
      "IAI Darussalam Blokagung Banyuwangi — Jurnal",
      "Institut Pesantren Mathali'ul Falah (IPMAFA Pati)",
      "Binus University — Jurnal Nasional OJS",
      "Telkom University — Jurnal Nasional OJS",
      "Universitas Gunadarma / Trisakti / Atma Jaya"
    ];
    ptsNames.forEach(function (n, i) {
      add("pts_" + (i + 1), n, "Kampus PTS & Pesantren", "Template jurnal nasional OJS/SINTA perguruan tinggi swasta & pesantren.", lblImrad);
    });

    // Kategori 3D: Format Nasional Khusus (SINTA / Prosiding / Kebijakan) (10 template)
    const nasSpec = [
      ["Tinjauan Pustaka Sistematis (SLR Nasional)", lblReview],
      ["Analisis Bibliometrik Nasional (VOSviewer)", lblReview],
      ["Studi Kasus Nasional", lblCase],
      ["Prosiding Seminar Nasional", lblImrad],
      ["Ringkasan Kebijakan (Policy Brief Nasional)", lblHukum],
      ["Resensi Buku Akademik Nasional", lblMakalah],
      ["Artikel Konseptual / Gagasan Ilmiah", lblMakalah],
      ["Penelitian Tindakan Kelas (PTK Nasional)", lblCase],
      ["Artikel Pengabdian Masyarakat (PkM Nasional)", lblCase],
      ["Catatan Penelitian Nasional (Research Note)", lblImrad]
    ];
    nasSpec.forEach(function (sp, i) {
      add("nas_" + (i + 1), sp[0], "Jurnal Nasional (Umum)", "Format khusus artikel jurnal & prosiding ilmiah nasional Indonesia.", sp[1]);
    });

    // Kategori 4: Pendidikan, Skripsi, Tesis & Disertasi (20 template)
    const akadNames = [
      "Skripsi Kuantitatif (Survei / Regresi)", "Skripsi Kualitatif (Deskriptif / Studi Kasus)", "Skripsi R&D (Pengembangan Media/Modul)",
      "Skripsi PTK (Penelitian Tindakan Kelas)", "Skripsi Mixed Methods", "Tesis Magister (Standar Bab I–V)",
      "Proposal Tesis Pascasarjana", "Disertasi Doktoral (Novelty & Kontribusi)", "Jurnal Pendidikan Agama Islam (PAI)",
      "Jurnal Manajemen Pendidikan Islam (MPI)", "Jurnal Pendidikan Guru MI/SD", "Jurnal Pendidikan Anak Usia Dini Islam",
      "Jurnal Kurikulum & Teknologi Pendidikan", "Jurnal Evaluasi & Asesmen Pembelajaran", "Jurnal Literasi Digital Pendidikan",
      "Jurnal Psikologi Pendidikan", "Jurnal Kepemimpinan Sekolah & Madrasah", "Laporan Pengabdian Masyarakat (PkM)",
      "Artikel Hasil KKN Tematik", "Jurnal Inovasi Pembelajaran Pesantren"
    ];
    akadNames.forEach(function (n, i) {
      add("akd_" + (i + 1), n, "Akademik & Skripsi", "Struktur penulisan tugas akhir, jurnal pendidikan, & pengabdian.", lblSkripsi);
    });

    // Kategori 5: Hukum, Ekonomi Syariah & Sosial (20 template)
    const ecoNames = [
      ["Jurnal Ekonomi Syariah & Makro Islam", lblEkonomi],
      ["Jurnal Perbankan Syariah", lblEkonomi],
      ["Jurnal Pasar Modal Syariah & Sukuk", lblEkonomi],
      ["Jurnal Akuntansi & Audit Syariah", lblEkonomi],
      ["Jurnal Asuransi Syariah (Takaful)", lblEkonomi],
      ["Jurnal Fintech & Ekonomi Digital Islam", lblEkonomi],
      ["Jurnal Kewirausahaan & UMKM", lblEkonomi],
      ["Jurnal Manajemen Bisnis & SDM", lblEkonomi],
      ["Jurnal Hukum Tata Negara", lblHukum],
      ["Jurnal Hukum Pidana & Kriminologi", lblHukum],
      ["Jurnal Hukum Perdata & Bisnis", lblHukum],
      ["Jurnal Hukum Internasional & HAM", lblHukum],
      ["Jurnal Kebijakan Publik & Administrasi", lblHukum],
      ["Jurnal Sosiologi & Antropologi", lblImrad],
      ["Jurnal Ilmu Komunikasi & Media", lblImrad],
      ["Jurnal Psikologi Sosial & Klinis", lblImrad],
      ["Jurnal Kesehatan Masyarakat & Gizi", lblImrad],
      ["Jurnal Sains, Informatika & AI", lblImrad],
      ["Jurnal Lingkungan & Keberlanjutan (SDGs)", lblImrad],
      ["Jurnal Agraria & Pembangunan Desa", lblCase]
    ];
    ecoNames.forEach(function (sp, i) {
      add("eco_" + (i + 1), sp[0], "Hukum, Ekonomi & Sosial", "Struktur riset hukum, ekonomi syariah, manajemen, & sosial.", sp[1]);
    });

    return list;
  })();
  window.MZ_DRAF_TEMPLATES = DRAF_TEMPLATE_KATALOG;

  /* ===== JENIS PENELITIAN & PENDEKATAN (menyesuaikan struktur Bagian 1–6 otomatis) ===== */
  const DRAF_JENIS_PENELITIAN = {
    otomatis: {
      nama: "Otomatis (Ikut Template Jurnal)",
      pendekatan: [["umum", "Standar Template"]],
      labels: null,
      placeholders: null
    },
    kualitatif: {
      nama: "Kualitatif",
      pendekatan: [
        ["studi_kasus", "Studi Kasus"],
        ["fenomenologi", "Fenomenologi"],
        ["etnografi", "Etnografi / Lapangan"],
        ["grounded", "Grounded Theory"],
        ["deskriptif_kual", "Deskriptif Kualitatif"],
        ["naratif", "Naratif / Biografis"]
      ],
      labels: [
        "1. Pendahuluan — Konteks Sosial, Fokus & Rumusan Masalah",
        "2. Kajian Pustaka — Perspektif Teoretis & Penelitian Terdahulu",
        "3. Metode Kualitatif — Lokasi, Informan, Wawancara/Observasi & Triangulasi",
        "4. Temuan & Pembahasan — Paparan Data, Kutipan Informan & Tema",
        "5. Kesimpulan — Makna Temuan, Implikasi & Saran",
        "6. Daftar Pustaka"
      ],
      placeholders: [
        "Jelaskan fenomena lapangan, fokus penelitian, dan pertanyaan penelitian...",
        "Uraikan teori kunci dan studi terdahulu yang relevan...",
        "Tuliskan teknik sampling (purposive/snowball), informan, pengumpulan & keabsahan data...",
        "Sajikan tema utama hasil wawancara/observasi beserta analisis mendalam...",
        "Rangkum jawaban atas fokus penelitian dan implikasi praktisnya...",
        "Daftar pustaka (otomatis terisi lewat tombol Tarik Pustaka)..."
      ]
    },
    kuantitatif: {
      nama: "Kuantitatif",
      pendekatan: [
        ["survei", "Survei"],
        ["eksperimen", "Eksperimen / Kuasi-Eksperimen"],
        ["korelasional", "Korelasional / Regresi"],
        ["komparatif", "Komparatif (Uji Beda)"],
        ["exp_post", "Ex Post Facto"]
      ],
      labels: [
        "1. Pendahuluan — Latar Belakang, Gap, Rumusan & Tujuan",
        "2. Tinjauan Pustaka — Kerangka Berpikir & Hipotesis (H1/H0)",
        "3. Metode Kuantitatif — Populasi, Sampel, Variabel, Instrumen & Uji Statistik",
        "4. Hasil & Pembahasan — Deskriptif, Uji Asumsi, Uji Hipotesis & Interpretasi",
        "5. Kesimpulan — Jawaban Hipotesis, Keterbatasan & Rekomendasi",
        "6. Daftar Pustaka"
      ],
      placeholders: [
        "Jelaskan masalah terukur, urgensi data, dan rumusan masalah kuantitatif...",
        "Rumuskan hubungan antarvariabel X→Y dan daftar hipotesis penelitian...",
        "Cantumkan populasi, teknik sampling, skala pengukuran, validitas/reliabilitas & software uji...",
        "Sajikan tabel/ringkasan statistik (mean, r, t, F, p-value, R²) dan maknanya...",
        "Nyatakan hipotesis diterima/ditolak beserta implikasi praktis & riset lanjutan...",
        "Daftar pustaka (otomatis terisi lewat tombol Tarik Pustaka)..."
      ]
    },
    rnd: {
      nama: "R&D (Pengembangan)",
      pendekatan: [
        ["addie", "ADDIE"],
        ["four_d", "4D (Define-Design-Develop-Disseminate)"],
        ["borg_gall", "Borg & Gall"],
        ["dbr", "Design-Based Research (DBR)"]
      ],
      labels: [
        "1. Pendahuluan — Analisis Kebutuhan & Spesifikasi Produk",
        "2. Kajian Pustaka — Teori Pengembangan & Produk Sejenis",
        "3. Metode R&D — Tahapan Model, Validasi Ahli & Desain Uji Coba",
        "4. Hasil Pengembangan — Prototipe, Revisi Ahli & Hasil Uji Efektivitas",
        "5. Kesimpulan — Kelayakan Produk & Rencana Diseminasi",
        "6. Daftar Pustaka"
      ],
      placeholders: [
        "Jelaskan masalah di lapangan dan produk apa (modul/aplikasi/media) yang dikembangkan...",
        "Tinjau teori dasar produk dan perbandingan dengan solusi yang sudah ada...",
        "Rinci langkah model (mis. ADDIE/4D), kisi-kisi validasi ahli, dan subjek uji coba...",
        "Sajikan skor validasi ahli, revisi prototipe, serta hasil pre-test/post-test atau respon...",
        "Simpulkan kelayakan produk dan saran implementasi/pengembangan lanjutan...",
        "Daftar pustaka (otomatis terisi lewat tombol Tarik Pustaka)..."
      ]
    },
    ptk: {
      nama: "PTK (Tindakan Kelas)",
      pendekatan: [
        ["kemmis", "Kemmis & McTaggart (Siklus)"],
        ["lewin", "Kurt Lewin"],
        ["stringer", "Stringer"]
      ],
      labels: [
        "1. Pendahuluan — Masalah Kelas, Diagnosis & Indikator Keberhasilan",
        "2. Kajian Pustaka — Strategi/Model Pembelajaran & Kerangka Tindakan",
        "3. Metode PTK — Setting Kelas, Prosedur Siklus I–II & Instrumen Observasi",
        "4. Hasil & Pembahasan — Pelaksanaan Siklus I, Refleksi & Peningkatan Siklus II",
        "5. Kesimpulan — Efektivitas Tindakan & Saran Guru",
        "6. Daftar Pustaka"
      ],
      placeholders: [
        "Jelaskan kondisi awal belajar siswa/santri dan target ketuntasan...",
        "Uraikan metode/media pembelajaran yang diterapkan untuk mengatasi masalah...",
        "Tuliskan subjek kelas, tahapan Perencanaan–Tindakan–Observasi–Refleksi...",
        "Bandingkan nilai/keaktifan pra-siklus, Siklus I, dan Siklus II...",
        "Simpulkan keberhasilan peningkatan dan catatan reflektif...",
        "Daftar pustaka (otomatis terisi lewat tombol Tarik Pustaka)..."
      ]
    },
    mixed: {
      nama: "Mixed Methods (Campuran)",
      pendekatan: [
        ["sequential_exp", "Sequential Explanatory (Kuant → Kual)"],
        ["sequential_expl", "Sequential Exploratory (Kual → Kuant)"],
        ["concurrent", "Concurrent Triangulation"]
      ],
      labels: [
        "1. Pendahuluan — Masalah Kompleks & Alasan Metode Campuran",
        "2. Kajian Pustaka — Landasan Teori & Kerangka Integrasi",
        "3. Metode Mixed Methods — Desain, Fase Kuantitatif & Kualitatif, Integrasi Data",
        "4. Hasil & Pembahasan — Temuan Statistik, Penjelasan Kualitatif & Sintesis",
        "5. Kesimpulan — Meta-Inferensi & Implikasi Praktis",
        "6. Daftar Pustaka"
      ],
      placeholders: [
        "Jelaskan mengapa satu pendekatan saja tidak cukup...",
        "Sintesiskan teori kuantitatif dan kualitatif yang mendasari studi...",
        "Rinci urutan fase pengumpulan data dan cara menggabungkan hasilnya...",
        "Paparkan angka utama diikuti kutipan kualitatif yang menjelaskan angka tersebut...",
        "Simpulkan temuan terpadu (meta-inferensi)...",
        "Daftar pustaka..."
      ]
    },
    pustaka_turats: {
      nama: "Studi Pustaka / Turats",
      pendekatan: [
        ["muqaran", "Perbandingan Mazhab (Muqaran)"],
        ["maqasid", "Maqasid Syariah"],
        ["filologi", "Filologi / Kritik Manuskrip"],
        ["tahlili", "Tahlili / Maudhu'i"],
        ["ushuli", "Ushul Fikih & Qawaid"]
      ],
      labels: [
        "1. Muqaddimah — Isu Kajian, Signifikansi & Rumusan Masalah",
        "2. Ibarat Kitab Turats & Literatur Primer/Sekunder",
        "3. Manhaj Kajian — Metode Istinbath, Takhrij & Teknik Analisis Teks",
        "4. Munaqasyah — Analisis Ibarat, Perbandingan Pendapat & Tarjih",
        "5. Natijah — Keputusan/Kesimpulan & Rekomendasi",
        "6. Maraji' / Daftar Pustaka Kitab & Jurnal"
      ],
      placeholders: [
        "Rumuskan persoalan fikih/turats atau teks klasik yang dikaji...",
        "Cantumkan ibarat kitab mu'tabarah, ayat, hadis, atau kajian terdahulu...",
        "Jelaskan pendekatan (mis. perbandingan mazhab, maqasid, filologi) dan sumber primer...",
        "Uraikan titik sepakat/khilaf, dalil, qaid/syarat, serta argumentasi tarjih...",
        "Tuliskan kesimpulan hukum atau temuan teks secara tegas...",
        "Daftar kitab klasik (judul, muallif, penerbit, juz/hal) & jurnal..."
      ]
    },
    hukum: {
      nama: "Hukum (Normatif / Empiris)",
      pendekatan: [
        ["normatif", "Yuridis Normatif (Perundang-undangan)"],
        ["empiris", "Yuridis Empiris (Sosiologis Hukum)"],
        ["komparatif_hk", "Perbandingan Hukum"],
        ["kasus_hk", "Pendekatan Kasus / Putusan"]
      ],
      labels: [
        "1. Pendahuluan — Latar Belakang & Rumusan Isu Hukum",
        "2. Kerangka Teori, Asas Hukum & Bahan Hukum Primer/Sekunder",
        "3. Metode Penelitian Hukum — Sifat, Pendekatan & Teknik Analisis",
        "4. Pembahasan — Analisis Norma, Putusan & Implikasi Yuridis",
        "5. Kesimpulan & Rekomendasi Kebijakan",
        "6. Daftar Pustaka & Peraturan Perundang-undangan"
      ],
      placeholders: [
        "Identifikasi kekosongan/konflik/kaburnya norma hukum yang diteliti...",
        "Cantumkan UU, PP, fatwa, putusan pengadilan, dan doktrin ahli...",
        "Jelaskan sifat penelitian (normatif/empiris) dan sumber bahan hukum...",
        "Analisis isu hukum menggunakan aturan, asas, dan fakta/putusan...",
        "Rumuskan simpulan yuridis dan saran perbaikan regulasi...",
        "Daftar buku, jurnal, dan peraturan perundang-undangan..."
      ]
    },
    slr: {
      nama: "SLR / Bibliometrik",
      pendekatan: [
        ["prisma", "SLR (Protokol PRISMA)"],
        ["scoping", "Scoping Review"],
        ["bibliometrik", "Analisis Bibliometrik (VOSviewer)"]
      ],
      labels: [
        "1. Background — Rasional & Pertanyaan Review (RQ)",
        "2. Search Strategy — Basis Data, Kata Kunci & Kriteria Inklusi/Eksklusi",
        "3. Selection & Appraisal — Penyaringan Artikel & Penilaian Kualitas",
        "4. Synthesis — Tren Publikasi, Matriks Temuan & Klaster Topik",
        "5. Research Gaps — Celah Riset & Agenda Penelitian Masa Depan",
        "6. References — Daftar Artikel Terpilih"
      ],
      placeholders: [
        "Tuliskan urgensi tinjauan literatur dan pertanyaan review (RQ1, RQ2)...",
        "Cantumkan database (SINTA, Garuda, DOAJ, OpenAlex), rentang tahun, dan string kata kunci...",
        "Tuliskan jumlah artikel awal, tereliminasi duplikat, hingga artikel final...",
        "Sajikan pola temuan, metode dominan, atau klaster bibliometrik...",
        "Rangkum celah riset yang belum banyak dikaji...",
        "Daftar artikel yang masuk dalam sintesis..."
      ]
    }
  };

  /* ===== RIWAYAT UNDO / REDO DRAF KARYA (hingga 60 langkah) ===== */
  const DRAF_UNDO_STACK = [];
  const DRAF_REDO_STACK = [];
  let _drafUndoTimer = null;
  let _drafLastSnap = "";

  function readDrafField(id) {
    const el = document.getElementById(id);
    if (!el) return "";
    if (el.isContentEditable) return el.innerHTML || "";
    return el.value || "";
  }
  function writeDrafField(id, val) {
    const el = document.getElementById(id);
    if (!el) return;
    if (el.isContentEditable) {
      const s = String(val || "");
      el.innerHTML = /<[a-z][\s\S]*>/i.test(s) ? s : esc(s).replace(/\n/g, "<br>");
    } else {
      el.value = String(val || "");
    }
  }
  function drafPlainText(val) {
    const s = String(val || "");
    if (!/<[a-z][\s\S]*>/i.test(s)) return s;
    const tmp = document.createElement("div");
    tmp.innerHTML = s;
    return tmp.textContent || tmp.innerText || "";
  }
  function drafCaptureObj() {
    return {
      template: document.getElementById("mzPnDrafTpl")?.value || "imrad",
      jenis: document.getElementById("mzPnDrafJenis")?.value || "otomatis",
      pendekatan: document.getElementById("mzPnDrafPendekatan")?.value || "umum",
      judul: readDrafField("mzPnDrafJudul"),
      penulis: readDrafField("mzPnDrafPenulis"),
      s1: readDrafField("mzPnDrafS1"),
      s2: readDrafField("mzPnDrafS2"),
      s3: readDrafField("mzPnDrafS3"),
      s4: readDrafField("mzPnDrafS4"),
      s5: readDrafField("mzPnDrafS5"),
      s6: readDrafField("mzPnDrafS6"),
      labels: {
        s1: document.getElementById("mzPnLblS1")?.textContent || "",
        s2: document.getElementById("mzPnLblS2")?.textContent || "",
        s3: document.getElementById("mzPnLblS3")?.textContent || "",
        s4: document.getElementById("mzPnLblS4")?.textContent || "",
        s5: document.getElementById("mzPnLblS5")?.textContent || "",
        s6: document.getElementById("mzPnLblS6")?.textContent || ""
      }
    };
  }

  function drafApplyObj(d) {
    if (!d) return;
    const set = function (id, val) { const el = document.getElementById(id); if (el) el.value = val || ""; };
    set("mzPnDrafTpl", d.template || "imrad");
    set("mzPnDrafJenis", d.jenis || "otomatis");
    if (typeof window.mzPnSyncPendekatanOptions === "function") window.mzPnSyncPendekatanOptions(d.pendekatan || "");
    set("mzPnDrafJudul", d.judul || "");
    set("mzPnDrafPenulis", d.penulis || "");
    set("mzPnDrafS1", d.s1 || "");
    set("mzPnDrafS2", d.s2 || "");
    set("mzPnDrafS3", d.s3 || "");
    set("mzPnDrafS4", d.s4 || "");
    set("mzPnDrafS5", d.s5 || "");
    set("mzPnDrafS6", d.s6 || "");
    if (typeof window.mzPnApplyDrafLabels === "function") window.mzPnApplyDrafLabels();
    if (d.labels && typeof d.labels === "object") { [1,2,3,4,5,6].forEach(function (n) { const el = document.getElementById("mzPnLblS" + n); if (el && d.labels["s" + n]) el.textContent = d.labels["s" + n]; }); }
    saveJson(KUNCI_DRAF, d);
  }

  function drafUpdateUndoButtons() {
    const bu = document.getElementById("mzPnBtnUndo");
    const br = document.getElementById("mzPnBtnRedo");
    if (bu) bu.disabled = DRAF_UNDO_STACK.length <= 1;
    if (br) br.disabled = DRAF_REDO_STACK.length === 0;
  }

  function drafPushHistory(force) {
    const cur = JSON.stringify(drafCaptureObj());
    if (cur === _drafLastSnap && !force) return;
    if (DRAF_UNDO_STACK.length && DRAF_UNDO_STACK[DRAF_UNDO_STACK.length - 1] === cur) return;
    DRAF_UNDO_STACK.push(cur);
    if (DRAF_UNDO_STACK.length > 60) DRAF_UNDO_STACK.shift();
    DRAF_REDO_STACK.length = 0;
    _drafLastSnap = cur;
    drafUpdateUndoButtons();
  }

  window.mzPnDrafUndo = function () {
    if (DRAF_UNDO_STACK.length <= 1) {
      if (typeof toast === "function") toast("Tidak ada perubahan sebelumnya untuk di-undo.");
      return;
    }
    const cur = DRAF_UNDO_STACK.pop();
    DRAF_REDO_STACK.push(cur);
    const prev = DRAF_UNDO_STACK[DRAF_UNDO_STACK.length - 1];
    _drafLastSnap = prev;
    drafApplyObj(JSON.parse(prev));
    if (typeof window.mzPnRenderDrafPreview === "function") window.mzPnRenderDrafPreview();
    if (typeof window.mzPnApplyDrafFmt === "function") window.mzPnApplyDrafFmt();
    drafUpdateUndoButtons();
    const st = document.getElementById("mzPnDrafStatus");
    if (st) st.textContent = "↶ Undo berhasil (" + (DRAF_UNDO_STACK.length - 1) + " langkah tersisa).";
  };

  window.mzPnDrafRedo = function () {
    if (!DRAF_REDO_STACK.length) {
      if (typeof toast === "function") toast("Tidak ada perubahan untuk di-redo.");
      return;
    }
    const next = DRAF_REDO_STACK.pop();
    DRAF_UNDO_STACK.push(next);
    _drafLastSnap = next;
    drafApplyObj(JSON.parse(next));
    if (typeof window.mzPnRenderDrafPreview === "function") window.mzPnRenderDrafPreview();
    drafUpdateUndoButtons();
    const st = document.getElementById("mzPnDrafStatus");
    if (st) st.textContent = "↷ Redo berhasil.";
  };

  window.mzPnBukaPemilihTemplate = function () {
    const old = document.getElementById("mzPnTplModal");
    if (old) old.remove();
    const curTpl = document.getElementById("mzPnDrafTpl")?.value || "imrad";
    const cats = ["SEMUA"];
    DRAF_TEMPLATE_KATALOG.forEach(function (t) { if (cats.indexOf(t.kat) === -1) cats.push(t.kat); });

    const modal = document.createElement("div");
    modal.id = "mzPnTplModal";
    modal.className = "mz-pn-tpl-backdrop";
    modal.innerHTML =
      '<div class="mz-pn-tpl-card">' +
        '<div class="mz-pn-tpl-head">' +
          '<div><div class="mz-pn-tpl-title">📚 Pilih Template Jurnal &amp; Karya Ilmiah</div>' +
          '<div class="mz-pn-tpl-sub">' + DRAF_TEMPLATE_KATALOG.length + ' template siap pakai lintas bidang. Memilih template hanya mengubah struktur judul bagian (isi tulisan aman).</div></div>' +
          `<button type="button" class="mz-pn-tpl-close" onclick="document.getElementById('mzPnTplModal')?.remove()">✕</button>` +
        '</div>' +
        '<div class="mz-pn-tpl-filter">' +
          '<input type="search" id="mzPnTplSearch" placeholder="Cari kampus / jurnal (mis. UIN, IAIN, UI, UGM, UNWAHAS, Fikih, Tafsir, Skripsi)..." autocomplete="off">' +
          '<select id="mzPnTplCat">' + cats.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c === "SEMUA" ? "Semua Kategori (" + DRAF_TEMPLATE_KATALOG.length + ")" : c) + '</option>'; }).join("") + '</select>' +
        '</div>' +
        '<div id="mzPnTplGrid" class="mz-pn-tpl-grid"></div>' +
      '</div>';
    modal.addEventListener("click", function (ev) { if (ev.target === modal) modal.remove(); });
    document.body.appendChild(modal);

    const renderList = function () {
      const q = (document.getElementById("mzPnTplSearch")?.value || "").toLowerCase().trim();
      const cat = document.getElementById("mzPnTplCat")?.value || "SEMUA";
      const grid = document.getElementById("mzPnTplGrid");
      if (!grid) return;
      const items = DRAF_TEMPLATE_KATALOG.filter(function (t) {
        if (cat !== "SEMUA" && t.kat !== cat) return false;
        if (q && (t.nama + " " + t.kat + " " + t.desk).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      if (!items.length) {
        grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:24px;opacity:.75;">Template tidak ditemukan untuk kata kunci tersebut.</div>';
        return;
      }
      grid.innerHTML = items.map(function (t) {
        const active = t.id === curTpl ? " is-active" : "";
        return `<button type="button" class="mz-pn-tpl-item${active}" onclick="mzPnPilihTemplate('${esc(t.id)}')">` +
          '<span class="mz-pn-tpl-badge">' + esc(t.kat) + '</span>' +
          '<strong>' + esc(t.nama) + '</strong>' +
          '<small>' + esc(t.desk) + '</small>' +
        '</button>';
      }).join("");
    };

    document.getElementById("mzPnTplSearch")?.addEventListener("input", renderList);
    document.getElementById("mzPnTplCat")?.addEventListener("change", renderList);
    renderList();
  };

  window.mzPnPilihTemplate = function (tplId) {
    const found = DRAF_TEMPLATE_KATALOG.find(function (t) { return t.id === tplId; });
    if (!found) return;
    const sel = document.getElementById("mzPnDrafTpl");
    if (sel) {
      if (sel.tagName === "SELECT" && sel.options) {
        let opt = Array.from(sel.options).find(function (o) { return o.value === tplId; });
        if (!opt) {
          opt = document.createElement("option");
          opt.value = found.id;
          opt.textContent = found.nama;
          sel.appendChild(opt);
        }
      }
      sel.value = tplId;
    }
    window.mzPnApplyDrafLabels();
    window.mzPnSaveDraf();
    drafPushHistory(true);
    const lbl = document.getElementById("mzPnTplActiveName");
    if (lbl) lbl.textContent = found.nama;
    const qs = document.getElementById("mzPnTplQuickSearch");
    if (qs) qs.value = "";
    const bx = document.getElementById("mzPnTplInlineResults");
    if (bx) { bx.style.display = "none"; bx.innerHTML = ""; }
    document.getElementById("mzPnTplModal")?.remove();
    const st = document.getElementById("mzPnDrafStatus");
    if (st) st.textContent = "✓ Template diterapkan: " + found.nama;
    if (typeof toast === "function") toast("Template aktif: " + found.nama);
  };

  window.mzPnSyncPendekatanOptions = function (keepVal) {
    const jSel = document.getElementById("mzPnDrafJenis");
    const pSel = document.getElementById("mzPnDrafPendekatan");
    if (!jSel || !pSel) return;
    const spec = DRAF_JENIS_PENELITIAN[jSel.value] || DRAF_JENIS_PENELITIAN.otomatis;
    const prev = keepVal || pSel.value || "";
    pSel.innerHTML = spec.pendekatan.map(function (pair) {
      return '<option value="' + esc(pair[0]) + '">' + esc(pair[1]) + '</option>';
    }).join("");
    if (prev && spec.pendekatan.some(function (pair) { return pair[0] === prev; })) {
      pSel.value = prev;
    }
  };

  window.mzPnGantiJenisPenelitian = function () {
    window.mzPnSyncPendekatanOptions("");
    window.mzPnApplyDrafLabels();
    window.mzPnSaveDraf();
    drafPushHistory(true);
  };

  window.mzPnFilterInlineTemplate = function (q) {
    const box = document.getElementById("mzPnTplInlineResults");
    if (!box) return;
    const query = String(q || "").toLowerCase().trim();
    if (!query) { box.style.display = "none"; box.innerHTML = ""; return; }
    const hits = DRAF_TEMPLATE_KATALOG.filter(function (t) {
      return (t.nama + " " + t.kat).toLowerCase().indexOf(query) !== -1;
    }).slice(0, 8);
    if (!hits.length) {
      box.innerHTML = '<div class="mz-pn-tpl-dd-empty">Template tidak ditemukan.</div>';
      box.style.display = "block";
      return;
    }
    box.innerHTML = hits.map(function (t) {
      return `<div role="option" tabindex="0" class="mz-pn-tpl-dd-item" onclick="mzPnPilihTemplate('${esc(t.id)}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();mzPnPilihTemplate('${esc(t.id)}');}"><strong>${esc(t.nama)}</strong><small>${esc(t.kat)}</small></div>`;
    }).join("");
    box.style.display = "block";
  };

  function renderDrafPanel(bodyEl) {
    const d = loadJson(KUNCI_DRAF, {
      judul: "", penulis: "", template: "imrad", jenis: "otomatis", pendekatan: "umum",
      s1: "", s2: "", s3: "", s4: "", s5: "", s6: ""
    });
    const foundTpl = DRAF_TEMPLATE_KATALOG.find(function (t) { return t.id === d.template; }) || DRAF_TEMPLATE_KATALOG[0];
    const jenisVal = DRAF_JENIS_PENELITIAN[d.jenis] ? d.jenis : "otomatis";
    const jenisOpts = Object.keys(DRAF_JENIS_PENELITIAN).map(function (k) {
      return '<option value="' + esc(k) + '"' + (k === jenisVal ? " selected" : "") + '>' + esc(DRAF_JENIS_PENELITIAN[k].nama) + '</option>';
    }).join("");

    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card mz-pn-draf-shell">
        <input type="hidden" id="mzPnDrafTpl" value="${esc(foundTpl.id)}">

        <!-- Baris 1: Pencarian Template Kampus + Jenis Penelitian + Pendekatan -->
        <div class="mz-pn-draf-setup">
          <div class="mz-pn-draf-field mz-pn-draf-searchwrap">
            <label for="mzPnTplQuickSearch">Template Jurnal (${DRAF_TEMPLATE_KATALOG.length} Nasional)</label>
            <div class="mz-pn-draf-searchrow">
              <input type="search" id="mzPnTplQuickSearch" placeholder="Ketik kampus / bidang (UIN, UI, Fikih...)" autocomplete="off" oninput="mzPnFilterInlineTemplate(this.value)">
              <button type="button" class="mz-pn-act-btn is-primary" onclick="mzPnBukaPemilihTemplate()" title="Buka katalog lengkap ${DRAF_TEMPLATE_KATALOG.length} template jurnal nasional">Katalog</button>
            </div>
            <div id="mzPnTplInlineResults" class="mz-pn-tpl-dd" style="display:none;"></div>
            <div class="mz-pn-draf-active-chip">Aktif: <strong id="mzPnTplActiveName">${esc(foundTpl.nama)}</strong></div>
          </div>

          <div class="mz-pn-draf-field">
            <label for="mzPnDrafJenis">Jenis Penelitian</label>
            <select id="mzPnDrafJenis" onchange="mzPnGantiJenisPenelitian()" title="Ubah struktur label &amp; panduan Bab 1–6 sesuai jenis penelitian">${jenisOpts}</select>
          </div>

          <div class="mz-pn-draf-field">
            <label for="mzPnDrafPendekatan">Pendekatan</label>
            <select id="mzPnDrafPendekatan" onchange="mzPnApplyDrafLabels();mzPnSaveDraf();drafPushHistory(true);" title="Pilih pendekatan metodologis"></select>
          </div>
        </div>

        <!-- Baris 2: Toolbar Aksi Datar, Seragam & Elegan -->
        <div class="mz-pn-draf-bar">
          <div class="mz-pn-bar-group mz-pn-mode-group" role="tablist" aria-label="Mode tampilan draf">
            <button type="button" id="mzPnModeEdit" class="mz-pn-act-btn" onclick="mzPnSetDrafViewMode('edit')" title="Fokus mengetik naskah">Edit</button>
            <button type="button" id="mzPnModeSplit" class="mz-pn-act-btn is-primary" onclick="mzPnSetDrafViewMode('split')" title="Tulis sambil lihat pratinjau artikel secara langsung">Split</button>
            <button type="button" id="mzPnModeRead" class="mz-pn-act-btn" onclick="mzPnSetDrafViewMode('read')" title="Pratinjau penuh menyerupai artikel jurnal siap cetak">Baca</button>
          </div>
          <div class="mz-pn-bar-group">
            <button type="button" id="mzPnBtnUndo" class="mz-pn-act-btn" onclick="mzPnDrafUndo()" title="Batalkan perubahan terakhir (Ctrl+Z)">↶ Undo</button>
            <button type="button" id="mzPnBtnRedo" class="mz-pn-act-btn" onclick="mzPnDrafRedo()" title="Ulangi perubahan yang dibatalkan (Ctrl+Y)">↷ Redo</button>
          </div>
          <div class="mz-pn-bar-group">
            <button type="button" class="mz-pn-act-btn" onclick="mzPnTarikPustakaKeDraf()" title="Tarik otomatis daftar pustaka dari koleksi artikel ke Bagian 6">↺ Pustaka</button>
            <button type="button" class="mz-pn-act-btn" onclick="mzPnTambahFootnoteDraf()" title="Sisipkan penomoran catatan kaki (footnote) otomatis">⁺¹ Footnote</button>
            <button type="button" class="mz-pn-act-btn" onclick="mzPnPolesBahasaDraf()" title="Rapikan ejaan dan gaya bahasa akademik dengan AI">✦ Poles AI</button>
          </div>
          <div class="mz-pn-bar-group">
            <button type="button" class="mz-pn-act-btn" onclick="mzPnCekKesamaanDraf()" title="Cek potensi kemiripan/plagiarisme dengan artikel di pustaka">Cek Mirip</button>
            <button type="button" class="mz-pn-act-btn" onclick="mzPnCekSiapJurnal()" title="Periksa kelengkapan struktur sebelum kirim ke jurnal">Cek Jurnal</button>
            <button type="button" class="mz-pn-act-btn" onclick="mzPnCekSikapSitasiAI()" title="Analisis sikap sitasi (mendukung / mengkritisi)">Sikap Sitasi</button>
            <button type="button" class="mz-pn-act-btn" onclick="mzPnSimpanSnapshot()" title="Simpan versi cadangan draf saat ini">Snapshot</button>
          </div>
          <div class="mz-pn-bar-group">
            <button type="button" class="mz-pn-act-btn is-primary" onclick="mzPnEksporDraf('pdf')" title="Cetak atau simpan sebagai PDF">PDF</button>
            <button type="button" class="mz-pn-act-btn is-primary" onclick="mzPnEksporDraf('word')" title="Unduh sebagai dokumen Word (.doc)">Word</button>
            <button type="button" class="mz-pn-act-btn" onclick="mzPnEksporSkripsiWord()" title="Ekspor Word format margin skripsi 4-3-3-3 cm">Skripsi</button>
            <button type="button" class="mz-pn-act-btn" onclick="mzPnBukaSlideSidang()" title="Buat kerangka slide presentasi sidang">Slide</button>
            <button type="button" class="mz-pn-act-btn" onclick="mzPnEksporLatex()" title="Ekspor kode sumber LaTeX (.tex)">LaTeX</button>
            <button type="button" class="mz-pn-act-btn is-danger" onclick="mzPnResetDraf()" title="Kosongkan seluruh isi draf">Reset</button>
          </div>
        </div>

        <!-- Toolbar Format & Sisip Draf Karya (Font rapi, input manual, seleksi aman) -->
        <div class="mz-pn-draf-ribbon">
          <div class="mz-pn-ribbon-body">
            <select id="mzPnFmtFont" class="mz-pn-fmt-select" title="Terapkan font ke teks yang diblok" onmousedown="event.stopPropagation()" onchange="mzPnUpdateDrafFmt('font')">
              <option value='"Times New Roman", "Amiri", Georgia, serif'>Times New Roman</option>
              <option value='Georgia, "Amiri", serif'>Georgia</option>
              <option value='"Garamond", "Amiri", serif'>Garamond</option>
              <option value='"Amiri", "Traditional Arabic", serif'>Amiri (Arab)</option>
              <option value='Arial, "Plus Jakarta Sans", sans-serif'>Arial</option>
              <option value='Calibri, "Plus Jakarta Sans", sans-serif'>Calibri</option>
              <option value='"Plus Jakarta Sans", system-ui, sans-serif'>Plus Jakarta Sans</option>
            </select>
            <label class="mz-pn-fmt-num" title="Ketik ukuran font (pt) lalu tekan Enter">
              <span>pt</span>
              <input id="mzPnFmtSize" type="number" min="6" max="48" step="0.5" value="12" list="mzPnSizeList" onchange="mzPnUpdateDrafFmt('size')" onkeydown="if(event.key==='Enter'){event.preventDefault();mzPnUpdateDrafFmt('size');}">
            </label>
            <datalist id="mzPnSizeList"><option value="10"><option value="11"><option value="12"><option value="13"><option value="14"><option value="16"></datalist>

            <label class="mz-pn-fmt-num" title="Ketik spasi baris (mis. 1, 1.15, 1.5, 2) lalu tekan Enter">
              <span>Spasi</span>
              <input id="mzPnFmtSpace" type="number" min="1" max="4" step="0.05" value="1.5" list="mzPnSpaceList" onchange="mzPnUpdateDrafFmt('space')" onkeydown="if(event.key==='Enter'){event.preventDefault();mzPnUpdateDrafFmt('space');}">
            </label>
            <datalist id="mzPnSpaceList"><option value="1"><option value="1.15"><option value="1.5"><option value="2"></datalist>

            <label class="mz-pn-fmt-num" title="Ketik indentasi awal paragraf (cm) lalu tekan Enter">
              <span>Indent</span>
              <input id="mzPnFmtIndent" type="number" min="0" max="5" step="0.25" value="0" list="mzPnIndentList" onchange="mzPnUpdateDrafFmt('indent')" onkeydown="if(event.key==='Enter'){event.preventDefault();mzPnUpdateDrafFmt('indent');}">
            </label>
            <datalist id="mzPnIndentList"><option value="0"><option value="0.5"><option value="1"><option value="1.25"><option value="1.5"></datalist>

            <button type="button" class="mz-pn-act-btn mz-pn-sq-btn" onmousedown="event.preventDefault()" title="Rata Kiri" onclick="mzPnSetDrafAlign('left')">≡L</button>
            <button type="button" class="mz-pn-act-btn mz-pn-sq-btn" onmousedown="event.preventDefault()" title="Rata Tengah" onclick="mzPnSetDrafAlign('center')">≡C</button>
            <button type="button" class="mz-pn-act-btn mz-pn-sq-btn" onmousedown="event.preventDefault()" title="Rata Kanan" onclick="mzPnSetDrafAlign('right')">≡R</button>
            <button type="button" class="mz-pn-act-btn mz-pn-sq-btn" onmousedown="event.preventDefault()" title="Rata Kiri-Kanan (Justify)" onclick="mzPnSetDrafAlign('justify')">≡J</button>
            <button type="button" id="mzPnFmtRtlBtn" class="mz-pn-act-btn mz-pn-sq-btn" onmousedown="event.preventDefault()" title="Ubah arah teks LTR / RTL (untuk Arab)" onclick="mzPnToggleDrafRtl()">RTL</button>
            <button type="button" class="mz-pn-act-btn mz-pn-sq-btn" onmousedown="event.preventDefault()" title="Tebalkan teks terpilih (**teks**)" onclick="mzPnRichCmd('bold')"><b>B</b></button>
            <button type="button" class="mz-pn-act-btn mz-pn-sq-btn" onmousedown="event.preventDefault()" title="Miringkan teks terpilih (*teks*)" onclick="mzPnRichCmd('italic')"><i>I</i></button>
            <button type="button" class="mz-pn-act-btn mz-pn-sq-btn" onmousedown="event.preventDefault()" title="Garis bawah teks terpilih" onclick="mzPnRichCmd('underline')"><u>U</u></button>
            <button type="button" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Sisipkan Kutipan Blok" onclick="mzPnRichInsert('quote')">❝ Kutipan</button>
            <button type="button" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Sisipkan Daftar Poin (Bullet)" onclick="mzPnRichInsert('ul')">• Bullet</button>
            <button type="button" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Sisipkan Daftar Bernomor (Numbering)" onclick="mzPnRichInsert('ol')">1. Nomor</button>
            <button type="button" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Sisipkan Tabel Sederhana" onclick="mzPnRichInsert('table')">⊞ Tabel</button>
            <button type="button" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Sisipkan Subjudul Baru" onclick="mzPnRichInsert('h3')">¶ Subjudul</button>
            <button type="button" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Sisipkan Garis Pemisah" onclick="mzPnRichInsert('hr')">― Garis</button>
          </div>
        </div>

        <div id="mzPnDrafWorkspace" class="mz-pn-draf-workspace mode-split">
        <div class="mz-pn-edit-form mz-pn-draf-editor-pane">
          <div id="mzPnDrafGuideCard" class="mz-pn-draf-guide"></div>
          <div style="display:grid;grid-template-columns:2fr 1fr;gap:8px;">
            <label>Judul Karya Ilmiah<input id="mzPnDrafJudul" value="${esc(d.judul)}" placeholder="Judul makalah / artikel / skripsi..." oninput="mzPnSaveDraf()"></label>
            <label>Penulis / Penyusun<input id="mzPnDrafPenulis" value="${esc(d.penulis)}" placeholder="Nama penyusun..." oninput="mzPnSaveDraf()"></label>
          </div>
          <div class="mz-pn-rich-field"><div class="mz-pn-rich-lbl" id="mzPnLblS1" contenteditable="true" title="Klik untuk mengubah judul bagian ini" oninput="mzPnSaveDraf()">1. Pendahuluan</div><div id="mzPnDrafS1" class="mz-pn-rich-ed" contenteditable="true" data-ph="Tulis latar belakang, rumusan masalah &amp; tujuan..." oninput="mzPnSaveDraf()"></div></div>
          <div class="mz-pn-rich-field"><div class="mz-pn-rich-lbl" id="mzPnLblS2" contenteditable="true" title="Klik untuk mengubah judul bagian ini" oninput="mzPnSaveDraf()">2. Tinjauan Pustaka</div><div id="mzPnDrafS2" class="mz-pn-rich-ed" contenteditable="true" data-ph="Tulis kajian teori &amp; penelitian terdahulu..." oninput="mzPnSaveDraf()"></div></div>
          <div class="mz-pn-rich-field"><div class="mz-pn-rich-lbl" id="mzPnLblS3" contenteditable="true" title="Klik untuk mengubah judul bagian ini" oninput="mzPnSaveDraf()">3. Metodologi Penelitian</div><div id="mzPnDrafS3" class="mz-pn-rich-ed" contenteditable="true" data-ph="Jelaskan pendekatan, subjek &amp; teknik analisis..." oninput="mzPnSaveDraf()"></div></div>
          <div class="mz-pn-rich-field"><div class="mz-pn-rich-lbl" id="mzPnLblS4" contenteditable="true" title="Klik untuk mengubah judul bagian ini" oninput="mzPnSaveDraf()">4. Hasil &amp; Pembahasan</div><div id="mzPnDrafS4" class="mz-pn-rich-ed" contenteditable="true" data-ph="Paparkan temuan &amp; analisis mendalam..." oninput="mzPnSaveDraf()"></div></div>
          <div class="mz-pn-rich-field"><div class="mz-pn-rich-lbl" id="mzPnLblS5" contenteditable="true" title="Klik untuk mengubah judul bagian ini" oninput="mzPnSaveDraf()">5. Kesimpulan &amp; Saran</div><div id="mzPnDrafS5" class="mz-pn-rich-ed" contenteditable="true" data-ph="Rangkum kesimpulan utama &amp; saran lanjutan..." oninput="mzPnSaveDraf()"></div></div>
          <div class="mz-pn-rich-field"><div class="mz-pn-rich-lbl" id="mzPnLblS6" contenteditable="true" title="Klik untuk mengubah judul bagian ini" oninput="mzPnSaveDraf()">6. Daftar Pustaka</div><div id="mzPnDrafS6" class="mz-pn-rich-ed" contenteditable="true" data-ph="Daftar rujukan (bisa tarik otomatis dari tombol Pustaka)..." oninput="mzPnSaveDraf()"></div></div>
        </div>
        <article id="mzPnDrafPreviewPane" class="mz-pn-draf-paper" aria-label="Pratinjau Artikel"></article>
        </div>
        <div id="mzPnDrafStatus" style="margin-top:8px;font-size:11.5px;color:var(--pk-accent);font-weight:700;">✓ Tersimpan otomatis · Gunakan Ctrl+Z / Ctrl+Y untuk Undo/Redo.</div>
        <div id="mzPnDrafSnaps" style="margin-top:8px;"></div>
        <div id="mzPnDrafAuditOut" style="margin-top:10px;display:none;"></div>
      </div>
    `;
    [1,2,3,4,5,6].forEach(function (n) { writeDrafField("mzPnDrafS" + n, d["s" + n] || ""); });
    window.mzPnSyncPendekatanOptions(d.pendekatan || "");
    DRAF_UNDO_STACK.length = 0;
    DRAF_REDO_STACK.length = 0;
    _drafLastSnap = "";
    drafPushHistory(true);
    if (typeof window.mzPnApplyDrafLabels === "function") window.mzPnApplyDrafLabels();
    if (typeof window.mzPnRenderDrafPreview === "function") window.mzPnRenderDrafPreview();
    if (typeof window.mzPnSetDrafViewMode === "function") {
      let savedMode = "split";
      try { savedMode = localStorage.getItem("mz_draf_view_mode") || "split"; } catch (e) {}
      if (window.innerWidth < 860 && savedMode === "split") savedMode = "edit";
      window.mzPnSetDrafViewMode(savedMode);
    }
    if (typeof window.mzPnRenderSnaps === "function") window.mzPnRenderSnaps();
  }

  let _drafLastTaId = "mzPnDrafS1";
  let _drafLastRange = null;

  function syncDrafFmtBtnStates() {
    try {
      const b = document.querySelector("button[onclick*=\"mzPnRichCmd('bold')\"]");
      const i = document.querySelector("button[onclick*=\"mzPnRichCmd('italic')\"]");
      const u = document.querySelector("button[onclick*=\"mzPnRichCmd('underline')\"]");
      if (b) { const on = document.queryCommandState("bold"); b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", on ? "true" : "false"); }
      if (i) { const on = document.queryCommandState("italic"); i.classList.toggle("is-active", on); i.setAttribute("aria-pressed", on ? "true" : "false"); }
      if (u) { const on = document.queryCommandState("underline"); u.classList.toggle("is-active", on); u.setAttribute("aria-pressed", on ? "true" : "false"); }
    } catch (e) {}
    try {
      const sel = window.getSelection ? window.getSelection() : null;
      const node = (sel && sel.rangeCount) ? sel.getRangeAt(0).commonAncestorContainer : null;
      const el = node ? (node.nodeType === 1 ? node : node.parentElement) : null;
      const blk = el && el.closest ? el.closest("div.mz-rich-blk, blockquote, p") : null;
      const ta = blk ? String(blk.style.textAlign || "").toLowerCase() : "";
      const isRtl = !!(blk && blk.getAttribute("dir") === "rtl");
      [["left","≡L"],["center","≡C"],["right","≡R"],["justify","≡J"]].forEach(function (pair) {
        const btn = document.querySelector("button[onclick*=\"mzPnSetDrafAlign('" + pair[0] + "')\"]");
        if (btn) { const on = ta === pair[0]; btn.classList.toggle("is-active", on); btn.setAttribute("aria-pressed", on ? "true" : "false"); }
      });
      const rtlBtn = document.getElementById("mzPnFmtRtlBtn");
      if (rtlBtn) { rtlBtn.classList.toggle("is-active", isRtl); rtlBtn.setAttribute("aria-pressed", isRtl ? "true" : "false"); }
    } catch (e) {}
  }

  function saveDrafRange() {
    const sel = window.getSelection ? window.getSelection() : null;
    if (!sel || !sel.rangeCount) return;
    const rng = sel.getRangeAt(0);
    const node = rng.commonAncestorContainer;
    const el = node.nodeType === 1 ? node : node.parentElement;
    const ed = el && el.closest ? el.closest(".mz-pn-rich-ed, .mz-pn-rich-lbl") : null;
    if (ed) {
      _drafLastTaId = ed.id;
      _drafLastRange = rng.cloneRange();
      syncDrafFmtBtnStates();
    }
  }
  ["mouseup", "keyup", "focusin", "touchend"].forEach(function (evName) {
    document.addEventListener(evName, saveDrafRange);
  });

  function restoreDrafRange(requireText) {
    const sel = window.getSelection ? window.getSelection() : null;
    if (!sel) return null;
    if (_drafLastRange) {
      sel.removeAllRanges();
      sel.addRange(_drafLastRange.cloneRange());
    } else {
      const ed = document.getElementById(_drafLastTaId) || document.getElementById("mzPnDrafS1");
      if (!ed) return null;
      ed.focus();
      const r = document.createRange();
      r.selectNodeContents(ed);
      r.collapse(false);
      sel.removeAllRanges();
      sel.addRange(r);
    }
    if (requireText && sel.isCollapsed) {
      if (typeof toast === "function") toast("Blok teks terlebih dahulu di kolom Edit untuk memformat bagian tersebut.");
      return null;
    }
    return sel;
  }

  function applyInlineStyleToSelection(prop, val) {
    const sel = restoreDrafRange(true);
    if (!sel || !sel.rangeCount) return;
    const rng = sel.getRangeAt(0);
    const span = document.createElement("span");
    span.style[prop] = val;
    try {
      rng.surroundContents(span);
    } catch (e) {
      const frag = rng.extractContents();
      span.appendChild(frag);
      rng.insertNode(span);
    }
    const edHost = span.closest ? span.closest(".mz-pn-rich-ed, .mz-pn-rich-lbl") : null;
    if (edHost && typeof edHost.focus === "function") { try { edHost.focus({ preventScroll: true }); } catch (e) {} }
    sel.removeAllRanges();
    const nextR = document.createRange();
    nextR.selectNodeContents(span);
    sel.addRange(nextR);
    _drafLastRange = nextR.cloneRange();
    if (typeof syncDrafFmtBtnStates === "function") syncDrafFmtBtnStates();
    window.mzPnSaveDraf();
  }

  function applyBlockStyleToSelection(fn) {
    const sel = restoreDrafRange(true);
    if (!sel || !sel.rangeCount) return;
    const rng = sel.getRangeAt(0);
    const node = rng.commonAncestorContainer;
    const el = node.nodeType === 1 ? node : node.parentElement;
    const existing = el && el.closest ? el.closest("div.mz-rich-blk, blockquote, p") : null;
    const ed = el && el.closest ? el.closest(".mz-pn-rich-ed, .mz-pn-rich-lbl") : null;
    if (existing && ed && ed.contains(existing) && existing !== ed) {
      fn(existing);
    } else {
      const wrap = document.createElement("div");
      wrap.className = "mz-rich-blk";
      fn(wrap);
      const frag = rng.extractContents();
      wrap.appendChild(frag);
      rng.insertNode(wrap);
      const nextR = document.createRange();
      nextR.selectNodeContents(wrap);
      sel.removeAllRanges();
      sel.addRange(nextR);
      _drafLastRange = nextR.cloneRange();
    }
    window.mzPnSaveDraf();
  }

  window.mzPnRichCmd = function (cmd) {
    if (!restoreDrafRange(true)) return;
    try { document.execCommand(cmd, false, null); } catch (e) {}
    saveDrafRange();
    syncDrafFmtBtnStates();
    window.mzPnSaveDraf();
  };

  window.mzPnRichInsert = function (kind) {
    const sel = restoreDrafRange(false);
    if (!sel) return;
    if (kind === "ul") { try { document.execCommand("insertUnorderedList", false, null); } catch (e) {} }
    else if (kind === "ol") { try { document.execCommand("insertOrderedList", false, null); } catch (e) {} }
    else if (kind === "hr") { try { document.execCommand("insertHorizontalRule", false, null); } catch (e) {} }
    else if (kind === "quote") {
      try { document.execCommand("insertHTML", false, "<blockquote>Kutipan penting dari sumber...</blockquote>"); } catch (e) {}
    } else if (kind === "h3") {
      try { document.execCommand("insertHTML", false, "<h3>Subjudul Baru</h3>"); } catch (e) {}
    } else if (kind === "table") {
      try { document.execCommand("insertHTML", false, '<table class="mz-pn-paper-tbl"><thead><tr><th>Kolom 1</th><th>Kolom 2</th><th>Kolom 3</th></tr></thead><tbody><tr><td>Isi A</td><td>Isi B</td><td>Isi C</td></tr></tbody></table><p></p>'); } catch (e) {}
    }
    saveDrafRange();
    window.mzPnSaveDraf();
  };

  window.mzPnApplyDrafFmt = function () {};

  window.mzPnUpdateDrafFmt = function (kind) {
    if (kind === "font") {
      const val = document.getElementById("mzPnFmtFont")?.value || "";
      if (!val) return;
      applyInlineStyleToSelection("fontFamily", val);
    } else if (kind === "size") {
      const raw = parseFloat(document.getElementById("mzPnFmtSize")?.value);
      if (isNaN(raw)) return;
      applyInlineStyleToSelection("fontSize", Math.min(48, Math.max(6, raw)) + "pt");
    } else if (kind === "space") {
      const raw = parseFloat(document.getElementById("mzPnFmtSpace")?.value);
      if (isNaN(raw)) return;
      applyBlockStyleToSelection(function (b) { b.style.lineHeight = String(Math.min(4, Math.max(1, raw))); });
    } else if (kind === "indent") {
      const raw = parseFloat(document.getElementById("mzPnFmtIndent")?.value);
      if (isNaN(raw)) return;
      applyBlockStyleToSelection(function (b) { b.style.textIndent = Math.min(5, Math.max(0, raw)) + "cm"; });
    }
  };

  window.mzPnSetDrafAlign = function (al) {
    if (["left", "center", "right", "justify"].indexOf(al) === -1) return;
    applyBlockStyleToSelection(function (b) { b.style.textAlign = al; });
  };

  window.mzPnToggleDrafRtl = function () {
    applyBlockStyleToSelection(function (b) {
      const isRtl = b.getAttribute("dir") === "rtl";
      b.setAttribute("dir", isRtl ? "ltr" : "rtl");
      b.style.textAlign = isRtl ? "left" : "right";
    });
  };

  window.mzPnSetDrafViewMode = function (mode) {
    const m = (mode === "edit" || mode === "read" || mode === "split") ? mode : "split";
    const ws = document.getElementById("mzPnDrafWorkspace");
    if (ws) ws.className = "mz-pn-draf-workspace mode-" + m;
    ["Edit", "Split", "Read"].forEach(function (lbl) {
      const btn = document.getElementById("mzPnMode" + lbl);
      if (btn) btn.classList.toggle("is-primary", lbl.toLowerCase() === m);
    });
    try { localStorage.setItem("mz_draf_view_mode", m); } catch (e) {}
    if (m !== "edit" && typeof window.mzPnRenderDrafPreview === "function") {
      window.mzPnRenderDrafPreview();
    }
  };

  function mzPnGetAturanTemplate(tplObj, jenisKey) {
    const kat = String((tplObj && tplObj.kat) || "");
    if (/Skripsi|Akademik/i.test(kat) && /skripsi|tesis|disertasi/i.test(String((tplObj && tplObj.nama) || ""))) {
      return {
        font: "Times New Roman 12 pt (Arab: Traditional Arabic 14–16 pt)",
        spasi: "1,5 spasi · Margin Kiri 4 cm, Atas 4 cm, Kanan 3 cm, Bawah 3 cm",
        abstrak: "200–250 kata, 1 paragraf, spasi 1,0, 3–5 kata kunci",
        sitasi: "APA 7th / Chicago / Footnote Turabian (sesuai pedoman kampus)",
        panjang: "Skripsi: 60–100 hlm · Tesis: 80–150 hlm",
        catatan: "Judul maks. 14–18 kata; setiap tabel & gambar diberi nomor urut dan sumber."
      };
    }
    if (/PTKIN|Keislaman|Tafsir/i.test(kat) || jenisKey === "pustaka_turats") {
      return {
        font: "Times New Roman / Garamond 11–12 pt (Arab: Traditional Arabic / Amiri 14 pt)",
        spasi: "1,15–1,5 spasi · Margin A4: 2,5–3 cm",
        abstrak: "150–250 kata (Indonesia & Inggris), spasi 1,0, 3–5 kata kunci",
        sitasi: "Footnote Turabian / Chicago (catatan kaki) + Daftar Pustaka alfabetis",
        panjang: "4.000–7.000 kata (±12–20 halaman A4)",
        catatan: "Sertakan transliterasi Arab-Latin baku (SKB 2 Menteri) dan rujukan kitab primer (juz/hlm)."
      };
    }
    if (/Hukum|Ekonomi/i.test(kat) || jenisKey === "hukum") {
      return {
        font: "Times New Roman / Cambria 11–12 pt",
        spasi: "1,15 spasi · Kertas A4 · Margin 2,5–3 cm",
        abstrak: "150–250 kata (latar belakang, metode, hasil utama), 3–5 kata kunci",
        sitasi: "APA 7th / Footnote Hukum (cantumkan pasal, ayat & nomor UU/putusan)",
        panjang: "3.500–6.000 kata (±10–18 halaman)",
        catatan: "Pastikan dasar hukum terbaru masih berlaku; tabel/grafik ekonomi disertai sumber tahun."
      };
    }
    return {
      font: "Times New Roman 11–12 pt / Calibri 11 pt (judul 14 pt bold)",
      spasi: "1,15–1,5 spasi · Kertas A4 · Margin 2,5–3 cm",
      abstrak: "150–250 kata, 1 paragraf padat, spasi 1,0, 3–5 kata kunci",
      sitasi: "APA 7th Edition / IEEE / Mendeley & Zotero (konsisten)",
      panjang: "3.500–6.000 kata (±8–15 halaman OJS)",
      catatan: "Umum untuk jurnal SINTA/OJS nasional. Cek Author Guidelines resmi kampus tujuan sebelum submit."
    };
  }

  window.mzPnRenderDrafGuide = function () {
    const el = document.getElementById("mzPnDrafGuideCard");
    if (!el) return;
    const tplId = document.getElementById("mzPnDrafTpl")?.value || "imrad";
    const jenisKey = document.getElementById("mzPnDrafJenis")?.value || "otomatis";
    const tplObj = DRAF_TEMPLATE_KATALOG.find(function (t) { return t.id === tplId; }) || DRAF_TEMPLATE_KATALOG[0];
    const r = mzPnGetAturanTemplate(tplObj, jenisKey);
    el.innerHTML =
      '<div class="mz-pn-guide-title">📋 Aturan Umum Penulisan — ' + esc(tplObj.nama) + '</div>' +
      '<div class="mz-pn-guide-grid">' +
        '<div><span>Font &amp; Ukuran</span><strong>' + esc(r.font) + '</strong></div>' +
        '<div><span>Spasi &amp; Margin</span><strong>' + esc(r.spasi) + '</strong></div>' +
        '<div><span>Abstrak</span><strong>' + esc(r.abstrak) + '</strong></div>' +
        '<div><span>Gaya Sitasi</span><strong>' + esc(r.sitasi) + '</strong></div>' +
        '<div><span>Target Panjang</span><strong>' + esc(r.panjang) + '</strong></div>' +
        '<div><span>Catatan</span><strong>' + esc(r.catatan) + '</strong></div>' +
      '</div>';
  };

  window.mzPnRenderDrafPreview = function () {
    const pane = document.getElementById("mzPnDrafPreviewPane");
    if (!pane) return;
    const d = drafCaptureObj();
    const tplName = document.getElementById("mzPnTplActiveName")?.textContent || "Artikel Jurnal Nasional";
    const jSel = document.getElementById("mzPnDrafJenis");
    const jText = (jSel && jSel.selectedIndex >= 0 && jSel.value !== "otomatis") ? jSel.options[jSel.selectedIndex].text : "";
    const pSel = document.getElementById("mzPnDrafPendekatan");
    const pText = (pSel && pSel.selectedIndex >= 0 && jText) ? pSel.options[pSel.selectedIndex].text : "";

    const fmtInline = function (raw) {
      let s = esc(raw);
      s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
      s = s.replace(/(^|[^\*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
      s = s.replace(/&lt;u&gt;([\s\S]+?)&lt;\/u&gt;/gi, "<u>$1</u>");
      s = s.replace(/&lt;span style=&quot;((?:font-family|font-size):[^&<>]+?)&quot;&gt;/gi, function (_, st) {
        return '<span style="' + st.replace(/&#39;/g, "'") + '">';
      });
      s = s.replace(/&lt;\/span&gt;/gi, "</span>");
      s = s.replace(/&lt;div( dir=&quot;(?:rtl|ltr)&quot;)? style=&quot;((?:line-height|text-indent|text-align):[^&<>]+?)&quot;&gt;/gi, function (_, dAttr, st) {
        const dir = dAttr ? dAttr.replace(/&quot;/g, '"') : "";
        return '<div' + dir + ' style="' + st + '">';
      });
      s = s.replace(/&lt;\/div&gt;/gi, "</div>");
      return s;
    };
    const fmtParas = function (txt) {
      const clean = String(txt || "").trim();
      if (!clean) return '<p class="mz-pn-paper-empty"><em>Belum ada isi di bagian ini. Mulai menulis di panel Edit...</em></p>';
      if (/<[a-z][\s\S]*>/i.test(clean)) {
        return '<div class="mz-pn-paper-rich">' + clean + '</div>';
      }
      return clean.split(/\n\s*\n/).map(function (blk) {
        const lines = blk.split("\n");
        if (blk.trim() === "---") return '<hr class="mz-pn-paper-hr">';
        if (/^###\s+/.test(blk.trim()) && lines.length === 1) {
          return '<h3>' + fmtInline(blk.trim().replace(/^###\s+/, "")) + '</h3>';
        }
        if (lines.every(function (ln) { return /^>\s?/.test(ln.trim()); })) {
          return '<blockquote>' + lines.map(function (ln) { return fmtInline(ln.trim().replace(/^>\s?/, "")); }).join("<br>") + '</blockquote>';
        }
        if (lines.every(function (ln) { return /^[-•]\s+/.test(ln.trim()); })) {
          return '<ul>' + lines.map(function (ln) { return '<li>' + fmtInline(ln.trim().replace(/^[-•]\s+/, "")) + '</li>'; }).join("") + '</ul>';
        }
        if (lines.every(function (ln) { return /^\d+\.\s+/.test(ln.trim()); })) {
          return '<ol>' + lines.map(function (ln) { return '<li>' + fmtInline(ln.trim().replace(/^\d+\.\s+/, "")) + '</li>'; }).join("") + '</ol>';
        }
        if (lines.length >= 2 && /^\|/.test(lines[0].trim()) && /^\|[\s\-:|]+\|?$/.test(lines[1].trim())) {
          const splitRow = function (r) { return r.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(function (c) { return fmtInline(c.trim()); }); };
          const hdr = '<tr>' + splitRow(lines[0]).map(function (c) { return '<th>' + c + '</th>'; }).join("") + '</tr>';
          const body = lines.slice(2).map(function (r) {
            return '<tr>' + splitRow(r).map(function (c) { return '<td>' + c + '</td>'; }).join("") + '</tr>';
          }).join("");
          return '<table class="mz-pn-paper-tbl"><thead>' + hdr + '</thead><tbody>' + body + '</tbody></table>';
        }
        return '<p>' + fmtInline(blk).replace(/\n/g, "<br>") + '</p>';
      }).join("");
    };

    const sections = [1, 2, 3, 4, 5, 6].map(function (n) {
      const head = document.getElementById("mzPnLblS" + n)?.textContent || ("Bagian " + n);
      const val = d["s" + n] || "";
      const cls = n === 6 ? ' class="mz-pn-paper-refs"' : '';
      return '<section' + cls + '><h2>' + esc(head) + '</h2>' + fmtParas(val) + '</section>';
    }).join("");

    const wordCount = [d.s1, d.s2, d.s3, d.s4, d.s5].map(drafPlainText).join(" ").trim().split(/\s+/).filter(Boolean).length;
    const metaTags = [tplName, jText, pText, wordCount + " kata"].filter(Boolean).map(function (t) {
      return '<span>' + esc(t) + '</span>';
    }).join(" · ");

    pane.innerHTML =
      '<div class="mz-pn-paper-head">' +
        '<div class="mz-pn-paper-kicker">' + metaTags + '</div>' +
        '<h1>' + esc(d.judul || "Judul Karya Ilmiah Anda") + '</h1>' +
        '<div class="mz-pn-paper-author">' + esc(d.penulis || "Nama Penulis / Penyusun") + '</div>' +
      '</div>' +
      '<div class="mz-pn-paper-body">' + sections + '</div>';
  };

  window.mzPnApplyDrafLabels = function () {
    const tpl = document.getElementById("mzPnDrafTpl")?.value || "imrad";
    const jenisKey = document.getElementById("mzPnDrafJenis")?.value || "otomatis";
    const pSel = document.getElementById("mzPnDrafPendekatan");
    const pText = (pSel && pSel.options && pSel.selectedIndex >= 0) ? pSel.options[pSel.selectedIndex].text : "";
    const jenisSpec = DRAF_JENIS_PENELITIAN[jenisKey];
    const foundTpl = DRAF_TEMPLATE_KATALOG.find(function (t) { return t.id === tpl; }) || DRAF_TEMPLATE_KATALOG[0];

    const labels = (jenisSpec && jenisSpec.labels) ? jenisSpec.labels : ((foundTpl && foundTpl.labels) ? foundTpl.labels : []);
    const phs = (jenisSpec && jenisSpec.placeholders) ? jenisSpec.placeholders : null;

    labels.forEach(function (t, i) {
      const el = document.getElementById("mzPnLblS" + (i + 1));
      if (el) {
        const suffix = (i === 2 && jenisKey !== "otomatis" && pText) ? (" — [" + pText + "]") : "";
        el.textContent = t + suffix;
      }
      const ta = document.getElementById("mzPnDrafS" + (i + 1));
      if (ta && phs && phs[i]) ta.placeholder = phs[i];
      else if (ta) ta.placeholder = "";
    });
    if (typeof window.mzPnRenderDrafGuide === "function") window.mzPnRenderDrafGuide();
    if (typeof window.mzPnRenderDrafPreview === "function") window.mzPnRenderDrafPreview();
  };

  window.mzPnSaveDraf = function () {
    const d = drafCaptureObj();
    saveJson(KUNCI_DRAF, d);
    if (typeof window.mzPnRenderDrafPreview === "function") window.mzPnRenderDrafPreview();
    if (_drafUndoTimer) clearTimeout(_drafUndoTimer);
    _drafUndoTimer = setTimeout(function () { drafPushHistory(false); }, 450);
  };

  // Tutup dropdown pencarian template saat klik di luar
  document.addEventListener("click", function (ev) {
    const wrap = ev.target && ev.target.closest ? ev.target.closest(".mz-pn-draf-searchwrap") : null;
    if (!wrap) {
      const box = document.getElementById("mzPnTplInlineResults");
      if (box) box.style.display = "none";
    }
  });

  // Pintasan keyboard Ctrl+Z / Ctrl+Y untuk Undo/Redo Draf Karya
  document.addEventListener("keydown", function (ev) {
    const t = ev.target;
    if (!t || !/^mzPnDraf(Judul|Penulis|S[1-6])$/.test(t.id || "")) return;
    if ((ev.ctrlKey || ev.metaKey) && !ev.altKey) {
      const k = String(ev.key || "").toLowerCase();
      if (k === "z" && !ev.shiftKey) {
        ev.preventDefault();
        window.mzPnDrafUndo();
      } else if (k === "y" || (k === "z" && ev.shiftKey)) {
        ev.preventDefault();
        window.mzPnDrafRedo();
      }
    }
  });

  window.mzPnTarikPustakaKeDraf = function () {
    const arts = loadJson(KUNCI_ARTIKEL, []);
    arts.sort(function (a, b) { return String(a.penulis || a.judul).localeCompare(String(b.penulis || b.judul)); });
    const txt = arts.map(function (a) { return fmtBib(a, "apa"); }).join("\n\n");
    const el = document.getElementById("mzPnDrafS6");
    if (el) { el.value = txt; window.mzPnSaveDraf(); }
    toast("Daftar pustaka ditarik dari Perpustakaan Artikel!");
  };

  window.mzPnPolesBahasaDraf = async function () {
    const st = document.getElementById("mzPnDrafStatus");
    const s4 = document.getElementById("mzPnDrafS4");
    const targetTxt = (s4 && s4.value.trim()) || "";
    if (!targetTxt) { toast("Isi bagian Hasil & Pembahasan dulu sebelum dipoles AI."); return; }
    if (st) st.textContent = "⏳ AI sedang memoles bahasa akademik bagian Hasil & Pembahasan...";
    try {
      const ans = await callAiWorker("Poles ulang teks berikut menjadi bahasa akademik Indonesia standar jurnal ilmiah yang rapi, lugas, dan tanpa simbol # atau *:\n\n" + targetTxt);
      s4.value = ans;
      window.mzPnSaveDraf();
      if (st) st.textContent = "✓ Bahasa akademik berhasil dipoles & disimpan.";
    } catch (e) {
      if (st) st.textContent = "Gagal memoles bahasa: " + (e.message || e);
    }
  };

  window.mzPnResetDraf = function () {
    if (!confirm("Kosongkan semua isi draf karya ilmiah?")) return;
    localStorage.removeItem(KUNCI_DRAF);
    const bodyEl = document.getElementById("isiModulPenelitian");
    if (bodyEl) renderDrafPanel(bodyEl);
  };

  window.mzPnEksporDraf = function (kind) {
    window.mzPnSaveDraf();
    const d = loadJson(KUNCI_DRAF, {});
    const jdl = d.judul || "Draf Karya Ilmiah";
    const sec = function (t, v) {
      return v ? '<div class="turn"><h3>' + esc(t) + '</h3><p>' + esc(v).replace(/\n/g, "<br>") + '</p></div>' : '';
    };
    const html =
      '<div class="turn"><h3>IDENTITAS KARYA</h3><p><b>Judul:</b> ' + esc(jdl) + '<br><b>Penyusun:</b> ' + esc(d.penulis || "-") + '</p></div>' +
      sec("1. PENDAHULUAN", d.s1) + sec("2. TINJAUAN PUSTAKA", d.s2) +
      sec("3. METODOLOGI PENELITIAN", d.s3) + sec("4. HASIL & PEMBAHASAN", d.s4) +
      sec("5. KESIMPULAN & SARAN", d.s5) + sec("6. DAFTAR PUSTAKA", d.s6);
    if (kind === "pdf") {
      window.MZEditorTools && window.MZEditorTools.eksporCetakPDF(jdl, html, { isHtml: true });
    } else {
      window.MZEditorTools && window.MZEditorTools.eksporWordDoc(jdl, html);
    }
  };
})();


