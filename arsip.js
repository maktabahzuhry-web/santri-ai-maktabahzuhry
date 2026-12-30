/* =========================================================
   MODUL 05: ARSIP EXPLORER 3-SPLIT (ALA WINDOWS EXPLORER)
   Folder bercabang (nested), isi folder & pratinjau langsung,
   tetap terhubung dengan AI OCR & Google Drive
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
  let editMode = false;
  let ocrOpen = false;
  let expandedFolders = new Set(["f_riil", "f_ai", "f_diskusi", "f_nasihat"]);
  let remoteCache = []; // hasil dari Google Apps Script / Drive

  function esc(s) {
    return typeof window.escapeHTML === "function"
      ? window.escapeHTML(String(s == null ? "" : s))
      : String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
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
    // Migrasi otomatis: map kategori lama -> folderId default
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
        const key = String(it.kategori || "").toLowerCase().trim();
        it.folderId = catMap[key] || "f_riil";
        changed = true;
      }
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
          out.add(f.id);
          added = true;
        }
      });
    }
    return out;
  }

  function getBreadcrumb(folders, fid) {
    if (fid === "__all__") return [{ id: "__all__", name: "Semua Arsip" }];
    const chain = [];
    let cur = folders.find(f => f.id === fid);
    let guard = 0;
    while (cur && guard++ < 20) {
      chain.unshift(cur);
      cur = cur.parentId ? folders.find(f => f.id === cur.parentId) : null;
    }
    chain.unshift({ id: "__all__", name: "Arsip" });
    return chain;
  }

  function getFolderPathLabel(folders, fid) {
    const bc = getBreadcrumb(folders, fid);
    return bc.map(x => x.name).join(" / ");
  }

  function allCombinedItems() {
    const local = loadItems().map(it => Object.assign({ _source: "lokal" }, it));
    return local.concat(remoteCache);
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
      const pad = 8 + depth * 14;
      const caret = hasSub
        ? `<button type="button" class="mz-ars-caret" onclick="event.stopPropagation();mzArsToggleExpand('${esc(f.id)}')" title="Buka/Tutup cabang">${isExp ? "▾" : "▸"}</button>`
        : `<span class="mz-ars-caret is-empty">•</span>`;
      const row = `
        <div class="mz-ars-tree-row${isAct ? " is-active" : ""}" style="padding-left:${pad}px;" onclick="mzArsSelectFolder('${esc(f.id)}')">
          ${caret}
          <span class="mz-ars-tree-ico">${isAct ? "📂" : "📁"}</span>
          <span class="mz-ars-tree-name" title="${esc(f.name)}">${esc(f.name)}</span>
          <span class="mz-ars-tree-cnt">${count}</span>
          <button type="button" class="mz-ars-tree-add" title="Tambah subfolder di dalam ${esc(f.name)}" onclick="event.stopPropagation();mzArsNewFolder('${esc(f.id)}')">＋</button>
        </div>
      `;
      return row + (hasSub && isExp ? renderTreeNodes(folders, items, f.id, depth + 1) : "");
    }).join("");
  }

  function renderArsipExplorer() {
    const root = document.getElementById("mzArsExplorerRoot");
    if (!root) return;
    const folders = loadFolders();
    const items = allCombinedItems();
    const q = searchQuery.toLowerCase().trim();

    // Update dropdown kategori di panel OCR
    const ocrSel = document.getElementById("ocrKategoriArsip");
    if (ocrSel) {
      const prev = ocrSel.value;
      ocrSel.innerHTML = folders.map(f => `<option value="${esc(f.id)}">${esc(getFolderPathLabel(folders, f.id).replace(/^Arsip \/ /, ""))}</option>`).join("");
      if (prev && folders.some(f => f.id === prev)) ocrSel.value = prev;
      else if (activeFolderId !== "__all__") ocrSel.value = activeFolderId;
    }

    // Folder aktif validasi
    if (activeFolderId !== "__all__" && !folders.some(f => f.id === activeFolderId)) {
      activeFolderId = "__all__";
    }

    // Breadcrumb
    const bc = getBreadcrumb(folders, activeFolderId);
    const bcHtml = bc.map((b, i) =>
      `${i > 0 ? '<span class="mz-ars-bc-sep">›</span>' : ''}<button type="button" class="mz-ars-bc-btn${i === bc.length - 1 ? " is-current" : ""}" onclick="mzArsSelectFolder('${esc(b.id)}')">${esc(b.name)}</button>`
    ).join("");

    // Tree HTML (Split Kiri)
    const rootCount = items.length;
    const treeHtml = `
      <div class="mz-ars-tree-row${activeFolderId === "__all__" ? " is-active" : ""}" style="padding-left:8px;" onclick="mzArsSelectFolder('__all__')">
        <span class="mz-ars-caret is-empty">★</span>
        <span class="mz-ars-tree-ico">🗂️</span>
        <span class="mz-ars-tree-name">Semua Arsip</span>
        <span class="mz-ars-tree-cnt">${rootCount}</span>
        <button type="button" class="mz-ars-tree-add" title="Tambah folder utama" onclick="event.stopPropagation();mzArsNewFolder(null)">＋</button>
      </div>
      ${renderTreeNodes(folders, items, null, 1)}
    `;

    // Split Tengah: Subfolder langsung + File di folder aktif (atau hasil pencarian)
    const subFolders = q ? [] : folders.filter(f => (activeFolderId === "__all__" ? f.parentId === null : f.parentId === activeFolderId));
    const visibleItems = items.filter(it => {
      const inFolder = activeFolderId === "__all__" ? true : (it.folderId === activeFolderId);
      const matchQ = !q || (String(it.judul || "") + " " + String(it.masalah || "") + " " + String(it.isiTeks || "") + " " + String(it.kategori || "")).toLowerCase().includes(q);
      return q ? matchQ : inFolder;
    });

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
          <div class="mz-ars-file-acts" onclick="event.stopPropagation()">
            <button type="button" title="Tambah subfolder" onclick="mzArsNewFolder('${esc(sf.id)}')">＋</button>
            <button type="button" title="Ubah nama" onclick="mzArsRenameFolder('${esc(sf.id)}')">✎</button>
            ${sf.builtIn ? "" : `<button type="button" title="Hapus folder" onclick="mzArsDeleteFolder('${esc(sf.id)}')">🗑</button>`}
          </div>
        </div>
      `;
    }).join("");

    const filesHtml = visibleItems.map(it => {
      const isAct = activeItemId === it.id;
      const badge = it._source === "drive" ? "Drive" : (it._source === "remote" ? "Cloud" : "Lokal");
      return `
        <div class="mz-ars-file-row${isAct ? " is-active" : ""}" onclick="mzArsSelectItem('${esc(it.id)}')">
          <div class="mz-ars-file-ico">${it._source === "drive" ? "☁️" : "📄"}</div>
          <div class="mz-ars-file-info">
            <div class="mz-ars-file-title">${esc(it.judul || "Tanpa Judul")}</div>
            <div class="mz-ars-file-meta">${badge} · ${esc(it.tanggal || it.kategori || "")}</div>
          </div>
        </div>
      `;
    }).join("");

    // Split Kanan: Pratinjau / Editor
    const activeItem = activeItemId ? items.find(it => it.id === activeItemId) : null;
    let previewHtml = "";
    if (!activeItem) {
      previewHtml = `
        <div class="mz-ars-prev-empty">
          <div style="font-size:38px;margin-bottom:8px;">📑</div>
          <div style="font-weight:800;font-size:14px;margin-bottom:4px;">Pratinjau Arsip</div>
          <div style="font-size:12px;opacity:.78;max-width:260px;margin:0 auto 12px;line-height:1.5;">
            Pilih file arsip di kolom tengah untuk membaca, mengedit, menyalin, atau mengekspor.
          </div>
          <button type="button" class="mz-ars-btn is-active" onclick="mzArsNewItem()">＋ Buat Arsip Baru</button>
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
          <label>Judul Arsip
            <input id="mzArsEditJudul" type="text" value="${esc(activeItem.judul || "")}">
          </label>
          <label>Folder Penyimpanan
            <select id="mzArsEditFolder">
              ${folders.map(f => `<option value="${esc(f.id)}"${f.id === activeItem.folderId ? " selected" : ""}>${esc(getFolderPathLabel(folders, f.id).replace(/^Arsip \/ /, ""))}</option>`).join("")}
            </select>
          </label>
          <label>Isi Arsip (Arab / Latin)
            <textarea id="mzArsEditIsi" dir="auto">${esc(activeItem.isiTeks || "")}</textarea>
          </label>
        </div>
      `;
    } else {
      const isiPlain = activeItem.isiTeks || "";
      const isiView = activeItem.isiHtml || esc(isiPlain).replace(/\n/g, "<br>");
      previewHtml = `
        <div class="mz-ars-prev-head">
          <div style="min-width:0;">
            <div class="mz-ars-prev-title">${esc(activeItem.judul || "Tanpa Judul")}</div>
            <div class="mz-ars-prev-meta">${esc(getFolderPathLabel(folders, activeItem.folderId))} · ${esc(activeItem.tanggal || "")}</div>
          </div>
        </div>
        <div class="mz-ars-prev-actions">
          ${activeItem._source === "lokal" ? `<button type="button" class="mz-ars-btn" onclick="mzArsToggleEdit(true)">✎ Edit</button>` : ""}
          <button type="button" class="mz-ars-btn" onclick="mzArsCopyActive()">📋 Salin</button>
          <button type="button" class="mz-ars-btn" onclick="mzArsReadAudio()">🔊 Audio</button>
          <button type="button" class="mz-ars-btn" onclick="mzArsExportPdf()">📄 PDF</button>
          <button type="button" class="mz-ars-btn" onclick="mzArsExportWord()">📝 Word</button>
          ${activeItem._source === "lokal" ? `<button type="button" class="mz-ars-btn" onclick="mzArsMoveItem('${esc(activeItem.id)}')">📁 Pindah</button>` : ""}
          ${activeItem._source === "lokal" ? `<button type="button" class="mz-ars-btn is-del" onclick="mzArsDeleteItem('${esc(activeItem.id)}')">🗑 Hapus</button>` : ""}
        </div>
        <div id="mzArsPrevContent" class="mz-ars-prev-content" dir="auto">${isiView || '<span style="opacity:.65;">Arsip ini belum memiliki isi teks.</span>'}</div>
      `;
    }

    const activeFolderObj = folders.find(f => f.id === activeFolderId);
    root.innerHTML = `
      <div class="mz-ars-toolbar">
        <div class="mz-ars-search-wrap">
          <input id="cariArsip" type="text" value="${esc(searchQuery)}" placeholder="Cari judul, pembahasan, atau istilah Arab..." oninput="mzArsOnSearch(this.value)" onkeydown="if(event.key==='Enter') jalankanCariArsip()">
          <button type="button" class="mz-ars-btn" onclick="jalankanCariArsip()">Cari</button>
        </div>
        <div class="mz-ars-tb-acts">
          <button type="button" class="mz-ars-btn" onclick="mzArsNewFolder(null)">＋ Folder</button>
          <button type="button" class="mz-ars-btn is-active" onclick="mzArsNewItem()">＋ Arsip</button>
          <button type="button" class="mz-ars-btn${ocrOpen ? " is-active" : ""}" onclick="mzArsToggleOcr()">📷 OCR</button>
          <button type="button" class="mz-ars-btn" onclick="muatDaftarDriveArsip()">☁ Drive</button>
        </div>
      </div>

      <div class="mz-ars-breadcrumb">
        <span style="opacity:.7;font-size:11px;">Lokasi:</span>
        ${bcHtml}
        ${activeFolderObj ? `<button type="button" class="mz-ars-bc-add" onclick="mzArsNewFolder('${esc(activeFolderObj.id)}')">＋ Subfolder di sini</button>` : ""}
      </div>

      <div class="mz-ars-split">
        <!-- SPLIT KIRI: POHON FOLDER BERCABANG -->
        <aside class="mz-ars-pane mz-ars-left">
          <div class="mz-ars-pane-head">
            <span>FOLDER</span>
            <button type="button" class="mz-ars-mini-ico" title="Buat folder baru" onclick="mzArsNewFolder(null)">＋</button>
          </div>
          <div class="mz-ars-tree">${treeHtml}</div>
        </aside>

        <!-- SPLIT TENGAH: SUBFOLDER & FILE -->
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

        <!-- SPLIT KANAN: PRATINJAU -->
        <main class="mz-ars-pane mz-ars-right">
          ${previewHtml}
        </main>
      </div>
    `;
  }

  window.MZAI_MODULES.arsip = function (content) {
    content.innerHTML = `
      <div class="bahtsul-header" style="margin-bottom:10px;">
        <h2>ARSIP MUSYAWARAH</h2>
        <p>Penjelajah Arsip 3-Panel · Folder Bercabang · AI OCR &amp; Google Drive</p>
      </div>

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
          <button type="button" class="mz-ars-btn" onclick="simpanOcrArsipKeDrive()">☁ Simpan Drive</button>
        </div>
        <div class="mz-ocr-preview-wrap" style="display:none;margin-bottom:8px;text-align:center;"><img id="previewOcrArsip" alt="Pratinjau" style="max-width:100%;max-height:180px;border-radius:8px;display:none;margin:0 auto;"></div>
        <div id="statusOcrArsip" style="font-size:12px;margin-bottom:6px;opacity:.85;">Status: Siap memindai foto dokumen rujukan.</div>
        <textarea id="hasilOcrArsip" dir="auto" placeholder="Teks hasil OCR akan muncul di sini..." style="width:100%;min-height:120px;"></textarea>
      </div>

      <div id="mzArsExplorerRoot" class="mz-ars-shell"></div>
      <div id="statusArsip" style="font-size:12px;margin-top:8px;opacity:.85;"></div>
      <div id="daftarDriveArsip" style="margin-top:8px;"></div>
    `;
    renderArsipExplorer();
  };

  // === AKSI EXPLORER ===
  window.mzArsToggleExpand = function (id) {
    if (expandedFolders.has(id)) expandedFolders.delete(id);
    else expandedFolders.add(id);
    renderArsipExplorer();
  };
  window.mzArsSelectFolder = function (fid) {
    activeFolderId = fid;
    searchQuery = "";
    editMode = false;
    if (fid !== "__all__") expandedFolders.add(fid);
    renderArsipExplorer();
  };
  window.mzArsSelectItem = function (id) {
    activeItemId = id;
    editMode = false;
    renderArsipExplorer();
  };
  window.mzArsOnSearch = function (val) {
    searchQuery = String(val || "");
    renderArsipExplorer();
  };
  window.mzArsClearSearch = function () {
    searchQuery = "";
    renderArsipExplorer();
  };
  window.mzArsToggleOcr = function () {
    ocrOpen = !ocrOpen;
    const d = document.getElementById("mzArsOcrDrawer");
    if (d) d.style.display = ocrOpen ? "block" : "none";
    renderArsipExplorer();
  };
  window.mzArsNewFolder = function (parentIdOverride) {
    const folders = loadFolders();
    const pid = (parentIdOverride !== undefined && parentIdOverride !== null)
      ? parentIdOverride
      : (activeFolderId !== "__all__" ? activeFolderId : null);
    const parentObj = pid ? folders.find(f => f.id === pid) : null;
    const label = parentObj ? `Nama subfolder baru di dalam "${parentObj.name}":` : "Nama folder utama baru:";
    const name = (prompt(label) || "").trim();
    if (!name) return;
    const nf = { id: "f_" + Date.now().toString(36), name, parentId: pid || null, builtIn: false };
    folders.push(nf);
    saveFolders(folders);
    if (pid) expandedFolders.add(pid);
    expandedFolders.add(nf.id);
    activeFolderId = nf.id;
    renderArsipExplorer();
  };
  window.mzArsRenameFolder = function (fid) {
    const folders = loadFolders();
    const f = folders.find(x => x.id === fid);
    if (!f) return;
    const next = (prompt("Ubah nama folder:", f.name) || "").trim();
    if (!next) return;
    f.name = next;
    saveFolders(folders);
    renderArsipExplorer();
  };
  window.mzArsDeleteFolder = function (fid) {
    const folders = loadFolders();
    const f = folders.find(x => x.id === fid);
    if (!f || f.builtIn) return;
    if (!confirm(`Hapus folder "${f.name}"? (File di dalamnya akan dipindahkan ke folder induk)`)) return;
    const items = loadItems();
    const targetPid = f.parentId || "f_riil";
    items.forEach(it => { if (it.folderId === fid) it.folderId = targetPid; });
    folders.forEach(x => { if (x.parentId === fid) x.parentId = f.parentId || null; });
    const nextFolders = folders.filter(x => x.id !== fid);
    saveItems(items);
    saveFolders(nextFolders);
    if (activeFolderId === fid) activeFolderId = targetPid;
    renderArsipExplorer();
  };
  window.mzArsNewItem = function () {
    const judul = (prompt("Judul arsip / catatan baru:") || "").trim();
    if (!judul) return;
    const folders = loadFolders();
    const fid = activeFolderId !== "__all__" ? activeFolderId : (folders[0] ? folders[0].id : "f_riil");
    const fObj = folders.find(x => x.id === fid);
    const items = loadItems();
    const ni = {
      id: "ars_" + Date.now().toString(36),
      folderId: fid,
      kategori: fObj ? fObj.name : "Musyawarah Riil",
      judul,
      isiTeks: "",
      sumber: "Lokal",
      tanggal: new Date().toLocaleDateString("id-ID")
    };
    items.unshift(ni);
    saveItems(items);
    activeItemId = ni.id;
    editMode = true;
    renderArsipExplorer();
  };
  window.mzArsToggleEdit = function (on) {
    editMode = !!on;
    renderArsipExplorer();
  };
  window.mzArsSaveEdit = function () {
    const items = loadItems();
    const it = items.find(x => x.id === activeItemId);
    if (!it) return;
    it.judul = (document.getElementById("mzArsEditJudul")?.value || it.judul).trim();
    const nextFid = document.getElementById("mzArsEditFolder")?.value;
    if (nextFid) {
      it.folderId = nextFid;
      const f = loadFolders().find(x => x.id === nextFid);
      if (f) it.kategori = f.name;
    }
    it.isiTeks = document.getElementById("mzArsEditIsi")?.value || "";
    delete it.isiHtml;
    it.tanggal = new Date().toLocaleDateString("id-ID");
    saveItems(items);
    editMode = false;
    renderArsipExplorer();
  };
  window.mzArsMoveItem = function (id) {
    const folders = loadFolders();
    const listStr = folders.map((f, i) => `${i + 1}. ${getFolderPathLabel(folders, f.id).replace(/^Arsip \/ /, "")}`).join("\n");
    const pick = (prompt("Pindahkan ke folder nomor:\n" + listStr) || "").trim();
    const idx = Number(pick) - 1;
    if (isNaN(idx) || !folders[idx]) return;
    const items = loadItems();
    const it = items.find(x => x.id === id);
    if (!it) return;
    it.folderId = folders[idx].id;
    it.kategori = folders[idx].name;
    saveItems(items);
    activeFolderId = folders[idx].id;
    renderArsipExplorer();
  };
  window.mzArsDeleteItem = function (id) {
    if (!confirm("Hapus arsip ini secara permanen?")) return;
    const items = loadItems().filter(x => x.id !== id);
    saveItems(items);
    if (activeItemId === id) activeItemId = null;
    renderArsipExplorer();
  };
  window.mzArsCopyActive = async function () {
    const it = allCombinedItems().find(x => x.id === activeItemId);
    if (!it) return;
    const txt = (it.judul ? it.judul + "\n\n" : "") + (it.isiTeks || "");
    try { await navigator.clipboard.writeText(txt); }
    catch (_) { const t = document.createElement("textarea"); t.value = txt; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); }
    const st = document.getElementById("statusArsip");
    if (st) st.textContent = "✓ Teks arsip berhasil disalin.";
  };
  window.mzArsReadAudio = function () {
    const it = allCombinedItems().find(x => x.id === activeItemId);
    if (!it || !window.MZEditorTools) return;
    let tmp = document.getElementById("mzArsAudioTmp");
    if (!tmp) { tmp = document.createElement("textarea"); tmp.id = "mzArsAudioTmp"; tmp.style.display = "none"; document.body.appendChild(tmp); }
    tmp.value = it.isiTeks || "";
    window.MZEditorTools.bacaAudio("mzArsAudioTmp", { peran: "moderator", statusEl: "statusArsip" });
  };
  window.mzArsExportPdf = function () {
    const it = allCombinedItems().find(x => x.id === activeItemId);
    if (it && window.MZEditorTools) window.MZEditorTools.eksporCetakPDF(it.judul || "Arsip Santri AI", it.isiTeks || "", { isHtml: false });
  };
  window.mzArsExportWord = function () {
    const it = allCombinedItems().find(x => x.id === activeItemId);
    if (it && window.MZEditorTools) window.MZEditorTools.eksporWordDoc(it.judul || "Arsip Santri AI", it.isiTeks || "");
  };
  window.mzArsSimpanOcrLokal = function () {
    const judul = (document.getElementById("ocrJudulArsip")?.value || "Arsip OCR").trim();
    const fid = document.getElementById("ocrKategoriArsip")?.value || "f_riil";
    const teks = (document.getElementById("hasilOcrArsip")?.value || "").trim();
    const st = document.getElementById("statusOcrArsip");
    if (!teks) { if (st) st.textContent = "Teks hasil OCR masih kosong."; return; }
    const f = loadFolders().find(x => x.id === fid);
    const items = loadItems();
    const ni = {
      id: "ars_" + Date.now().toString(36),
      folderId: fid,
      kategori: f ? f.name : "Musyawarah Riil",
      judul,
      isiTeks: teks,
      sumber: "AI OCR",
      tanggal: new Date().toLocaleDateString("id-ID")
    };
    items.unshift(ni);
    saveItems(items);
    activeFolderId = fid;
    activeItemId = ni.id;
    editMode = false;
    if (st) st.textContent = "✓ Tersimpan di folder: " + (f ? f.name : "Arsip");
    renderArsipExplorer();
  };

  // === INTEGRASI OCR & GOOGLE DRIVE (DIPERTAHANKAN) ===
  function jalankanOcrDokumenArsip(file) {
    if (!file || !window.MZEditorTools) return;
    window.MZEditorTools.tampilkanPreviewGambar(file, "previewOcrArsip");
    window.MZEditorTools.ocrKeTarget(file, "hasilOcrArsip", { lang: "ara+ind", statusEl: "statusOcrArsip" });
  }
  function simpanOcrArsipKeDrive() {
    const judul = (document.getElementById("ocrJudulArsip")?.value || "Arsip_OCR").trim();
    const fid = document.getElementById("ocrKategoriArsip")?.value || "f_riil";
    const f = loadFolders().find(x => x.id === fid);
    const kategori = f ? f.name : "Musyawarah Riil";
    const teks = (document.getElementById("hasilOcrArsip")?.value || "").trim();
    const statusEl = document.getElementById("statusOcrArsip");
    if (!teks) { if (statusEl) statusEl.textContent = "Teks hasil OCR masih kosong."; return; }
    const konten = "JUDUL: " + judul + "\nKATEGORI: " + kategori + "\nTANGGAL: " + new Date().toLocaleString("id-ID") + "\n\n" + teks;
    window.MZEditorTools.simpanKeDrive("Arsip_Musyawarah", judul, konten, statusEl);
  }
  function muatDaftarDriveArsip() {
    const statusEl = document.getElementById("statusArsip");
    if (!window.MZEditorTools) return;
    if (statusEl) statusEl.textContent = "Memuat daftar file Google Drive...";
    window.MZEditorTools.ambilDaftarDrive("Arsip_Musyawarah", statusEl).then(function (res) {
      const files = (res && res.files) || [];
      remoteCache = remoteCache.filter(x => x._source !== "drive");
      files.forEach(f => {
        remoteCache.push({
          id: "drv_" + f.fileId,
          fileId: f.fileId,
          folderId: activeFolderId !== "__all__" ? activeFolderId : "f_riil",
          judul: f.namaFile,
          tanggal: f.diperbarui || "",
          isiTeks: "",
          _source: "drive"
        });
      });
      if (statusEl) statusEl.textContent = files.length ? (`${files.length} file Google Drive dimuat.`) : "Belum ada file di Maktabah_Zuhry_DB/Arsip_Musyawarah.";
      renderArsipExplorer();
    }).catch(function () {});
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

  window.jalankanOcrDokumenArsip = jalankanOcrDokumenArsip;
  window.simpanOcrArsipKeDrive = simpanOcrArsipKeDrive;
  window.muatDaftarDriveArsip = muatDaftarDriveArsip;
  window.jalankanCariArsip = jalankanCariArsip;
  window.pilihKategoriArsip = pilihKategoriArsip;
  window.mzArsRender = renderArsipExplorer;
})();
