/* =========================================================
   MODUL 05: ARSIP EXPLORER 3-SPLIT (v182)
   - Fullscreen 3-panel ala Windows Explorer / Maktabah
   - Folder bercabang, Sort, Pin/Favorit, Upload PDF, Konversi
   - Cari Web Online (PISS-KTB, NU Online, dll.) + Tulis Ulang AI
   - Ringkas AI, Backup/Restore JSON
   - Sinkron Bersama Hugging Face Dataset (arsip/)
   - Terhubung ke Bahtsul Masail (hemat kuota), Ibarat & Penelitian
========================================================= */
window.MZAI_MODULES = window.MZAI_MODULES || {};

(function () {
  const KUNCI_FOLDERS = "mzai_arsip_folders_v1";
  const KUNCI_ITEMS = "mzai_arsip_lokal_v1";

  const DEFAULT_FOLDERS = [
    { id: "f_riil", name: "Musyawarah Riil", parentId: null, builtIn: true },
    { id: "f_ai", name: "Musyawarah Antar AI", parentId: null, builtIn: true },
    { id: "f_diskusi", name: "Diskusi Keilmuan", parentId: null, builtIn: true },
    { id: "f_nasihat", name: "Nasihat Spiritual", parentId: null, builtIn: true }
  ];

  let activeFolderId = "__all__";
  let activeItemId = null;
  let searchQuery = "";
  let sortMode = "fav"; // fav | newest | oldest | az | za
  let editMode = false;
  let ocrOpen = false;
  let webOpen = false;
  let expandedFolders = new Set(["f_riil", "f_ai", "f_diskusi", "f_nasihat"]);
  let hfCache = []; // arsip bersama dari Hugging Face Dataset
  let remoteCache = []; // hasil dari Google Drive

  function getWorkerBase() {
    try {
      const cfg = window.MZ_APP_CONFIG || {};
      return String(cfg.workerUrl || localStorage.getItem("mz_worker_url") || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").replace(/\/+$/, "");
    } catch (_) {
      return "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev";
    }
  }

  function esc(s) {
    return typeof window.escapeHTML === "function"
      ? window.escapeHTML(String(s == null ? "" : s))
      : String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
  }

  function setStatus(msg) {
    const st = document.getElementById("statusArsip");
    if (st) st.textContent = msg;
  }

  function loadFolders() {
    let arr = [];
    try { arr = JSON.parse(localStorage.getItem(KUNCI_FOLDERS) || "[]"); } catch (_) {}
    if (!Array.isArray(arr) || !arr.length) {
      arr = DEFAULT_FOLDERS.map(f => Object.assign({}, f));
      saveFolders(arr);
    }
    return arr;
  }
  function saveFolders(arr) {
    try { localStorage.setItem(KUNCI_FOLDERS, JSON.stringify(arr)); } catch (_) {}
  }

  function loadItems() {
    let arr = [];
    try { arr = JSON.parse(localStorage.getItem(KUNCI_ITEMS) || "[]"); } catch (_) {}
    if (!Array.isArray(arr)) arr = [];
    let changed = false;
    const catMap = {
      "musyawarah riil": "f_riil",
      "musyawarah antar ai": "f_ai",
      "diskusi keilmuan": "f_diskusi",
      "nasihat spiritual": "f_nasihat"
    };
    arr.forEach(it => {
      if (!it.id) { it.id = "ars_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6); changed = true; }
      if (!it.folderId) {
        it.folderId = catMap[String(it.kategori || "").toLowerCase().trim()] || "f_riil";
        changed = true;
      }
      if (!it.ts) { it.ts = Date.now(); changed = true; }
    });
    if (changed) saveItems(arr);
    return arr;
  }
  function saveItems(arr) {
    try { localStorage.setItem(KUNCI_ITEMS, JSON.stringify(arr)); } catch (_) {}
  }

  function getDescendantIds(folders, rootId) {
    const out = new Set([rootId]);
    let added = true;
    while (added) {
      added = false;
      folders.forEach(f => {
        if (f.parentId && out.has(f.parentId) && !out.has(f.id)) {
          out.add(f.id); added = true;
        }
      });
    }
    return out;
  }

  function getFolderPathLabel(folders, fid) {
    if (fid === "__all__") return "Semua Arsip";
    const chain = [];
    let cur = folders.find(f => f.id === fid);
    let g = 0;
    while (cur && g++ < 20) {
      chain.unshift(cur.name);
      cur = cur.parentId ? folders.find(f => f.id === cur.parentId) : null;
    }
    return chain.join(" / ") || "Musyawarah Riil";
  }

  function allCombinedItems() {
    const local = loadItems().map(it => Object.assign({ _source: "lokal" }, it));
    const localIds = new Set(local.map(x => x.id));
    const hfOnly = hfCache.filter(x => x && !localIds.has(x.id)).map(it => Object.assign({ _source: "hf" }, it));
    return local.concat(hfOnly, remoteCache);
  }

  function sortItems(arr) {
    const copy = arr.slice();
    copy.sort((a, b) => {
      if (sortMode === "fav") {
        const fa = a.fav ? 1 : 0, fb = b.fav ? 1 : 0;
        if (fb !== fa) return fb - fa;
        return (Number(b.ts) || 0) - (Number(a.ts) || 0);
      }
      if (sortMode === "newest") return (Number(b.ts) || 0) - (Number(a.ts) || 0);
      if (sortMode === "oldest") return (Number(a.ts) || 0) - (Number(b.ts) || 0);
      if (sortMode === "az") return String(a.judul || "").localeCompare(String(b.judul || ""), "id");
      if (sortMode === "za") return String(b.judul || "").localeCompare(String(a.judul || ""), "id");
      return 0;
    });
    return copy;
  }

  function renderTreeNodes(folders, items, parentId, depth) {
    const children = folders.filter(f => (f.parentId || null) === (parentId || null));
    if (!children.length) return "";
    return children.map(f => {
      const hasSub = folders.some(x => x.parentId === f.id);
      const isExp = expandedFolders.has(f.id);
      const isAct = activeFolderId === f.id;
      const desc = getDescendantIds(folders, f.id);
      const count = items.filter(it => desc.has(it.folderId)).length;
      const pad = 10 + depth * 14;
      const caret = hasSub
        ? `<button type="button" class="mz-ars-caret" onclick="event.stopPropagation();mzArsToggleExpand('${esc(f.id)}')" title="Buka/Tutup">${isExp ? "▾" : "▸"}</button>`
        : `<span class="mz-ars-caret is-empty">•</span>`;
      const row = `
        <div class="mz-ars-tree-row${isAct ? " is-active" : ""}" style="padding-left:${pad}px;" onclick="mzArsSelectFolder('${esc(f.id)}')">
          ${caret}
          <span class="mz-ars-tree-ico">${isAct ? "📂" : "📁"}</span>
          <span class="mz-ars-tree-name" title="${esc(f.name)}">${esc(f.name)}</span>
          <span class="mz-ars-tree-cnt">${count}</span>
        </div>
      `;
      return row + (hasSub && isExp ? renderTreeNodes(folders, items, f.id, depth + 1) : "");
    }).join("");
  }

  async function askWorkerAI(promptText) {
    const r = await fetch(getWorkerBase() + "/api/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "tanyaAI", args: [{ prompt: promptText }] })
    });
    const d = await r.json().catch(() => ({}));
    const txt = (d && d.result && (d.result.text || d.result.jawaban)) || d.text || d.jawaban || "";
    if (!txt) throw new Error(d.error || "Respons AI kosong.");
    return txt;
  }

  function renderArsipExplorer() {
    const root = document.getElementById("mzArsExplorerRoot");
    if (!root) return;
    const folders = loadFolders();
    const items = allCombinedItems();
    const q = searchQuery.toLowerCase().trim();

    const ocrSel = document.getElementById("ocrKategoriArsip");
    if (ocrSel) {
      const prev = ocrSel.value;
      ocrSel.innerHTML = folders.map(f => `<option value="${esc(f.id)}">${esc(getFolderPathLabel(folders, f.id))}</option>`).join("");
      if (prev && folders.some(f => f.id === prev)) ocrSel.value = prev;
      else if (activeFolderId !== "__all__") ocrSel.value = activeFolderId;
    }

    if (activeFolderId !== "__all__" && !folders.some(f => f.id === activeFolderId)) {
      activeFolderId = "__all__";
    }

    const treeHtml = `
      <div class="mz-ars-tree-row${activeFolderId === "__all__" ? " is-active" : ""}" style="padding-left:10px;" onclick="mzArsSelectFolder('__all__')">
        <span class="mz-ars-caret is-empty">★</span>
        <span class="mz-ars-tree-ico">🗂️</span>
        <span class="mz-ars-tree-name">Semua Arsip</span>
        <span class="mz-ars-tree-cnt">${items.length}</span>
      </div>
      ${renderTreeNodes(folders, items, null, 1)}
    `;

    const subFolders = q ? [] : folders.filter(f => (activeFolderId === "__all__" ? f.parentId === null : f.parentId === activeFolderId));
    const filtered = items.filter(it => {
      const inFolder = activeFolderId === "__all__" ? true : (it.folderId === activeFolderId);
      const matchQ = !q || (String(it.judul || "") + " " + String(it.tag || "") + " " + String(it.isiTeks || "") + " " + String(it.kategori || "") + " " + String(it.ringkasan || "")).toLowerCase().includes(q);
      return q ? matchQ : inFolder;
    });
    const visibleItems = sortItems(filtered);

    const subHtml = subFolders.map(sf => {
      const desc = getDescendantIds(folders, sf.id);
      const cnt = items.filter(it => desc.has(it.folderId)).length;
      return `
        <div class="mz-ars-file-row is-folder" onclick="mzArsSelectFolder('${esc(sf.id)}')">
          <div class="mz-ars-file-ico">📁</div>
          <div class="mz-ars-file-info">
            <div class="mz-ars-file-title">${esc(sf.name)}</div>
            <div class="mz-ars-file-meta">Folder · ${cnt} item</div>
          </div>
        </div>
      `;
    }).join("");

    const filesHtml = visibleItems.map(it => {
      const isAct = activeItemId === it.id;
      const badge = it._source === "hf" ? "HF Bersama" : (it._source === "drive" ? "Drive" : (it.tipeFile === "pdf" ? "PDF" : "Lokal"));
      return `
        <div class="mz-ars-file-row${isAct ? " is-active" : ""}" onclick="mzArsSelectItem('${esc(it.id)}')">
          <div class="mz-ars-file-ico">${it.fav ? "⭐" : (it._source === "hf" ? "🌐" : (it.tipeFile === "pdf" ? "📕" : "📄"))}</div>
          <div class="mz-ars-file-info">
            <div class="mz-ars-file-title">${esc(it.judul || "Tanpa Judul")}</div>
            <div class="mz-ars-file-meta">${badge} · ${esc(it.tanggal || it.kategori || "")}${it.tag ? " · " + esc(it.tag) : ""}</div>
          </div>
        </div>
      `;
    }).join("");

    const activeItem = activeItemId ? items.find(it => it.id === activeItemId) : null;
    let previewHtml = "";
    if (!activeItem) {
      previewHtml = `
        <div class="mz-ars-prev-empty">
          <div style="font-size:38px;margin-bottom:8px;">📑</div>
          <div style="font-weight:800;font-size:15px;margin-bottom:5px;">Pratinjau Arsip</div>
          <div style="font-size:12.5px;opacity:.8;max-width:290px;margin:0 auto 14px;line-height:1.5;">
            Pilih arsip di kolom tengah untuk membaca, meringkas dengan AI, mengunggah PDF, atau mempublikasikan ke Hugging Face.
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
            <button type="button" class="mz-ars-btn is-active" onclick="mzArsNewItem()">＋ Buat Arsip Baru</button>
            <button type="button" class="mz-ars-btn" onclick="mzArsSyncHF()">🔄 Sinkron HF</button>
          </div>
        </div>
      `;
    } else if (editMode && activeItem._source === "lokal") {
      previewHtml = `
        <div class="mz-ars-prev-head">
          <strong>✎ Edit Arsip</strong>
          <div style="display:flex;gap:5px;">
            <button type="button" class="mz-ars-btn is-active" onclick="mzArsSaveEdit()">💾 Simpan</button>
            <button type="button" class="mz-ars-btn" onclick="mzArsToggleEdit(false)">Batal</button>
          </div>
        </div>
        <div class="mz-ars-edit-body">
          <label>Judul Arsip<input id="mzArsEditJudul" type="text" value="${esc(activeItem.judul || "")}"></label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <label>Folder Penyimpanan
              <select id="mzArsEditFolder">
                ${folders.map(f => `<option value="${esc(f.id)}"${f.id === activeItem.folderId ? " selected" : ""}>${esc(getFolderPathLabel(folders, f.id))}</option>`).join("")}
              </select>
            </label>
            <label>Tag Topik (pisahkan koma)
              <input id="mzArsEditTag" type="text" value="${esc(activeItem.tag || "")}" placeholder="fiqih, zakat, piss-ktb">
            </label>
          </div>
          <label>Isi Arsip (Arab / Latin)<textarea id="mzArsEditIsi" dir="auto">${esc(activeItem.isiTeks || "")}</textarea></label>
        </div>
      `;
    } else {
      const isiPlain = activeItem.isiTeks || activeItem.ringkasan || "";
      const isiView = activeItem.isiHtml || esc(isiPlain).replace(/\n/g, "<br>");
      previewHtml = `
        <div class="mz-ars-prev-head">
          <div style="min-width:0;">
            <div class="mz-ars-prev-title">${activeItem.fav ? "⭐ " : ""}${esc(activeItem.judul || "Tanpa Judul")}</div>
            <div class="mz-ars-prev-meta">${esc(activeItem.folderPath || getFolderPathLabel(folders, activeItem.folderId))} · ${esc(activeItem.tanggal || "")} · ${esc(activeItem.sumber || (activeItem._source === "hf" ? "HF Bersama" : "Lokal"))}${activeItem.tag ? " · #" + esc(activeItem.tag) : ""}</div>
          </div>
        </div>
        <div class="mz-ars-prev-actions">
          <button type="button" class="mz-ars-btn${activeItem.fav ? " is-active" : ""}" onclick="mzArsToggleFav('${esc(activeItem.id)}')">${activeItem.fav ? "★ Difavorit" : "☆ Favorit"}</button>
          ${activeItem._source === "lokal" ? `<button type="button" class="mz-ars-btn" onclick="mzArsToggleEdit(true)">✎ Edit</button>` : ""}
          <button type="button" class="mz-ars-btn" onclick="mzArsRingkasAI()">✦ Ringkas AI</button>
          <button type="button" class="mz-ars-btn" onclick="mzArsCopyActive()">📋 Salin</button>
          <button type="button" class="mz-ars-btn" onclick="mzArsReadAudio()">🔊 Audio</button>
          <button type="button" class="mz-ars-btn" onclick="mzArsExportPdf()">📄 PDF</button>
          <button type="button" class="mz-ars-btn" onclick="mzArsExportWord()">📝 Word</button>
          <button type="button" class="mz-ars-btn is-active" onclick="mzArsPublishHF()">☁ Publikasi HF</button>
          ${activeItem._source === "lokal" ? `<button type="button" class="mz-ars-btn" onclick="mzArsMoveItem('${esc(activeItem.id)}')">📁 Pindah</button>` : ""}
          ${activeItem._source === "lokal" ? `<button type="button" class="mz-ars-btn is-del" onclick="mzArsDeleteItem('${esc(activeItem.id)}')">🗑</button>` : ""}
        </div>
        ${activeItem.ringkasanAI ? `<div class="mz-ars-ai-box"><strong>✦ Ringkasan &amp; Poin Keputusan AI</strong><div dir="auto">${esc(activeItem.ringkasanAI).replace(/\n/g, "<br>")}</div></div>` : ""}
        <div id="mzArsPrevContent" class="mz-ars-prev-content" dir="auto">${isiView || '<span style="opacity:.65;">Klik Sinkron HF atau Edit untuk memuat isi lengkap.</span>'}</div>
      `;
    }

    root.innerHTML = `
      <div class="mz-ars-toolbar">
        <div class="mz-ars-search-wrap">
          <input id="cariArsip" type="text" value="${esc(searchQuery)}" placeholder="Cari judul, tag, pembahasan, atau istilah Arab..." oninput="mzArsOnSearch(this.value)" onkeydown="if(event.key==='Enter') jalankanCariArsip()">
          <button type="button" class="mz-ars-btn" onclick="jalankanCariArsip()">Cari</button>
        </div>
        <div class="mz-ars-tb-acts">
          <select id="mzArsSortSel" class="mz-ars-sort-sel" onchange="mzArsSetSort(this.value)" title="Urutkan arsip">
            <option value="fav"${sortMode === "fav" ? " selected" : ""}>★ Favorit</option>
            <option value="newest"${sortMode === "newest" ? " selected" : ""}>Terbaru</option>
            <option value="oldest"${sortMode === "oldest" ? " selected" : ""}>Terlama</option>
            <option value="az"${sortMode === "az" ? " selected" : ""}>A – Z</option>
            <option value="za"${sortMode === "za" ? " selected" : ""}>Z – A</option>
          </select>
          <button type="button" class="mz-ars-btn" onclick="mzArsNewFolder(null)">＋ Folder</button>
          <button type="button" class="mz-ars-btn is-active" onclick="mzArsNewItem()">＋ Arsip</button>
          <label class="mz-ars-btn" style="cursor:pointer;" title="Upload file PDF ke Arsip">📎 PDF<input type="file" accept=".pdf,application/pdf" style="display:none" onchange="mzArsUploadPdf(this.files[0])"></label>
          <button type="button" class="mz-ars-btn" onclick="mzArsOpenConverter()" title="Konversi dokumen">⇄ Konversi</button>
          <button type="button" class="mz-ars-btn${webOpen ? " is-active" : ""}" onclick="mzArsToggleWeb()">🌐 Web</button>
          <button type="button" class="mz-ars-btn${ocrOpen ? " is-active" : ""}" onclick="mzArsToggleOcr()">📷 OCR</button>
          <button type="button" class="mz-ars-btn" onclick="mzArsSyncHF()" title="Tarik arsip bersama dari Hugging Face">🔄 HF</button>
          <button type="button" class="mz-ars-btn" onclick="mzArsBackupJson()" title="Download backup JSON">⬇ Backup</button>
          <label class="mz-ars-btn" style="cursor:pointer;" title="Pulihkan backup JSON">⬆ Restore<input type="file" accept=".json,application/json" style="display:none" onchange="mzArsRestoreJson(this.files[0])"></label>
        </div>
      </div>

      <div class="mz-ars-split">
        <aside class="mz-ars-pane mz-ars-left">
          <div class="mz-ars-pane-head"><span>FOLDER</span></div>
          <div class="mz-ars-tree">${treeHtml}</div>
        </aside>

        <section class="mz-ars-pane mz-ars-mid">
          <div class="mz-ars-pane-head">
            <span>${q ? 'HASIL PENCARIAN' : 'ISI FOLDER'} (${subFolders.length + visibleItems.length})</span>
            ${q ? `<button type="button" class="mz-ars-mini-ico" onclick="mzArsClearSearch()">✕ Reset</button>` : ""}
          </div>
          <div class="mz-ars-list">
            ${subHtml}
            ${filesHtml}
            ${(!subFolders.length && !visibleItems.length) ? `<div class="mz-ars-empty-mid">Folder ini masih kosong.<br><button type="button" class="mz-ars-btn" style="margin-top:8px;" onclick="mzArsNewItem()">＋ Tambah Arsip</button></div>` : ""}
          </div>
        </section>

        <main class="mz-ars-pane mz-ars-right">${previewHtml}</main>
      </div>
    `;
  }

  window.MZAI_MODULES.arsip = function (content) {
    document.body.classList.add("in-arsip");
    content.innerHTML = `
      <div class="mz-ars-topbar">
        <div class="mz-ars-topbar-left">
          <h2>ARSIP MUSYAWARAH</h2>
          <p>Hasil Musyawarah &amp; Diskusi · Folder Bercabang · Hugging Face · Terhubung Bahtsul Masail</p>
        </div>
        <button type="button" class="mz-ars-btn mz-ars-back-btn" onclick="document.body.classList.remove('in-arsip');if(typeof goHome==='function'){goHome();}else if(typeof backToHome==='function'){backToHome();}else{history.back();}">← Kembali</button>
      </div>

      <!-- Panel Cari Web Online (PISS-KTB, NU Online, dll.) + Tulis Ulang AI -->
      <div id="mzArsWebDrawer" class="mz-ars-ocr-drawer" style="display:${webOpen ? "block" : "none"};">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong style="font-size:13px;">🌐 Cari Hasil Bahtsul Masail Online (PISS-KTB, NU Online, dll.)</strong>
          <button type="button" class="mz-ars-btn" onclick="mzArsToggleWeb()">Tutup ✕</button>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
          <input id="mzArsWebQ" type="text" placeholder="Ketik topik masalah (mis. hukum zakat profesi, shalat jamak...)" style="flex:1;min-width:220px;">
          <button type="button" class="mz-ars-btn is-active" onclick="mzArsSearchWeb('piss')">Cari PISS-KTB</button>
          <button type="button" class="mz-ars-btn" onclick="mzArsSearchWeb('nu')">NU Online</button>
          <button type="button" class="mz-ars-btn" onclick="mzArsSearchWeb('islamweb')">Islamweb</button>
          <button type="button" class="mz-ars-btn" onclick="mzArsSearchWeb('google')">Google Umum</button>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
          <input id="mzArsWebJudul" type="text" placeholder="Judul arsip hasil tulis ulang..." style="flex:1;min-width:180px;">
          <button type="button" class="mz-ars-btn is-active" onclick="mzArsRewriteAndSave()">✦ Tulis Ulang AI &amp; Arsipkan</button>
        </div>
        <textarea id="mzArsWebPaste" dir="auto" placeholder="Tempel (paste) teks hasil pencarian dari PISS-KTB / NU Online / website lain di sini untuk ditulis ulang secara rapi &amp; diarsipkan..." style="width:100%;min-height:110px;"></textarea>
      </div>

      <!-- Panel OCR Dokumen -->
      <div id="mzArsOcrDrawer" class="mz-ars-ocr-drawer" style="display:${ocrOpen ? "block" : "none"};">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong style="font-size:13px;">📷 Scan Foto Dokumen → Arsip (AI OCR)</strong>
          <button type="button" class="mz-ars-btn" onclick="mzArsToggleOcr()">Tutup ✕</button>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <input id="ocrJudulArsip" type="text" placeholder="Judul rujukan / arsip..." style="flex:2;min-width:160px;">
          <select id="ocrKategoriArsip" style="flex:1;min-width:150px;"></select>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
          <label class="mz-ars-btn" style="cursor:pointer;">📷 Kamera<input type="file" accept="image/*" capture="environment" style="display:none" onchange="jalankanOcrDokumenArsip(this.files[0])"></label>
          <label class="mz-ars-btn" style="cursor:pointer;">🖼️ Pilih Gambar<input type="file" accept="image/*" style="display:none" onchange="jalankanOcrDokumenArsip(this.files[0])"></label>
          <button type="button" class="mz-ars-btn" onclick="MZEditorTools && MZEditorTools.rapikanTeksOCR('hasilOcrArsip','statusOcrArsip')">🧹 Rapikan</button>
          <button type="button" class="mz-ars-btn" onclick="MZEditorTools && MZEditorTools.bersihkanArtefakOCR('hasilOcrArsip','statusOcrArsip')">✨ Bersihkan</button>
          <button type="button" class="mz-ars-btn is-active" onclick="mzArsSimpanOcrLokal()">💾 Simpan ke Folder</button>
          <button type="button" class="mz-ars-btn" onclick="simpanOcrArsipKeDrive()">☁ Drive</button>
        </div>
        <div class="mz-ocr-preview-wrap" style="display:none;margin-bottom:8px;text-align:center;"><img id="previewOcrArsip" alt="Pratinjau" style="max-width:100%;max-height:180px;border-radius:8px;display:none;margin:0 auto;"></div>
        <div id="statusOcrArsip" style="font-size:12px;margin-bottom:6px;opacity:.85;">Status: Siap memindai foto dokumen rujukan.</div>
        <textarea id="hasilOcrArsip" dir="auto" placeholder="Teks hasil OCR akan muncul di sini..." style="width:100%;min-height:110px;"></textarea>
      </div>

      <div id="mzArsExplorerRoot" class="mz-ars-shell"></div>
      <div id="statusArsip" style="font-size:12px;margin-top:6px;opacity:.85;"></div>
    `;
    renderArsipExplorer();
    // Auto-sync ringan indeks arsip bersama dari Hugging Face di background
    window.mzArsSyncHF(true);
  };

  // === AKSI EXPLORER ===
  window.mzArsToggleExpand = function (id) {
    if (expandedFolders.has(id)) expandedFolders.delete(id); else expandedFolders.add(id);
    renderArsipExplorer();
  };
  window.mzArsSelectFolder = function (fid) {
    activeFolderId = fid; searchQuery = ""; editMode = false;
    if (fid !== "__all__") expandedFolders.add(fid);
    renderArsipExplorer();
  };
  window.mzArsSelectItem = async function (id) {
    activeItemId = id; editMode = false;
    const hfIt = hfCache.find(x => x.id === id);
    if (hfIt && !hfIt.isiTeks) {
      setStatus("Memuat isi arsip dari Hugging Face...");
      try {
        const r = await fetch(getWorkerBase() + "/api/arsip/item/" + encodeURIComponent(id));
        const d = await r.json().catch(() => ({}));
        if (d && d.ok && d.item) {
          Object.assign(hfIt, d.item);
          setStatus("✓ Arsip HF berhasil dimuat.");
        }
      } catch (e) { setStatus("Gagal memuat detail HF: " + e.message); }
    }
    renderArsipExplorer();
  };
  window.mzArsOnSearch = function (val) { searchQuery = String(val || ""); renderArsipExplorer(); };
  window.mzArsClearSearch = function () { searchQuery = ""; renderArsipExplorer(); };
  window.mzArsSetSort = function (m) { sortMode = m || "fav"; renderArsipExplorer(); };
  window.mzArsToggleOcr = function () {
    ocrOpen = !ocrOpen;
    if (ocrOpen) webOpen = false;
    const d = document.getElementById("mzArsOcrDrawer");
    const w = document.getElementById("mzArsWebDrawer");
    if (d) d.style.display = ocrOpen ? "block" : "none";
    if (w) w.style.display = webOpen ? "block" : "none";
    renderArsipExplorer();
  };
  window.mzArsToggleWeb = function () {
    webOpen = !webOpen;
    if (webOpen) ocrOpen = false;
    const d = document.getElementById("mzArsOcrDrawer");
    const w = document.getElementById("mzArsWebDrawer");
    if (d) d.style.display = ocrOpen ? "block" : "none";
    if (w) w.style.display = webOpen ? "block" : "none";
    renderArsipExplorer();
  };
  window.mzArsSearchWeb = function (site) {
    const q = (document.getElementById("mzArsWebQ")?.value || "").trim();
    if (!q) { setStatus("Ketik topik pencarian terlebih dahulu."); return; }
    let url = "https://www.google.com/search?q=" + encodeURIComponent(q + " bahtsul masail");
    if (site === "piss") url = "https://www.google.com/search?q=" + encodeURIComponent("site:piss-ktb.com " + q);
    else if (site === "nu") url = "https://www.google.com/search?q=" + encodeURIComponent("site:islam.nu.or.id/bahtsul-masail " + q);
    else if (site === "islamweb") url = "https://www.google.com/search?q=" + encodeURIComponent("site:islamweb.net " + q);
    window.open(url, "_blank");
  };
  window.mzArsRewriteAndSave = async function () {
    const raw = (document.getElementById("mzArsWebPaste")?.value || "").trim();
    const judulIn = (document.getElementById("mzArsWebJudul")?.value || "").trim();
    if (!raw) { setStatus("Tempel teks dari website terlebih dahulu."); return; }
    setStatus("AI sedang menulis ulang teks secara rapi...");
    let hasil = raw;
    try {
      hasil = await askWorkerAI(
        "Tulis ulang hasil bahtsul masail/diskusi berikut menjadi arsip ilmiah yang rapi, sistematis, mudah dibaca (format: Pertanyaan, Keputusan/Jawaban, Dasar/Ibarat bila ada), tanpa mengarang dalil baru:\n\n" + raw.slice(0, 8000)
      );
    } catch (e) {
      setStatus("AI sedang sibuk, menyimpan teks asli apa adanya.");
    }
    const folders = loadFolders();
    const fid = activeFolderId !== "__all__" ? activeFolderId : "f_riil";
    const fObj = folders.find(x => x.id === fid);
    const items = loadItems();
    const ni = {
      id: "ars_" + Date.now().toString(36),
      folderId: fid,
      kategori: fObj ? fObj.name : "Musyawarah Riil",
      judul: judulIn || (document.getElementById("mzArsWebQ")?.value || "Arsip Web Online").trim(),
      sumber: "Web / Tulis Ulang AI",
      tag: "web, referensi",
      isiTeks: hasil,
      tanggal: new Date().toLocaleDateString("id-ID"),
      ts: Date.now()
    };
    items.unshift(ni);
    saveItems(items);
    activeItemId = ni.id;
    webOpen = false;
    const w = document.getElementById("mzArsWebDrawer");
    if (w) w.style.display = "none";
    setStatus("✓ Berhasil ditulis ulang & diarsipkan!");
    renderArsipExplorer();
  };
  window.mzArsNewFolder = function (parentIdOverride) {
    const folders = loadFolders();
    const pid = (parentIdOverride !== undefined && parentIdOverride !== null)
      ? parentIdOverride
      : (activeFolderId !== "__all__" ? activeFolderId : null);
    const pObj = pid ? folders.find(f => f.id === pid) : null;
    const name = (prompt(pObj ? `Nama subfolder baru di dalam "${pObj.name}":` : "Nama folder utama baru:") || "").trim();
    if (!name) return;
    const nf = { id: "f_" + Date.now().toString(36), name, parentId: pid || null, builtIn: false };
    folders.push(nf); saveFolders(folders);
    if (pid) expandedFolders.add(pid);
    expandedFolders.add(nf.id); activeFolderId = nf.id;
    renderArsipExplorer();
  };
  window.mzArsNewItem = function () {
    const judul = (prompt("Judul arsip / catatan baru:") || "").trim();
    if (!judul) return;
    const folders = loadFolders();
    const fid = activeFolderId !== "__all__" ? activeFolderId : "f_riil";
    const fObj = folders.find(x => x.id === fid);
    const items = loadItems();
    const ni = {
      id: "ars_" + Date.now().toString(36), folderId: fid,
      kategori: fObj ? fObj.name : "Musyawarah Riil",
      judul, isiTeks: "", tag: "", sumber: "Lokal",
      tanggal: new Date().toLocaleDateString("id-ID"), ts: Date.now()
    };
    items.unshift(ni); saveItems(items);
    activeItemId = ni.id; editMode = true;
    renderArsipExplorer();
  };
  window.mzArsToggleFav = function (id) {
    const items = loadItems();
    const it = items.find(x => x.id === id);
    if (!it) { setStatus("Publikasikan/simpan lokal dulu untuk memfavoritkan."); return; }
    it.fav = !it.fav;
    saveItems(items);
    renderArsipExplorer();
  };
  window.mzArsToggleEdit = function (on) { editMode = !!on; renderArsipExplorer(); };
  window.mzArsSaveEdit = function () {
    const items = loadItems();
    const it = items.find(x => x.id === activeItemId);
    if (!it) return;
    it.judul = (document.getElementById("mzArsEditJudul")?.value || it.judul).trim();
    it.tag = (document.getElementById("mzArsEditTag")?.value || "").trim();
    const nextFid = document.getElementById("mzArsEditFolder")?.value;
    if (nextFid) {
      it.folderId = nextFid;
      const f = loadFolders().find(x => x.id === nextFid);
      if (f) it.kategori = f.name;
    }
    it.isiTeks = document.getElementById("mzArsEditIsi")?.value || "";
    delete it.isiHtml;
    it.tanggal = new Date().toLocaleDateString("id-ID");
    it.ts = Date.now();
    saveItems(items); editMode = false;
    renderArsipExplorer();
  };
  window.mzArsMoveItem = function (id) {
    const folders = loadFolders();
    const listStr = folders.map((f, i) => `${i + 1}. ${getFolderPathLabel(folders, f.id)}`).join("\n");
    const idx = Number((prompt("Pindahkan ke folder nomor:\n" + listStr) || "").trim()) - 1;
    if (isNaN(idx) || !folders[idx]) return;
    const items = loadItems();
    const it = items.find(x => x.id === id);
    if (!it) return;
    it.folderId = folders[idx].id; it.kategori = folders[idx].name;
    saveItems(items); activeFolderId = folders[idx].id;
    renderArsipExplorer();
  };
  window.mzArsDeleteItem = function (id) {
    if (!confirm("Hapus arsip ini?")) return;
    saveItems(loadItems().filter(x => x.id !== id));
    if (activeItemId === id) activeItemId = null;
    renderArsipExplorer();
  };
  window.mzArsRingkasAI = async function () {
    const it = allCombinedItems().find(x => x.id === activeItemId);
    if (!it || !(it.isiTeks || "").trim()) { setStatus("Arsip belum memiliki isi untuk diringkas."); return; }
    setStatus("AI sedang meringkas arsip...");
    try {
      const sum = await askWorkerAI("Ringkas hasil musyawarah berikut menjadi: (1) Inti Pertanyaan, (2) Keputusan/Jawaban, (3) Daftar Dalil/Ibarat singkat:\n\n" + it.isiTeks.slice(0, 8000));
      const locals = loadItems();
      const loc = locals.find(x => x.id === it.id);
      if (loc) { loc.ringkasanAI = sum; saveItems(locals); }
      else { it.ringkasanAI = sum; }
      setStatus("✓ Ringkasan AI selesai.");
      renderArsipExplorer();
    } catch (e) { setStatus("Gagal meringkas: " + e.message); }
  };
  window.mzArsPublishHF = async function () {
    const it = allCombinedItems().find(x => x.id === activeItemId);
    if (!it || !(it.isiTeks || "").trim()) { setStatus("Arsip kosong tidak dapat dipublikasikan."); return; }
    setStatus("Mempublikasikan arsip ke Hugging Face Dataset (arsip/)...");
    const folders = loadFolders();
    try {
      const r = await fetch(getWorkerBase() + "/api/arsip/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: it.id,
          judul: it.judul,
          kategori: it.kategori || "Musyawarah Riil",
          folderPath: getFolderPathLabel(folders, it.folderId),
          sumber: it.sumber || "Kontributor Santri AI",
          tag: it.tag || "",
          tanggal: it.tanggal || new Date().toLocaleDateString("id-ID"),
          ringkasan: it.ringkasanAI || it.isiTeks.slice(0, 280),
          isiTeks: it.isiTeks
        })
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.ok) throw new Error(d.error || ("HTTP " + r.status));
      setStatus("✓ Arsip tersimpan di Hugging Face & bisa dibuka pengguna lain!");
      window.mzArsSyncHF(true);
    } catch (e) { setStatus("Gagal publikasi HF: " + e.message); }
  };
  window.mzArsSyncHF = async function (silent) {
    if (!silent) setStatus("Menyinkronkan arsip bersama dari Hugging Face...");
    try {
      const r = await fetch(getWorkerBase() + "/api/arsip/list?refresh=" + (silent ? "0" : "1"));
      const d = await r.json().catch(() => ({}));
      if (d && d.ok && Array.isArray(d.items)) {
        const folders = loadFolders();
        hfCache = d.items.map(it => {
          const matchF = folders.find(f => f.name.toLowerCase() === String(it.kategori || "").toLowerCase());
          return Object.assign({}, it, { folderId: matchF ? matchF.id : "f_riil", ts: Date.parse(it.updatedAt || "") || Date.now() });
        });
        if (!silent) setStatus("✓ Sinkron HF selesai (" + hfCache.length + " arsip bersama).");
        renderArsipExplorer();
      }
    } catch (e) {
      if (!silent) setStatus("Gagal sinkron HF: " + e.message);
    }
  };
  window.mzArsUploadPdf = async function (file) {
    if (!file) return;
    setStatus("Membaca file PDF: " + file.name + "...");
    let extracted = "";
    try {
      if (window.pdfjsLib) {
        const buf = await file.arrayBuffer();
        const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
        const maxP = Math.min(pdf.numPages, 25);
        for (let p = 1; p <= maxP; p++) {
          const pg = await pdf.getPage(p);
          const tc = await pg.getTextContent();
          extracted += "\n--- Hal. " + p + " ---\n" + tc.items.map(x => x.str).join(" ");
        }
      }
    } catch (_) {}
    const fid = activeFolderId !== "__all__" ? activeFolderId : "f_riil";
    const fObj = loadFolders().find(x => x.id === fid);
    const items = loadItems();
    const ni = {
      id: "ars_" + Date.now().toString(36), folderId: fid,
      kategori: fObj ? fObj.name : "Musyawarah Riil",
      judul: file.name.replace(/\.pdf$/i, ""),
      tipeFile: "pdf", sumber: "Upload PDF", tag: "pdf",
      isiTeks: extracted.trim() || ("File PDF terlampir: " + file.name + " (" + Math.round(file.size / 1024) + " KB)."),
      tanggal: new Date().toLocaleDateString("id-ID"), ts: Date.now()
    };
    items.unshift(ni); saveItems(items);
    activeItemId = ni.id;
    setStatus("✓ PDF diarsipkan" + (extracted ? " (teks berhasil diekstrak)." : "."));
    renderArsipExplorer();
  };
  window.mzArsOpenConverter = function () {
    if (typeof window.openPage === "function") {
      document.body.classList.remove("in-arsip");
      window.openPage("doc-converter");
    } else {
      setStatus("Gunakan tombol PDF / Word di panel kanan untuk ekspor cepat.");
    }
  };
  window.mzArsBackupJson = function () {
    const data = { exportedAt: new Date().toISOString(), folders: loadFolders(), items: loadItems() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "backup-arsip-santri-ai-" + new Date().toISOString().slice(0, 10) + ".json";
    a.click();
    setStatus("✓ Backup JSON berhasil diunduh.");
  };
  window.mzArsRestoreJson = function (file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function () {
      try {
        const d = JSON.parse(String(reader.result || "{}"));
        if (Array.isArray(d.folders) && d.folders.length) saveFolders(d.folders);
        if (Array.isArray(d.items)) saveItems(d.items);
        setStatus("✓ Restore berhasil (" + (d.items ? d.items.length : 0) + " arsip).");
        renderArsipExplorer();
      } catch (e) { setStatus("File backup tidak valid: " + e.message); }
    };
    reader.readAsText(file);
  };
  window.mzArsCopyActive = async function () {
    const it = allCombinedItems().find(x => x.id === activeItemId);
    if (!it) return;
    const txt = (it.judul ? it.judul + "\n\n" : "") + (it.isiTeks || it.ringkasan || "");
    try { await navigator.clipboard.writeText(txt); }
    catch (_) { const t = document.createElement("textarea"); t.value = txt; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); }
    setStatus("✓ Teks arsip berhasil disalin.");
  };
  window.mzArsReadAudio = function () {
    const it = allCombinedItems().find(x => x.id === activeItemId);
    if (!it || !window.MZEditorTools) return;
    let tmp = document.getElementById("mzArsAudioTmp");
    if (!tmp) { tmp = document.createElement("textarea"); tmp.id = "mzArsAudioTmp"; tmp.style.display = "none"; document.body.appendChild(tmp); }
    tmp.value = it.isiTeks || it.ringkasan || "";
    window.MZEditorTools.bacaAudio("mzArsAudioTmp", { peran: "moderator", statusEl: "statusArsip" });
  };
  window.mzArsExportPdf = function () {
    const it = allCombinedItems().find(x => x.id === activeItemId);
    if (it && window.MZEditorTools) window.MZEditorTools.eksporCetakPDF(it.judul || "Arsip Santri AI", it.isiTeks || it.ringkasan || "", { isHtml: false });
  };
  window.mzArsExportWord = function () {
    const it = allCombinedItems().find(x => x.id === activeItemId);
    if (it && window.MZEditorTools) window.MZEditorTools.eksporWordDoc(it.judul || "Arsip Santri AI", it.isiTeks || it.ringkasan || "");
  };
  window.mzArsSimpanOcrLokal = function () {
    const judul = (document.getElementById("ocrJudulArsip")?.value || "Arsip OCR").trim();
    const fid = document.getElementById("ocrKategoriArsip")?.value || "f_riil";
    const teks = (document.getElementById("hasilOcrArsip")?.value || "").trim();
    const st = document.getElementById("statusOcrArsip");
    if (!teks) { if (st) st.textContent = "Teks hasil OCR masih kosong."; return; }
    const f = loadFolders().find(x => x.id === fid);
    const items = loadItems();
    const ni = { id: "ars_" + Date.now().toString(36), folderId: fid, kategori: f ? f.name : "Musyawarah Riil", judul, isiTeks: teks, sumber: "AI OCR", tag: "ocr", tanggal: new Date().toLocaleDateString("id-ID"), ts: Date.now() };
    items.unshift(ni); saveItems(items);
    activeFolderId = fid; activeItemId = ni.id; editMode = false;
    if (st) st.textContent = "✓ Tersimpan di folder: " + (f ? f.name : "Arsip");
    renderArsipExplorer();
  };

  function jalankanOcrDokumenArsip(file) {
    if (!file || !window.MZEditorTools) return;
    window.MZEditorTools.tampilkanPreviewGambar(file, "previewOcrArsip");
    window.MZEditorTools.ocrKeTarget(file, "hasilOcrArsip", { lang: "ara+ind", statusEl: "statusOcrArsip" });
  }
  function simpanOcrArsipKeDrive() {
    const judul = (document.getElementById("ocrJudulArsip")?.value || "Arsip_OCR").trim();
    const fid = document.getElementById("ocrKategoriArsip")?.value || "f_riil";
    const f = loadFolders().find(x => x.id === fid);
    const teks = (document.getElementById("hasilOcrArsip")?.value || "").trim();
    const statusEl = document.getElementById("statusOcrArsip");
    if (!teks) { if (statusEl) statusEl.textContent = "Teks hasil OCR masih kosong."; return; }
    window.MZEditorTools.simpanKeDrive("Arsip_Musyawarah", judul, "JUDUL: " + judul + "\nKATEGORI: " + (f ? f.name : "Musyawarah Riil") + "\n\n" + teks, statusEl);
  }
  function jalankanCariArsip() {
    const input = document.getElementById("cariArsip");
    searchQuery = input ? input.value.trim() : "";
    renderArsipExplorer();
  }
  function pilihKategoriArsip(kategori) {
    const f = loadFolders().find(x => x.name.toLowerCase() === String(kategori || "").toLowerCase());
    activeFolderId = f ? f.id : "__all__";
    renderArsipExplorer();
  }

  // === JEMBATAN LINTAS MENU (Bahtsul Masail, Ibarat, Penelitian) ===
  window.MZArsipAPI = {
    getAll: function () { return allCombinedItems(); },
    search: async function (query) {
      const stop = new Set(["yang","dan","atau","di","ke","dari","dalam","untuk","dengan","apa","bagaimana","hukum","apakah","bolehkah","pada","itu","ini","adalah","jika","bila","soal","tentang","mohon","tolong","jelaskan","kenapa"]);
      const toks = [...new Set(String(query || "").toLowerCase().replace(/[^a-z0-9\u0600-\u06ff\s]/g, " ").split(/\s+/).filter(w => w.length >= 3 && !stop.has(w)))];
      const localMatches = toks.length ? allCombinedItems().map(it => {
        const hay = (String(it.judul || "") + " " + String(it.tag || "") + " " + String(it.ringkasan || "") + " " + String(it.isiTeks || "")).toLowerCase();
        const hit = toks.filter(t => hay.includes(t)).length;
        return { item: it, score: Math.round((hit / toks.length) * 100) };
      }).filter(x => x.score >= 90).sort((a, b) => b.score - a.score).map(x => Object.assign({ score: x.score }, x.item)) : [];
      try {
        const r = await fetch(getWorkerBase() + "/api/arsip/match?q=" + encodeURIComponent(query));
        const d = await r.json().catch(() => ({}));
        if (d && d.ok && Array.isArray(d.matches)) {
          const seen = new Set(localMatches.map(x => x.id));
          d.matches.forEach(m => { if (!seen.has(m.id)) { localMatches.push(Object.assign({ _source: "hf" }, m)); seen.add(m.id); } });
        }
      } catch (_) {}
      return localMatches.sort((a, b) => (b.score || 0) - (a.score || 0)).slice(0, 5);
    },
    openById: function (id) {
      activeItemId = id; editMode = false;
      if (typeof window.openPage === "function") {
        window.openPage("arsip");
        setTimeout(() => { window.mzArsSelectItem(id); }, 120);
      }
    }
  };

  window.jalankanOcrDokumenArsip = jalankanOcrDokumenArsip;
  window.simpanOcrArsipKeDrive = simpanOcrArsipKeDrive;
  window.jalankanCariArsip = jalankanCariArsip;
  window.pilihKategoriArsip = pilihKategoriArsip;
  window.mzArsRender = renderArsipExplorer;
})();
