/* =========================================================
   PENELITIAN MEGA RESEARCH SUITE v90
   - Filter Penulis/Tahun & Salin DOI
   - DOI Auto-Fill di Edit Info
   - Footnote / Endnote Otomatis di Draf Karya
   - Matriks Sintesis Literatur + Isi Otomatis AI
   - Pencarian Jurnal Online Gratis (CrossRef API)
   - Backup & Restore JSON Lengkap
========================================================= */
(function initPenelitianMegaV90() {
  const KUNCI_ARTIKEL = "mzai_artikel_jurnal_v1";
  const KUNCI_FOLDER = "mzai_penelitian_folders_v1";
  const KUNCI_KUTIPAN = "mzai_penelitian_kutipan_v1";
  const KUNCI_DRAF = "mzai_penelitian_draf_v1";
  const KUNCI_MATRIKS = "mzai_penelitian_matriks_v1";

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
  function stripTags(s) {
    return String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }
  function toast(m) {
    if (typeof mzShowToast === "function") mzShowToast(m);
    else alert(m);
  }

  window.mzPnApplyFilterExtra = function () {
    const fp = document.getElementById("mzPnFilterPenulis");
    const ft = document.getElementById("mzPnFilterTahun");
    const fs = document.getElementById("mzPnFilterStatus");
    const ev = document.getElementById("mzPnSearchInput")?.value || "";
    window.mzPnSetExtraFilters && window.mzPnSetExtraFilters(fp ? fp.value.trim() : "", ft ? ft.value.trim() : "", ev, fs ? fs.value : "");
  };
  window.mzPnResetFilters = function () {
    ["mzPnSearchInput", "mzPnFilterPenulis", "mzPnFilterTahun", "mzPnFilterStatus"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.value = "";
    });
    window.mzPnSetExtraFilters && window.mzPnSetExtraFilters("", "", "", "");
  };
  window.mzPnSalinDoiAktif = function (doi) {
    if (!doi) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(doi).then(function () { toast("DOI disalin: " + doi); });
    } else alert(doi);
  };

  window.mzPnFetchDoiKeEdit = async function () {
    const raw = (document.getElementById("mzPnEdDoi")?.value || "").trim();
    const st = document.getElementById("mzPnEdDoiStatus");
    if (!raw) { if (st) st.textContent = "Tempel nomor DOI terlebih dahulu."; return; }
    const doi = raw.replace(/^https?:\/\/(dx\.)?doi\.org\//i, "").trim();
    if (st) st.textContent = "⏳ Mengambil metadata dari CrossRef...";
    try {
      const res = await fetch("https://api.crossref.org/works/" + encodeURIComponent(doi));
      if (!res.ok) throw new Error("DOI tidak ditemukan (HTTP " + res.status + ")");
      const m = (await res.json()).message || {};
      const title = Array.isArray(m.title) ? m.title[0] : (m.title || "");
      const authors = Array.isArray(m.author) ? m.author.map(function (a) { return [a.given, a.family].filter(Boolean).join(" "); }).join(", ") : "";
      const journal = Array.isArray(m["container-title"]) ? m["container-title"][0] : "";
      const year = (m.issued && m.issued["date-parts"] && m.issued["date-parts"][0] && m.issued["date-parts"][0][0]) || "";
      const vp = [];
      if (m.volume) vp.push("Vol. " + m.volume);
      if (m.issue) vp.push("No. " + m.issue);
      if (m.page) vp.push("hlm. " + m.page);
      if (title) document.getElementById("mzPnEdJudul").value = stripTags(title);
      if (authors) document.getElementById("mzPnEdPenulis").value = authors;
      if (journal) document.getElementById("mzPnEdJurnal").value = journal;
      if (year) document.getElementById("mzPnEdTahun").value = String(year);
      if (vp.length) document.getElementById("mzPnEdVol").value = vp.join(", ");
      if (m.abstract) document.getElementById("mzPnEdAbs").value = stripTags(m.abstract);
      if (st) st.textContent = "✓ Metadata berhasil diperbarui dari DOI!";
    } catch (e) {
      if (st) st.textContent = "Gagal mengambil DOI: " + (e.message || e);
    }
  };

  /* ---- Footnote / Endnote Otomatis ---- */
  window.mzPnTambahFootnoteDraf = function () {
    const s4 = document.getElementById("mzPnDrafS4");
    const s6 = document.getElementById("mzPnDrafS6");
    if (!s4 || !s6) return;
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const refHint = arts.length ? (arts[0].penulis + ", \"" + arts[0].judul + "\", " + (arts[0].jurnal || "") + " (" + (arts[0].tahun || "") + ").") : "Tulis rujukan footnote di sini.";
    const isiFn = (prompt("Isi catatan kaki (footnote) otomatis:", refHint) || "").trim();
    if (!isiFn) return;
    const existing = s6.value.match(/^\[\d+\]/gm) || [];
    const nextNo = existing.length + 1;
    const pos = s4.selectionStart != null ? s4.selectionStart : s4.value.length;
    s4.value = s4.value.slice(0, pos) + " [" + nextNo + "]" + s4.value.slice(pos);
    s6.value = (s6.value.trim() ? s6.value.trim() + "\n" : "") + "[" + nextNo + "] " + isiFn;
    window.mzPnSaveDraf && window.mzPnSaveDraf();
    toast("Footnote [" + nextNo + "] ditambahkan otomatis!");
  };

  /* ---- Panel Mega: Matriks / Cari Online / Backup ---- */
  window.mzPnBukaMegaPanel = function (mode) {
    if (mode !== "online" && typeof window.mzPnHideNativePortal === "function") window.mzPnHideNativePortal();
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
      if (el) el.classList.toggle("is-active",
        (mode === "matriks" && id === "mzPnCmdMatriks") ||
        (mode === "online" && id === "mzPnCmdOnline") ||
        (mode === "backup" && id === "mzPnCmdBackup")
      );
    });

    if (mode === "matriks") {
      if (titleEl) titleEl.textContent = "MATRIKS SINTESIS LITERATUR";
      if (statusEl) statusEl.textContent = "BANDINGKAN METODE, TEMUAN & CELAH RISET ANTAR ARTIKEL";
      if (bc) bc.innerHTML = `<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Matriks Sintesis</strong>`;
      renderMatriks(bodyEl);
    } else if (mode === "online") {
      if (titleEl) titleEl.textContent = "SUPER PUSTAKA GLOBAL & GARUDA KEMDIKTISAINTEK";
      if (statusEl) statusEl.textContent = "OPENALEX · CROSSREF · DOAJ OPEN ACCESS · TAUTAN RESMI GARUDA INDONESIA";
      if (bc) bc.innerHTML = `<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Super Pustaka Global &amp; Garuda</strong>`;
      renderCariOnline(bodyEl);
    } else if (mode === "backup") {
      if (titleEl) titleEl.textContent = "BACKUP, RESTORE & STATISTIK PUSTAKA";
      if (statusEl) statusEl.textContent = "AMANKAN SELURUH ARTIKEL, KUTIPAN, DRAF & MATRIKS DALAM 1 FILE JSON";
      if (bc) bc.innerHTML = `<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Backup &amp; Statistik</strong>`;
      renderBackupPanel(bodyEl);
    }
  };

  const KUNCI_MATRIKS_META = "mzai_penelitian_matriks_meta_v1";
  const MX_DEFAULT_COLS = [
    { key: "tujuan", label: "Tujuan / Rumusan", ph: "Fokus / rumusan masalah penelitian...", req: true },
    { key: "teori", label: "Teori / Kerangka", ph: "Teori, konsep, atau pisau analisis...", req: false },
    { key: "metode", label: "Metode & Sampel", ph: "Kualitatif / Kuantitatif / R&D, subjek...", req: true },
    { key: "temuan", label: "Temuan Utama", ph: "Hasil & kesimpulan inti...", req: true },
    { key: "kelebihan", label: "Kelebihan / Kontribusi", ph: "Kekuatan & kontribusi ilmiah...", req: false },
    { key: "celah", label: "Celah / Kritik (Gap)", ph: "Keterbatasan / peluang riset lanjutan...", req: true },
    { key: "relevansi", label: "Skor Relevansi", ph: "1–5", type: "rating", req: false }
  ];

  function loadMxMeta() {
    const m = loadJson(KUNCI_MATRIKS_META, {});
    return {
      customCols: Array.isArray(m.customCols) ? m.customCols : [],
      hiddenCols: Array.isArray(m.hiddenCols) ? m.hiddenCols : [],
      manualRows: Array.isArray(m.manualRows) ? m.manualRows : [],
      excludedIds: Array.isArray(m.excludedIds) ? m.excludedIds : [],
      selectedIds: Array.isArray(m.selectedIds) ? m.selectedIds : [],
      view: (m.view === "compare") ? "compare" : "table",
      sort: m.sort || "default",
      filter: m.filter || "all",
      query: m.query || ""
    };
  }
  function saveMxMeta(meta) { saveJson(KUNCI_MATRIKS_META, meta); }

  function getMxAllCols(meta) {
    return MX_DEFAULT_COLS.concat(meta.customCols.map(function (c) {
      return { key: c.key, label: c.label, ph: c.ph || "Isi catatan...", custom: true };
    }));
  }
  function getMxVisibleCols(meta) {
    return getMxAllCols(meta).filter(function (c) { return meta.hiddenCols.indexOf(c.key) === -1; });
  }
  function getMxAllRows(meta) {
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const out = [];
    arts.forEach(function (a) {
      if (meta.excludedIds.indexOf(a.id) !== -1) return;
      out.push({
        id: a.id,
        judul: a.judul || "(Tanpa judul)",
        penulis: a.penulis || "-",
        tahun: String(a.tahun || "-"),
        sumber: a.jurnal || a.sumber || "",
        sourceType: "pustaka",
        abstrak: a.abstrak || a.isi || ""
      });
    });
    meta.manualRows.forEach(function (r) {
      out.push({
        id: r.id,
        judul: r.judul || "(Entri manual)",
        penulis: r.penulis || "-",
        tahun: String(r.tahun || "-"),
        sumber: r.sumber || "",
        sourceType: "manual",
        abstrak: ""
      });
    });
    return out;
  }

  function mxIsRowComplete(n, cols) {
    const checkCols = cols.filter(function (c) { return c.key !== "relevansi"; });
    if (!checkCols.length) return false;
    let filled = 0;
    checkCols.forEach(function (c) { if (String((n && n[c.key]) || "").trim()) filled++; });
    return filled >= Math.min(3, checkCols.length);
  }

  function mxFilterAndSort(rows, notes, meta, visCols) {
    const q = String(meta.query || "").toLowerCase().trim();
    const list = rows.filter(function (r) {
      const n = notes[r.id] || {};
      if (meta.filter === "complete" && !mxIsRowComplete(n, visCols)) return false;
      if (meta.filter === "incomplete" && mxIsRowComplete(n, visCols)) return false;
      if (meta.filter === "manual" && r.sourceType !== "manual") return false;
      if (meta.filter === "pustaka" && r.sourceType !== "pustaka") return false;
      if (q) {
        const hay = [r.judul, r.penulis, r.tahun, r.sumber].concat(
          visCols.map(function (c) { return String(n[c.key] || ""); })
        ).join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    const yr = function (x) { const m = String(x.tahun || "").match(/\d{4}/); return m ? Number(m[0]) : 0; };
    if (meta.sort === "year_desc") list.sort(function (a, b) { return yr(b) - yr(a); });
    else if (meta.sort === "year_asc") list.sort(function (a, b) { return yr(a) - yr(b); });
    else if (meta.sort === "title_asc") list.sort(function (a, b) { return a.judul.localeCompare(b.judul); });
    else if (meta.sort === "score_desc") {
      list.sort(function (a, b) {
        return (Number((notes[b.id] || {}).relevansi) || 0) - (Number((notes[a.id] || {}).relevansi) || 0);
      });
    } else if (meta.sort === "complete_desc") {
      list.sort(function (a, b) {
        const ca = visCols.filter(function (c) { return String((notes[a.id] || {})[c.key] || "").trim(); }).length;
        const cb = visCols.filter(function (c) { return String((notes[b.id] || {})[c.key] || "").trim(); }).length;
        return cb - ca;
      });
    }
    return list;
  }

  function renderMatriks(bodyEl) {
    const meta = loadMxMeta();
    const notes = loadJson(KUNCI_MATRIKS, {});
    const allCols = getMxAllCols(meta);
    const visCols = getMxVisibleCols(meta);
    const allRows = getMxAllRows(meta);
    const shownRows = mxFilterAndSort(allRows, notes, meta, visCols);

    // Hitung statistik KPI
    let totalCells = allRows.length * Math.max(1, visCols.length);
    let filledCells = 0;
    let gapCount = 0;
    const years = [];
    allRows.forEach(function (r) {
      const n = notes[r.id] || {};
      visCols.forEach(function (c) {
        if (String(n[c.key] || "").trim()) filledCells++;
      });
      if (String(n.celah || "").trim()) gapCount++;
      const ym = String(r.tahun || "").match(/\d{4}/);
      if (ym) years.push(Number(ym[0]));
    });
    const pct = totalCells > 0 ? Math.round((filledCells / totalCells) * 100) : 0;
    const yrRange = years.length ? (Math.min.apply(null, years) + "–" + Math.max.apply(null, years)) : "—";
    const selCount = meta.selectedIds.filter(function (id) { return allRows.some(function (r) { return r.id === id; }); }).length;

    let mainHtml = "";
    if (meta.view === "compare") {
      const compRows = allRows.filter(function (r) { return meta.selectedIds.indexOf(r.id) !== -1; }).slice(0, 4);
      if (compRows.length < 2) {
        mainHtml = '<div class="mz-pn-mx-empty">Centang minimal <b>2–4 entri</b> pada mode <b>Tabel</b> terlebih dahulu untuk membandingkan aspek penelitian secara berdampingan.</div>';
      } else {
        const thead = '<tr><th class="mz-pn-mx-aspect">Aspek Perbandingan</th>' + compRows.map(function (r) {
          return '<th class="mz-pn-mx-comp-head"><div>' + esc(r.judul) + '</div><small>' + esc(r.penulis) + ' (' + esc(r.tahun) + ')</small></th>';
        }).join("") + '</tr>';
        const tbody = visCols.map(function (c) {
          return '<tr><td class="mz-pn-mx-aspect"><strong>' + esc(c.label) + '</strong></td>' + compRows.map(function (r) {
            const val = String((notes[r.id] || {})[c.key] || "").trim();
            if (c.type === "rating") {
              const num = Number(val) || 0;
              return '<td class="mz-pn-mx-comp-cell">' + (num ? ("★".repeat(num) + "☆".repeat(Math.max(0, 5 - num)) + " (" + num + "/5)") : '<span class="mz-pn-mx-muted">Belum dinilai</span>') + '</td>';
            }
            return '<td class="mz-pn-mx-comp-cell">' + (val ? esc(val).replace(/\n/g, "<br>") : '<span class="mz-pn-mx-muted">— Belum diisi —</span>') + '</td>';
          }).join("") + '</tr>';
        }).join("");
        mainHtml = '<div class="mz-pn-mx-table-wrap"><table class="mz-pn-mx-table mz-pn-mx-compare-table"><thead>' + thead + '</thead><tbody>' + tbody + '</tbody></table></div>';
      }
    } else {
      const thead = '<tr>' +
        '<th class="mz-pn-mx-chk-col"><input type="checkbox" id="mzPnMxChkAll" title="Pilih semua baris yang tampil" onchange="mzPnMxToggleAll(this.checked)"></th>' +
        '<th class="mz-pn-mx-src-col">Artikel / Sumber</th>' +
        visCols.map(function (c) {
          const rm = c.custom ? ' <button type="button" class="mz-pn-mx-col-del" title="Hapus kolom kustom ini" onclick="mzPnMxHapusKolom(\'' + esc(c.key) + '\')">×</button>' : '';
          return '<th>' + esc(c.label) + rm + '</th>';
        }).join("") +
        '<th class="mz-pn-mx-act-col">Aksi</th>' +
      '</tr>';

      const rowsHtml = shownRows.map(function (r) {
        const n = notes[r.id] || {};
        const checked = meta.selectedIds.indexOf(r.id) !== -1 ? " checked" : "";
        const badge = r.sourceType === "manual"
          ? '<span class="mz-pn-mx-badge is-manual">Manual</span>'
          : '<span class="mz-pn-mx-badge">Pustaka</span>';
        const cells = visCols.map(function (c) {
          const val = String(n[c.key] || "");
          if (c.type === "rating") {
            const opts = ["", "1", "2", "3", "4", "5"].map(function (v) {
              return '<option value="' + v + '"' + (String(val) === v ? " selected" : "") + '>' + (v ? v + "/5 ★" : "—") + '</option>';
            }).join("");
            return '<td><select class="mz-pn-mx-in mz-pn-mx-rating" data-id="' + esc(r.id) + '" data-f="' + esc(c.key) + '">' + opts + '</select></td>';
          }
          return '<td><textarea class="mz-pn-mx-in" data-id="' + esc(r.id) + '" data-f="' + esc(c.key) + '" rows="2" placeholder="' + esc(c.ph || "...") + '">' + esc(val) + '</textarea></td>';
        }).join("");
        const editBtn = r.sourceType === "manual"
          ? '<button type="button" class="mz-pn-mx-row-btn" title="Edit metadata baris manual" onclick="mzPnMxEditBarisManual(\'' + esc(r.id) + '\')">✎</button>'
          : '';
        return '<tr>' +
          '<td class="mz-pn-mx-chk-col"><input type="checkbox" class="mz-pn-mx-row-chk" value="' + esc(r.id) + '"' + checked + ' onchange="mzPnMxToggleRow(\'' + esc(r.id) + '\',this.checked)"></td>' +
          '<td class="mz-pn-mx-src-col"><div class="mz-pn-mx-title">' + esc(r.judul) + '</div><div class="mz-pn-mx-meta">' + badge + ' ' + esc(r.penulis) + ' (' + esc(r.tahun) + ')' + (r.sumber ? ' · ' + esc(r.sumber) : '') + '</div></td>' +
          cells +
          '<td class="mz-pn-mx-act-col"><div class="mz-pn-mx-row-acts">' + editBtn +
            '<button type="button" class="mz-pn-mx-row-btn is-danger" title="' + (r.sourceType === "manual" ? "Hapus baris manual" : "Hapus dari matriks (tetap aman di Pustaka)") + '" onclick="mzPnMxHapusBaris(\'' + esc(r.id) + '\',\'' + r.sourceType + '\')">🗑</button>' +
          '</div></td>' +
        '</tr>';
      }).join("") || '<tr><td colspan="' + (visCols.length + 3) + '" class="mz-pn-mx-empty">Tidak ada baris yang cocok. Tambahkan baris manual atau klik <b>Pulihkan Pustaka</b>.</td></tr>';

      mainHtml = '<div class="mz-pn-mx-table-wrap"><table class="mz-pn-mx-table"><thead>' + thead + '</thead><tbody>' + rowsHtml + '</tbody></table></div>';
    }

    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card mz-pn-mx-shell">
        <div class="mz-pn-mx-kpi-strip">
          <div class="mz-pn-mx-kpi"><span>Total Entri</span><strong>${allRows.length}</strong></div>
          <div class="mz-pn-mx-kpi"><span>Kolom Aktif</span><strong>${visCols.length} / ${allCols.length}</strong></div>
          <div class="mz-pn-mx-kpi"><span>Kelengkapan</span><strong>${pct}%</strong></div>
          <div class="mz-pn-mx-kpi"><span>Celah (Gap)</span><strong>${gapCount}</strong></div>
          <div class="mz-pn-mx-kpi"><span>Rentang Tahun</span><strong>${esc(yrRange)}</strong></div>
        </div>

        <div class="mz-pn-mx-toolbar">
          <div class="mz-pn-mx-grp">
            <button type="button" class="mz-pn-mx-btn${meta.view === "table" ? " is-active" : ""}" onclick="mzPnMxSetView('table')">Tabel</button>
            <button type="button" class="mz-pn-mx-btn${meta.view === "compare" ? " is-active" : ""}" onclick="mzPnMxSetView('compare')">Bandingkan (${selCount})</button>
          </div>
          <div class="mz-pn-mx-grp">
            <button type="button" class="mz-pn-mx-btn is-primary" onclick="mzPnMxBukaKoleksiModal()" title="Pilih artikel dari Koleksi Artikel (atau tambah manual) untuk dibandingkan">+ Baris</button>
            <button type="button" class="mz-pn-mx-btn" onclick="mzPnMxTambahKolom()" title="Tambah kolom perbandingan kustom">+ Kolom</button>
            <button type="button" class="mz-pn-mx-btn" onclick="mzPnMxAturKolom()" title="Tampilkan atau sembunyikan kolom">Atur Kolom</button>
            ${meta.excludedIds.length ? `<button type="button" class="mz-pn-mx-btn" onclick="mzPnMxPulihkanPustaka()" title="Pulihkan ${meta.excludedIds.length} artikel Pustaka yang sempat disembunyikan">Pulihkan (${meta.excludedIds.length})</button>` : ""}
          </div>
          <div class="mz-pn-mx-grp">
            <button type="button" class="mz-pn-mx-btn is-primary" onclick="mzPnAutoIsiMatriksAI()" title="Isi otomatis kolom kosong dari abstrak/isi artikel">✦ Isi AI</button>
            <button type="button" class="mz-pn-mx-btn" onclick="mzPnAnalisisPerbandinganAI()" title="Buat ringkasan perbandingan, persamaan, perbedaan &amp; research gap">✦ Sintesis AI</button>
          </div>
          <div class="mz-pn-mx-grp">
            <button type="button" class="mz-pn-mx-btn" onclick="mzPnEksporMatriks('csv')" title="Unduh CSV rapi (langsung terbuka di Excel)">CSV/Excel</button>
            <button type="button" class="mz-pn-mx-btn" onclick="mzPnEksporMatriks('word')" title="Unduh dokumen Word (.doc)">Word</button>
            <button type="button" class="mz-pn-mx-btn" onclick="mzPnEksporMatriks('pdf')" title="Cetak / simpan PDF landscape">PDF</button>
            <button type="button" class="mz-pn-mx-btn" onclick="mzPnSimpanMatriks();toast('Matriks tersimpan.');" title="Simpan perubahan saat ini">Simpan</button>
            <button type="button" class="mz-pn-mx-btn is-danger" onclick="mzPnMxReset()" title="Kosongkan catatan matriks (artikel Pustaka tetap aman)">Reset</button>
          </div>
        </div>

        <div class="mz-pn-mx-filterbar">
          <input type="search" id="mzPnMxSearch" value="${esc(meta.query)}" placeholder="Cari judul, penulis, metode, temuan, atau celah..." oninput="mzPnMxUpdateFilter('query',this.value)">
          <select id="mzPnMxFilter" onchange="mzPnMxUpdateFilter('filter',this.value)">
            <option value="all"${meta.filter === "all" ? " selected" : ""}>Semua Entri</option>
            <option value="complete"${meta.filter === "complete" ? " selected" : ""}>Sudah Lengkap</option>
            <option value="incomplete"${meta.filter === "incomplete" ? " selected" : ""}>Belum Lengkap</option>
            <option value="pustaka"${meta.filter === "pustaka" ? " selected" : ""}>Dari Pustaka</option>
            <option value="manual"${meta.filter === "manual" ? " selected" : ""}>Baris Manual</option>
          </select>
          <select id="mzPnMxSort" onchange="mzPnMxUpdateFilter('sort',this.value)">
            <option value="default"${meta.sort === "default" ? " selected" : ""}>Urutan Default</option>
            <option value="year_desc"${meta.sort === "year_desc" ? " selected" : ""}>Tahun Terbaru</option>
            <option value="year_asc"${meta.sort === "year_asc" ? " selected" : ""}>Tahun Terlama</option>
            <option value="title_asc"${meta.sort === "title_asc" ? " selected" : ""}>Judul A–Z</option>
            <option value="score_desc"${meta.sort === "score_desc" ? " selected" : ""}>Relevansi Tertinggi</option>
            <option value="complete_desc"${meta.sort === "complete_desc" ? " selected" : ""}>Paling Lengkap</option>
          </select>
        </div>

        <div id="mzPnMxStatus" class="mz-pn-mx-status">Menampilkan ${shownRows.length} dari ${allRows.length} entri · Perubahan tersimpan otomatis.</div>
        ${mainHtml}
        <div id="mzPnMxAiOut" class="mz-pn-mx-ai-out" style="display:none;"></div>
      </div>
    `;

    bodyEl.querySelectorAll(".mz-pn-mx-in").forEach(function (el) {
      el.addEventListener(el.tagName === "SELECT" ? "change" : "input", window.mzPnSimpanMatriks);
    });
  }

  function mxRerender() {
    const bodyEl = document.getElementById("mzPnMegaBody") || document.querySelector(".mz-pn-mx-shell")?.parentElement;
    if (bodyEl) renderMatriks(bodyEl);
  }

  window.mzPnSimpanMatriks = function () {
    const notes = loadJson(KUNCI_MATRIKS, {});
    document.querySelectorAll(".mz-pn-mx-in").forEach(function (el) {
      const id = el.dataset.id;
      const f = el.dataset.f;
      if (!id || !f) return;
      notes[id] = notes[id] || {};
      notes[id][f] = el.value;
    });
    saveJson(KUNCI_MATRIKS, notes);
  };

  window.mzPnMxSetView = function (v) {
    window.mzPnSimpanMatriks();
    const meta = loadMxMeta();
    meta.view = (v === "compare") ? "compare" : "table";
    saveMxMeta(meta);
    mxRerender();
  };

  window.mzPnMxUpdateFilter = function (key, val) {
    window.mzPnSimpanMatriks();
    const meta = loadMxMeta();
    meta[key] = val;
    saveMxMeta(meta);
    const bodyEl = document.getElementById("mzPnMegaBody") || document.querySelector(".mz-pn-mx-shell")?.parentElement;
    if (!bodyEl) return;
    if (key === "query") {
      const pos = document.getElementById("mzPnMxSearch")?.selectionStart;
      renderMatriks(bodyEl);
      const inp = document.getElementById("mzPnMxSearch");
      if (inp) { inp.focus(); if (typeof pos === "number") inp.setSelectionRange(pos, pos); }
    } else {
      renderMatriks(bodyEl);
    }
  };

  window.mzPnMxToggleRow = function (id, checked) {
    const meta = loadMxMeta();
    const idx = meta.selectedIds.indexOf(id);
    if (checked && idx === -1) meta.selectedIds.push(id);
    if (!checked && idx !== -1) meta.selectedIds.splice(idx, 1);
    saveMxMeta(meta);
    const btn = document.querySelector(".mz-pn-mx-toolbar .mz-pn-mx-btn[onclick*='compare']");
    if (btn) btn.textContent = "Bandingkan (" + meta.selectedIds.length + ")";
  };

  window.mzPnMxToggleAll = function (checked) {
    const meta = loadMxMeta();
    document.querySelectorAll(".mz-pn-mx-row-chk").forEach(function (chk) {
      chk.checked = checked;
      const idx = meta.selectedIds.indexOf(chk.value);
      if (checked && idx === -1) meta.selectedIds.push(chk.value);
      if (!checked && idx !== -1) meta.selectedIds.splice(idx, 1);
    });
    saveMxMeta(meta);
    const btn = document.querySelector(".mz-pn-mx-toolbar .mz-pn-mx-btn[onclick*='compare']");
    if (btn) btn.textContent = "Bandingkan (" + meta.selectedIds.length + ")";
  };

  window.mzPnMxBukaKoleksiModal = function () {
    const old = document.getElementById("mzPnMxKoleksiModal");
    if (old) old.remove();
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const meta = loadMxMeta();
    const customFolders = loadJson(KUNCI_FOLDER, []);
    const folderSet = [];
    const pushFolder = function (nm) {
      const s = String(nm || "").trim();
      if (s && folderSet.indexOf(s) === -1) folderSet.push(s);
    };
    (Array.isArray(customFolders) ? customFolders : []).forEach(pushFolder);
    arts.forEach(function (a) { pushFolder(a.kategori || "Metodologi & Umum"); });
    folderSet.sort(function (a, b) { return a.localeCompare(b); });

    const folderOpts = '<option value="SEMUA">📁 Semua Folder (' + arts.length + ')</option>' +
      folderSet.map(function (fl) {
        const cnt = arts.filter(function (a) { return (a.kategori || "Metodologi & Umum") === fl; }).length;
        return '<option value="' + esc(fl) + '">📁 ' + esc(fl) + ' (' + cnt + ')</option>';
      }).join("");

    const modal = document.createElement("div");
    modal.id = "mzPnMxKoleksiModal";
    modal.className = "mz-pn-tpl-backdrop";
    modal.innerHTML =
      '<div class="mz-pn-tpl-card" style="max-width:680px;max-height:86vh;display:flex;flex-direction:column;">' +
        '<div class="mz-pn-tpl-head">' +
          '<div><div class="mz-pn-tpl-title">📚 Pilih Artikel dari Folder &amp; Koleksi</div>' +
          '<div class="mz-pn-tpl-sub">Pilih folder koleksi atau cari judul/penulis, lalu centang artikel yang ingin dibandingkan di Matriks (' + arts.length + ' artikel).</div></div>' +
          '<button type="button" class="mz-pn-tpl-close" onclick="document.getElementById(\'mzPnMxKoleksiModal\')?.remove()">✕</button>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:minmax(160px,1.2fr) minmax(140px,1fr) minmax(130px,0.9fr);gap:8px;margin:10px 0 8px;">' +
          '<input type="search" id="mzPnMxKolQ" placeholder="Cari judul, penulis, folder..." autocomplete="off">' +
          '<select id="mzPnMxKolFolder">' + folderOpts + '</select>' +
          '<select id="mzPnMxKolF">' +
            '<option value="all">Semua Status</option>' +
            '<option value="out">Belum di Matriks</option>' +
            '<option value="in">Sudah di Matriks</option>' +
          '</select>' +
        '</div>' +
        '<div id="mzPnMxKolList" class="mz-pn-mx-kol-list"></div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding-top:10px;border-top:1px solid var(--pk-border);margin-top:8px;">' +
          '<button type="button" class="mz-pn-mx-btn" onclick="document.getElementById(\'mzPnMxKoleksiModal\')?.remove();mzPnMxTambahBarisManual();">+ Referensi Manual (Non-Pustaka)</button>' +
          '<div style="display:flex;gap:6px;">' +
            '<button type="button" class="mz-pn-mx-btn" onclick="document.getElementById(\'mzPnMxKoleksiModal\')?.remove()">Batal</button>' +
            '<button type="button" class="mz-pn-mx-btn is-primary" onclick="mzPnMxTerapkanKoleksi()">Terapkan ke Matriks</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    modal.addEventListener("click", function (ev) { if (ev.target === modal) modal.remove(); });
    document.body.appendChild(modal);

    const renderList = function () {
      const q = (document.getElementById("mzPnMxKolQ")?.value || "").toLowerCase().trim();
      const fl = document.getElementById("mzPnMxKolFolder")?.value || "SEMUA";
      const f = document.getElementById("mzPnMxKolF")?.value || "all";
      const box = document.getElementById("mzPnMxKolList");
      if (!box) return;
      const list = arts.filter(function (a) {
        const kat = a.kategori || "Metodologi & Umum";
        const isIn = meta.excludedIds.indexOf(a.id) === -1;
        if (fl !== "SEMUA" && kat !== fl) return false;
        if (f === "in" && !isIn) return false;
        if (f === "out" && isIn) return false;
        if (q && ((a.judul || "") + " " + (a.penulis || "") + " " + (a.tahun || "") + " " + kat + " " + (a.jurnal || a.sumber || "")).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      if (!list.length) {
        box.innerHTML = '<div class="mz-pn-mx-empty">Tidak ada artikel yang cocok di folder/pencarian ini.</div>';
        return;
      }
      box.innerHTML = list.map(function (a) {
        const kat = a.kategori || "Metodologi & Umum";
        const isIn = meta.excludedIds.indexOf(a.id) === -1;
        return '<label class="mz-pn-mx-kol-item">' +
          '<input type="checkbox" class="mz-pn-mx-kol-chk" value="' + esc(a.id) + '"' + (isIn ? " checked" : "") + '>' +
          '<div><strong>' + esc(a.judul || "(Tanpa judul)") + '</strong>' +
          '<small>📁 ' + esc(kat) + ' · ' + esc(a.penulis || "-") + ' (' + esc(a.tahun || "-") + ')' + (a.jurnal ? ' · ' + esc(a.jurnal) : '') + '</small></div>' +
        '</label>';
      }).join("");
    };
    document.getElementById("mzPnMxKolQ")?.addEventListener("input", renderList);
    document.getElementById("mzPnMxKolFolder")?.addEventListener("change", renderList);
    document.getElementById("mzPnMxKolF")?.addEventListener("change", renderList);
    renderList();
  };

  window.mzPnMxTerapkanKoleksi = function () {
    const meta = loadMxMeta();
    const checkedMap = {};
    let touched = 0;
    document.querySelectorAll(".mz-pn-mx-kol-chk").forEach(function (chk) {
      checkedMap[chk.value] = chk.checked;
      touched++;
    });
    if (touched > 0) {
      const nextExcl = meta.excludedIds.filter(function (id) { return !(id in checkedMap); });
      Object.keys(checkedMap).forEach(function (id) {
        if (!checkedMap[id] && nextExcl.indexOf(id) === -1) nextExcl.push(id);
      });
      meta.excludedIds = nextExcl;
      saveMxMeta(meta);
    }
    document.getElementById("mzPnMxKoleksiModal")?.remove();
    mxRerender();
    toast("Daftar artikel di Matriks diperbarui.");
  };

  window.mzPnMxTambahBarisManual = function () {
    const judul = prompt("Judul referensi / kitab / buku / sumber:");
    if (!judul || !judul.trim()) return;
    const penulis = prompt("Nama penulis / penyusun:", "") || "-";
    const tahun = prompt("Tahun terbit:", String(new Date().getFullYear())) || "-";
    const sumber = prompt("Nama jurnal / penerbit / kitab:", "") || "";
    const meta = loadMxMeta();
    meta.manualRows.push({
      id: "mx_man_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
      judul: judul.trim(),
      penulis: penulis.trim() || "-",
      tahun: tahun.trim() || "-",
      sumber: sumber.trim()
    });
    saveMxMeta(meta);
    mxRerender();
    toast("Baris manual ditambahkan.");
  };

  window.mzPnMxEditBarisManual = function (id) {
    const meta = loadMxMeta();
    const row = meta.manualRows.find(function (r) { return r.id === id; });
    if (!row) return;
    const judul = prompt("Ubah judul referensi:", row.judul);
    if (judul === null || !judul.trim()) return;
    const penulis = prompt("Ubah penulis:", row.penulis);
    const tahun = prompt("Ubah tahun:", row.tahun);
    const sumber = prompt("Ubah jurnal / penerbit:", row.sumber || "");
    row.judul = judul.trim();
    if (penulis !== null) row.penulis = penulis.trim() || "-";
    if (tahun !== null) row.tahun = tahun.trim() || "-";
    if (sumber !== null) row.sumber = sumber.trim();
    saveMxMeta(meta);
    mxRerender();
    toast("Baris manual diperbarui.");
  };

  window.mzPnMxHapusBaris = function (id, sourceType) {
    const msg = sourceType === "manual"
      ? "Hapus baris manual ini beserta seluruh catatannya dari matriks?"
      : "Keluarkan artikel ini dari matriks? (Koleksi di menu Pustaka tetap aman & bisa dipulihkan kapan saja.)";
    if (!confirm(msg)) return;
    const meta = loadMxMeta();
    const notes = loadJson(KUNCI_MATRIKS, {});
    if (sourceType === "manual") {
      meta.manualRows = meta.manualRows.filter(function (r) { return r.id !== id; });
      delete notes[id];
      saveJson(KUNCI_MATRIKS, notes);
    } else if (meta.excludedIds.indexOf(id) === -1) {
      meta.excludedIds.push(id);
    }
    meta.selectedIds = meta.selectedIds.filter(function (x) { return x !== id; });
    saveMxMeta(meta);
    mxRerender();
    toast(sourceType === "manual" ? "Baris manual dihapus." : "Artikel dikeluarkan dari matriks.");
  };

  window.mzPnMxPulihkanPustaka = function () {
    const meta = loadMxMeta();
    meta.excludedIds = [];
    saveMxMeta(meta);
    mxRerender();
    toast("Seluruh artikel Pustaka dipulihkan ke matriks.");
  };

  window.mzPnMxTambahKolom = function () {
    const label = prompt("Nama kolom perbandingan baru (mis. Lokasi Studi, Variabel, Dalil Utama, Instrumen):");
    if (!label || !label.trim()) return;
    const key = "c_" + label.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 24) + "_" + (Date.now() % 1000);
    const meta = loadMxMeta();
    meta.customCols.push({ key: key, label: label.trim(), ph: "Isi " + label.trim().toLowerCase() + "..." });
    saveMxMeta(meta);
    mxRerender();
    toast("Kolom '" + label.trim() + "' ditambahkan.");
  };

  window.mzPnMxHapusKolom = function (key) {
    if (!confirm("Hapus kolom kustom ini dari tabel matriks?")) return;
    const meta = loadMxMeta();
    meta.customCols = meta.customCols.filter(function (c) { return c.key !== key; });
    meta.hiddenCols = meta.hiddenCols.filter(function (k) { return k !== key; });
    saveMxMeta(meta);
    mxRerender();
    toast("Kolom kustom dihapus.");
  };

  window.mzPnMxAturKolom = function () {
    const old = document.getElementById("mzPnMxColModal");
    if (old) old.remove();
    const meta = loadMxMeta();
    const allCols = getMxAllCols(meta);
    const modal = document.createElement("div");
    modal.id = "mzPnMxColModal";
    modal.className = "mz-pn-tpl-backdrop";
    modal.innerHTML =
      '<div class="mz-pn-tpl-card" style="max-width:460px;">' +
        '<div class="mz-pn-tpl-head"><div><div class="mz-pn-tpl-title">Atur Kolom Perbandingan</div>' +
        '<div class="mz-pn-tpl-sub">Centang kolom yang ingin ditampilkan pada tabel dan ekspor.</div></div>' +
        '<button type="button" class="mz-pn-tpl-close" onclick="document.getElementById(\'mzPnMxColModal\')?.remove()">✕</button></div>' +
        '<div style="display:flex;flex-direction:column;gap:8px;padding:12px 0;">' +
          allCols.map(function (c) {
            const chk = meta.hiddenCols.indexOf(c.key) === -1 ? " checked" : "";
            return '<label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;">' +
              '<input type="checkbox" class="mz-pn-mx-col-chk" value="' + esc(c.key) + '"' + chk + '> ' +
              '<span>' + esc(c.label) + (c.custom ? ' <small style="opacity:.65;">(Kustom)</small>' : '') + '</span></label>';
          }).join("") +
        '</div>' +
        '<div style="display:flex;justify-content:flex-end;gap:8px;">' +
          '<button type="button" class="mz-pn-mx-btn" onclick="document.getElementById(\'mzPnMxColModal\')?.remove()">Batal</button>' +
          '<button type="button" class="mz-pn-mx-btn is-primary" onclick="mzPnMxSimpanAturKolom()">Terapkan</button>' +
        '</div>' +
      '</div>';
    modal.addEventListener("click", function (ev) { if (ev.target === modal) modal.remove(); });
    document.body.appendChild(modal);
  };

  window.mzPnMxSimpanAturKolom = function () {
    const meta = loadMxMeta();
    const hidden = [];
    document.querySelectorAll(".mz-pn-mx-col-chk").forEach(function (chk) {
      if (!chk.checked) hidden.push(chk.value);
    });
    meta.hiddenCols = hidden;
    saveMxMeta(meta);
    document.getElementById("mzPnMxColModal")?.remove();
    mxRerender();
  };

  window.mzPnMxReset = function () {
    if (!confirm("Kosongkan seluruh catatan matriks? Artikel di menu Pustaka tidak akan terhapus.")) return;
    saveJson(KUNCI_MATRIKS, {});
    const meta = loadMxMeta();
    meta.selectedIds = [];
    meta.excludedIds = [];
    saveMxMeta(meta);
    mxRerender();
    toast("Catatan matriks direset.");
  };

  window.mzPnAnalisisPerbandinganAI = async function () {
    window.mzPnSimpanMatriks();
    const meta = loadMxMeta();
    const notes = loadJson(KUNCI_MATRIKS, {});
    const visCols = getMxVisibleCols(meta);
    const rows = getMxAllRows(meta);
    const out = document.getElementById("mzPnMxAiOut");
    const st = document.getElementById("mzPnMxStatus");
    if (rows.length < 2) { toast("Minimal butuh 2 entri untuk analisis perbandingan."); return; }
    if (st) st.textContent = "⏳ AI menyusun sintesis & perbandingan...";
    if (out) { out.style.display = "block"; out.innerHTML = "<em>Sedang menganalisis seluruh baris matriks...</em>"; }

    const summaryData = rows.slice(0, 15).map(function (r, idx) {
      const n = notes[r.id] || {};
      const fields = visCols.map(function (c) { return c.label + ": " + (n[c.key] || "-"); }).join(" | ");
      return (idx + 1) + ". " + r.judul + " (" + r.penulis + ", " + r.tahun + ") => " + fields;
    }).join("\n");

    const prompt = "Anda adalah dosen pembimbing penelitian & reviewer jurnal bereputasi. Berdasarkan matriks literatur berikut, buat analisis sintesis berbahasa Indonesia yang terstruktur dengan 5 bagian singkat dan tajam:\n" +
      "1. **Persamaan & Benang Merah Utama**\n" +
      "2. **Perbedaan Pendekatan, Teori & Metode**\n" +
      "3. **Kontradiksi / Perdebatan Temuan**\n" +
      "4. **Research Gap (Celah Penelitian Terkuat)**\n" +
      "5. **Rekomendasi Posisi & Kebaruan Penelitian Baru**\n\nDATA MATRIKS:\n" + summaryData;
    try {
      const raw = await askAi(prompt);
      if (out) {
        out.innerHTML = '<div class="mz-pn-mx-ai-head"><strong>✦ Ringkasan Sintesis &amp; Perbandingan AI</strong><button type="button" class="mz-pn-mx-btn" onclick="this.closest(\'.mz-pn-mx-ai-out\').style.display=\'none\'">Tutup</button></div>' +
          '<div class="mz-pn-mx-ai-body markdown-output">' + (window.mzRenderMd ? window.mzRenderMd(raw) : esc(raw).replace(/\n/g, "<br>")) + '</div>';
      }
      if (st) st.textContent = "✓ Analisis sintesis AI selesai.";
    } catch (e) {
      if (out) out.innerHTML = '<span style="color:#c62828;">Gagal membuat sintesis: ' + esc(e.message || e) + '</span>';
      if (st) st.textContent = "Gagal membuat sintesis AI.";
    }
  };

  window.mzPnEksporMatriks = function (kind) {
    window.mzPnSimpanMatriks();
    const meta = loadMxMeta();
    const notes = loadJson(KUNCI_MATRIKS, {});
    const visCols = getMxVisibleCols(meta);
    const rows = mxFilterAndSort(getMxAllRows(meta), notes, meta, visCols);
    if (kind === "csv") {
      const qCsv = function (s) { return '"' + String(s || "").replace(/"/g, '""').replace(/\r?\n/g, " ") + '"'; };
      const header = ["Judul", "Penulis", "Tahun", "Sumber", "Tipe"].concat(visCols.map(function (c) { return c.label; })).map(qCsv).join(",");
      const lines = rows.map(function (r) {
        const n = notes[r.id] || {};
        return [r.judul, r.penulis, r.tahun, r.sumber, r.sourceType].concat(visCols.map(function (c) { return n[c.key] || ""; })).map(qCsv).join(",");
      });
      const csv = "\uFEFF" + [header].concat(lines).join("\r\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "matriks-sintesis-literatur.csv";
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
      toast("File CSV/Excel diunduh.");
      return;
    }
    const ths = '<th style="border:1px solid #999;padding:6px;">Artikel / Sumber</th>' + visCols.map(function (c) {
      return '<th style="border:1px solid #999;padding:6px;">' + esc(c.label) + '</th>';
    }).join("");
    const tr = rows.map(function (r) {
      const n = notes[r.id] || {};
      return '<tr><td style="border:1px solid #bbb;padding:6px;"><b>' + esc(r.judul) + '</b><br>' + esc(r.penulis) + ' (' + esc(r.tahun) + ')' + (r.sumber ? '<br><i>' + esc(r.sumber) + '</i>' : '') + '</td>' +
        visCols.map(function (c) { return '<td style="border:1px solid #bbb;padding:6px;">' + esc(n[c.key] || "-").replace(/\n/g, "<br>") + '</td>'; }).join("") +
        '</tr>';
    }).join("");
    const html = '<table style="width:100%;border-collapse:collapse;font-size:9.5pt;"><thead><tr style="background:#eee;">' + ths + '</tr></thead><tbody>' + tr + '</tbody></table>';
    if (kind === "pdf") window.MZEditorTools && window.MZEditorTools.eksporCetakPDF("Matriks Sintesis & Perbandingan Literatur", html, { isHtml: true });
    else window.MZEditorTools && window.MZEditorTools.eksporWordDoc("Matriks Sintesis & Perbandingan Literatur", html);
  };

  /* ---- Pencarian Jurnal Online (CrossRef) ---- */
  const MZ_PORTAL_JURNAL = [
    { group: "🇮🇩 Indonesia & Kemenag", items: [
      { id: "garuda", name: "Garuda Kemdiktisaintek", base: "https://garuda.kemdiktisaintek.go.id/", search: "https://garuda.kemdiktisaintek.go.id/documents?q=", iframe: true },
      { id: "sinta", name: "SINTA Kemdiktisaintek", base: "https://sinta.kemdiktisaintek.go.id/", search: "https://sinta.kemdiktisaintek.go.id/journals?q=", iframe: false },
      { id: "moraref", name: "Moraref Kemenag RI", base: "https://moraref.kemenag.go.id/", search: "https://moraref.kemenag.go.id/archives/search?q=", iframe: true },
      { id: "litapdimas", name: "Litapdimas Kemenag RI", base: "https://litapdimas.kemenag.go.id/", search: "https://litapdimas.kemenag.go.id/", iframe: false },
      { id: "onesearch", name: "Indonesia OneSearch (Perpusnas)", base: "https://onesearch.id/", search: "https://onesearch.id/Search/Results?lookfor=", iframe: true },
      { id: "neliti", name: "Neliti (Repositori Nasional)", base: "https://www.neliti.com/", search: "https://www.neliti.com/id/search?q=", iframe: false },
      { id: "perpusnas", name: "e-Resources Perpusnas RI", base: "https://e-resources.perpusnas.go.id/", search: "https://e-resources.perpusnas.go.id/", iframe: false },
      { id: "rama", name: "RAMA Repository (Skripsi/Tesis)", base: "https://rama.kemdiktisaintek.go.id/", search: "https://rama.kemdiktisaintek.go.id/search?q=", iframe: false }
    ]},
    { group: "🌐 Global Terbuka & Mesin Akademik", items: [
      { id: "scholar", name: "Google Scholar", base: "https://scholar.google.com/", search: "https://scholar.google.com/scholar?q=", iframe: false },
      { id: "semantic", name: "Semantic Scholar", base: "https://www.semanticscholar.org/", search: "https://www.semanticscholar.org/search?q=", iframe: false },
      { id: "openalex", name: "OpenAlex", base: "https://openalex.org/", search: "https://openalex.org/works?page=1&filter=default.search%3A", iframe: true },
      { id: "doaj", name: "DOAJ (Open Access)", base: "https://doaj.org/", search: "https://doaj.org/search/articles?source=%7B%22query%22%3A%7B%22query_string%22%3A%7B%22query%22%3A%22", searchEnd: "%22%7D%7D%7D", iframe: true },
      { id: "crossref", name: "Crossref Metadata", base: "https://search.crossref.org/", search: "https://search.crossref.org/?q=", iframe: true },
      { id: "core", name: "CORE (Open Access)", base: "https://core.ac.uk/", search: "https://core.ac.uk/search?q=", iframe: false },
      { id: "base", name: "BASE (Bielefeld Academic)", base: "https://www.base-search.net/", search: "https://www.base-search.net/Search/Results?lookfor=", iframe: false },
      { id: "dimensions", name: "Dimensions AI", base: "https://app.dimensions.ai/", search: "https://app.dimensions.ai/discover/publication?search_text=", iframe: false },
      { id: "lens", name: "The Lens.org", base: "https://www.lens.org/", search: "https://www.lens.org/lens/search/scholar/list?q=", iframe: false },
      { id: "connected", name: "Connected Papers", base: "https://www.connectedpapers.com/", search: "https://www.connectedpapers.com/search?q=", iframe: false },
      { id: "researchrabbit", name: "ResearchRabbit", base: "https://www.researchrabbit.ai/", search: "https://www.researchrabbit.ai/", iframe: false }
    ]},
    { group: "🔬 Bidang Khusus & Preprint", items: [
      { id: "pubmed", name: "PubMed (Medis/Kesehatan)", base: "https://pubmed.ncbi.nlm.nih.gov/", search: "https://pubmed.ncbi.nlm.nih.gov/?term=", iframe: false },
      { id: "eric", name: "ERIC (Pendidikan)", base: "https://eric.ed.gov/", search: "https://eric.ed.gov/?q=", iframe: true },
      { id: "arxiv", name: "arXiv (Sains/CS/Matematika)", base: "https://arxiv.org/", search: "https://arxiv.org/search/?query=", searchEnd: "&searchtype=all", iframe: false },
      { id: "ssrn", name: "SSRN (Sosial/Hukum/Ekonomi)", base: "https://www.ssrn.com/", search: "https://papers.ssrn.com/sol3/results.cfm?txtKey_Words=", iframe: false },
      { id: "zenodo", name: "Zenodo (Open Data & Paper)", base: "https://zenodo.org/", search: "https://zenodo.org/search?q=", iframe: false }
    ]},
    { group: "📚 Dokumen, Buku & Publisher", items: [
      { id: "scribd", name: "Scribd (Dokumen & Buku)", base: "https://www.scribd.com/", search: "https://www.scribd.com/search?query=", iframe: false },
      { id: "researchgate", name: "ResearchGate", base: "https://www.researchgate.net/", search: "https://www.researchgate.net/search/publication?q=", iframe: false },
      { id: "academia", name: "Academia.edu", base: "https://www.academia.edu/", search: "https://www.academia.edu/search?q=", iframe: false },
      { id: "springer", name: "SpringerLink", base: "https://link.springer.com/", search: "https://link.springer.com/search?query=", iframe: false },
      { id: "sciencedirect", name: "ScienceDirect (Elsevier)", base: "https://www.sciencedirect.com/", search: "https://www.sciencedirect.com/search?qs=", iframe: false },
      { id: "tandf", name: "Taylor & Francis Online", base: "https://www.tandfonline.com/", search: "https://www.tandfonline.com/action/doSearch?AllField=", iframe: false },
      { id: "wiley", name: "Wiley Online Library", base: "https://onlinelibrary.wiley.com/", search: "https://onlinelibrary.wiley.com/action/doSearch?AllField=", iframe: false },
      { id: "ieee", name: "IEEE Xplore", base: "https://ieeexplore.ieee.org/", search: "https://ieeexplore.ieee.org/search/searchresult.jsp?queryText=", iframe: false }
    ]}
  ];

  function findPortalById(pid) {
    for (let i = 0; i < MZ_PORTAL_JURNAL.length; i++) {
      const f = MZ_PORTAL_JURNAL[i].items.find(function (x) { return x.id === pid; });
      if (f) return f;
    }
    return MZ_PORTAL_JURNAL[0].items[0];
  }

  function buildPortalUrl(portal, q) {
    const query = String(q || "").trim();
    if (!query) return portal.base;
    if (portal.id === "garuda") {
      const mode = (document.getElementById("mzPnGarudaMode")?.value || "").trim();
      return mode
        ? "https://garuda.kemdiktisaintek.go.id/documents?select=" + encodeURIComponent(mode) + "&q=" + encodeURIComponent(query)
        : "https://garuda.kemdiktisaintek.go.id/documents?q=" + encodeURIComponent(query);
    }
    return portal.search + encodeURIComponent(query) + (portal.searchEnd || "");
  }

  let _mzPortalLastUrl = "https://garuda.kemdiktisaintek.go.id/";
  let _mzPortalRaf = 0;

  function hasNativePortalBrowser() {
    return !!(window.AndroidLauncher && typeof window.AndroidLauncher.showEmbeddedAiForKey === "function");
  }

  let _mzPortalWatchTimer = 0;
  let _mzPortalIsShown = false;

  function stopPortalWatcher() {
    if (_mzPortalWatchTimer) { clearInterval(_mzPortalWatchTimer); _mzPortalWatchTimer = 0; }
  }

  function startPortalWatcher() {
    stopPortalWatcher();
    _mzPortalWatchTimer = setInterval(function () {
      const host = document.getElementById("mzPnPortalStage");
      const visible = !!(host && host.isConnected && host.offsetParent !== null);
      if (!visible) {
        window.mzPnHideNativePortal();
        return;
      }
      const r = host.getBoundingClientRect();
      if (r.width < 40 || r.height < 40 || r.bottom <= 0 || r.top >= (window.innerHeight || 768)) {
        window.mzPnHideNativePortal();
      }
    }, 200);
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) window.mzPnHideNativePortal();
  });
  window.addEventListener("pagehide", function () { window.mzPnHideNativePortal(); });
  document.addEventListener("click", function (ev) {
    if (!_mzPortalIsShown) return;
    const btn = ev.target && ev.target.closest ? ev.target.closest(".mz-exp-cmd, [onclick*='Kembali'], [onclick*='kembali'], .mz-nav-btn, #mzBtnHome") : null;
    if (btn && btn.id !== "mzPnCmdOnline") {
      window.mzPnHideNativePortal();
    }
  }, true);

  window.mzPnHideNativePortal = function () {
    _mzPortalIsShown = false;
    stopPortalWatcher();
    if (window.AndroidLauncher && typeof window.AndroidLauncher.hideEmbeddedAi === "function") {
      try { window.AndroidLauncher.hideEmbeddedAi(); } catch (e) {}
    }
  };

  function syncNativePortalRect(forceLoad) {
    if (!hasNativePortalBrowser()) return;
    const host = document.getElementById("mzPnPortalStage");
    if (!host || !host.isConnected) {
      window.mzPnHideNativePortal();
      return;
    }
    const r = host.getBoundingClientRect();
    if (r.width < 40 || r.height < 40 || r.bottom <= 0 || r.top >= (window.innerHeight || 768)) {
      window.mzPnHideNativePortal();
      return;
    }
    try {
      window.AndroidLauncher.showEmbeddedAiForKey(
        "portal_jurnal",
        _mzPortalLastUrl,
        r.left, r.top, r.width, r.height,
        window.innerWidth || 1024,
        window.innerHeight || 768
      );
      _mzPortalIsShown = true;
      startPortalWatcher();
      if (forceLoad && typeof window.AndroidLauncher.loadEmbeddedAiUrl === "function") {
        window.AndroidLauncher.loadEmbeddedAiUrl("portal_jurnal", _mzPortalLastUrl);
      }
    } catch (e) {}
  }

  function schedulePortalRectSync() {
    if (_mzPortalRaf || !hasNativePortalBrowser()) return;
    _mzPortalRaf = requestAnimationFrame(function () {
      _mzPortalRaf = 0;
      if (document.getElementById("mzPnPortalStage")) {
        syncNativePortalRect(false);
      }
    });
  }
  window.addEventListener("resize", schedulePortalRectSync);
  window.addEventListener("scroll", schedulePortalRectSync, true);

  window.mzPnPortalBack = function () {
    if (hasNativePortalBrowser() && typeof window.AndroidLauncher.embeddedAiGoBack === "function") {
      try { window.AndroidLauncher.embeddedAiGoBack(); } catch (e) {}
    }
  };
  window.mzPnPortalReload = function () {
    if (hasNativePortalBrowser() && typeof window.AndroidLauncher.reloadEmbeddedAi === "function") {
      try { window.AndroidLauncher.reloadEmbeddedAi(); } catch (e) {}
      return;
    }
    window.mzPnPortalLoad("reload");
  };

  window.mzPnPortalLoad = function (action) {
    const pid = document.getElementById("mzPnPortalSelect")?.value || "garuda";
    const q = (document.getElementById("mzPnOnlineQ")?.value || "").trim();
    const portal = findPortalById(pid);
    const url = buildPortalUrl(portal, q);
    _mzPortalLastUrl = url;
    const urlEl = document.getElementById("mzPnPortalUrlLbl");
    if (urlEl) urlEl.textContent = url;

    if (action === "float") {
      window.mzPnHideNativePortal();
      bukaDiBrowserMengambang(url);
      return;
    }

    const host = document.getElementById("mzPnPortalStage");
    if (!host) return;

    // MODE APK ANDROID: Tempel native WebView tepat di kotak split kanan (seperti AI Hub)!
    // Mendukung SEMUA portal termasuk Garuda/Scholar/SINTA/Scribd + download PDF langsung.
    if (hasNativePortalBrowser()) {
      host.innerHTML =
        '<div class="mz-pn-portal-dock-bg">' +
          '<div style="font-weight:700;color:var(--pk-accent);">' + esc(portal.name) + '</div>' +
          '<div style="font-size:11px;opacity:.75;">Menampilkan browser langsung di kotak ini (mendukung unduh PDF)...</div>' +
        '</div>';
      syncNativePortalRect(action !== "card");
      return;
    }

    // MODE WEB BROWSER: Hanya embed iframe jika portal mengizinkan (hindari ERR_BLOCKED_BY_RESPONSE)
    if (portal.iframe && action !== "card") {
      host.innerHTML = '<iframe class="mz-pn-portal-frame" title="' + esc(portal.name) + '" src="' + esc(url) + '" referrerpolicy="no-referrer-when-downgrade"></iframe>';
      return;
    }

    const desc = q
      ? 'Kata kunci "' + esc(q) + '" sudah disiapkan untuk ' + esc(portal.name) + '.'
      : 'Di APK Android, halaman ini langsung menempel &amp; mendukung unduh PDF di kotak ini seperti AI Hub. Di browser web, situs ini membatasi penempelan frame (<code>X-Frame-Options</code>).';

    host.innerHTML =
      '<div class="mz-pn-portal-card">' +
        '<div class="mz-pn-portal-card-title">' + esc(portal.name) + '</div>' +
        '<p class="mz-pn-portal-card-desc">' + desc + '</p>' +
        '<button type="button" class="mz-pn-act-btn is-primary" onclick="mzPnPortalLoad(\'float\')">🌐 Buka di Browser Mengambang</button>' +
      '</div>';
  };

  function renderCariOnline(bodyEl) {
    const portalOpts = MZ_PORTAL_JURNAL.map(function (g) {
      return '<optgroup label="' + esc(g.group) + '">' + g.items.map(function (it) {
        return '<option value="' + esc(it.id) + '">' + esc(it.name) + '</option>';
      }).join("") + '</optgroup>';
    }).join("");

    bodyEl.innerHTML = `
      <div class="mz-pn-online-split">
        <!-- Split Kiri: Pencarian Topik Global & Hasil -->
        <div class="mz-pn-pro-card mz-pn-online-left">
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <input id="mzPnOnlineQ" type="search" placeholder="Cari topik jurnal, judul, penulis, atau DOI..." style="flex:1;min-width:170px;" onkeydown="if(event.key==='Enter'){mzPnCariCrossRef();mzPnPortalLoad();}" oninput="mzPnPortalLoad('card')">
            <button type="button" class="is-gold" onclick="mzPnCariCrossRef()">🌐 Cari Global</button>
            <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnImporOaiOjs()" title="Impor metadata artikel dari endpoint OAI-PMH jurnal OJS kampus/pesantren">🏛 OJS</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px;font-size:11.5px;">
            <label style="display:inline-flex;align-items:center;gap:5px;">
              <span>Sumber:</span>
              <select id="mzPnOnlineSrc" style="width:auto;padding:4px 8px;border-radius:8px;font-size:11.5px;">
                <option value="all">Semua (OpenAlex + CrossRef + DOAJ)</option>
                <option value="openalex">OpenAlex (Global + Indonesia)</option>
                <option value="crossref">CrossRef (Registry DOI)</option>
                <option value="doaj">DOAJ (Open Access)</option>
              </select>
            </label>
            <label style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
              <input type="checkbox" id="mzPnOnlineIndo">
              <span>🇮🇩 Afiliasi Indonesia</span>
            </label>
            <label style="display:inline-flex;align-items:center;gap:5px;">
              <span>Mode Garuda:</span>
              <select id="mzPnGarudaMode" style="width:auto;padding:4px 8px;border-radius:8px;font-size:11.5px;" onchange="mzPnPortalLoad()">
                <option value="">Umum</option>
                <option value="title">Judul</option>
                <option value="abstract">Abstrak</option>
                <option value="author">Penulis</option>
                <option value="doi">DOI</option>
              </select>
            </label>
          </div>
          <div id="mzPnOnlineStats" style="font-size:11px;opacity:.82;margin-bottom:8px;">
            Terhubung ke <b>OpenAlex</b>, <b>CrossRef</b>, dan <b>DOAJ</b>. Pilih portal jurnal nasional maupun internasional di panel kanan.
          </div>
          <div id="mzPnOnlineResults" style="font-size:12.5px;opacity:.92;max-height:58vh;overflow-y:auto;">Masukkan kata kunci lalu tekan <b>Cari Global</b> untuk mencari jutaan artikel ilmiah dunia &amp; Indonesia.</div>
        </div>

        <!-- Split Kanan: Browser Portal Jurnal Menempel (seperti AI Hub) -->
        <div class="mz-pn-pro-card mz-pn-online-right">
          <div class="mz-pn-portal-bar">
            <label for="mzPnPortalSelect" class="mz-pn-portal-lbl">Portal Jurnal &amp; Referensi Ilmiah (32 Nasional &amp; Global)</label>
            <div class="mz-pn-portal-row">
              <select id="mzPnPortalSelect" onfocus="mzPnHideNativePortal()" onblur="setTimeout(function(){if(document.getElementById('mzPnPortalStage'))mzPnPortalLoad('card');},180)" onchange="mzPnPortalLoad()" title="Pilih situs portal jurnal yang ingin dikunjungi">${portalOpts}</select>
              <button type="button" class="mz-pn-act-btn mz-pn-sq-btn" onclick="mzPnPortalBack()" title="Kembali">←</button>
              <button type="button" class="mz-pn-act-btn mz-pn-sq-btn" onclick="mzPnPortalReload()" title="Muat ulang">↻</button>
              <button type="button" class="mz-pn-act-btn is-primary" onclick="mzPnPortalLoad()" title="Muat halaman portal di kotak kanan">Muat</button>
            </div>
          </div>
          <div id="mzPnPortalUrlLbl" class="mz-pn-portal-url">https://garuda.kemdiktisaintek.go.id/</div>
          <div id="mzPnPortalStage" class="mz-pn-portal-stage"></div>
        </div>
      </div>
    `;
    setTimeout(function () { window.mzPnPortalLoad(); }, 180);
  }

  function bukaDiBrowserMengambang(url) {
    if (!url) return;
    if (window.AndroidLauncher && typeof window.AndroidLauncher.openOwnBrowser === "function") {
      window.AndroidLauncher.openOwnBrowser(url);
      return;
    }
    window.open(url, "_blank", "noopener");
  }
  window.mzPnBukaBrowserMengambang = bukaDiBrowserMengambang;

  window.mzPnBukaScholar = function () {
    const q = (document.getElementById("mzPnOnlineQ")?.value || "").trim();
    const url = q
      ? "https://scholar.google.com/scholar?q=" + encodeURIComponent(q)
      : "https://scholar.google.com/";
    bukaDiBrowserMengambang(url);
  };

  window.mzPnBukaSemantic = function () {
    const q = (document.getElementById("mzPnOnlineQ")?.value || "").trim();
    const url = q
      ? "https://www.semanticscholar.org/search?q=" + encodeURIComponent(q)
      : "https://www.semanticscholar.org/";
    bukaDiBrowserMengambang(url);
  };

  window.mzPnBukaGaruda = function () {
    const q = (document.getElementById("mzPnOnlineQ")?.value || "").trim();
    const mode = (document.getElementById("mzPnGarudaMode")?.value || "").trim();
    if (!q) {
      bukaDiBrowserMengambang("https://garuda.kemdiktisaintek.go.id/");
      return;
    }
    const url = mode
      ? "https://garuda.kemdiktisaintek.go.id/documents?select=" + encodeURIComponent(mode) + "&q=" + encodeURIComponent(q)
      : "https://garuda.kemdiktisaintek.go.id/documents?q=" + encodeURIComponent(q);
    bukaDiBrowserMengambang(url);
  };

  function rebuildOpenAlexAbstract(inv) {
    if (!inv || typeof inv !== "object") return "";
    const words = [];
    Object.keys(inv).forEach(function (w) {
      const posList = inv[w];
      if (Array.isArray(posList)) {
        posList.forEach(function (p) { words[p] = w; });
      }
    });
    return words.filter(Boolean).join(" ").trim();
  }

  function normDoi(d) {
    return String(d || "").trim().replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, "").toLowerCase();
  }

  async function fetchOpenAlex(q, indoOnly) {
    let url = "https://api.openalex.org/works?per-page=10&search=" + encodeURIComponent(q);
    if (indoOnly) url += "&filter=authorships.institutions.country_code:ID";
    const res = await fetch(url);
    if (!res.ok) throw new Error("OpenAlex HTTP " + res.status);
    const data = await res.json();
    const total = (data.meta && typeof data.meta.count === "number") ? data.meta.count : 0;
    const hits = (data.results || []).map(function (w) {
      const srcObj = (w.primary_location && w.primary_location.source) || {};
      const oaUrl = (w.best_oa_location && (w.best_oa_location.pdf_url || w.best_oa_location.landing_page_url))
        || (w.open_access && w.open_access.oa_url)
        || (w.primary_location && w.primary_location.landing_page_url)
        || "";
      const authors = (w.authorships || []).map(function (a) { return a.author && a.author.display_name; }).filter(Boolean).join(", ");
      const bib = w.biblio || {};
      const vp = [];
      if (bib.volume) vp.push("Vol. " + bib.volume);
      if (bib.issue) vp.push("No. " + bib.issue);
      if (bib.first_page) vp.push("hlm. " + bib.first_page + (bib.last_page ? "-" + bib.last_page : ""));
      return {
        sumberApi: "OpenAlex",
        judul: stripTags(w.title || w.display_name || "Tanpa Judul"),
        penulis: authors || "Penulis",
        jurnal: srcObj.display_name || "-",
        tahun: w.publication_year || "-",
        volHal: vp.join(", "),
        doi: normDoi(w.doi),
        url: oaUrl || (w.doi ? "https://doi.org/" + normDoi(w.doi) : ""),
        abstrak: rebuildOpenAlexAbstract(w.abstract_inverted_index),
        sitasi: typeof w.cited_by_count === "number" ? w.cited_by_count : null
      };
    });
    return { source: "OpenAlex", total: total, hits: hits };
  }

  async function fetchCrossRef(q) {
    const res = await fetch("https://api.crossref.org/works?rows=10&query=" + encodeURIComponent(q));
    if (!res.ok) throw new Error("CrossRef HTTP " + res.status);
    const data = await res.json();
    const total = (data.message && typeof data.message["total-results"] === "number") ? data.message["total-results"] : 0;
    const hits = ((data.message && data.message.items) || []).map(function (m) {
      const vp = [];
      if (m.volume) vp.push("Vol. " + m.volume);
      if (m.issue) vp.push("No. " + m.issue);
      if (m.page) vp.push("hlm. " + m.page);
      const yr = (m.issued && m.issued["date-parts"] && m.issued["date-parts"][0] && m.issued["date-parts"][0][0]) || "-";
      const auth = Array.isArray(m.author) ? m.author.map(function (a) { return [a.given, a.family].filter(Boolean).join(" "); }).filter(Boolean).join(", ") : "";
      const pdfLink = Array.isArray(m.link) ? (m.link.find(function (l) { return /pdf/i.test(l["content-type"] || ""); }) || {}).URL : "";
      return {
        sumberApi: "CrossRef",
        judul: Array.isArray(m.title) ? stripTags(m.title[0]) : "Tanpa Judul",
        penulis: auth || "Penulis",
        jurnal: Array.isArray(m["container-title"]) ? m["container-title"][0] : "-",
        tahun: yr,
        volHal: vp.join(", "),
        doi: normDoi(m.DOI),
        url: pdfLink || (m.URL || (m.DOI ? "https://doi.org/" + normDoi(m.DOI) : "")),
        abstrak: stripTags(m.abstract || ""),
        sitasi: typeof m["is-referenced-by-count"] === "number" ? m["is-referenced-by-count"] : null
      };
    });
    return { source: "CrossRef", total: total, hits: hits };
  }

  async function fetchDOAJ(q) {
    const res = await fetch("https://doaj.org/api/search/articles/" + encodeURIComponent(q) + "?pageSize=10");
    if (!res.ok) throw new Error("DOAJ HTTP " + res.status);
    const data = await res.json();
    const total = typeof data.total === "number" ? data.total : 0;
    const hits = (data.results || []).map(function (r) {
      const b = r.bibjson || {};
      const j = b.journal || {};
      const ids = Array.isArray(b.identifier) ? b.identifier : [];
      const doiObj = ids.find(function (x) { return String(x.type || "").toLowerCase() === "doi"; });
      const links = Array.isArray(b.link) ? b.link : [];
      const ft = links.find(function (l) { return l.type === "fulltext"; }) || links[0] || {};
      const vp = [];
      if (j.volume) vp.push("Vol. " + j.volume);
      if (j.number) vp.push("No. " + j.number);
      if (b.start_page) vp.push("hlm. " + b.start_page + (b.end_page ? "-" + b.end_page : ""));
      return {
        sumberApi: "DOAJ",
        judul: stripTags(b.title || "Tanpa Judul"),
        penulis: Array.isArray(b.author) ? b.author.map(function (a) { return a.name; }).filter(Boolean).join(", ") : "Penulis",
        jurnal: j.title || "-",
        tahun: b.year || "-",
        volHal: vp.join(", "),
        doi: normDoi(doiObj ? doiObj.id : ""),
        url: ft.url || (doiObj ? "https://doi.org/" + normDoi(doiObj.id) : ""),
        abstrak: stripTags(b.abstract || ""),
        sitasi: null
      };
    });
    return { source: "DOAJ", total: total, hits: hits };
  }

  window.mzPnCariCrossRef = async function () {
    const q = (document.getElementById("mzPnOnlineQ")?.value || "").trim();
    const srcMode = (document.getElementById("mzPnOnlineSrc")?.value || "all");
    const indoOnly = Boolean(document.getElementById("mzPnOnlineIndo")?.checked);
    const out = document.getElementById("mzPnOnlineResults");
    const statsEl = document.getElementById("mzPnOnlineStats");
    if (!q || !out) return;
    out.innerHTML = "⏳ Mencari lintas database global &amp; Indonesia...";

    const tasks = [];
    if (srcMode === "all" || srcMode === "openalex") tasks.push(fetchOpenAlex(q, indoOnly));
    if (srcMode === "all" || srcMode === "crossref") tasks.push(fetchCrossRef(q));
    if (srcMode === "all" || srcMode === "doaj") tasks.push(fetchDOAJ(q));

    const settled = await Promise.allSettled(tasks);
    const combined = [];
    const seen = new Set();
    const summary = [];
    let failedCount = 0;

    settled.forEach(function (st) {
      if (st.status === "fulfilled") {
        const val = st.value;
        summary.push("<b>" + esc(val.source) + "</b>: " + Number(val.total || 0).toLocaleString("id-ID") + " cocok");
        val.hits.forEach(function (h) {
          const key = h.doi || h.judul.toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 64);
          if (!key || seen.has(key)) return;
          seen.add(key);
          combined.push(h);
        });
      } else {
        failedCount++;
      }
    });

    if (statsEl) {
      statsEl.innerHTML = (summary.length ? summary.join(" · ") : "Koneksi sumber gagal")
        + (failedCount ? " · <span style='opacity:.75;'>" + failedCount + " sumber tidak terjangkau</span>" : "")
        + " · Menampilkan <b>" + combined.length + "</b> hasil unik (bebas duplikat DOI).";
    }

    window.__mzPnOnlineHits = combined;
    if (!combined.length) {
      out.innerHTML = `Tidak ditemukan hasil online. Coba kata kunci lain atau tekan <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnBukaGaruda()">🦅 Cari di Garuda</button>.`;
      return;
    }

    out.innerHTML = combined.map(function (h, i) {
      const absShort = h.abstrak ? (h.abstrak.length > 220 ? h.abstrak.slice(0, 220) + "…" : h.abstrak) : "";
      return `
        <div class="mz-pn-online-card" style="padding:11px 12px;margin-bottom:9px;border-radius:12px;border:1px solid var(--mz-lux-edge,rgba(201,161,72,.28));background:var(--mz-lux-card,rgba(0,0,0,.18));">
          <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;flex-wrap:wrap;margin-bottom:3px;">
            <span style="font-size:10px;font-weight:800;letter-spacing:.06em;padding:2px 7px;border-radius:99px;border:1px solid var(--mz-lux-accent,#c9a148);color:var(--mz-lux-accent,#e0b85a);">${esc(h.sumberApi.toUpperCase())}</span>
            ${h.sitasi !== null ? `<span style="font-size:10.5px;opacity:.82;">💬 ${Number(h.sitasi).toLocaleString("id-ID")} sitasi</span>` : ""}
          </div>
          <div style="font-weight:800;font-size:13.5px;line-height:1.35;">${esc(h.judul)}</div>
          <div style="font-size:11.5px;opacity:.84;margin:3px 0;">${esc(h.penulis)} · <b>${esc(h.jurnal)}</b> (${esc(h.tahun)})${h.volHal ? " · " + esc(h.volHal) : ""}</div>
          ${absShort ? `<div style="font-size:11.5px;opacity:.78;line-height:1.45;margin:4px 0 6px;">${esc(absShort)}</div>` : ""}
          ${h.doi ? `<div style="font-size:10.5px;opacity:.75;margin-bottom:6px;">DOI: ${esc(h.doi)}</div>` : ""}
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="mz-exp-cover-edit-btn" onclick="mzPnSimpanOnlineHit(${i})">＋ Simpan ke Pustaka</button>
            ${h.url ? `<button type="button" class="mz-exp-cover-reset-btn" style="display:inline-flex;align-items:center;padding:5px 10px;font-size:11.5px;" onclick="mzPnBukaBrowserMengambang((window.__mzPnOnlineHits[${i}]||{}).url)">📄 Buka PDF / Sumber</button>` : ""}
            ${h.doi ? `<button type="button" class="mz-exp-cover-reset-btn" style="display:inline-flex;align-items:center;padding:5px 10px;font-size:11.5px;" onclick="mzPnBukaBrowserMengambang('https://garuda.kemdiktisaintek.go.id/documents?select=doi&q=' + encodeURIComponent((window.__mzPnOnlineHits[${i}]||{}).doi||''))">🦅 Cek di Garuda</button>` : ""}
            ${h.doi ? `<button type="button" class="mz-exp-cover-reset-btn" style="padding:5px 10px;font-size:11.5px;" onclick="mzPnCariSerupaS2('${esc(h.doi)}')">🔗 Paper Serupa</button>` : ""}
          </div>
        </div>
      `;
    }).join("");
  };

  window.mzPnSimpanOnlineHit = function (idx) {
    const h = (window.__mzPnOnlineHits || [])[idx];
    if (!h) return;
    const list = loadJson(KUNCI_ARTIKEL, []);
    const rawUrl = String(h.url || "");
    const directPdf = h.pdfUrl || (/\.pdf(\?|$)/i.test(rawUrl) ? rawUrl : "");
    const targetFolder = (typeof folderAktif === "string" && folderAktif && folderAktif !== "__ALL__" && folderAktif !== "Semua Artikel")
      ? folderAktif
      : "Metodologi & Umum";
    const item = {
      id: "art_gl_" + Date.now() + "_" + idx,
      judul: h.judul || "Tanpa Judul",
      penulis: h.penulis || "Penulis",
      jurnal: h.jurnal || "-",
      tahun: String(h.tahun || ""),
      vol: h.volHal || "",
      volHal: h.volHal || "",
      doi: h.doi || "",
      url: rawUrl,
      pdfUrl: directPdf,
      kategori: targetFolder,
      kataKunci: h.sumberApi || "global",
      abstrak: h.abstrak || "Diimpor dari " + (h.sumberApi || "Pencarian Global") + (rawUrl ? " (" + rawUrl + ")" : ""),
      isi: h.abstrak || ("Sumber artikel: " + (rawUrl || (h.doi ? "https://doi.org/" + h.doi : "-")) + "\n\nKlik tombol 'PDF Asli' di ruang baca bila tersedia Open Access, atau unggah PDF lokal."),
      dibuatPada: new Date().toISOString()
    };
    list.unshift(item);
    saveJson(KUNCI_ARTIKEL, list);
    if (typeof window.mzPnSyncIDB === "function") window.mzPnSyncIDB();
    if (typeof window.mzPnKirimKeHF === "function") {
      const isiGl = String(item.isi || "").trim();
      window.mzPnKirimKeHF(item, isiGl ? { "1": isiGl } : undefined);
    }
    toast("Tersimpan ke folder " + targetFolder + " (" + (h.sumberApi || "Global") + "): " + item.judul);

    // Lengkapi tautan PDF Open Access & abstrak otomatis di latar belakang lewat OpenAlex bila ada DOI
    if (item.doi && (!item.pdfUrl || !h.abstrak)) {
      fetch("https://api.openalex.org/works/https://doi.org/" + encodeURIComponent(item.doi))
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (w) {
          if (!w) return;
          const oaPdf = (w.best_oa_location && w.best_oa_location.pdf_url) ||
            (w.primary_location && w.primary_location.is_oa && w.primary_location.pdf_url) || "";
          const absText = (!h.abstrak && w.abstract_inverted_index && typeof reconstructOpenAlexAbstract === "function")
            ? reconstructOpenAlexAbstract(w.abstract_inverted_index)
            : "";
          if (!oaPdf && !absText) return;
          const cur = loadJson(KUNCI_ARTIKEL, []);
          const found = cur.find(function (a) { return a.id === item.id; });
          if (!found) return;
          if (oaPdf && !found.pdfUrl) found.pdfUrl = oaPdf;
          if (absText) { found.abstrak = absText; if (!found.isi || found.isi.indexOf("Sumber artikel:") === 0) found.isi = absText; }
          saveJson(KUNCI_ARTIKEL, cur);
          if (typeof window.mzPnSyncIDB === "function") window.mzPnSyncIDB();
          if (typeof window.mzPnKirimKeHF === "function") {
            const isiEnr = String(found.isi || "").trim();
            window.mzPnKirimKeHF(found, isiEnr ? { "1": isiEnr } : undefined);
          }
        })
        .catch(function () {});
    }
  };

  function renderBackupPanel(bodyEl) {
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const quotes = loadJson(KUNCI_KUTIPAN, []);
    const folders = loadJson(KUNCI_FOLDER, []);
    const draf = loadJson(KUNCI_DRAF, {});
    const totalWords = arts.reduce(function (s, a) {
      return s + String(a.isi || "").trim().split(/\s+/).filter(Boolean).length;
    }, 0);
    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card">
        <div class="mz-pn-stats-grid">
          <div><strong>${arts.length}</strong><span>Artikel Jurnal</span></div>
          <div><strong>${quotes.length}</strong><span>Kutipan Stabilo</span></div>
          <div><strong>${folders.length}</strong><span>Folder Manual</span></div>
          <div><strong>${totalWords.toLocaleString("id-ID")}</strong><span>Total Kata</span></div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;">
          <button type="button" class="is-gold" onclick="mzPnEksporBackupJson()">⬇ Ekspor Backup JSON</button>
          <label class="mz-exp-cover-reset-btn" style="cursor:pointer;display:inline-flex;align-items:center;padding:8px 14px;border-radius:999px;">
            ⬆ Impor Backup JSON
            <input type="file" accept=".json,application/json" style="display:none;" onchange="mzPnImporBackupJson(this)">
          </label>
          <button type="button" onclick="mzPnCekDuplikat()">🔍 Cek Duplikat</button>
          <button type="button" onclick="mzPnSyncDriveSave()">☁ Drive Pengguna</button>
          <button type="button" onclick="mzPnSyncSmzSave()">🗄 Simpan ke SMZ</button>
          <button type="button" onclick="mzPnSyncIdbNow()">⚡ Sinkron IndexedDB</button>
        </div>
        <div id="mzPnDupResults" style="margin-top:12px;"></div>
        <div id="mzPnDriveStatus" style="margin-top:8px;font-size:11.5px;color:var(--pk-accent);font-weight:700;"></div>
        <div id="mzPnIdbStatus" style="margin-top:6px;font-size:11px;opacity:.85;"></div>
        <div class="mz-pn-collab-box">
          <div style="font-weight:800;font-size:12px;color:var(--pk-accent);margin-bottom:6px;">🤝 Kolaborasi Cepat (Kirim ke Dosen / Tim via WhatsApp)</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <button type="button" onclick="mzPnBuatKodeBagikan()">📤 Salin Kode Berbagi Draf</button>
            <button type="button" onclick="mzPnImporKodeBagikan()">📥 Tempel Kode dari Tim</button>
          </div>
          <div style="margin-top:10px;padding-top:10px;border-top:1px dashed color-mix(in srgb,var(--pk-border-strong) 45%,transparent);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <div style="font-size:11.5px;"><b>👑 Status Lisensi:</b> <span id="mzPnTierLbl">PRO PREVIEW (Semua fitur terbuka)</span></div>
            <button type="button" onclick="mzPnBukaModalLisensi()">Kelola Paket / Kode Pro</button>
          </div>
        </div>
        <div style="margin-top:10px;font-size:11.5px;opacity:.8;">
          Status Draf Aktif: <b>${esc(draf.judul || "Belum diberi judul")}</b><br>
          File JSON &amp; Drive mencakup seluruh artikel, folder manual, kutipan stabilo, matriks sintesis, dan draf karya ilmiah.
        </div>
      </div>
    `;
  }

  window.mzPnEksporBackupJson = function () {
    const payload = {
      app: "Santri AI — Penelitian Mega Backup",
      version: "v90",
      exportedAt: new Date().toISOString(),
      artikel: loadJson(KUNCI_ARTIKEL, []),
      folders: loadJson(KUNCI_FOLDER, []),
      kutipan: loadJson(KUNCI_KUTIPAN, []),
      draf: loadJson(KUNCI_DRAF, {}),
      matriks: loadJson(KUNCI_MATRIKS, {})
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "backup-penelitian-santri-ai.json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    toast("Backup JSON berhasil diunduh!");
  };

  window.mzPnImporBackupJson = async function (inputEl) {
    const file = inputEl && inputEl.files && inputEl.files[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (Array.isArray(data.artikel)) saveJson(KUNCI_ARTIKEL, data.artikel);
      if (Array.isArray(data.folders)) saveJson(KUNCI_FOLDER, data.folders);
      if (Array.isArray(data.kutipan)) saveJson(KUNCI_KUTIPAN, data.kutipan);
      if (data.draf && typeof data.draf === "object") saveJson(KUNCI_DRAF, data.draf);
      if (data.matriks && typeof data.matriks === "object") saveJson(KUNCI_MATRIKS, data.matriks);
      toast("Backup JSON berhasil dipulihkan!");
      window.mzPnBukaMegaPanel("backup");
    } catch (e) {
      alert("File backup tidak valid: " + (e.message || e));
    }
  };
})();


/* =========================================================
   PENELITIAN AI SUPER HUB v91
   - Isi Otomatis Matriks Sintesis dengan AI
   - Pendeteksi & Pembersih Duplikat Artikel
   - Sinkronisasi Cloud Backup ke Google Drive
========================================================= */
(function initPenelitianV91() {
  const KUNCI_ARTIKEL = "mzai_artikel_jurnal_v1";
  const KUNCI_FOLDER = "mzai_penelitian_folders_v1";
  const KUNCI_KUTIPAN = "mzai_penelitian_kutipan_v1";
  const KUNCI_DRAF = "mzai_penelitian_draf_v1";
  const KUNCI_MATRIKS = "mzai_penelitian_matriks_v1";

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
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

  async function askAi(promptText) {
    const cfg = window.MZ_CONFIG || {};
    const workerUrl = String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").trim();
    const token = (function () { try { return ("").trim(); } catch (e) { return ""; } })();
    const activeEng = (typeof window.mzGetActiveEngine === "function") ? window.mzGetActiveEngine() : "gemini";
    const payload = {
      action: "diskusiLanjutanIlmiah",
      args: [{
        pertanyaanAwal: "", jawabanAwal: "", referensi: [], riwayat: [],
        pertanyaanDiskusi: promptText, aiConfig: { style: "ringkas", modelUtama: activeEng }
      }]
    };
    if (token) payload.token = token;
    const res = await fetch(workerUrl, {
      method: "POST", redirect: "follow",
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
    return String((r && (typeof r === "string" ? r : (r.jawaban || r.hasil || r.text || r.response))) || "").trim();
  }

  /* ---- 1. Isi Otomatis Matriks dengan AI ---- */
  window.mzPnAutoIsiMatriksAI = async function () {
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const notes = loadJson(KUNCI_MATRIKS, {});
    const st = document.getElementById("mzPnMxStatus");
    if (!arts.length) { toast("Belum ada artikel Pustaka untuk diisi AI."); return; }

    let done = 0;
    for (let i = 0; i < arts.length; i++) {
      const a = arts[i];
      const cur = notes[a.id] || {};
      if (cur.tujuan && cur.teori && cur.metode && cur.temuan && cur.kelebihan && cur.celah && cur.relevansi) continue;
      if (st) st.textContent = "⏳ AI mengisi " + (i + 1) + "/" + arts.length + ": " + String(a.judul || "").slice(0, 28) + "...";
      const teks = String(a.abstrak || a.isi || "").slice(0, 2800);
      try {
        const prompt = "Kembalikan HANYA objek JSON valid tanpa markdown dengan 7 kunci singkat (maks 1 kalimat tiap kunci, kecuali relevansi angka 1-5): " +
          "{\"tujuan\":\"...\",\"teori\":\"...\",\"metode\":\"...\",\"temuan\":\"...\",\"kelebihan\":\"...\",\"celah\":\"...\",\"relevansi\":\"4\"}.\n\n" +
          "JUDUL: " + a.judul + "\nPENULIS: " + (a.penulis || "-") + "\nTEKS:\n" + teks;
        const raw = await askAi(prompt);
        const m = raw.match(/\{[\s\S]*\}/);
        let obj = null;
        if (m) { try { obj = JSON.parse(m[0]); } catch (e) {} }
        if (obj) {
          const rv = String(obj.relevansi || "").match(/[1-5]/);
          notes[a.id] = Object.assign({}, cur, {
            tujuan: cur.tujuan || String(obj.tujuan || "").trim(),
            teori: cur.teori || String(obj.teori || "").trim(),
            metode: cur.metode || String(obj.metode || "").trim(),
            temuan: cur.temuan || String(obj.temuan || "").trim(),
            kelebihan: cur.kelebihan || String(obj.kelebihan || "").trim(),
            celah: cur.celah || String(obj.celah || "").trim(),
            relevansi: cur.relevansi || (rv ? rv[0] : "")
          });
          done++;
        }
      } catch (e) {
        if (st) st.textContent = "Terhenti pada artikel " + (i + 1) + ": " + (e.message || e);
        break;
      }
    }
    saveJson(KUNCI_MATRIKS, notes);
    if (st) st.textContent = "✓ Selesai mengisi " + done + " artikel otomatis.";
    window.mzPnBukaMegaPanel && window.mzPnBukaMegaPanel("matriks");
  };

  /* ---- 2. Pendeteksi & Pembersih Duplikat ---- */
  function normKey(s) {
    return String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  }

  window.mzPnCekDuplikat = function () {
    const out = document.getElementById("mzPnDupResults");
    if (!out) return;
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const seenTitle = {};
    const seenDoi = {};
    const dups = [];
    arts.forEach(function (a) {
      const tk = normKey(a.judul);
      const dk = normKey(a.doi);
      let reason = "";
      if (dk && seenDoi[dk]) reason = "DOI sama";
      else if (tk && seenTitle[tk]) reason = "Judul sama";
      if (reason) dups.push({ art: a, reason: reason });
      else {
        if (tk) seenTitle[tk] = a.id;
        if (dk) seenDoi[dk] = a.id;
      }
    });
    if (!dups.length) {
      out.innerHTML = `<div class="mz-pn-ok-banner">✓ Tidak ditemukan artikel duplikat. Pustaka bersih!</div>`;
      return;
    }
    out.innerHTML = `<div style="font-size:12px;font-weight:800;color:#f59e0b;margin-bottom:6px;">⚠ Ditemukan ${dups.length} potensi duplikat:</div>` +
      dups.map(function (d) {
        return `<div class="mz-pn-dup-row">
          <div><b>${esc(d.art.judul)}</b><br><small>${esc(d.reason)} · ${esc(d.art.penulis || "-")}</small></div>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnHapusDuplikat('${esc(d.art.id)}')">Hapus Salinan</button>
        </div>`;
      }).join("");
  };

  window.mzPnHapusDuplikat = function (id) {
    const _allArts = loadJson(KUNCI_ARTIKEL, []);
    const _delArt = _allArts.find(function (a) { return a.id === id; });
    saveJson(KUNCI_ARTIKEL, _allArts.filter(function (a) { return a.id !== id; }));
    if (_delArt && typeof window.mzPnHapusDariHF === "function") window.mzPnHapusDariHF(_delArt);
    toast("Salinan duplikat dihapus.");
    window.mzPnCekDuplikat();
  };

  /* ---- 3. Sinkronisasi Backup ke Google Drive ---- */
  window.mzPnSyncDriveSave = function () {
    const st = document.getElementById("mzPnDriveStatus");
    if (!window.MZEditorTools || !window.MZEditorTools.simpanJsonKeDrive) {
      if (st) st.textContent = "Fitur simpan Google Drive belum tersedia.";
      return;
    }
    const payload = {
      app: "Santri AI — Penelitian Mega Backup",
      version: "v91",
      exportedAt: new Date().toISOString(),
      artikel: loadJson(KUNCI_ARTIKEL, []),
      folders: loadJson(KUNCI_FOLDER, []),
      kutipan: loadJson(KUNCI_KUTIPAN, []),
      draf: loadJson(KUNCI_DRAF, {}),
      matriks: loadJson(KUNCI_MATRIKS, {})
    };
    if (st) st.textContent = "⏳ Mengunggah backup Penelitian ke Google Drive...";
    window.MZEditorTools.simpanJsonKeDrive("Penelitian_Kajian", "Backup_Penelitian_" + new Date().toISOString().slice(0, 10), payload, st)
      .then(function (res) {
        if (st) st.textContent = "✓ Tersimpan di Google Drive: " + ((res && res.namaFile) || "Backup_Penelitian");
      })
      .catch(function (err) {
        if (st) st.textContent = "Gagal simpan ke Drive: " + (err.message || err);
      });
  };

  window.mzPnSyncDriveLoad = function () {
    const st = document.getElementById("mzPnDriveStatus");
    if (st) st.textContent = "Backup JSON tersimpan di folder Google Drive: Maktabah_Zuhry_DB/Penelitian_Kajian. Unduh file .json tersebut dari Drive lalu gunakan tombol ⬆ Impor Backup JSON untuk memulihkan di perangkat lain.";
  };
})();


/* =========================================================
   PENELITIAN GLOBAL-GRADE SUITE v92
   1. Multi-Paper RAG Chat (Tanya AI Lintas Banyak Artikel)
   2. Impor .bib (BibTeX) & .ris (Zotero / Mendeley / Scholar)
   3. Status Baca Artikel
   4. Peta Keterkaitan Literatur & Grafik Tahun (Offline SVG)
   5. Snapshot Revisi & Ekspor Word Skripsi (4-3-3-3 cm)
========================================================= */
(function initPenelitianV92() {
  const KUNCI_ARTIKEL = "mzai_artikel_jurnal_v1";
  const KUNCI_DRAF = "mzai_penelitian_draf_v1";
  const KUNCI_SNAPS = "mzai_penelitian_draf_snaps_v1";

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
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
  function cleanMd(txt) {
    if (typeof window.mzCleanRenderAiOutput === "function") return window.mzCleanRenderAiOutput(txt);
    if (typeof renderMarkdown === "function") return renderMarkdown(txt);
    return esc(txt).replace(/\n/g, "<br>");
  }

  async function askAi(promptText) {
    const cfg = window.MZ_CONFIG || {};
    const workerUrl = String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").trim();
    const token = (function () { try { return ("").trim(); } catch (e) { return ""; } })();
    const activeEng = (typeof window.mzGetActiveEngine === "function") ? window.mzGetActiveEngine() : "gemini";
    const payload = {
      action: "diskusiLanjutanIlmiah",
      args: [{
        pertanyaanAwal: "", jawabanAwal: "", referensi: [], riwayat: [],
        pertanyaanDiskusi: promptText, aiConfig: { style: "ringkas", modelUtama: activeEng }
      }]
    };
    if (token) payload.token = token;
    const res = await fetch(workerUrl, {
      method: "POST", redirect: "follow",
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
    if (!txt) throw new Error("Respons AI kosong.");
    return String(txt).trim();
  }

  /* ---- 3. Status Baca Artikel ---- */
  window.mzPnSetStatusBaca = function (id, val) {
    const list = loadJson(KUNCI_ARTIKEL, []);
    const idx = list.findIndex(function (a) { return a.id === id; });
    if (idx !== -1) {
      list[idx].statusBaca = val;
      saveJson(KUNCI_ARTIKEL, list);
      toast("Status artikel: " + val);
      window.mzPnApplyFilterExtra && window.mzPnApplyFilterExtra();
    }
  };

  /* ---- 2. Impor .bib / .ris ---- */
  function parseBib(text) {
    const entries = [];
    const blocks = text.split(/@\w+\s*\{/).slice(1);
    blocks.forEach(function (b, i) {
      const getField = function (name) {
        const re = new RegExp(name + "\\s*=\\s*[{\"]([^}\"]+)[}\"]", "i");
        const m = b.match(re);
        return m ? m[1].replace(/\s+/g, " ").trim() : "";
      };
      const title = getField("title");
      if (!title) return;
      entries.push({
        id: "art_imp_" + Date.now() + "_" + i,
        judul: title,
        penulis: getField("author") || "Penulis",
        jurnal: getField("journal") || getField("booktitle") || "Jurnal",
        tahun: getField("year") || "",
        vol: [getField("volume") ? "Vol. " + getField("volume") : "", getField("number") ? "No. " + getField("number") : "", getField("pages") ? "hlm. " + getField("pages") : ""].filter(Boolean).join(", "),
        doi: getField("doi") || getField("url") || "",
        kategori: "Metodologi & Umum",
        kataKunci: getField("keywords") || "",
        abstrak: getField("abstract") || "",
        isi: getField("abstract") || "",
        statusBaca: "Belum Dibaca"
      });
    });
    return entries;
  }

  function parseRis(text) {
    const entries = [];
    const recs = text.split(/\nER\s*-\s*/);
    recs.forEach(function (r, i) {
      const getAll = function (tag) {
        const re = new RegExp("^" + tag + "\\s*-\\s*(.+)$", "gm");
        const arr = [];
        let m;
        while ((m = re.exec(r))) arr.push(m[1].trim());
        return arr;
      };
      const title = (getAll("TI")[0] || getAll("T1")[0] || "").trim();
      if (!title) return;
      entries.push({
        id: "art_ris_" + Date.now() + "_" + i,
        judul: title,
        penulis: getAll("AU").concat(getAll("A1")).join(", ") || "Penulis",
        jurnal: getAll("JO")[0] || getAll("JF")[0] || getAll("T2")[0] || "Jurnal",
        tahun: (getAll("PY")[0] || getAll("Y1")[0] || "").slice(0, 4),
        vol: [getAll("VL")[0] ? "Vol. " + getAll("VL")[0] : "", getAll("IS")[0] ? "No. " + getAll("IS")[0] : "", getAll("SP")[0] ? "hlm. " + getAll("SP")[0] + (getAll("EP")[0] ? "-" + getAll("EP")[0] : "") : ""].filter(Boolean).join(", "),
        doi: getAll("DO")[0] || getAll("UR")[0] || "",
        kategori: "Metodologi & Umum",
        kataKunci: getAll("KW").join(", "),
        abstrak: getAll("AB")[0] || "",
        isi: getAll("AB")[0] || "",
        statusBaca: "Belum Dibaca"
      });
    });
    return entries;
  }

  window.mzPnImporBibRis = async function (inputEl) {
    const file = inputEl && inputEl.files && inputEl.files[0];
    if (!file) return;
    const raw = await file.text();
    const added = /\.ris$/i.test(file.name) || /^TY\s*-/m.test(raw) ? parseRis(raw) : parseBib(raw);
    if (!added.length) { alert("Tidak ada entri BibTeX/RIS valid yang ditemukan."); return; }
    const list = loadJson(KUNCI_ARTIKEL, []);
    saveJson(KUNCI_ARTIKEL, added.concat(list));
    if (typeof window.mzPnKirimKeHF === "function" && window.mzPnGetUser && window.mzPnGetUser()) {
      added.slice(0, 5).forEach(function (ea) {
        const isiEa = String(ea.isi || "").trim();
        window.mzPnKirimKeHF(ea, isiEa ? { "1": isiEa } : undefined);
      });
    }
    toast("Berhasil mengimpor " + added.length + " artikel dari " + file.name + "!");
    window.mzPnBukaProPanel && window.mzPnBukaProPanel("pustaka");
  };

  /* ---- Panel v92: Multi-AI & Peta Riset ---- */
  window.mzPnBukaV92Panel = function (mode) {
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
      if (el) el.classList.toggle("is-active",
        (mode === "multi" && id === "mzPnCmdMulti") ||
        (mode === "peta" && id === "mzPnCmdPeta")
      );
    });

    if (mode === "multi") {
      if (titleEl) titleEl.textContent = "TANYA AI LINTAS BANYAK ARTIKEL (MULTI-PAPER)";
      if (statusEl) statusEl.textContent = "CENTANG BEBERAPA ARTIKEL · AI MENJAWAB DENGAN NOMOR SUMBER [1], [2], [3]";
      if (bc) bc.innerHTML = `<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Multi-AI</strong>`;
      renderMultiAiPanel(bodyEl);
    } else if (mode === "peta") {
      if (titleEl) titleEl.textContent = "PETA KETERKAITAN LITERATUR & TREN TAHUN";
      if (statusEl) statusEl.textContent = "ANALISIS KLASTER TOPIK, SEBARAN TAHUN & CELAH RISET";
      if (bc) bc.innerHTML = `<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Peta Riset</strong>`;
      renderPetaPanel(bodyEl);
    }
  };

  /* ---- 1. Multi-Paper RAG Chat ---- */
  function renderMultiAiPanel(bodyEl) {
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const checks = arts.map(function (a, i) {
      return `<label class="mz-pn-bib-check"><input type="checkbox" class="mz-pn-multi-cb" value="${esc(a.id)}" checked> <span><b>[${i + 1}] ${esc(a.judul)}</b> — <small>${esc(a.penulis || "-")} (${esc(a.tahun || "-")})</small></span></label>`;
    }).join("") || `<div style="opacity:.75;">Belum ada artikel di pustaka.</div>`;

    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card">
        <div class="mz-pn-pro-toolbar">
          <button type="button" onclick="document.querySelectorAll('.mz-pn-multi-cb').forEach(c=>c.checked=true)">Pilih Semua</button>
          <button type="button" onclick="document.querySelectorAll('.mz-pn-multi-cb').forEach(c=>c.checked=false)">Kosongkan</button>
        </div>
        <div class="mz-pn-bib-list">${checks}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
          <input id="mzPnMultiQ" type="text" placeholder="Contoh: Bandingkan metode, temuan & celah riset dari artikel-artikel yang dicentang..." style="flex:1;min-width:220px;" onkeydown="if(event.key==='Enter')mzPnJalankanMultiAI()">
          <button type="button" class="is-gold" onclick="mzPnJalankanMultiAI()">🧠 Analisis Lintas Artikel</button>
        </div>
        <div id="mzPnMultiOut" class="mz-pn-multi-out" style="margin-top:10px;">Pilih artikel lalu tulis pertanyaan untuk dibandingkan lintas sumber.</div>
      </div>
    `;
  }

  window.mzPnJalankanMultiAI = async function () {
    const q = (document.getElementById("mzPnMultiQ")?.value || "").trim();
    const out = document.getElementById("mzPnMultiOut");
    if (!q || !out) return;
    const ids = Array.from(document.querySelectorAll(".mz-pn-multi-cb:checked")).map(function (c) { return c.value; });
    const arts = loadJson(KUNCI_ARTIKEL, []).filter(function (a) { return ids.indexOf(a.id) !== -1; });
    if (!arts.length) { out.innerHTML = "Centang minimal 1 artikel terlebih dahulu."; return; }

    const ctx = arts.slice(0, 12).map(function (a, i) {
      const fullTxt = ((a.abstrak || "") + "\n\n" + (a.isi || "")).trim();
      const picked = window.mzPnSmartRagPick ? window.mzPnSmartRagPick(fullTxt, q, 1800) : fullTxt.slice(0, 1400);
      return "[" + (i + 1) + "] " + a.judul + " — " + (a.penulis || "-") + " (" + (a.tahun || "-") + ")\n" + picked;
    }).join("\n\n---\n\n");

    out.innerHTML = "⏳ Menganalisis " + arts.length + " artikel sekaligus...";
    try {
      const prompt = "ATURAN: Jawab langsung, tajam, rapi, tanpa simbol # atau *. WAJIB rujuk nomor sumber seperti [1], [2], [3] sesuai daftar artikel di bawah. Gunakan tabel Markdown bila membandingkan.\n\nDAFTAR ARTIKEL:\n" + ctx + "\n\nPERTANYAAN:\n" + q;
      const ans = await askAi(prompt);
      window.mzPnLastArtAI = ans;
      out.innerHTML = cleanMd(ans) + `<div style="margin-top:8px;"><button type="button" class="mz-exp-cover-edit-btn" onclick="mzPnSalinHasilAIKeDraf && mzPnSalinHasilAIKeDraf()">➕ Kirim ke Draf Pembahasan</button></div>`;
    } catch (e) {
      out.innerHTML = "Gagal menganalisis: " + esc(e.message || e);
    }
  };

  /* ---- 4. Peta Keterkaitan Literatur & Tren Tahun ---- */
  function renderPetaPanel(bodyEl) {
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const byYear = {};
    const byTag = {};
    arts.forEach(function (a) {
      const yr = String(a.tahun || "").match(/\d{4}/)?.[0] || "Lain";
      byYear[yr] = (byYear[yr] || 0) + 1;
      String(a.kataKunci || "").split(/[,;]+/).forEach(function (t) {
        const k = t.trim().toLowerCase();
        if (k.length < 3) return;
        byTag[k] = byTag[k] || [];
        byTag[k].push(a.judul);
      });
    });
    const years = Object.keys(byYear).sort();
    const maxY = Math.max.apply(null, years.map(function (y) { return byYear[y]; }).concat([1]));
    const bars = years.map(function (y) {
      const pct = Math.round((byYear[y] / maxY) * 100);
      return `<div class="mz-pn-yr-col"><div class="mz-pn-yr-bar" style="height:${Math.max(pct, 12)}%;"><span>${byYear[y]}</span></div><small>${esc(y)}</small></div>`;
    }).join("") || `<div style="opacity:.75;">Belum ada data tahun publikasi.</div>`;

    const tagEntries = Object.keys(byTag).sort(function (a, b) { return byTag[b].length - byTag[a].length; }).slice(0, 18);
    const tagPills = tagEntries.map(function (k) {
      return `<button type="button" class="mz-pn-topic-pill" onclick="alert(${esc(JSON.stringify("Artikel dengan topik '" + k + "':\n- " + byTag[k].join("\n- ")))})">#${esc(k)} <b>${byTag[k].length}</b></button>`;
    }).join("") || `<div style="opacity:.75;">Tambahkan kata kunci pada artikel untuk melihat klaster topik.</div>`;

    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card">
        <h4 style="margin:0 0 10px;">📈 Tren Tahun Publikasi (${arts.length} Artikel)</h4>
        <div class="mz-pn-yr-chart">${bars}</div>
        <h4 style="margin:18px 0 8px;">🕸 Klaster Kata Kunci / Keterkaitan Topik</h4>
        <div class="mz-pn-topic-cloud">${tagPills}</div>
        <div style="margin-top:8px;font-size:11px;opacity:.75;">Ketuk salah satu topik untuk melihat daftar artikel yang saling terhubung.</div>
      </div>
    `;
  }

  /* ---- 5. Snapshot Riwayat Revisi & Ekspor Word Skripsi 4-3-3-3 ---- */
  window.mzPnSimpanSnapshot = function () {
    window.mzPnSaveDraf && window.mzPnSaveDraf();
    const d = loadJson(KUNCI_DRAF, {});
    const snaps = loadJson(KUNCI_SNAPS, []);
    snaps.unshift({
      id: "sn_" + Date.now(),
      waktu: new Date().toLocaleString("id-ID"),
      judul: d.judul || "Draf Tanpa Judul",
      data: d
    });
    saveJson(KUNCI_SNAPS, snaps.slice(0, 15));
    window.mzPnRenderSnaps && window.mzPnRenderSnaps();
    toast("Snapshot revisi tersimpan!");
  };

  window.mzPnRenderSnaps = function renderSnaps() {
    const box = document.getElementById("mzPnDrafSnaps");
    if (!box) return;
    const snaps = loadJson(KUNCI_SNAPS, []);
    if (!snaps.length) { box.innerHTML = ""; return; }
    box.innerHTML = `<div style="font-size:11px;font-weight:800;margin-bottom:4px;opacity:.85;">RIWAYAT SNAPSHOT (${snaps.length}):</div>` +
      snaps.slice(0, 5).map(function (s) {
        return `<span class="mz-pn-snap-chip" onclick="mzPnPulihkanSnapshot('${esc(s.id)}')">↺ ${esc(s.waktu)}</span>`;
      }).join(" ");
  }

  window.mzPnPulihkanSnapshot = function (id) {
    const s = loadJson(KUNCI_SNAPS, []).find(function (x) { return x.id === id; });
    if (!s || !confirm("Pulihkan draf ke versi " + s.waktu + "?")) return;
    saveJson(KUNCI_DRAF, s.data);
    window.mzPnBukaProPanel && window.mzPnBukaProPanel("draf");
    toast("Draf dipulihkan ke snapshot!");
  };

  window.mzPnEksporSkripsiWord = function () {
    window.mzPnSaveDraf && window.mzPnSaveDraf();
    const d = loadJson(KUNCI_DRAF, {});
    const jdl = d.judul || "Naskah Karya Ilmiah";
    const sec = function (t, v) {
      return v ? '<h2 style="text-align:center;font-size:12pt;margin:18pt 0 8pt;">' + esc(t) + '</h2><p style="text-align:justify;line-height:1.5;text-indent:1.25cm;">' + esc(v).replace(/\n/g, "</p><p style='text-align:justify;line-height:1.5;text-indent:1.25cm;'>") + '</p>' : '';
    };
    const doc =
      '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">' +
      '<head><meta charset="utf-8"><title>' + esc(jdl) + '</title>' +
      '<style>@page Section1{size:21cm 29.7cm;margin:3cm 3cm 3cm 4cm;} div.Section1{page:Section1;} body{font-family:"Times New Roman",serif;font-size:12pt;line-height:1.5;}</style></head>' +
      '<body><div class="Section1">' +
      '<div style="text-align:center;margin:80pt 0 40pt;"><h1 style="font-size:14pt;text-transform:uppercase;">' + esc(jdl) + '</h1><p style="margin-top:24pt;">Disusun oleh:<br><b>' + esc(d.penulis || "Penyusun") + '</b></p><p style="margin-top:40pt;">Santri AI — Maktabah Zuhry</p></div>' +
      '<br clear="all" style="page-break-before:always"/>' +
      sec("BAB I PENDAHULUAN", d.s1) +
      sec("BAB II TINJAUAN PUSTAKA", d.s2) +
      sec("BAB III METODOLOGI PENELITIAN", d.s3) +
      sec("BAB IV HASIL DAN PEMBAHASAN", d.s4) +
      sec("BAB V KESIMPULAN DAN SARAN", d.s5) +
      '<br clear="all" style="page-break-before:always"/>' +
      '<h2 style="text-align:center;font-size:12pt;margin:0 0 12pt;">DAFTAR PUSTAKA</h2>' +
      (d.s6 ? d.s6.split(/\n+/).filter(Boolean).map(function (l) {
        return '<p style="padding-left:1.25cm;text-indent:-1.25cm;line-height:1.5;margin:0 0 8pt;">' + esc(l) + '</p>';
      }).join("") : "<p>-</p>") +
      '</div></body></html>';

    const blob = new Blob(["\ufeff", doc], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = (jdl.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 50) || "naskah-skripsi") + "-4333.doc";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    toast("File Word standar 4-3-3-3 cm diunduh!");
  };
})();


/* =========================================================
   PENELITIAN ULTIMATE ENGINE v93
   1. IndexedDB Otomatis (kapasitas ratusan MB)
   2. Smart Paragraph RAG Scoring untuk Multi-AI
   3. Cek Sitasi Global & Status Retraction DOI (CrossRef)
   4. Simpan ke Drive Pengguna & Arsip Pengembang SMZ
========================================================= */
(function initPenelitianV93() {
  const KUNCI_ARTIKEL = "mzai_artikel_jurnal_v1";
  const KUNCI_FOLDER = "mzai_penelitian_folders_v1";
  const KUNCI_KUTIPAN = "mzai_penelitian_kutipan_v1";
  const KUNCI_DRAF = "mzai_penelitian_draf_v1";
  const KUNCI_MATRIKS = "mzai_penelitian_matriks_v1";

  const DB_NAME = "MaktabahZuhry_Penelitian_IDB";
  const STORE_NAME = "datasets";
  const DB_VER = 1;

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
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* ---- 1. IndexedDB Mirror Engine ---- */
  function openIdb() {
    return new Promise(function (resolve, reject) {
      if (!window.indexedDB) { reject(new Error("IndexedDB tidak didukung")); return; }
      const req = indexedDB.open(DB_NAME, DB_VER);
      req.onupgradeneeded = function () {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error || new Error("Gagal membuka IndexedDB")); };
    });
  }

  async function idbPut(key, val) {
    const db = await openIdb();
    return new Promise(function (resolve, reject) {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put(val, key);
      tx.oncomplete = function () { db.close(); resolve(true); };
      tx.onerror = function () { db.close(); reject(tx.error); };
    });
  }

  async function idbGet(key) {
    const db = await openIdb();
    return new Promise(function (resolve, reject) {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = function () { db.close(); resolve(req.result); };
      req.onerror = function () { db.close(); reject(req.error); };
    });
  }

  window.mzPnSyncIdbNow = async function () {
    const st = document.getElementById("mzPnIdbStatus");
    try {
      const arts = loadJson(KUNCI_ARTIKEL, []);
      const bundle = {
        syncedAt: new Date().toISOString(),
        artikel: arts,
        folders: loadJson(KUNCI_FOLDER, []),
        kutipan: loadJson(KUNCI_KUTIPAN, []),
        draf: loadJson(KUNCI_DRAF, {}),
        matriks: loadJson(KUNCI_MATRIKS, {})
      };
      await idbPut("research_bundle_v93", bundle);
      const kb = (JSON.stringify(bundle).length / 1024).toFixed(1);
      let quotaTxt = "";
      if (navigator.storage && navigator.storage.estimate) {
        const est = await navigator.storage.estimate();
        const usedMb = ((est.usage || 0) / (1024 * 1024)).toFixed(1);
        const maxMb = ((est.quota || 0) / (1024 * 1024)).toFixed(0);
        quotaTxt = " · Kuota perangkat: " + usedMb + " MB / " + maxMb + " MB";
      }
      if (st) st.textContent = "⚡ IndexedDB aktif (" + arts.length + " artikel, " + kb + " KB tersimpan aman" + quotaTxt + ").";
      toast("Data Penelitian disinkronkan ke IndexedDB!");
    } catch (e) {
      if (st) st.textContent = "IndexedDB info: " + (e.message || e);
    }
  };

  // Auto-hydrate dari IndexedDB bila localStorage kosong (misal setelah pindah/bersihkan cache ringan)
  (async function autoHydrateFromIdb() {
    try {
      const existing = loadJson(KUNCI_ARTIKEL, null);
      if (Array.isArray(existing) && existing.length) {
        // Backup diam-diam ke IndexedDB
        await idbPut("research_bundle_v93", {
          syncedAt: new Date().toISOString(),
          artikel: existing,
          folders: loadJson(KUNCI_FOLDER, []),
          kutipan: loadJson(KUNCI_KUTIPAN, []),
          draf: loadJson(KUNCI_DRAF, {}),
          matriks: loadJson(KUNCI_MATRIKS, {})
        });
        return;
      }
      const saved = await idbGet("research_bundle_v93");
      if (saved && Array.isArray(saved.artikel) && saved.artikel.length) {
        saveJson(KUNCI_ARTIKEL, saved.artikel);
        if (Array.isArray(saved.folders)) saveJson(KUNCI_FOLDER, saved.folders);
        if (Array.isArray(saved.kutipan)) saveJson(KUNCI_KUTIPAN, saved.kutipan);
        if (saved.draf) saveJson(KUNCI_DRAF, saved.draf);
        if (saved.matriks) saveJson(KUNCI_MATRIKS, saved.matriks);
      }
    } catch (e) {}
  })();

  /* ---- 2. Smart Relevance-Scored Paragraph RAG ---- */
  window.mzPnSmartRagPick = function (fullText, query, maxChars) {
    const txt = String(fullText || "").trim();
    const limit = Number(maxChars) || 1800;
    if (txt.length <= limit) return txt;
    const kw = String(query || "").toLowerCase().split(/\W+/).filter(function (w) { return w.length >= 3; });
    const paras = txt.split(/\n{2,}|(?<=[.!?])\s{2,}/).map(function (p) { return p.trim(); }).filter(Boolean);
    if (!kw.length || paras.length <= 2) return txt.slice(0, limit);
    const scored = paras.map(function (p, idx) {
      const low = p.toLowerCase();
      let score = idx === 0 ? 2 : 0; // beri bobot pembuka/abstrak
      kw.forEach(function (k) {
        if (low.indexOf(k) !== -1) score += 3;
      });
      return { p: p, idx: idx, score: score };
    });
    scored.sort(function (a, b) { return b.score - a.score || a.idx - b.idx; });
    const picked = [];
    let total = 0;
    for (let i = 0; i < scored.length; i++) {
      if (total + scored[i].p.length > limit && picked.length > 0) continue;
      picked.push(scored[i]);
      total += scored[i].p.length;
      if (total >= limit) break;
    }
    picked.sort(function (a, b) { return a.idx - b.idx; });
    return picked.map(function (x) { return x.p; }).join("\n...\n");
  };

  /* ---- 3. Cek Jumlah Sitasi & Retraction DOI (CrossRef) ---- */
  window.mzPnCekValiditasDoi = async function (rawDoi) {
    const out = document.getElementById("mzPnDoiCheckOut");
    if (!out) return;
    const doi = String(rawDoi || "").replace(/^https?:\/\/(dx\.)?doi\.org\//i, "").trim();
    if (!doi) return;
    out.style.display = "block";
    out.innerHTML = "⏳ Memeriksa status publikasi &amp; sitasi di CrossRef...";
    try {
      const res = await fetch("https://api.crossref.org/works/" + encodeURIComponent(doi));
      if (!res.ok) throw new Error("HTTP " + res.status);
      const m = (await res.json()).message || {};
      const cites = Number(m["is-referenced-by-count"] || 0);
      const updates = Array.isArray(m["update-to"]) ? m["update-to"] : [];
      const retracted = updates.some(function (u) { return /retract/i.test(String(u.type || u.label || "")); });
      const statusHtml = retracted
        ? `<span style="color:#ef4444;font-weight:800;">⚠ PERINGATAN: Terindikasi RETRACTED (ditarik)!</span>`
        : `<span style="color:#16a34a;font-weight:800;">✓ Valid · Tidak ada catatan retraksi</span>`;
      out.innerHTML = `${statusHtml}<br>Sitasi global (CrossRef): <b>${cites.toLocaleString("id-ID")} kali</b>` +
        (m.publisher ? ` · Penerbit: <b>${esc(m.publisher)}</b>` : "");
    } catch (e) {
      out.innerHTML = "Gagal memeriksa DOI: " + esc(e.message || e);
    }
  };

  /* ---- 4. Simpan ke Kanal Pengembang SMZ (brankaz-mz / Folder SMZ Drive) ---- */
  window.mzPnSyncSmzSave = function () {
    const st = document.getElementById("mzPnDriveStatus");
    const payload = {
      app: "Santri AI — SMZ Penelitian Hub",
      version: "v93",
      exportedAt: new Date().toISOString(),
      artikel: loadJson(KUNCI_ARTIKEL, []),
      folders: loadJson(KUNCI_FOLDER, []),
      kutipan: loadJson(KUNCI_KUTIPAN, []),
      draf: loadJson(KUNCI_DRAF, {}),
      matriks: loadJson(KUNCI_MATRIKS, {})
    };
    if (!window.MZEditorTools || !window.MZEditorTools.simpanJsonKeDrive) {
      if (st) st.textContent = "Koneksi penyimpanan Drive/SMZ belum tersedia.";
      return;
    }
    if (st) st.textContent = "⏳ Mengarsipkan snapshot ke folder SMZ (Maktabah_Zuhry_DB/SMZ_Penelitian)...";
    window.MZEditorTools.simpanJsonKeDrive("SMZ_Penelitian", "SMZ_Penelitian_" + new Date().toISOString().slice(0, 10), payload, st)
      .then(function (res) {
        if (st) st.textContent = "✓ Arsip SMZ tersimpan: " + ((res && res.namaFile) || "SMZ_Penelitian") + " (siap disinkronkan pengembang).";
      })
      .catch(function (err) {
        if (st) st.textContent = "Gagal menyimpan ke SMZ: " + (err.message || err);
      });
  };
})();


/* =========================================================
   PENELITIAN v94 — PDF ASLI (IDB BLOB), AUDIT BUKTI AI,
   KOLABORASI TIM KODE SHARING & SIAP MONETISASI PRO
========================================================= */
(function initPenelitianV94() {
  const KUNCI_ARTIKEL = "mzai_artikel_jurnal_v1";
  const KUNCI_DRAF = "mzai_penelitian_draf_v1";
  const KUNCI_TIER = "mzai_user_tier_v1";

  const PDF_DB = "MaktabahZuhry_PDF_Blobs";
  const PDF_STORE = "pdfs";

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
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
  function cleanMd(txt) {
    if (typeof window.mzCleanRenderAiOutput === "function") return window.mzCleanRenderAiOutput(txt);
    if (typeof renderMarkdown === "function") return renderMarkdown(txt);
    return esc(txt).replace(/\n/g, "<br>");
  }

  /* ---- 1. PDF Asli di IndexedDB (Blob) ---- */
  function openPdfDb() {
    return new Promise(function (resolve, reject) {
      if (!window.indexedDB) { reject(new Error("IndexedDB tidak didukung")); return; }
      const req = indexedDB.open(PDF_DB, 1);
      req.onupgradeneeded = function () {
        if (!req.result.objectStoreNames.contains(PDF_STORE)) req.result.createObjectStore(PDF_STORE);
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
  }

  window.mzPnLampirkanPdfAsli = async function (artId, inputEl) {
    const file = inputEl && inputEl.files && inputEl.files[0];
    if (!file || !artId) return;
    try {
      const db = await openPdfDb();
      await new Promise(function (resolve, reject) {
        const tx = db.transaction(PDF_STORE, "readwrite");
        tx.objectStore(PDF_STORE).put({ blob: file, name: file.name, size: file.size, savedAt: Date.now() }, artId);
        tx.oncomplete = function () { db.close(); resolve(true); };
        tx.onerror = function () { db.close(); reject(tx.error); };
      });
      toast("PDF asli dilampirkan ke artikel (" + (file.size / 1024).toFixed(0) + " KB)!");
    } catch (e) {
      alert("Gagal melampirkan PDF: " + (e.message || e));
    }
  };

  window.mzPnBukaPdfAsli = async function (artId) {
    if (!artId) return;
    try {
      const db = await openPdfDb();
      const rec = await new Promise(function (resolve, reject) {
        const tx = db.transaction(PDF_STORE, "readonly");
        const r = tx.objectStore(PDF_STORE).get(artId);
        r.onsuccess = function () { db.close(); resolve(r.result); };
        r.onerror = function () { db.close(); reject(r.error); };
      });
      if (!rec || !rec.blob) {
        alert("Belum ada PDF asli yang dilampirkan pada artikel ini. Tekan tombol 📎 Lampirkan PDF terlebih dahulu.");
        return;
      }
      const objUrl = URL.createObjectURL(rec.blob);
      const old = document.getElementById("mzInAppRawPdfViewer");
      if (old) old.remove();
      const ov = document.createElement("div");
      ov.id = "mzInAppRawPdfViewer";
      ov.style.cssText = "position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;background:#101715;color:#f5f1e6;";
      ov.innerHTML =
        '<div style="display:flex;align-items:center;gap:8px;padding:10px 12px;padding-top:max(10px,env(safe-area-inset-top));background:#172420;border-bottom:1.5px solid rgba(201,161,72,0.55);">' +
          '<button type="button" id="mzRawPdfBack" style="padding:8px 14px;border-radius:999px;border:1px solid #c9a148;background:#233731;color:#f7f2e4;font-weight:800;font-size:12px;cursor:pointer;">← Kembali</button>' +
          '<div style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700;font-size:13px;color:#e8c97a;">' + esc(rec.name || "Dokumen PDF") + '</div>' +
          '<a href="' + objUrl + '" download="' + esc(rec.name || "artikel.pdf") + '" style="padding:8px 12px;border-radius:999px;border:1px solid #c9a148;background:linear-gradient(135deg,#c9a148,#9c7322);color:#111;font-weight:800;font-size:11.5px;text-decoration:none;">⬇ Unduh</a>' +
        '</div>' +
        '<iframe src="' + objUrl + '" style="flex:1;width:100%;border:0;background:#fff;" title="PDF Asli"></iframe>';
      document.body.appendChild(ov);
      ov.querySelector("#mzRawPdfBack").onclick = function () {
        URL.revokeObjectURL(objUrl);
        ov.remove();
      };
    } catch (e) {
      alert("Gagal membuka PDF: " + (e.message || e));
    }
  };

  /* ---- 2. Audit Ilmiah AI (Alternatif Scite / Evidence Check) ---- */
  window.mzPnAuditIlmiahAI = async function (artId) {
    const box = document.getElementById("mzPnAuditBox");
    if (!box) return;
    const art = loadJson(KUNCI_ARTIKEL, []).find(function (a) { return a.id === artId; });
    if (!art) return;
    box.style.display = "block";
    box.innerHTML = "⏳ AI sedang mengaudit kekuatan bukti &amp; konteks sitasi...";
    const cfg = window.MZ_CONFIG || {};
    const workerUrl = String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").trim();
    const token = (function () { try { return ("").trim(); } catch (e) { return ""; } })();
    const prompt = "ATURAN: Jawab singkat, tajam, tanpa simbol # atau *.\n" +
      "Lakukan AUDIT ILMIAH terhadap artikel berikut dalam 4 poin:\n" +
      "1. Kekuatan Bukti & Metodologi (Kuat / Sedang / Terbatas + alasan)\n" +
      "2. Posisi Kajian (Mendukung arus utama / Alternatif / Mengkritisi)\n" +
      "3. Potensi Bias / Keterbatasan\n" +
      "4. 1 Kalimat Siap Kutip untuk Bab II / IV\n\n" +
      "JUDUL: " + art.judul + "\nPENULIS: " + (art.penulis || "-") + " (" + (art.tahun || "-") + ")\n" +
      "TEKS: " + String(art.abstrak || art.isi || "").slice(0, 3200);
    try {
      const activeEng = (typeof window.mzGetActiveEngine === "function") ? window.mzGetActiveEngine() : "gemini";
      const payload = {
        action: "diskusiLanjutanIlmiah",
        args: [{ pertanyaanAwal: "", jawabanAwal: "", referensi: [], riwayat: [], pertanyaanDiskusi: prompt, aiConfig: { style: "ringkas", modelUtama: activeEng } }]
      };
      if (token) payload.token = token;
      const res = await fetch(workerUrl, { method: "POST", redirect: "follow", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
      const data = await res.json().catch(function () { return null; });
      if (!res.ok || !data || data.ok === false) {
        throw new Error((data && data.error) || ("HTTP " + res.status));
      }
      const r = ("result" in data) ? data.result : data;
      if (r && typeof r === "object" && r.berhasil === false) {
        throw new Error(r.error || r.jawaban || "Server AI gagal merespons.");
      }
      const txt = String((r && (typeof r === "string" ? r : (r.jawaban || r.hasil || r.text || r.response))) || "").trim();
      if (!txt) throw new Error("Respons AI kosong.");
      box.innerHTML = `<div style="font-size:10px;font-weight:900;letter-spacing:.08em;color:var(--pk-accent);margin-bottom:4px;">🔬 HASIL AUDIT BUKTI ILMIAH</div>` + cleanMd(txt);
    } catch (e) {
      box.innerHTML = "Gagal mengaudit artikel: " + esc(e.message || e);
    }
  };

  /* ---- 3. Kolaborasi Cepat via Kode Berbagi (WhatsApp / Telegram) ---- */
  window.mzPnBuatKodeBagikan = function () {
    const draf = loadJson(KUNCI_DRAF, null);
    if (!draf || (!draf.judul && !draf.s1 && !draf.s4)) {
      toast("Isi draf karya terlebih dahulu sebelum dibagikan.");
      return;
    }
    const packet = { v: "MZ-SHARE-1", at: new Date().toISOString(), draf: draf };
    const code = "MZ1:" + btoa(unescape(encodeURIComponent(JSON.stringify(packet))));
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(function () {
        toast("Kode berbagi disalin! Tempel ke WhatsApp/Telegram untuk dikirim ke tim/dosen.");
      });
    } else {
      prompt("Salin kode berbagi ini:", code);
    }
  };

  window.mzPnImporKodeBagikan = function () {
    const raw = (prompt("Tempel kode berbagi MZ1:... dari tim/dosen:") || "").trim();
    if (!raw) return;
    try {
      const b64 = raw.replace(/^MZ1:/, "");
      const obj = JSON.parse(decodeURIComponent(escape(atob(b64))));
      if (!obj || !obj.draf) throw new Error("Format tidak dikenali.");
      if (!confirm("Timpa draf lokal dengan draf kiriman: \"" + (obj.draf.judul || "Tanpa Judul") + "\"?")) return;
      saveJson(KUNCI_DRAF, obj.draf);
      toast("Draf kiriman tim berhasil dimuat!");
      window.mzPnBukaProPanel && window.mzPnBukaProPanel("draf");
    } catch (e) {
      alert("Kode berbagi tidak valid: " + (e.message || e));
    }
  };

  /* ---- 4. Kerangka Siap Monetisasi (Gratis vs Pro) ---- */
  window.MZ_TIER = {
    get: function () { return loadJson(KUNCI_TIER, { plan: "pro_preview", code: "", updatedAt: "" }); },
    isPro: function () {
      const t = this.get();
      return t.plan === "pro" || t.plan === "pro_preview";
    },
    set: function (plan, code) {
      saveJson(KUNCI_TIER, { plan: plan, code: code || "", updatedAt: new Date().toISOString() });
    }
  };

  window.mzPnBukaModalLisensi = function () {
    const cur = window.MZ_TIER.get();
    const old = document.getElementById("mzPnTierModal");
    if (old) old.remove();
    const m = document.createElement("div");
    m.id = "mzPnTierModal";
    m.className = "mz-pn-modal-backdrop";
    m.innerHTML = `
      <div class="mz-pn-modal-card" style="max-width:440px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <strong style="font-size:15px;color:var(--pk-accent);">👑 Paket Santri AI Penelitian</strong>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="document.getElementById('mzPnTierModal').remove()">✕</button>
        </div>
        <div style="font-size:12px;line-height:1.55;margin-bottom:12px;">
          <b>Status Saat Ini:</b> ${esc(cur.plan === "pro" ? "PRO AKTIF" : (cur.plan === "free" ? "GRATIS" : "PRO PREVIEW (Uji Coba Pengembang)"))}
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;">
            <div style="padding:10px;border-radius:10px;border:1px solid var(--pk-border-strong);background:var(--pk-surface-1);">
              <b>GRATIS</b><br><small>• Pustaka &amp; PDF Asli<br>• DOI Auto-Fill &amp; BibTeX<br>• Kutipan Stabilo<br>• Backup JSON &amp; Drive</small>
            </div>
            <div style="padding:10px;border-radius:10px;border:1.5px solid #c9a148;background:rgba(201,161,72,0.12);">
              <b>PRO (Langganan)</b><br><small>• Multi-AI Lintas 12 Artikel<br>• Audit Bukti Ilmiah AI<br>• Matriks Sintesis AI<br>• Ekspor Skripsi 4-3-3-3</small>
            </div>
          </div>
        </div>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;margin-bottom:10px;">
          Masukkan Kode Aktivasi Pro (nanti dihubungkan ke server brankaz-mz / Midtrans)
          <input id="mzPnLicCode" placeholder="Contoh: SANTRI-PRO-2027" value="${esc(cur.code || "")}" style="padding:8px 10px;border-radius:8px;border:1px solid var(--pk-border-strong);background:var(--pk-surface-1);color:var(--pk-text);">
        </label>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="mz-exp-cover-edit-btn" style="flex:1;" onclick="mzPnAktifkanLisensi()">Aktifkan Kode Pro</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="window.MZ_TIER.set('free','');document.getElementById('mzPnTierModal').remove();toast('Mode uji beralih ke GRATIS');">Uji Mode Gratis</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="window.MZ_TIER.set('pro_preview','');document.getElementById('mzPnTierModal').remove();toast('Kembali ke PRO PREVIEW');">Pro Preview</button>
        </div>
      </div>
    `;
    m.addEventListener("click", function (ev) { if (ev.target === m) m.remove(); });
    document.body.appendChild(m);
  };

  window.mzPnAktifkanLisensi = function () {
    const code = (document.getElementById("mzPnLicCode")?.value || "").trim().toUpperCase();
    if (code.startsWith("SANTRI-PRO-") && code.length >= 13) {
      window.MZ_TIER.set("pro", code);
      const modal = document.getElementById("mzPnTierModal");
      if (modal) modal.remove();
      toast("Lisensi PRO aktif (" + code + ")!");
    } else {
      alert("Format contoh kode demo: SANTRI-PRO-2027 (nanti bisa diganti verifikasi server brankaz-mz).");
    }
  };
})();


