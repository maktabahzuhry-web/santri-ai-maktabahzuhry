/* =========================================================
   MODUL 05: ARSIP MUSYAWARAH — EXPLORER 3-SPLIT (v185)
   Menggunakan shell & tombol IDENTIK dengan MAKTABAH DIGITAL
   (mz-exp-shell, mz-exp-header, mz-exp-cmdbar, mz-exp-grid)
   sehingga tampilan, fullscreen, 4 tema x 2 mode seragam 100%.
========================================================= */
window.MZAI_MODULES = window.MZAI_MODULES || {};

(function () {
  const KUNCI_FOLDERS = "mzai_arsip_folders_v1";
  const KUNCI_ITEMS = "mzai_arsip_lokal_v1";

  const DEFAULT_FOLDERS = [
    { id: "f_riil", name: "Musyawarah Riil", parentId: null, builtIn: true },
    { id: "f_ai", name: "Musyawarah Antar AI", parentId: null, builtIn: true },
    { id: "f_diskusi", name: "Diskusi Keilmuan", parentId: null, builtIn: true },
    { id: "f_piss", name: "Arsip PISS-KTB", parentId: "f_diskusi", builtIn: true },
    { id: "f_nasihat", name: "Nasihat Spiritual", parentId: null, builtIn: true }
  ];

  const PORTAL_BAHTSUL = [
    { g: "Lokal / Nusantara", name: "PISS-KTB (Pustaka Ilmu Sunni Salafiyah)", url: "https://www.piss-ktb.com/" },
    { g: "Lokal / Nusantara", name: "NU Online — Bahtsul Masail", url: "https://islam.nu.or.id/bahtsul-masail" },
    { g: "Lokal / Nusantara", name: "BincangSyariah", url: "https://bincangsyariah.com/" },
    { g: "Lokal / Nusantara", name: "MUI — Fatwa Majelis Ulama Indonesia", url: "https://mui.or.id/fatwa/" },
    { g: "Lokal / Nusantara", name: "Lirboyo.net", url: "https://lirboyo.net/" },
    { g: "Lokal / Nusantara", name: "KonsultasiSyariah", url: "https://konsultasisyariah.com/" },
    { g: "Lokal / Nusantara", name: "Rumaysho", url: "https://rumaysho.com/" },
    { g: "Lokal / Nusantara", name: "NU Online — Syariah", url: "https://islam.nu.or.id/syariah" },
    { g: "Mesir", name: "Dar al-Ifta al-Misriyyah (دار الإفتاء المصرية)", url: "https://www.dar-alifta.org/ar/fatawa" },
    { g: "Mesir", name: "Portal Resmi Al-Azhar (بوابة الأزهر)", url: "https://www.azhar.eg/" },
    { g: "Mesir", name: "Dar al-Ifta — English Fatwas", url: "https://www.dar-alifta.org/en/fatwa" },
    { g: "Timur Tengah & Global", name: "IslamWeb Fatwa (إسلام ويب)", url: "https://www.islamweb.net/ar/fatwa/" },
    { g: "Timur Tengah & Global", name: "IslamQA (الإسلام سؤال وجواب)", url: "https://islamqa.info/ar" },
    { g: "Timur Tengah & Global", name: "Al-Dorar al-Saniyyah (الدرر السنية)", url: "https://dorar.net/" },
    { g: "Timur Tengah & Global", name: "Maktabah Shamela (المكتبة الشاملة)", url: "https://shamela.ws/" },
    { g: "Timur Tengah & Global", name: "Al-Maktaba al-Waqfiyya (المكتبة الوقفية)", url: "https://waqfeya.net/" },
    { g: "Timur Tengah & Global", name: "Bin Baz Official (ابن باز)", url: "https://binbaz.org.sa/fatwas" }
  ];

  let activeFolderId = "__all__";
  let activeItemId = null;
  let searchQuery = "";
  let selectMode = false;
  let selectedIds = new Set();
  const historyUndo = [];
  const historyRedo = [];
  const HISTORY_MAX = 25;

  function cloneStateSnapshot() {
    return {
      items: JSON.parse(JSON.stringify(loadItems())),
      folders: JSON.parse(JSON.stringify(loadFolders())),
      activeFolderId: activeFolderId
    };
  }
  function pushUndoSnapshot() {
    try {
      historyUndo.push(cloneStateSnapshot());
      if (historyUndo.length > HISTORY_MAX) historyUndo.shift();
      historyRedo.length = 0;
    } catch (_) {}
  }
  function applySnapshot(snap) {
    if (!snap) return;
    saveItems(Array.isArray(snap.items) ? snap.items : []);
    saveFolders(Array.isArray(snap.folders) ? snap.folders : []);
    if (snap.activeFolderId) activeFolderId = snap.activeFolderId;
    selectedIds.clear();
    renderArsipView();
  }
  window.mzArsUndo = function () {
    if (!historyUndo.length) return;
    historyRedo.push(cloneStateSnapshot());
    const prev = historyUndo.pop();
    applySnapshot(prev);
    setStatus("↶ Undo berhasil");
    if (typeof mzShowToast === "function") mzShowToast("↶ Perubahan dibatalkan (Undo).");
  };
  window.mzArsRedo = function () {
    if (!historyRedo.length) return;
    historyUndo.push(cloneStateSnapshot());
    const nxt = historyRedo.pop();
    applySnapshot(nxt);
    setStatus("↷ Redo berhasil");
    if (typeof mzShowToast === "function") mzShowToast("↷ Perubahan diulang (Redo).");
  };
  window.mzArsToggleSelectMode = function () {
    selectMode = !selectMode;
    if (!selectMode) selectedIds.clear();
    renderArsipView();
  };
  window.mzArsToggleSelectItem = function (id) {
    const k = String(id || "");
    if (!k) return;
    if (selectedIds.has(k)) selectedIds.delete(k);
    else selectedIds.add(k);
    renderArsipView();
  };
  window.mzArsSelectAllVisible = function () {
    const folders = loadFolders();
    const desc = activeFolderId === "__all__" ? null : getDescendantIds(folders, activeFolderId);
    const q = searchQuery.toLowerCase().trim();
    const localItems = loadItems().filter(it => {
      const inFolder = !desc || desc.has(it.folderId);
      const hay = (String(it.judul || "") + " " + String(it.tag || "") + " " + String(it.bab || "") + " " + String(it.bidang || "") + " " + String(it.isiTeks || "")).toLowerCase();
      return q ? hay.includes(q) : inFolder;
    });
    if (localItems.length && localItems.every(it => selectedIds.has(String(it.id)))) {
      selectedIds.clear();
    } else {
      localItems.forEach(it => selectedIds.add(String(it.id)));
    }
    renderArsipView();
  };
  window.mzArsMoveSelected = function () {
    if (!selectedIds.size) {
      if (typeof mzShowToast === "function") mzShowToast("Pilih minimal 1 file arsip lokal terlebih dahulu.");
      return;
    }
    const targetFid = document.getElementById("mzArsMoveTarget")?.value;
    if (!targetFid) return;
    const folders = loadFolders();
    const fObj = folders.find(f => f.id === targetFid);
    if (!fObj) return;
    pushUndoSnapshot();
    const items = loadItems();
    let moved = 0;
    items.forEach(it => {
      if (selectedIds.has(String(it.id))) {
        it.folderId = targetFid;
        it.kategori = fObj.name;
        it.ts = Date.now();
        moved++;
      }
    });
    saveItems(items);
    selectedIds.clear();
    selectMode = false;
    activeFolderId = targetFid;
    renderArsipView();
    setStatus("📂 " + moved + " arsip dipindah ke " + fObj.name);
    if (typeof mzShowToast === "function") mzShowToast("📂 " + moved + ' arsip dipindah ke "' + fObj.name + '". (Bisa Undo)');
  };
  const BIDANG_KEILMUAN_41 = ["Fiqih Ibadah", "Fiqih Muamalah", "Fiqih Munakahat", "Fiqih Jinayat", "Fiqih Siyasah", "Fiqih Mawaris", "Fiqih Kontemporer", "Ushul Fiqih", "Qawaid Fiqhiyyah", "Maqashid Syariah", "Tafsir", "Ulumul Qur'an", "Tajwid", "Qira'at", "Rasm Utsmani", "Hadits", "Musthalah Hadits", "Ilmu Rijal", "Takhrij Hadits", "Aqidah", "Ilmu Kalam", "Tasawuf", "Akhlak", "Filsafat Islam", "Nahwu", "Shorof", "Balaghah", "Ma'ani", "Bayan", "Badi'", "Ilmu Lughah", "Fiqhul Lughah", "Arudh", "Qafiyah", "Adab", "Khat", "Mantiq", "Tarikh Islam", "Sirah Nabawiyah", "Ilmu Falak", "Ilmu Hisab"];

  let d1MatchedIds = null;
  let d1SearchItems = [];
  let d1SearchTimer = null;
  let d1SearchEngine = "";
  let d1LastQuery = "";

  function triggerD1ArsipSearch(rawQ) {
    const q = String(rawQ || "").trim();
    if (d1SearchTimer) { clearTimeout(d1SearchTimer); d1SearchTimer = null; }
    if (!q || q.length < 2) {
      d1MatchedIds = null; d1SearchItems = []; d1SearchEngine = ""; d1LastQuery = "";
      return;
    }
    d1SearchTimer = setTimeout(async () => {
      try {
        const r = await fetch(getWorkerBase() + "/api/d1/unified-search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: q, sources: ["arsip"], limit: 30 })
        });
        const d = await r.json().catch(() => ({}));
        if (searchQuery.trim() !== q) return;
        if (d && d.ok && Array.isArray(d.arsip)) {
          d1LastQuery = q;
          d1SearchEngine = d.engine || "d1-fts5";
          d1MatchedIds = new Set(d.arsip.map(x => String(x.id || "")));
          d1SearchItems = d.arsip;
          if (typeof hfItems !== "undefined" && Array.isArray(hfItems)) {
            const seen = new Set(hfItems.map(x => String(x.id || "")));
            d.arsip.forEach(x => {
              if (x.id && !seen.has(String(x.id))) {
                hfItems.push(Object.assign({ _source: "hf", _d1: true }, x));
                seen.add(String(x.id));
              }
            });
          }
          renderArsipView();
        }
      } catch (_) {}
    }, 220);
  }
  let sortMode = "fav";
  let rightMode = "preview"; // preview | edit | web | ocr | converter
  let expandedFolders = new Set(); // Subfolder seperti Arsip PISS-KTB TERSEMBUNYI hingga induk diklik!
  let hfCache = [];
  let _arsPortalLastUrl = PORTAL_BAHTSUL[0].url;
  let _arsPortalWatchTimer = 0;
  let _arsPortalShown = false;
  let _arsPortalRaf = 0;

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
    const st = document.getElementById("mzArsStatusBadge");
    if (st) st.textContent = msg;
  }

  function hasNativePortalBrowser() {
    return !!(window.AndroidLauncher && typeof window.AndroidLauncher.showEmbeddedAiForKey === "function");
  }
  function stopArsPortalWatcher() {
    if (_arsPortalWatchTimer) { clearInterval(_arsPortalWatchTimer); _arsPortalWatchTimer = 0; }
  }
  window.mzArsHideNativePortal = function () {
    _arsPortalShown = false;
    stopArsPortalWatcher();
    if (window.AndroidLauncher && typeof window.AndroidLauncher.hideEmbeddedAi === "function") {
      try { window.AndroidLauncher.hideEmbeddedAi(); } catch (_) {}
    }
  };
  function startArsPortalWatcher() {
    stopArsPortalWatcher();
    _arsPortalWatchTimer = setInterval(function () {
      const host = document.getElementById("mzArsPortalStage");
      const ok = !!(host && host.isConnected && host.offsetParent !== null && rightMode === "web");
      if (!ok) { window.mzArsHideNativePortal(); return; }
      const r = host.getBoundingClientRect();
      if (r.width < 40 || r.height < 40 || r.bottom <= 0 || r.top >= (window.innerHeight || 768)) {
        window.mzArsHideNativePortal();
      }
    }, 200);
  }
  let _arsPortalRO = null;
  function syncArsNativePortalRect(forceLoad) {
    if (!hasNativePortalBrowser() || rightMode !== "web") return;
    const host = document.getElementById("mzArsPortalStage");
    if (!host || !host.isConnected) { window.mzArsHideNativePortal(); return; }
    const r = host.getBoundingClientRect();
    if (r.width < 40 || r.height < 40 || r.bottom <= 0 || r.top >= (window.innerHeight || 768)) {
      window.mzArsHideNativePortal(); return;
    }
    try {
      window.AndroidLauncher.showEmbeddedAiForKey(
        "portal_bahtsul", _arsPortalLastUrl,
        Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height),
        window.innerWidth || 1024, window.innerHeight || 768
      );
      _arsPortalShown = true;
      startArsPortalWatcher();
      if (forceLoad && typeof window.AndroidLauncher.loadEmbeddedAiUrl === "function") {
        window.AndroidLauncher.loadEmbeddedAiUrl("portal_bahtsul", _arsPortalLastUrl);
      }
      if (!_arsPortalRO && typeof ResizeObserver === "function") {
        _arsPortalRO = new ResizeObserver(function () {
          if (rightMode === "web") syncArsNativePortalRect(false);
        });
        _arsPortalRO.observe(host);
      }
    } catch (_) {}
  }
  window.addEventListener("resize", function () {
    if (_arsPortalRaf || !hasNativePortalBrowser() || rightMode !== "web") return;
    _arsPortalRaf = requestAnimationFrame(function () { _arsPortalRaf = 0; syncArsNativePortalRect(false); });
  });
  document.addEventListener("visibilitychange", function () { if (document.hidden) window.mzArsHideNativePortal(); });

  function loadFolders() {
    let arr = [];
    try { arr = JSON.parse(localStorage.getItem(KUNCI_FOLDERS) || "[]"); } catch (_) {}
    if (!Array.isArray(arr) || !arr.length) {
      arr = DEFAULT_FOLDERS.map(f => Object.assign({}, f));
      saveFolders(arr);
      return arr;
    }
    // Pastikan subfolder default Arsip PISS-KTB selalu ada di dalam Diskusi Keilmuan
    if (!arr.some(f => f.id === "f_piss")) {
      arr.push({ id: "f_piss", name: "Arsip PISS-KTB", parentId: "f_diskusi", builtIn: true });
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
      "arsip piss-ktb": "f_piss",
      "nasihat spiritual": "f_nasihat"
    };
    arr.forEach(it => {
      if (!it.id) { it.id = "ars_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6); changed = true; }
      if (!it.folderId) { it.folderId = catMap[String(it.kategori || "").toLowerCase().trim()] || "f_riil"; changed = true; }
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
        if (f.parentId && out.has(f.parentId) && !out.has(f.id)) { out.add(f.id); added = true; }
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
    return chain.join(" › ") || "Musyawarah Riil";
  }

  function allCombinedItems() {
    const local = loadItems().map(it => Object.assign({ _source: "lokal" }, it));
    const localIds = new Set(local.map(x => x.id));
    const hfOnly = hfCache.filter(x => x && !localIds.has(x.id)).map(it => Object.assign({ _source: "hf" }, it));
    return local.concat(hfOnly);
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

  // Subfolder disembunyikan sampai folder induk diklik, menjorok ke kanan, TANPA ikon panah!
  function renderTreeNodes(folders, items, parentId, depth) {
    const children = folders.filter(f => (f.parentId || null) === (parentId || null));
    if (!children.length) return "";
    return children.map(f => {
      const hasSub = folders.some(x => x.parentId === f.id);
      const isExp = expandedFolders.has(f.id);
      const isAct = activeFolderId === f.id;
      const desc = getDescendantIds(folders, f.id);
      const count = items.filter(it => desc.has(it.folderId)).length;
      const padLeft = depth === 0 ? 10 : (10 + depth * 22);
      const row = `
        <button type="button" class="mz-exp-nav-item${isAct ? " active" : ""}${depth > 0 ? " is-sub" : ""}" style="padding-left:${padLeft}px;" onclick="mzArsSelectFolder('${esc(f.id)}')">
          <span class="mz-exp-folder-ico" aria-hidden="true">${isAct ? "📂" : "📁"}</span>
          <span class="mz-exp-nav-label">${esc(f.name)}</span>
          <span class="mz-exp-nav-badge">${count}</span>
          ${!f.builtIn ? `<span role="button" tabindex="0" title="Hapus Folder ${esc(f.name)}" onclick="event.stopPropagation();mzArsDeleteFolder('${esc(f.id)}')" style="margin-left:4px;font-size:11px;opacity:.65;padding:0 3px;border-radius:4px;">🗑</span>` : ""}
        </button>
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

  function buildArsOcrRightHtml() {
    const inner = (typeof window.buatHtmlPanelOcrKitabMaktabah === "function")
      ? window.buatHtmlPanelOcrKitabMaktabah()
      : `<div id="panelOcrKitabMaktabah" class="mz-exp-ocr-clean">
          <div class="mz-exp-ocr-inputs">
            <input id="ocrJudulKitab" type="text" placeholder="Judul arsip / dokumen...">
            <input id="ocrHalamanKitab" type="number" min="1" placeholder="Hal.">
          </div>
          <div class="mz-ocr-mode-bar">
            <label for="modeBacaOcrKitab">Mode Pembaca:</label>
            <select id="modeBacaOcrKitab" class="mz-ocr-mode-select">
              <option value="auto" selected>🤝 Auto (AI Vision + Fallback OCR)</option>
              <option value="ai">🧠 Pembaca Halaman AI (Scan/Arab)</option>
              <option value="ocr">🔤 OCR Cepat (Tesseract / Teks PDF)</option>
            </select>
          </div>
          <div class="mz-exp-ocr-row mz-exp-ocr-row-3">
            <label class="mz-exp-ocr-btn"><span>📷</span><span>Foto Kamera</span><input type="file" accept="image/*" capture="environment" style="display:none" onchange="window.jalankanOcrFotoKitabMaktabah && jalankanOcrFotoKitabMaktabah(this.files[0]); this.value='';"></label>
            <label class="mz-exp-ocr-btn"><span>🖼️</span><span>Gambar</span><input type="file" accept="image/*" style="display:none" onchange="window.jalankanOcrFotoKitabMaktabah && jalankanOcrFotoKitabMaktabah(this.files[0]); this.value='';"></label>
            <label class="mz-exp-ocr-btn mz-exp-ocr-btn-pdf"><span>📄</span><span>Upload PDF</span><input type="file" accept="application/pdf,.pdf" style="display:none" onchange="window.tanganiUploadPdfKitabMaktabah && tanganiUploadPdfKitabMaktabah(this.files[0]); this.value='';"></label>
          </div>
          <div id="statusOcrKitab" class="mz-exp-ocr-status">Status: Siap menerima foto atau PDF.</div>
          <textarea id="hasilOcrKitab" dir="auto" placeholder="Teks hasil pembacaan AI / OCR akan muncul di sini..." class="mz-exp-ocr-textarea"></textarea>
        </div>`;
    return `
      <div class="mz-exp-pane-head" style="display:flex;justify-content:space-between;align-items:center;">
        <span>📷 OCR &amp; PEMBACA DOKUMEN</span>
        <span style="display:flex;gap:5px;">
          <button type="button" class="mz-exp-cmd" style="height:26px;padding:0 10px;" onclick="mzArsKirimOcrKeArsip()">💾 Simpan ke Arsip</button>
          <button type="button" class="mz-exp-cmd" style="height:26px;padding:0 9px;" onclick="mzArsSetRightMode('preview')">✕</button>
        </span>
      </div>
      <div class="mz-exp-preview-scroll">${inner}</div>
    `;
  }

  function buildArsWebRightHtml() {
    const groups = [...new Set(PORTAL_BAHTSUL.map(p => p.g))];
    const opts = groups.map(g =>
      `<optgroup label="${esc(g)}">${PORTAL_BAHTSUL.filter(p => p.g === g).map(p => `<option value="${esc(p.url)}"${p.url === _arsPortalLastUrl ? " selected" : ""}>${esc(p.name)}</option>`).join("")}</optgroup>`
    ).join("");
    const native = hasNativePortalBrowser();
    return `
      <div class="mz-exp-pane-head" style="display:flex;justify-content:space-between;align-items:center;padding:6px 10px;">
        <span>🌐 BROWSER BAHTSUL MASAIL</span>
        <button type="button" class="mz-ars-icon-btn" onclick="mzArsSetRightMode('preview')" title="Tutup Browser">✕</button>
      </div>
      <div class="mz-ars-web-bar">
        <select id="mzArsPortalSel" onchange="mzArsLoadPortalUrl(this.value)" title="Pilih web kumpulan hasil bahtsul masail">${opts}</select>
        <button type="button" class="mz-ars-icon-btn" onclick="mzArsTogglePortalSearch()" title="Cari di web terpilih">🔍</button>
        <button type="button" class="mz-ars-icon-btn" onclick="mzArsPortalNav('back')" title="Kembali">←</button>
        <button type="button" class="mz-ars-icon-btn" onclick="mzArsPortalNav('reload')" title="Muat ulang">↻</button>
        <button type="button" class="mz-ars-icon-btn" onclick="mzArsOpenPortalExternal()" title="Buka di browser luar">↗</button>
      </div>
      <div id="mzArsPortalSearchRow" class="mz-ars-web-search-row" style="display:none;">
        <input id="mzArsPortalSearchInput" type="text" placeholder="Ketik kata kunci masalah bahtsul masail..." onkeydown="if(event.key==='Enter')mzArsRunPortalSearch()">
        <button type="button" class="mz-ars-icon-btn" style="width:auto;padding:0 10px;" onclick="mzArsRunPortalSearch()">Cari</button>
      </div>
      <div id="mzArsPortalStage" class="mz-ars-portal-stage">
        ${native
          ? `<div style="padding:18px;text-align:center;opacity:.7;font-size:12px;">Memuat browser mengambang...</div>`
          : `<div class="mz-ars-web-fallback">
              <div style="font-size:13.5px;font-weight:800;margin-bottom:6px;">Pratinjau Portal Bahtsul Masail</div>
              <p style="font-size:12px;opacity:.82;margin:0 0 12px;line-height:1.5;">Di APK Android, halaman web tampil langsung di seluruh area ini. Di browser desktop, klik tombol berikut:</p>
              <a class="mz-exp-cmd" style="text-decoration:none;display:inline-flex;padding:8px 14px;" href="${esc(_arsPortalLastUrl)}" target="_blank" rel="noopener">↗ Buka ${esc(_arsPortalLastUrl)}</a>
            </div>`
        }
      </div>
      <div class="mz-ars-web-quick">
        <input id="mzArsWebPaste" type="text" dir="auto" placeholder="Tempel ringkasan / ibarat dari web untuk ditulis ulang & diarsipkan...">
        <button type="button" class="mz-ars-quick-btn" onclick="mzArsRewriteAndSave()">✦ Arsipkan</button>
      </div>
    `;
  }

  function buildArsConverterRightHtml() {
    const activeItem = activeItemId ? allCombinedItems().find(x => x.id === activeItemId) : null;
    const sample = activeItem ? (activeItem.isiTeks || "") : "";
    return `
      <div class="mz-exp-pane-head" style="display:flex;justify-content:space-between;align-items:center;">
        <span>⇄ KONVERTER DOKUMEN DUA ARAH BEBAS</span>
        <button type="button" class="mz-exp-cmd" style="height:26px;padding:0 9px;" onclick="mzArsSetRightMode('preview')">✕</button>
      </div>
      <div class="mz-exp-preview-scroll" style="padding:14px;display:flex;flex-direction:column;gap:10px;">
        <div style="font-size:12.5px;opacity:.86;line-height:1.5;">
          Konversi bebas dua arah antara <b>PDF, DOCX, HTML, Markdown (.md), TXT, JSON, dan CSV</b>.
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <label class="mz-exp-cmd" style="cursor:pointer;justify-content:center;">
            <span>⬆ Pilih File Sumber</span>
            <input type="file" accept=".pdf,.docx,.doc,.html,.htm,.md,.txt,.csv,.json,text/*,application/pdf" style="display:none" onchange="mzArsConvLoadFile(this.files[0]); this.value='';">
          </label>
          <select id="mzArsConvTarget" class="mz-ars-sort-sel" style="height:36px;width:100% !important;max-width:none !important;">
            <option value="html">→ HTML (.html)</option>
            <option value="pdf">→ PDF (Cetak / Simpan PDF)</option>
            <option value="doc">→ Word (.doc)</option>
            <option value="md">→ Markdown (.md)</option>
            <option value="txt">→ Teks Polos (.txt)</option>
            <option value="json">→ JSON (.json)</option>
            <option value="csv">→ CSV (.csv)</option>
          </select>
        </div>
        <input id="mzArsConvTitle" type="text" value="${esc(activeItem ? (activeItem.judul || "Hasil_Konversi") : "Hasil_Konversi")}" placeholder="Nama file hasil..." style="padding:8px 10px;border-radius:8px;border:1.2px solid var(--pk-border-strong,var(--pk-border));background:var(--pk-input-bg,var(--pk-surface));color:var(--pk-ink);font-size:13px;">
        <textarea id="mzArsConvText" dir="auto" placeholder="Teks sumber (otomatis terisi saat upload atau dari arsip aktif)..." style="min-height:240px;padding:10px;border-radius:9px;border:1.2px solid var(--pk-border-strong,var(--pk-border));background:var(--pk-input-bg,var(--pk-surface));color:var(--pk-ink);font-size:13.5px;line-height:1.65;">${esc(sample)}</textarea>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="mz-exp-cmd" onclick="mzArsConvExport()">⬇ Konversi &amp; Unduh</button>
          <button type="button" class="mz-exp-cmd" onclick="mzArsConvSaveAsArsip()">💾 Simpan ke Arsip</button>
        </div>
      </div>
    `;
  }

  function renderArsipView() {
    const shell = document.getElementById("mzArsExpShell");
    if (!shell) return;
    if (rightMode !== "web") window.mzArsHideNativePortal();

    const folders = loadFolders();
    const items = allCombinedItems();
    const q = searchQuery.toLowerCase().trim();
    if (activeFolderId !== "__all__" && !folders.some(f => f.id === activeFolderId)) activeFolderId = "__all__";

    // Nav Scroll (Split Kiri) — identik Maktabah!
    const navEl = document.getElementById("mzArsNavScroll");
    if (navEl) {
      navEl.innerHTML = `
        <div class="mz-exp-nav-group-head">
          <span>KOLEKSI ARSIP</span>
          <span style="display:flex;gap:4px;align-items:center;">
            <button type="button" class="mz-exp-add-folder-btn" title="Tambah Folder / Subfolder" onclick="mzArsNewFolder()">＋</button>
            <button type="button" class="mz-exp-add-folder-btn" title="Hapus Folder Terpilih" onclick="mzArsDeleteFolder()">🗑</button>
          </span>
        </div>
        ${renderTreeNodes(folders, items, null, 0)}
        <button type="button" class="mz-exp-nav-item${activeFolderId === "__all__" ? " active" : ""}" style="padding-left:10px;margin-top:6px;" onclick="mzArsSelectFolder('__all__')">
          <span class="mz-exp-folder-ico" aria-hidden="true">🗂️</span>
          <span class="mz-exp-nav-label">Semua Arsip</span>
          <span class="mz-exp-nav-badge">${items.length}</span>
        </button>
      `;
    }

    // List (Split Tengah)
    const filtered = items.filter(it => {
      const desc = activeFolderId === "__all__" ? null : getDescendantIds(folders, activeFolderId);
      const inFolder = !desc || desc.has(it.folderId);
      const hay = (String(it.judul || "") + " " + String(it.tag || "") + " " + String(it.bab || "") + " " + String(it.bidang || "") + " " + String(it.isiTeks || "") + " " + String(it.kategori || "") + " " + String(it.ringkasan || "")).toLowerCase();
      const d1Hit = q && d1MatchedIds && d1LastQuery === searchQuery.trim() && d1MatchedIds.has(String(it.id || ""));
      return q ? (hay.includes(q) || !!d1Hit) : inFolder;
    });
    const visibleItems = sortItems(filtered);

    const listTitle = document.getElementById("mzArsListTitle");
    if (listTitle) listTitle.textContent = "ISI FOLDER · " + (activeFolderId === "__all__" ? "SEMUA ARSIP" : getFolderPathLabel(folders, activeFolderId).toUpperCase());
    const btnUndo = document.getElementById("mzArsBtnUndo");
    const btnRedo = document.getElementById("mzArsBtnRedo");
    const btnSel = document.getElementById("mzArsBtnSelectMode");
    if (btnUndo) { btnUndo.disabled = historyUndo.length === 0; btnUndo.style.opacity = historyUndo.length ? "1" : ".4"; }
    if (btnRedo) { btnRedo.disabled = historyRedo.length === 0; btnRedo.style.opacity = historyRedo.length ? "1" : ".4"; }
    if (btnSel) { btnSel.classList.toggle("active", selectMode); btnSel.textContent = selectMode ? "✕ Batal" : "☑ Pilih"; }
    const bulkBar = document.getElementById("mzArsBulkBar");
    if (bulkBar) {
      if (selectMode) {
        bulkBar.style.display = "flex";
        bulkBar.style.flexWrap = "wrap";
        bulkBar.style.alignItems = "center";
        bulkBar.style.gap = "6px";
        bulkBar.innerHTML =
          '<strong style="margin-right:auto;">' + selectedIds.size + ' dipilih</strong>' +
          '<button type="button" class="mz-exp-cmd" style="height:24px;padding:0 7px;font-size:11px;" onclick="mzArsSelectAllVisible()">Semua</button>' +
          '<select id="mzArsMoveTarget" style="height:24px;border-radius:6px;font-size:11px;padding:0 6px;max-width:140px;">' +
            folders.map(f => `<option value="${esc(f.id)}">${esc(getFolderPathLabel(folders, f.id))}</option>`).join("") +
          '</select>' +
          '<button type="button" class="mz-exp-cmd active" style="height:24px;padding:0 8px;font-size:11px;" onclick="mzArsMoveSelected()">📂 Pindah</button>';
      } else {
        bulkBar.style.display = "none";
      }
    }

    const crumbEl = document.getElementById("mzArsBreadcrumb");
    if (crumbEl) {
      const engTag = (q && d1SearchEngine && d1LastQuery === searchQuery.trim()) ? " · ⚡ D1" : "";
      crumbEl.innerHTML = `<span>🏠 Arsip</span><span class="mz-win11-sep">›</span><strong>${esc(getFolderPathLabel(folders, activeFolderId))}</strong><span class="mz-exp-crumb-book">${visibleItems.length} arsip${engTag}</span>`;
    }

    const listEl = document.getElementById("mzArsListScroll");
    if (listEl) {
      if (!visibleItems.length) {
        listEl.innerHTML = `<div style="padding:28px 14px;text-align:center;opacity:.75;font-size:12.5px;">Belum ada arsip di folder ini.<br><br><button type="button" class="mz-exp-cmd" onclick="mzArsOpenNewModal()">＋ Tambah Arsip</button></div>`;
      } else {
        listEl.innerHTML = visibleItems.map(it => {
          const isAct = activeItemId === it.id;
          const badge = it._source === "hf" ? "HF" : (it.tipeFile ? String(it.tipeFile).toUpperCase() : "Lokal");
          return `
            <button type="button" class="mz-exp-file-row${isAct && !selectMode ? " active" : ""}${selectMode && selectedIds.has(String(it.id)) ? " active" : ""}" onclick="${selectMode && it._source === "lokal" ? `mzArsToggleSelectItem('${esc(it.id)}')` : `mzArsSelectItem('${esc(it.id)}')`}">
              ${selectMode && it._source === "lokal" ? `<input type="checkbox" ${selectedIds.has(String(it.id)) ? "checked" : ""} onclick="event.stopPropagation();mzArsToggleSelectItem('${esc(it.id)}')" style="width:15px;height:15px;margin-right:4px;accent-color:#a8244d;cursor:pointer;">` : ""}
              <span class="mz-exp-file-ico" aria-hidden="true">${it.fav ? "⭐" : (it._source === "hf" ? "🌐" : "📄")}</span>
              <span class="mz-exp-file-meta">
                <strong>${esc(it.judul || "Tanpa Judul")}</strong>
                <small>${badge}${it.bidang ? " · " + esc(it.bidang) : ""}${it.bab ? " · " + esc(it.bab) : ""}</small>
              </span>
            </button>
          `;
        }).join("");
      }
    }

    // Active command button highlight
    const toggleCls = (id, on) => { const b = document.getElementById(id); if (b) b.classList.toggle("is-active", !!on); };
    toggleCls("mzArsCmdConv", rightMode === "converter");
    toggleCls("mzArsCmdWeb", rightMode === "web");
    toggleCls("mzArsCmdOcr", rightMode === "ocr");

    // Preview (Split Kanan)
    const prevEl = document.getElementById("mzArsPreviewPane");
    if (!prevEl) return;
    if (rightMode === "web") {
      prevEl.innerHTML = buildArsWebRightHtml();
      setTimeout(function () { syncArsNativePortalRect(true); }, 40); setTimeout(function () { syncArsNativePortalRect(false); }, 220); setTimeout(function () { syncArsNativePortalRect(false); }, 550);
      return;
    }
    if (rightMode === "ocr") {
      prevEl.innerHTML = buildArsOcrRightHtml();
      return;
    }
    if (rightMode === "converter") {
      prevEl.innerHTML = buildArsConverterRightHtml();
      return;
    }

    const activeItem = activeItemId ? items.find(it => it.id === activeItemId) : null;
    if (!activeItem) {
      prevEl.innerHTML = `
        <div class="mz-exp-pane-head">PRATINJAU ARSIP MUSYAWARAH</div>
        <div class="mz-exp-empty-preview">
          <div style="font-size:40px;margin-bottom:8px;">📚</div>
          <strong>Belum ada arsip dipilih</strong>
          <p>Pilih folder di kiri, lalu klik salah satu arsip di tengah untuk membaca, atau klik <b>Konversi</b>, <b>Web</b>, atau <b>OCR</b>.</p>
        </div>
      `;
      return;
    }

    if (rightMode === "edit" && activeItem._source === "lokal") {
      const sec = splitArsipSections(activeItem);
      const bidangOpts = BIDANG_KEILMUAN_41;
      prevEl.innerHTML = `
        <div class="mz-exp-pane-head" style="display:flex;justify-content:space-between;align-items:center;">
          <span>✏️ EDIT ARSIP</span>
          <span style="display:flex;gap:5px;">
            <button type="button" class="mz-exp-cmd active" style="height:26px;padding:0 10px;" onclick="mzArsSaveEdit()">💾 Simpan</button>
            <button type="button" class="mz-exp-cmd" style="height:26px;padding:0 9px;" onclick="mzArsSetRightMode('preview')">Batal</button>
          </span>
        </div>
        <div class="mz-exp-preview-scroll" style="padding:14px;display:flex;flex-direction:column;gap:9px;">
          <div style="display:flex;flex-direction:column;gap:6px;padding:10px 12px;border-radius:10px;border:1px dashed var(--pk-border-strong,var(--pk-border));background:rgba(128,128,128,0.06);">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <input id="mzArsEditFileInput" type="file" accept=".txt,.pdf,.docx,.doc,.html,.htm,.md" style="display:none;" onchange="mzArsHandleFileForForm(this, 'mzArsEdit')">
              <button type="button" class="mz-exp-cmd" onclick="document.getElementById('mzArsEditFileInput')?.click()">📎 Upload File (.txt / .pdf / .docx)</button>
              <button type="button" id="mzArsEditBtnAiFill" class="mz-exp-cmd active" style="display:none;" onclick="mzArsAutoFillFormWithAI('mzArsEdit')">✨ AI Isi Otomatis Semua Kotak</button>
            </div>
            <div id="mzArsEditFileStatus" style="display:none;font-size:11.5px;line-height:1.45;"></div>
          </div>
          <label style="font-size:12px;font-weight:700;">Judul Arsip / Masalah *<input id="mzArsEditJudul" type="text" value="${esc(activeItem.judul || "")}" style="width:100%;margin-top:3px;padding:8px;border-radius:8px;"></label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <label style="font-size:12px;font-weight:700;">Folder Penyimpanan<select id="mzArsEditFolder" style="width:100%;margin-top:3px;padding:8px;border-radius:8px;">${folders.map(f => `<option value="${esc(f.id)}"${f.id === activeItem.folderId ? " selected" : ""}>${esc(getFolderPathLabel(folders, f.id))}</option>`).join("")}</select></label>
            <label style="font-size:12px;font-weight:700;">Bidang Keilmuan<input id="mzArsEditBidang" type="text" list="mzBidangKeilmuanList" value="${esc(activeItem.bidang || "")}" placeholder="Pilih atau ketik manual (mis. Qira'at)" style="width:100%;margin-top:3px;padding:8px;border-radius:8px;"><datalist id="mzBidangKeilmuanList">${bidangOpts.map(b => `<option value="${esc(b)}">`).join("")}</datalist></label>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <label style="font-size:12px;font-weight:700;">Bab / Sub-Bahasan<input id="mzArsEditBab" type="text" value="${esc(activeItem.bab || "")}" placeholder="mis. Bab Zakat" style="width:100%;margin-top:3px;padding:8px;border-radius:8px;"></label>
            <label style="font-size:12px;font-weight:700;">Sumber / Forum<input id="mzArsEditSumber" type="text" value="${esc(activeItem.sumber || "")}" placeholder="mis. LBMNU / PISS-KTB" style="width:100%;margin-top:3px;padding:8px;border-radius:8px;"></label>
          </div>
          <label style="font-size:12px;font-weight:700;">Tag Kata Kunci<input id="mzArsEditTag" type="text" value="${esc(activeItem.tag || "")}" placeholder="zakat, profesi, kontemporer" style="width:100%;margin-top:3px;padding:8px;border-radius:8px;"></label>
          <label style="font-size:12px;font-weight:700;">Deskripsi &amp; Pertanyaan<textarea id="mzArsEditDesk" dir="auto" rows="4" placeholder="Uraian duduk masalah dan pertanyaan yang diajukan..." style="width:100%;margin-top:3px;padding:9px;border-radius:9px;line-height:1.65;">${esc(sec.deskripsi)}</textarea></label>
          <label style="font-size:12px;font-weight:700;">Jawaban / Keputusan<textarea id="mzArsEditJawab" dir="auto" rows="4" placeholder="Hasil keputusan atau jawaban musyawarah..." style="width:100%;margin-top:3px;padding:9px;border-radius:9px;line-height:1.65;">${esc(sec.jawaban)}</textarea></label>
          <label style="font-size:12px;font-weight:700;">Ibarat / Referensi<textarea id="mzArsEditIbarat" dir="auto" rows="4" placeholder="Kutipan ibarat Arab, dalil, nama kitab/jurnal, jilid &amp; halaman..." style="width:100%;margin-top:3px;padding:9px;border-radius:9px;line-height:1.7;">${esc(sec.ibarat)}</textarea></label>
        </div>
      `;
      return;
    }

    const isiPlain = activeItem.isiTeks || activeItem.ringkasan || "";
    const isiView = activeItem.isiHtml || esc(isiPlain).replace(/\n/g, "<br>");
    prevEl.innerHTML = `
      <div class="mz-exp-pane-head" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${activeItem.fav ? "⭐ " : ""}${esc(activeItem.judul || "Tanpa Judul")}</span>
        <span style="display:flex;gap:4px;flex-shrink:0;">
          <button type="button" class="mz-exp-cmd" style="height:26px;padding:0 8px;" onclick="mzArsToggleFav('${esc(activeItem.id)}')">${activeItem.fav ? "★" : "☆"} Favorit</button>
          ${activeItem._source === "lokal" ? `<button type="button" class="mz-exp-cmd" style="height:26px;padding:0 8px;" onclick="mzArsSetRightMode('edit')">✏️ Edit</button>` : ""}
          <button type="button" class="mz-exp-cmd" style="height:26px;padding:0 8px;" onclick="mzArsRingkasAI()">✦ Ringkas</button>
          <button type="button" class="mz-exp-cmd" style="height:26px;padding:0 8px;" onclick="mzArsPublishHF()">☁ HF</button>
        </span>
      </div>
      <div class="mz-exp-preview-scroll" style="padding:14px 16px;">
        <div style="font-size:11.5px;opacity:.78;margin-bottom:10px;">
          ${esc(activeItem.folderPath || getFolderPathLabel(folders, activeItem.folderId))}${activeItem.bidang ? " · " + esc(activeItem.bidang) : ""}${activeItem.bab ? " · " + esc(activeItem.bab) : ""} · ${esc(activeItem.tanggal || "")}
        </div>
        ${activeItem.ringkasanAI ? `<div class="mz-ars-ai-box" style="margin:0 0 12px;"><strong>✦ Ringkasan &amp; Poin Keputusan AI</strong><div dir="auto">${esc(activeItem.ringkasanAI).replace(/\n/g, "<br>")}</div></div>` : ""}
        <div dir="auto" style="font-size:14.5px;line-height:1.8;white-space:pre-wrap;">${isiView || '<span style="opacity:.65;">Belum ada isi teks.</span>'}</div>
      </div>
    `;
  }

  window.MZAI_MODULES.arsip = function (content) {
    document.body.classList.add("in-maktabah");
    const btnOuterBack = document.getElementById("btnPageBack");
    if (btnOuterBack) btnOuterBack.style.display = "none";
    window.__mzBackHandler = function () {
      window.mzArsHideNativePortal();
      const modal = document.getElementById("mzArsNewModal");
      if (modal) { modal.remove(); return true; }
      document.body.classList.remove("in-maktabah");
      const b = document.getElementById("btnPageBack");
      if (b) b.style.display = "";
      return false;
    };
    content.innerHTML = `
      <div class="mz-exp-root" id="mzArsExpShell">
        <div class="mz-exp-topbar">
          <div class="mz-exp-title-group">
            <span class="mz-exp-badge">ARSIP</span>
            <div>
              <h2>ARSIP MUSYAWARAH</h2>
              <p>Hasil Musyawarah, Diskusi &amp; Rujukan Bersama</p>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span id="mzArsStatusBadge" class="mz-exp-crumb-book" style="display:inline-flex;align-items:center;padding:3px 9px;font-size:11px;">Siap</span>
            <button type="button" class="mz-exp-back-btn" onclick="handlePageBack()">← Kembali</button>
          </div>
        </div>

        <div class="mz-exp-cmdbar">
          <div class="mz-exp-cmds">
            <button type="button" class="mz-exp-cmd" id="mzArsCmdBaru" onclick="mzArsOpenNewModal()" title="Tambah Arsip Baru">
              <span class="mz-exp-cmd-ico">📄</span><span>+ Arsip</span>
            </button>
            <label class="mz-exp-cmd" style="cursor:pointer;" title="Upload file jenis apa pun & konversi otomatis">
              <span class="mz-exp-cmd-ico">⬆️</span><span>Upload</span>
              <input type="file" style="display:none" onchange="mzArsUploadAnyFile(this.files[0]); this.value='';">
            </label>
            <button type="button" class="mz-exp-cmd" id="mzArsCmdOcr" onclick="mzArsToggleRightMode('ocr')" title="OCR Kamera / PDF (persis Maktabah)">
              <span class="mz-exp-cmd-ico">📷</span><span>OCR</span>
            </button>
            <button type="button" class="mz-exp-cmd" id="mzArsCmdConv" onclick="mzArsToggleRightMode('converter')" title="Konverter Dokumen Dua Arah">
              <span class="mz-exp-cmd-ico">🔄</span><span>Konversi</span>
            </button>
            <button type="button" class="mz-exp-cmd" id="mzArsCmdWeb" onclick="mzArsToggleRightMode('web')" title="Browser Portal Bahtsul Masail">
              <span class="mz-exp-cmd-ico">🌐</span><span>Web</span>
            </button>
            <span class="mz-exp-cmd-sep" aria-hidden="true"></span>
            <button type="button" class="mz-exp-cmd" onclick="mzArsCopyActive()" title="Salin Arsip Terpilih">
              <span class="mz-exp-cmd-ico">📋</span><span>Salin</span>
            </button>
            <button type="button" class="mz-exp-cmd" onclick="mzArsMoveSelected()" title="Pindahkan Arsip ke Folder Lain">
              <span class="mz-exp-cmd-ico">📁</span><span>Pindah</span>
            </button>
            <button type="button" class="mz-exp-cmd" onclick="mzArsRenameSelected()" title="Ganti Nama Arsip / Folder">
              <span class="mz-exp-cmd-ico">✏️</span><span>Ganti Nama</span>
            </button>
            <button type="button" class="mz-exp-cmd" onclick="mzArsDeleteSelected()" title="Hapus Arsip / Folder">
              <span class="mz-exp-cmd-ico">🗑️</span><span>Hapus</span>
            </button>
            <button type="button" class="mz-exp-cmd" onclick="mzArsSyncHF(false)" title="Sinkron Hugging Face">
              <span class="mz-exp-cmd-ico">🔄</span><span>HF</span>
            </button>
          </div>
          <div class="mz-exp-crumb-wrap" id="mzArsBreadcrumb"></div>
        </div>

        <div class="mz-exp-grid">
          <aside class="mz-exp-pane mz-exp-nav" aria-label="Folder Arsip">
            <div class="mz-exp-pane-head" style="display:flex;justify-content:space-between;align-items:center;">
              <span>FOLDER ARSIP</span>
              <select class="mz-ars-mini-sort" onchange="mzArsSetSort(this.value)" title="Urutkan">
                <option value="fav"${sortMode === "fav" ? " selected" : ""}>★ Fav</option>
                <option value="newest"${sortMode === "newest" ? " selected" : ""}>Baru</option>
                <option value="oldest"${sortMode === "oldest" ? " selected" : ""}>Lama</option>
                <option value="az"${sortMode === "az" ? " selected" : ""}>A–Z</option>
              </select>
            </div>
            <div class="mz-exp-nav-scroll" id="mzArsNavScroll"></div>
          </aside>

          <section class="mz-exp-pane mz-exp-list" aria-label="Isi Folder Arsip">
            <div class="mz-exp-pane-head" style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <span id="mzArsListTitle" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">ISI FOLDER</span>
              <span style="display:flex;gap:4px;flex-shrink:0;">
                <button type="button" id="mzArsBtnUndo" class="mz-exp-cmd" title="Undo (Batalkan)" onclick="mzArsUndo()" style="height:24px;padding:0 7px;font-size:12px;">↶</button>
                <button type="button" id="mzArsBtnRedo" class="mz-exp-cmd" title="Redo (Ulangi)" onclick="mzArsRedo()" style="height:24px;padding:0 7px;font-size:12px;">↷</button>
                <button type="button" id="mzArsBtnSelectMode" class="mz-exp-cmd" title="Pilih Beberapa File" onclick="mzArsToggleSelectMode()" style="height:24px;padding:0 8px;font-size:11px;">☑ Pilih</button>
              </span>
            </div>
            <div id="mzArsBulkBar" style="display:none;padding:6px 8px;border-bottom:1px solid var(--pk-border);background:rgba(212,175,55,0.09);font-size:11.5px;"></div>
            <div style="padding:6px 8px;border-bottom:1px solid var(--pk-border);">
              <input id="cariArsip" type="text" value="${esc(searchQuery)}" placeholder="Cari judul, bab, atau istilah Arab..." oninput="mzArsOnSearch(this.value)" style="width:100%;box-sizing:border-box;padding:6px 10px;border-radius:8px;border:1px solid var(--pk-border-strong,var(--pk-border));background:var(--pk-input-bg,var(--pk-surface));color:var(--pk-ink);font-size:12px;">
            </div>
            <div class="mz-exp-list-scroll" id="mzArsListScroll"></div>
          </section>

          <main class="mz-exp-pane mz-exp-preview" id="mzArsPreviewPane" aria-label="Pratinjau Arsip"></main>
        </div>
      </div>
    `;
    renderArsipView();
    window.mzArsSyncHF(true);
  };

  // === SEMUA HANDLER GLOBAL (AMAN DARI SCOPE IIFE!) ===
  window.mzArsSetRightMode = function (m) { rightMode = m || "preview"; renderArsipView(); };
  window.mzArsToggleRightMode = function (m) { rightMode = (rightMode === m) ? "preview" : m; renderArsipView(); };
  window.mzArsOpenPortalExternal = function () { window.open(_arsPortalLastUrl, "_blank"); };
  window.mzArsLoadPortalUrl = function (u) {
    _arsPortalLastUrl = u;
    if (hasNativePortalBrowser()) syncArsNativePortalRect(true);
    else renderArsipView();
  };
  window.mzArsTogglePortalSearch = function () {
    const row = document.getElementById("mzArsPortalSearchRow");
    if (!row) return;
    const show = row.style.display === "none";
    row.style.display = show ? "flex" : "none";
    if (show) { const inp = document.getElementById("mzArsPortalSearchInput"); if (inp) setTimeout(() => inp.focus(), 40); }
    setTimeout(function () { syncArsNativePortalRect(false); }, 60);
  };
  window.mzArsRunPortalSearch = function () {
    const inp = document.getElementById("mzArsPortalSearchInput");
    const q = inp ? String(inp.value || "").trim() : "";
    if (!q) return;
    let host = "";
    try { host = new URL(_arsPortalLastUrl).hostname.replace(/^www\./, ""); } catch (_) {}
    const url = "https://www.google.com/search?q=" + encodeURIComponent((host ? "site:" + host + " " : "") + q);
    _arsPortalLastUrl = url;
    if (hasNativePortalBrowser()) syncArsNativePortalRect(true);
    else window.open(url, "_blank");
  };
  window.mzArsPortalNav = function (act) {
    if (hasNativePortalBrowser()) {
      try {
        if (act === "back" && window.AndroidLauncher.embeddedAiGoBack) window.AndroidLauncher.embeddedAiGoBack();
        if (act === "reload" && window.AndroidLauncher.reloadEmbeddedAi) window.AndroidLauncher.reloadEmbeddedAi();
      } catch (_) {}
    }
  };
  window.mzArsSelectFolder = function (fid) {
    if (fid !== "__all__") {
      // Toggle subfolder (seperti Arsip PISS-KTB di dalam Diskusi Keilmuan)
      if (expandedFolders.has(fid)) expandedFolders.delete(fid);
      else expandedFolders.add(fid);
    }
    activeFolderId = fid;
    searchQuery = "";
    if (rightMode === "edit") rightMode = "preview";
    renderArsipView();
  };
  window.mzArsSelectItem = async function (id) {
    activeItemId = id; rightMode = "preview";
    const hfIt = hfCache.find(x => x.id === id);
    if (hfIt && !hfIt.isiTeks) {
      setStatus("Memuat HF...");
      try {
        const r = await fetch(getWorkerBase() + "/api/arsip/item/" + encodeURIComponent(id));
        const d = await r.json().catch(() => ({}));
        if (d && d.ok && d.item) { Object.assign(hfIt, d.item); setStatus("HF Siap"); }
      } catch (_) { setStatus("Gagal HF"); }
    }
    renderArsipView();
  };
  window.mzArsOnSearch = function (v) { searchQuery = String(v || ""); renderArsipView(); triggerD1ArsipSearch(searchQuery); };
  window.mzArsSetSort = function (m) { sortMode = m || "fav"; renderArsipView(); };
  window.mzArsNewFolder = function () {
    const folders = loadFolders();
    const pid = activeFolderId !== "__all__" ? activeFolderId : null;
    const pObj = pid ? folders.find(f => f.id === pid) : null;
    const name = (prompt(pObj ? `Nama subfolder baru di dalam "${pObj.name}":` : "Nama folder baru:") || "").trim();
    if (!name) return;
    pushUndoSnapshot();
    const nf = { id: "f_" + Date.now().toString(36), name, parentId: pid || null, builtIn: false };
    folders.push(nf); saveFolders(folders);
    if (pid) expandedFolders.add(pid);
    activeFolderId = nf.id;
    renderArsipView();
  };

  window.mzArsDeleteFolder = function (targetId) {
    const folders = loadFolders();
    const fid = targetId || activeFolderId;
    if (!fid || fid === "__all__") {
      setStatus("Pilih folder yang ingin dihapus");
      if (typeof mzShowToast === "function") mzShowToast("Pilih folder terlebih dahulu untuk menghapus.");
      return;
    }
    const target = folders.find(f => f.id === fid);
    if (!target) return;
    if (target.builtIn) {
      alert('Folder bawaan "' + target.name + '" tidak dapat dihapus.');
      return;
    }
    const toRemove = getDescendantIds(folders, fid);
    const remainingFolders = folders.filter(f => !toRemove.has(f.id));
    const fallbackFolder = remainingFolders.find(f => f.id === "f_riil") || remainingFolders[0];
    const items = loadItems();
    const affectedCount = items.filter(it => toRemove.has(it.folderId)).length;
    const subCount = toRemove.size - 1;
    let msg = 'Hapus folder "' + target.name + '"';
    if (subCount > 0) msg += ' beserta ' + subCount + ' subfolder di dalamnya';
    msg += '?';
    if (affectedCount > 0 && fallbackFolder) {
      msg += '\n\n' + affectedCount + ' arsip di dalamnya akan dipindahkan dengan aman ke "' + fallbackFolder.name + '" (tidak hilang).';
    }
    if (!confirm(msg)) return;
    pushUndoSnapshot();
    if (affectedCount > 0 && fallbackFolder) {
      items.forEach(it => {
        if (toRemove.has(it.folderId)) {
          it.folderId = fallbackFolder.id;
          it.kategori = fallbackFolder.name;
        }
      });
      saveItems(items);
    }
    saveFolders(remainingFolders);
    toRemove.forEach(id => expandedFolders.delete(id));
    if (toRemove.has(activeFolderId)) {
      activeFolderId = fallbackFolder ? fallbackFolder.id : "__all__";
    }
    renderArsipView();
    setStatus('Folder "' + target.name + '" dihapus');
    if (typeof mzShowToast === "function") mzShowToast('Folder "' + target.name + '" berhasil dihapus.');
  };

  function splitArsipSections(it) {
    if (!it) return { deskripsi: "", jawaban: "", ibarat: "" };
    if (it.deskripsi || it.jawaban || it.ibarat) {
      return {
        deskripsi: String(it.deskripsi || ""),
        jawaban: String(it.jawaban || ""),
        ibarat: String(it.ibarat || "")
      };
    }
    const raw = String(it.isiTeks || "").trim();
    if (!raw) return { deskripsi: "", jawaban: "", ibarat: "" };
    const mDesk = raw.match(/DESKRIPSI\s*&\s*PERTANYAAN:\s*([\s\S]*?)(?=\n\s*JAWABAN\s*\/\s*KEPUTUSAN:|\n\s*IBARAT\s*\/\s*REFERENSI:|$)/i);
    const mJaw = raw.match(/JAWABAN\s*\/\s*KEPUTUSAN:\s*([\s\S]*?)(?=\n\s*IBARAT\s*\/\s*REFERENSI:|$)/i);
    const mIb = raw.match(/IBARAT\s*\/\s*REFERENSI:\s*([\s\S]*)$/i);
    if (mDesk || mJaw || mIb) {
      return {
        deskripsi: mDesk ? mDesk[1].trim() : "",
        jawaban: mJaw ? mJaw[1].trim() : "",
        ibarat: mIb ? mIb[1].trim() : ""
      };
    }
    return { deskripsi: raw, jawaban: "", ibarat: "" };
  }

  window._mzArsFormExtracted = {};
  window.mzArsHandleFileForForm = async function (inputEl, prefix) {
    const file = inputEl && inputEl.files && inputEl.files[0];
    if (!file) return;
    const statusEl = document.getElementById(prefix + "FileStatus");
    const aiBtn = document.getElementById(prefix + "BtnAiFill");
    if (statusEl) {
      statusEl.style.display = "block";
      statusEl.style.color = "var(--pk-ink)";
      statusEl.textContent = "⏳ Membaca file " + file.name + "...";
    }
    if (aiBtn) aiBtn.style.display = "none";
    try {
      const extObj = await extractFileTextAuto(file);
      const teks = String((extObj && extObj.text) || "").trim();
      if (!teks) throw new Error("Tidak ada teks yang terbaca dari file tersebut.");
      window._mzArsFormExtracted[prefix] = teks;
      window._mzArsFormFileName = window._mzArsFormFileName || {};
      window._mzArsFormFileName[prefix] = file.name || "";
      window._mzArsModalExtractedText = teks;
      const jEl = document.getElementById(prefix + "Judul");
      if (jEl && !jEl.value.trim()) {
        jEl.value = String(file.name || "").replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
      }
      if (statusEl) {
        statusEl.style.color = "#2fa36b";
        statusEl.textContent = "✓ Berhasil upload: " + file.name + " (" + teks.length.toLocaleString("id-ID") + " karakter). Klik tombol AI untuk mengisi otomatis semua kotak.";
      }
      if (aiBtn) { aiBtn.style.display = "inline-flex"; aiBtn.disabled = false; }
      if (typeof mzShowToast === "function") mzShowToast("✓ File berhasil dibaca! Siap diisi otomatis oleh AI.");
    } catch (e) {
      window._mzArsFormExtracted[prefix] = "";
      if (statusEl) {
        statusEl.style.color = "#c0392b";
        statusEl.textContent = "✕ Gagal membaca file: " + (e && e.message ? e.message : e);
      }
    } finally {
      inputEl.value = "";
    }
  };

  function smartParseArsipText(rawText, fileName) {
    const raw = String(rawText || "").replace(/\r/g, "").trim();
    const lines = raw.split("\n").map(l => l.trim()).filter(Boolean);
    const out = { judul: "", bidang: "", bab: "", sumber: "", tag: "", deskripsi: "", jawaban: "", ibarat: "" };
    if (!lines.length) return out;

    // 1. Judul: baris pertama (hilangkan nomor urut seperti "0018. " bila ada)
    const firstLine = lines[0].replace(/^\d+[\.\)\-_\s]+/, "").trim();
    out.judul = firstLine.length >= 4 && firstLine.length <= 180
      ? firstLine
      : String(fileName || "").replace(/\.[^.]+$/, "").replace(/^\d+[\-_\s]+/, "").replace(/[_-]+/g, " ").trim();

    // 2. Pisahkan blok PERTANYAAN dan JAWABAN (cocok dengan format PISS-KTB / LBMNU)
    const idxPert = raw.search(/\b(PERTANYAAN|DESKRIPSI\s+MASALAH|SOAL|SAIL)\s*:?/i);
    const idxJawab = raw.search(/\b(JAWABAN|KEPUTUSAN|HASIL\s+KEPUTUSAN|KESIMPULAN)\s*:?/i);

    if (idxPert >= 0 && idxJawab > idxPert) {
      out.deskripsi = raw.slice(idxPert, idxJawab).replace(/^\s*(PERTANYAAN|DESKRIPSI\s+MASALAH|SOAL|SAIL)\s*:?\s*/i, "").trim();
    } else if (idxPert >= 0 && idxJawab === -1) {
      out.deskripsi = raw.slice(idxPert).replace(/^\s*(PERTANYAAN|DESKRIPSI\s+MASALAH|SOAL|SAIL)\s*:?\s*/i, "").trim();
    }

    let jawabRaw = "";
    if (idxJawab >= 0) {
      jawabRaw = raw.slice(idxJawab).replace(/^\s*(JAWABAN|KEPUTUSAN|HASIL\s+KEPUTUSAN|KESIMPULAN)\s*:?\s*/i, "").trim();
    } else if (idxPert === -1) {
      jawabRaw = raw;
    }

    // 3. Pisahkan teks Arab / Ibarat & Referensi [Kitab ...] dari badan jawaban
    const jawLines = [];
    const ibLines = [];
    jawabRaw.split("\n").forEach((ln) => {
      const s = ln.trim();
      if (!s) return;
      const arabCount = (s.match(/[\u0600-\u06FF]/g) || []).length;
      const hasBracketRef = /\[[^\]]{3,}\]/.test(s);
      const isCabangRef = /^(cabang|referensi|ibarat|ibara[th]|sumber|maraji)/i.test(s) && hasBracketRef;
      if (arabCount >= 8 || isCabangRef || hasBracketRef) {
        ibLines.push(s);
      } else {
        jawLines.push(s);
      }
    });
    out.jawaban = jawLines.join("\n").trim();
    out.ibarat = ibLines.join("\n").trim();

    // 4. Klasifikasi otomatis Bidang, Bab, dan Tag sederhana
    const allLow = raw.toLowerCase();
    if (/sholat|shalat|salat|fatihah|wudhu|tayammum|najis|thaharah|puasa|zakat|haji|umroh|adzan|imam|makmum/.test(allLow)) {
      out.bidang = "Fiqih Ibadah";
      if (/sholat|shalat|salat|fatihah|imam|makmum|ruku|sujud/.test(allLow)) out.bab = "Bab Sholat";
      else if (/zakat|infaq|shadaqah/.test(allLow)) out.bab = "Bab Zakat";
      else if (/puasa|shaum|ramadhan/.test(allLow)) out.bab = "Bab Puasa";
      else if (/haji|umroh|umrah/.test(allLow)) out.bab = "Bab Haji";
      else if (/wudhu|tayammum|najis|thaharah|mandi/.test(allLow)) out.bab = "Bab Thaharah";
    } else if (/jual beli|riba|bank|hutang|piutang|gadai|akad|wakalah|syirkah|ijarah|kripto|saham/.test(allLow)) {
      out.bidang = "Fiqih Muamalah";
      out.bab = "Bab Muamalah";
    } else if (/nikah|talak|rujuk|iddah|wali|mahar|nafkah|waris|faraidh/.test(allLow)) {
      out.bidang = "Fiqih Munakahat";
      out.bab = "Bab Munakahat";
    } else if (/jinayat|qishash|hudud|ta'zir|denda|kafarat/.test(allLow)) {
      out.bidang = "Fiqih Jinayat";
      out.bab = "Bab Jinayat";
    } else if (/ushul|qiyas|ijma|qawaid|kaidah/.test(allLow)) {
      out.bidang = "Ushul Fiqih";
      out.bab = "Bab Ushul Fiqih";
    } else if (/tashil|qira'at|qiraat|hafs|ashim|warsh/.test(allLow)) {
      out.bidang = "Qira'at";
    } else if (/tajwid|makhraj|mad |idgham|ikhfa|izhar/.test(allLow)) {
      out.bidang = "Tajwid";
    } else if (/nahwu|i'rab|irab|mubtada|khabar|fa'il/.test(allLow)) {
      out.bidang = "Nahwu";
    } else if (/shorof|sharaf|wazan|tashrif|fi'il/.test(allLow)) {
      out.bidang = "Shorof";
    } else if (/balaghah|balaghoh/.test(allLow)) {
      out.bidang = "Balaghah";
    } else if (/mantiq|qiyas mantiq|silogisme/.test(allLow)) {
      out.bidang = "Mantiq";
    } else if (/tasawuf|tarekat|suluk|dzikir/.test(allLow)) {
      out.bidang = "Tasawuf";
    } else if (/akhlak|adab/.test(allLow)) {
      out.bidang = "Akhlak";
    } else if (/aqidah|tauhid|kalam|tawassul/.test(allLow)) {
      out.bidang = "Aqidah";
    } else if (/musthalah|sanad|rawi|takhrij/.test(allLow)) {
      out.bidang = "Musthalah Hadits";
    } else if (/hadits|hadis|riwayat/.test(allLow)) {
      out.bidang = "Hadits";
    } else if (/tafsir|ayat|surah/.test(allLow)) {
      out.bidang = "Tafsir";
    } else {
      out.bidang = "Fiqih Kontemporer";
    }

    if (/piss-?ktb/i.test(raw)) out.sumber = "PISS-KTB";
    else if (/lbmnu|bahtsul\s+masail/i.test(raw)) out.sumber = "LBMNU / Bahtsul Masail";

    const stop = new Set(["yang","dan","atau","dari","untuk","dengan","dalam","pada","bacaan","membaca","hukum","seperti","adalah","akan","jika","maka","tidak","orang","itu","ini"]);
    const words = out.judul.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(w => w.length >= 4 && !stop.has(w));
    const tags = [...new Set([out.bab.replace(/^Bab\s+/i, "").toLowerCase(), ...words].filter(Boolean))].slice(0, 5);
    out.tag = tags.join(", ");

    return out;
  }

  function applyParsedToArsipForm(prefix, parsed) {
    if (!parsed || typeof parsed !== "object") return;
    const setVal = (suffix, v) => {
      const el = document.getElementById(prefix + suffix);
      if (el && v != null && String(v).trim()) el.value = String(v).trim();
    };
    setVal("Judul", parsed.judul);
    setVal("Bab", parsed.bab);
    setVal("Sumber", parsed.sumber);
    setVal("Tag", parsed.tag);
    setVal("Desk", parsed.deskripsi);
    setVal("Jawab", parsed.jawaban);
    setVal("Ibarat", parsed.ibarat);
    const bidEl = document.getElementById(prefix + "Bidang");
    if (bidEl && parsed.bidang != null && String(parsed.bidang).trim()) {
      bidEl.value = String(parsed.bidang).trim();
    }
  }

  window.mzArsAutoFillFormWithAI = async function (prefix) {
    const teks = String((window._mzArsFormExtracted && window._mzArsFormExtracted[prefix]) || window._mzArsModalExtractedText || "").trim();
    const fileName = String((window._mzArsFormFileName && window._mzArsFormFileName[prefix]) || "");
    const statusEl = document.getElementById(prefix + "FileStatus");
    const aiBtn = document.getElementById(prefix + "BtnAiFill");
    if (!teks) {
      if (statusEl) { statusEl.style.display = "block"; statusEl.style.color = "#c0392b"; statusEl.textContent = "Upload file .txt / .pdf / .docx terlebih dahulu."; }
      return;
    }

    // 1. Isi instan menggunakan parser cerdas lokal agar tidak pernah kosong walau AI sibuk
    const localParsed = smartParseArsipText(teks, fileName);
    applyParsedToArsipForm(prefix, localParsed);

    if (aiBtn) { aiBtn.disabled = true; aiBtn.textContent = "⏳ Merapikan dengan AI..."; }
    if (statusEl) {
      statusEl.style.display = "block";
      statusEl.style.color = "var(--pk-ink)";
      statusEl.textContent = "⚡ Kotak sudah diisi instan — AI sedang menyempurnakan pembagian & referensi...";
    }
    try {
      const sample = teks.slice(0, 14000);
      const prompt = `Anda adalah asisten pengarsipan Bahtsul Masail & diskusi ilmiah pesantren.
Ekstrak isi dokumen berikut ke dalam JSON VALID SAJA (tanpa markdown, tanpa \`\`\`json, tanpa penjelasan tambahan) dengan kunci persis berikut:
{
  "judul": "judul arsip atau masalah yang ringkas dan jelas (tanpa nomor urut di depan)",
  "bidang": "pilih SATU bidang tunggal (tanpa tanda & atau gabungan) dari: ${BIDANG_KEILMUAN_41.join(" | ")}",
  "bab": "bab atau sub-bahasan singkat (mis. Bab Sholat / Bab Zakat)",
  "sumber": "sumber forum/lembaga/penjawab jika ada (mis. PISS-KTB / LBMNU)",
  "tag": "3 sampai 6 kata kunci dipisah koma",
  "deskripsi": "uraian deskripsi masalah / latar belakang dan rumusan pertanyaan",
  "jawaban": "keputusan, jawaban utama, atau kesimpulan pembahasan",
  "ibarat": "kutipan ibarat Arab asli, terjemahan ibarat cabang, dalil, dan referensi kitab/jurnal lengkap"
}
Jika ada bagian yang tidak ditemukan di dokumen, isi dengan string kosong "".

DOKUMEN:
${sample}`;
      const raw = await askWorkerAI(prompt);
      const cleaned = String(raw || "").replace(/```json|```/gi, "").trim();
      const firstBrace = cleaned.indexOf("{");
      const lastBrace = cleaned.lastIndexOf("}");
      if (firstBrace !== -1 && lastBrace !== -1) {
        const parsed = JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
        applyParsedToArsipForm(prefix, parsed);
        if (statusEl) { statusEl.style.color = "#2fa36b"; statusEl.textContent = "✓ Semua kotak sudah dirapikan otomatis oleh AI! Silakan periksa sebelum menyimpan."; }
        if (typeof mzShowToast === "function") mzShowToast("✨ Arsip terisi otomatis oleh AI!");
        return;
      }
      if (statusEl) { statusEl.style.color = "#2fa36b"; statusEl.textContent = "✓ Terisi otomatis oleh parser cerdas lokal (format AI tidak standar). Silakan periksa."; }
    } catch (_) {
      if (statusEl) {
        statusEl.style.color = "#2fa36b";
        statusEl.textContent = "✓ Terisi otomatis oleh parser cerdas lokal (AI sedang sibuk/offline). Silakan periksa sebelum menyimpan.";
      }
      if (typeof mzShowToast === "function") mzShowToast("✓ Terisi otomatis oleh parser cerdas!");
    } finally {
      if (aiBtn) { aiBtn.disabled = false; aiBtn.textContent = "✨ AI Isi Otomatis Semua Kotak"; }
    }
  };

  window._mzArsModalExtractedText = "";

  window.mzArsHandleNewModalFile = async function (inputEl) {
    const file = inputEl && inputEl.files && inputEl.files[0];
    if (!file) return;
    const statusEl = document.getElementById("mzNewArsFileStatus");
    const aiBtn = document.getElementById("mzNewArsBtnAiFill");
    if (statusEl) {
      statusEl.style.display = "block";
      statusEl.style.color = "var(--pk-ink)";
      statusEl.textContent = "⏳ Membaca file " + file.name + "...";
    }
    if (aiBtn) aiBtn.style.display = "none";
    try {
      const extObj = await extractFileTextAuto(file);
      const teks = String((extObj && extObj.text) || "").trim();
      if (!teks) throw new Error("Tidak ada teks yang terbaca dari file tersebut.");
      window._mzArsModalExtractedText = teks;
      // Isi judul otomatis hanya bila kotak judul masih kosong
      const jEl = document.getElementById("mzNewArsJudul");
      if (jEl && !jEl.value.trim()) {
        jEl.value = String(file.name || "").replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
      }
      if (statusEl) {
        statusEl.style.color = "#2fa36b";
        statusEl.textContent = "✓ Berhasil upload: " + file.name + " (" + teks.length.toLocaleString("id-ID") + " karakter). Klik tombol AI untuk mengisi otomatis semua kotak.";
      }
      if (aiBtn) {
        aiBtn.style.display = "inline-flex";
        aiBtn.disabled = false;
      }
      if (typeof mzShowToast === "function") mzShowToast("✓ File berhasil dibaca! Siap diisi otomatis oleh AI.");
    } catch (e) {
      window._mzArsModalExtractedText = "";
      if (statusEl) {
        statusEl.style.color = "#c0392b";
        statusEl.textContent = "✕ Gagal membaca file: " + (e && e.message ? e.message : e);
      }
    } finally {
      inputEl.value = "";
    }
  };

  window.mzArsAutoFillWithAI = async function () {
    const teks = String(window._mzArsModalExtractedText || "").trim();
    const statusEl = document.getElementById("mzNewArsFileStatus");
    const aiBtn = document.getElementById("mzNewArsBtnAiFill");
    if (!teks) {
      if (statusEl) { statusEl.style.display = "block"; statusEl.style.color = "#c0392b"; statusEl.textContent = "Upload file .txt / .pdf / .docx terlebih dahulu."; }
      return;
    }
    if (aiBtn) { aiBtn.disabled = true; aiBtn.textContent = "⏳ Memilah dengan AI..."; }
    if (statusEl) { statusEl.style.display = "block"; statusEl.style.color = "var(--pk-ink)"; statusEl.textContent = "⏳ AI sedang membaca & memetakan judul, bidang, bab, pertanyaan, jawaban, dan ibarat..."; }
    try {
      const sample = teks.slice(0, 14000);
      const prompt = `Anda adalah asisten pengarsipan Bahtsul Masail & diskusi ilmiah pesantren.
Ekstrak isi dokumen berikut ke dalam JSON VALID SAJA (tanpa markdown, tanpa \`\`\`json, tanpa penjelasan tambahan) dengan kunci persis berikut:
{
  "judul": "judul arsip atau masalah yang ringkas dan jelas",
  "bidang": "pilih SATU yang paling sesuai dari: Fiqih Ibadah | Fiqih Muamalah | Fiqih Munakahat | Fiqih Jinayat | Ushul Fiqih | Aqidah & Tasawuf | Tafsir & Hadits | Kontemporer / Umum",
  "bab": "bab atau sub-bahasan singkat (mis. Bab Zakat)",
  "sumber": "sumber forum/lembaga/penulis jika ada (mis. LBMNU / PISS-KTB)",
  "tag": "3 sampai 6 kata kunci dipisah koma",
  "deskripsi": "uraian deskripsi masalah / latar belakang dan rumusan pertanyaan",
  "jawaban": "keputusan, jawaban utama, atau kesimpulan pembahasan",
  "ibarat": "kutipan ibarat Arab asli, dalil Al-Qur'an/Hadits, atau daftar referensi kitab/jurnal lengkap"
}
Jika ada bagian yang tidak ditemukan di dokumen, isi dengan string kosong "".

DOKUMEN:
${sample}`;
      const raw = await askWorkerAI(prompt);
      const cleaned = String(raw || "").replace(/```json|```/gi, "").trim();
      const firstBrace = cleaned.indexOf("{");
      const lastBrace = cleaned.lastIndexOf("}");
      if (firstBrace === -1 || lastBrace === -1) throw new Error("Format respons AI tidak berupa JSON.");
      const parsed = JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));

      const setVal = (id, v) => { const el = document.getElementById(id); if (el && v != null && String(v).trim()) el.value = String(v).trim(); };
      setVal("mzNewArsJudul", parsed.judul);
      setVal("mzNewArsBab", parsed.bab);
      setVal("mzNewArsSumber", parsed.sumber);
      setVal("mzNewArsTag", parsed.tag);
      setVal("mzNewArsDesk", parsed.deskripsi);
      setVal("mzNewArsJawab", parsed.jawaban);
      setVal("mzNewArsIbarat", parsed.ibarat);

      const bidSel = document.getElementById("mzNewArsBidang");
      if (bidSel && parsed.bidang) {
        const bLow = String(parsed.bidang).toLowerCase();
        for (let i = 0; i < bidSel.options.length; i++) {
          if (bidSel.options[i].value.toLowerCase() === bLow || bidSel.options[i].value.toLowerCase().includes(bLow)) {
            bidSel.selectedIndex = i; break;
          }
        }
      }
      if (statusEl) {
        statusEl.style.color = "#2fa36b";
        statusEl.textContent = "✓ Semua kotak sudah diisi otomatis oleh AI! Silakan periksa kembali sebelum klik Simpan Arsip.";
      }
      if (typeof mzShowToast === "function") mzShowToast("✨ Arsip terisi otomatis oleh AI!");
    } catch (e) {
      if (statusEl) {
        statusEl.style.color = "#c0392b";
        statusEl.textContent = "✕ Gagal memilah dengan AI: " + (e && e.message ? e.message : e);
      }
    } finally {
      if (aiBtn) { aiBtn.disabled = false; aiBtn.textContent = "✨ AI Isi Otomatis Semua Kotak"; }
    }
  };

  window.mzArsOpenNewModal = function () {
    const old = document.getElementById("mzArsNewModal");
    if (old) old.remove();
    window._mzArsModalExtractedText = "";
    const folders = loadFolders();
    const defFid = activeFolderId !== "__all__" ? activeFolderId : (folders[0] ? folders[0].id : "f_riil");
    const m = document.createElement("div");
    m.id = "mzArsNewModal";
    m.className = "mz-exp-modal-bg mz-ars-modal-bg";
    m.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;backdrop-filter:blur(3px);";
    m.onclick = function (ev) { if (ev.target === m) m.remove(); };
    m.innerHTML = `
      <div class="mz-exp-modal mz-ars-modal" style="max-width:600px;width:95vw;max-height:90vh;display:flex;flex-direction:column;border-radius:16px;overflow:hidden;border:1.5px solid var(--pk-border-strong,var(--pk-border));background:var(--pk-surface,#fffaf2);color:var(--pk-ink,#2b1c12);box-shadow:0 20px 60px rgba(0,0,0,.35);">
        <div class="mz-exp-modal-head" style="display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-bottom:1px solid var(--pk-border);background:var(--pk-surface-alt,var(--pk-surface));font-size:14px;">
          <strong>＋ Tambah Arsip Musyawarah Baru</strong>
          <button type="button" class="mz-exp-close-x" onclick="document.getElementById('mzArsNewModal')?.remove()">✕</button>
        </div>
        <div class="mz-exp-modal-body mz-ars-modal-body" style="display:flex;flex-direction:column;gap:9px;padding:14px 16px;overflow-y:auto;max-height:78vh;">
          <div style="display:flex;flex-direction:column;gap:6px;padding:10px 12px;border-radius:10px;border:1px dashed var(--pk-border-strong,var(--pk-border));background:rgba(128,128,128,0.06);">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <input id="mzNewArsFileInput" type="file" accept=".txt,.pdf,.docx,.doc,.html,.htm,.md" style="display:none;" onchange="mzArsHandleFileForForm(this, 'mzNewArs')">
              <button type="button" class="mz-exp-cmd" onclick="document.getElementById('mzNewArsFileInput')?.click()">📎 Upload File (.txt / .pdf / .docx)</button>
              <button type="button" id="mzNewArsBtnAiFill" class="mz-exp-cmd active" style="display:none;" onclick="mzArsAutoFillFormWithAI('mzNewArs')">✨ AI Isi Otomatis Semua Kotak</button>
            </div>
            <div id="mzNewArsFileStatus" style="display:none;font-size:11.5px;line-height:1.45;"></div>
          </div>

          <label>Judul Arsip / Masalah *<input id="mzNewArsJudul" type="text" placeholder="mis. Hukum Zakat Profesi Pegawai Negeri"></label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <label>Folder Penyimpanan<select id="mzNewArsFolder">${folders.map(f => `<option value="${esc(f.id)}"${f.id === defFid ? " selected" : ""}>${esc(getFolderPathLabel(folders, f.id))}</option>`).join("")}</select></label>
            <label>Bidang Keilmuan
              <input id="mzNewArsBidang" type="text" list="mzNewBidangKeilmuanList" value="Fiqih Ibadah" placeholder="Pilih atau ketik manual (mis. Qira'at)">
              <datalist id="mzNewBidangKeilmuanList">${BIDANG_KEILMUAN_41.map(b => `<option value="${esc(b)}">`).join("")}</datalist>
            </label>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <label>Bab / Sub-Bahasan<input id="mzNewArsBab" type="text" placeholder="mis. Bab Zakat"></label>
            <label>Sumber / Forum<input id="mzNewArsSumber" type="text" placeholder="mis. LBMNU / PISS-KTB"></label>
          </div>
          <label>Tag Kata Kunci<input id="mzNewArsTag" type="text" placeholder="zakat, profesi, kontemporer"></label>
          <label>Deskripsi &amp; Pertanyaan<textarea id="mzNewArsDesk" dir="auto" rows="3" placeholder="Uraian duduk masalah dan pertanyaan yang diajukan..."></textarea></label>
          <label>Jawaban / Keputusan<textarea id="mzNewArsJawab" dir="auto" rows="3" placeholder="Hasil keputusan atau jawaban musyawarah..."></textarea></label>
          <label>Ibarat / Referensi<textarea id="mzNewArsIbarat" dir="auto" rows="3" placeholder="Kutipan ibarat Arab, dalil, nama kitab/jurnal, jilid &amp; halaman..."></textarea></label>
          <label style="flex-direction:row !important;align-items:center;gap:7px;font-weight:600;cursor:pointer;">
            <input id="mzNewArsPubHf" type="checkbox" style="width:auto !important;"> Sekaligus publikasikan ke Hugging Face
          </label>
          <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:4px;">
            <button type="button" class="mz-exp-cmd" onclick="document.getElementById('mzArsNewModal')?.remove()">Batal</button>
            <button type="button" class="mz-exp-cmd active" onclick="mzArsSubmitNewModal()">💾 Simpan Arsip</button>
          </div>
        </div>
      </div>
    `;
    m.addEventListener("click", ev => { if (ev.target === m) m.remove(); });
    document.body.appendChild(m);
  };
  window.mzArsSubmitNewModal = async function () {
    const judul = (document.getElementById("mzNewArsJudul")?.value || "").trim();
    if (!judul) { alert("Judul arsip wajib diisi."); return; }
    const fid = document.getElementById("mzNewArsFolder")?.value || "f_riil";
    const bidang = document.getElementById("mzNewArsBidang")?.value || "";
    const bab = (document.getElementById("mzNewArsBab")?.value || "").trim();
    const sumber = (document.getElementById("mzNewArsSumber")?.value || "Lokal").trim();
    const tag = (document.getElementById("mzNewArsTag")?.value || "").trim();
    const deskripsi = (document.getElementById("mzNewArsDesk")?.value || "").trim();
    const jawaban = (document.getElementById("mzNewArsJawab")?.value || "").trim();
    const ibarat = (document.getElementById("mzNewArsIbarat")?.value || "").trim();
    const sections = [];
    if (deskripsi) sections.push("DESKRIPSI & PERTANYAAN:\n" + deskripsi);
    if (jawaban) sections.push("JAWABAN / KEPUTUSAN:\n" + jawaban);
    if (ibarat) sections.push("IBARAT / REFERENSI:\n" + ibarat);
    const isiTeks = sections.join("\n\n");
    const pubHf = !!document.getElementById("mzNewArsPubHf")?.checked;
    const fObj = loadFolders().find(x => x.id === fid);
    const items = loadItems();
    pushUndoSnapshot();
    const ni = { id: "ars_" + Date.now().toString(36), folderId: fid, kategori: fObj ? fObj.name : "Musyawarah Riil", judul, bidang, bab, sumber, tag, deskripsi, jawaban, ibarat, isiTeks, tanggal: new Date().toLocaleDateString("id-ID"), ts: Date.now() };
    items.unshift(ni); saveItems(items);
    activeFolderId = fid; activeItemId = ni.id; rightMode = "preview";
    window._mzArsModalExtractedText = "";
    document.getElementById("mzArsNewModal")?.remove();
    renderArsipView();
    if (pubHf && isiTeks) await window.mzArsPublishHF();
    else setStatus("Tersimpan");
  };

  window.mzArsCopyActive = async function () {
    const it = allCombinedItems().find(x => x.id === activeItemId);
    if (!it) { setStatus("Pilih arsip dulu"); return; }
    const txt = (it.judul ? it.judul + "\n\n" : "") + (it.isiTeks || it.ringkasan || "");
    try { await navigator.clipboard.writeText(txt); }
    catch (_) { const t = document.createElement("textarea"); t.value = txt; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); }
    setStatus("Disalin!");
  };
  window.mzArsMoveSelected = function () {
    if (!activeItemId) { setStatus("Pilih arsip dulu"); return; }
    const folders = loadFolders();
    const items = loadItems();
    const it = items.find(x => x.id === activeItemId);
    if (!it) { setStatus("Hanya arsip lokal bisa dipindah"); return; }
    const listStr = folders.map((f, i) => `${i + 1}. ${getFolderPathLabel(folders, f.id)}`).join("\n");
    const idx = Number((prompt("Pindahkan ke folder nomor:\n" + listStr) || "").trim()) - 1;
    if (isNaN(idx) || !folders[idx]) return;
    it.folderId = folders[idx].id; it.kategori = folders[idx].name;
    saveItems(items); activeFolderId = folders[idx].id;
    renderArsipView(); setStatus("Dipindahkan");
  };
  window.mzArsRenameSelected = function () {
    if (activeItemId) {
      const items = loadItems();
      const it = items.find(x => x.id === activeItemId);
      if (it) {
        const next = (prompt("Ganti nama / judul arsip:", it.judul) || "").trim();
        if (!next) return;
        it.judul = next; saveItems(items); renderArsipView(); setStatus("Nama diubah");
        return;
      }
    }
    if (activeFolderId !== "__all__") {
      const folders = loadFolders();
      const f = folders.find(x => x.id === activeFolderId);
      if (!f) return;
      const next = (prompt("Ganti nama folder:", f.name) || "").trim();
      if (!next) return;
      f.name = next; saveFolders(folders); renderArsipView(); setStatus("Folder diubah");
    } else {
      setStatus("Pilih arsip atau folder dulu");
    }
  };
  window.mzArsDeleteSelected = function () {
    if (activeItemId) {
      const items = loadItems();
      const it = items.find(x => x.id === activeItemId);
      if (it) {
        if (!confirm(`Hapus arsip "${it.judul}"?`)) return;
        saveItems(items.filter(x => x.id !== activeItemId));
        activeItemId = null; renderArsipView(); setStatus("Arsip dihapus");
        return;
      }
    }
    if (activeFolderId !== "__all__") {
      const folders = loadFolders();
      const f = folders.find(x => x.id === activeFolderId);
      if (!f || f.builtIn) { setStatus("Folder bawaan tidak bisa dihapus"); return; }
      if (!confirm(`Hapus folder "${f.name}"?`)) return;
      const targetPid = f.parentId || "f_riil";
      const items = loadItems();
      items.forEach(it => { if (it.folderId === f.id) it.folderId = targetPid; });
      saveItems(items);
      folders.forEach(x => { if (x.parentId === f.id) x.parentId = f.parentId || null; });
      saveFolders(folders.filter(x => x.id !== f.id));
      activeFolderId = targetPid; renderArsipView(); setStatus("Folder dihapus");
    } else {
      setStatus("Pilih arsip atau folder dulu");
    }
  };
  window.mzArsToggleFav = function (id) {
    const items = loadItems();
    const it = items.find(x => x.id === id);
    if (!it) return;
    it.fav = !it.fav; saveItems(items); renderArsipView();
  };
  window.mzArsSaveEdit = function () {
    const items = loadItems();
    const it = items.find(x => x.id === activeItemId);
    if (!it) return;
    pushUndoSnapshot();
    it.judul = (document.getElementById("mzArsEditJudul")?.value || it.judul).trim();
    it.bidang = (document.getElementById("mzArsEditBidang")?.value || it.bidang || "").trim();
    it.bab = (document.getElementById("mzArsEditBab")?.value || "").trim();
    it.sumber = (document.getElementById("mzArsEditSumber")?.value || it.sumber || "Lokal").trim();
    it.tag = (document.getElementById("mzArsEditTag")?.value || "").trim();
    const nf = document.getElementById("mzArsEditFolder")?.value;
    if (nf) { it.folderId = nf; const f = loadFolders().find(x => x.id === nf); if (f) it.kategori = f.name; }
    it.deskripsi = (document.getElementById("mzArsEditDesk")?.value || "").trim();
    it.jawaban = (document.getElementById("mzArsEditJawab")?.value || "").trim();
    it.ibarat = (document.getElementById("mzArsEditIbarat")?.value || "").trim();
    const secs = [];
    if (it.deskripsi) secs.push("DESKRIPSI & PERTANYAAN:\n" + it.deskripsi);
    if (it.jawaban) secs.push("JAWABAN / KEPUTUSAN:\n" + it.jawaban);
    if (it.ibarat) secs.push("IBARAT / REFERENSI:\n" + it.ibarat);
    it.isiTeks = secs.join("\n\n");
    delete it.isiHtml; it.ts = Date.now();
    saveItems(items); rightMode = "preview"; renderArsipView(); setStatus("Tersimpan");
  };

  function loadExternalScriptOnce(src, checkFn) {
    if (checkFn()) return Promise.resolve(true);
    return new Promise((resolve) => {
      const existing = document.querySelector('script[src="' + src + '"]');
      if (existing) {
        const wait = () => resolve(!!checkFn());
        existing.addEventListener("load", wait, { once: true });
        existing.addEventListener("error", () => resolve(false), { once: true });
        setTimeout(wait, 4000);
        return;
      }
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = () => resolve(!!checkFn());
      s.onerror = () => resolve(false);
      document.head.appendChild(s);
    });
  }

  async function extractFileTextAuto(file) {
    const name = String(file.name || "");
    const ext = name.split(".").pop().toLowerCase();
    try {
      if (ext === "pdf") {
        if (!window.pdfjsLib) {
          await loadExternalScriptOnce(
            "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",
            () => !!window.pdfjsLib
          );
        }
        if (window.pdfjsLib) {
          if (!window.pdfjsLib.GlobalWorkerOptions.workerSrc) {
            window.pdfjsLib.GlobalWorkerOptions.workerSrc =
              "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
          }
          const buf = await file.arrayBuffer();
          const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
          const chunks = [];
          for (let p = 1; p <= Math.min(pdf.numPages, 40); p++) {
            const pg = await pdf.getPage(p);
            const tc = await pg.getTextContent();
            chunks.push("\n--- Hal. " + p + " ---\n" + tc.items.map(x => x.str).join(" "));
            if (typeof pg.cleanup === "function") pg.cleanup();
          }
          return { text: chunks.join("").trim(), ext };
        }
      }
      if (ext === "docx" || ext === "doc") {
        if (!window.mammoth) {
          await loadExternalScriptOnce(
            "https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.8.0/mammoth.browser.min.js",
            () => !!window.mammoth
          );
        }
        if (window.mammoth) {
          const buf = await file.arrayBuffer();
          const res = await window.mammoth.extractRawText({ arrayBuffer: buf });
          const clean = String(res.value || "").replace(/\r/g, "").replace(/\n{3,}/g, "\n\n").trim();
          if (clean) return { text: clean, ext };
        }
        throw new Error("Library pembaca DOCX (Mammoth) belum termuat. Periksa koneksi internet.");
      }
      const txt = await file.text();
      if (ext === "html" || ext === "htm") {
        const tmp = document.createElement("div"); tmp.innerHTML = txt;
        return { text: (tmp.innerText || tmp.textContent || "").trim(), ext };
      }
      return { text: txt.trim(), ext };
    } catch (err) {
      throw new Error((err && err.message) ? err.message : ("Gagal membaca file " + name));
    }
  }
  window.mzArsUploadAnyFile = async function (file) {
    if (!file) return;
    setStatus("Mengonversi...");
    const { text, ext } = await extractFileTextAuto(file);
    const fid = activeFolderId !== "__all__" ? activeFolderId : "f_riil";
    const fObj = loadFolders().find(x => x.id === fid);
    const items = loadItems();
    const ni = { id: "ars_" + Date.now().toString(36), folderId: fid, kategori: fObj ? fObj.name : "Musyawarah Riil", judul: file.name.replace(/\.[^.]+$/, ""), tipeFile: ext || "file", sumber: "Upload", tag: ext || "", isiTeks: text, tanggal: new Date().toLocaleDateString("id-ID"), ts: Date.now() };
    items.unshift(ni); saveItems(items);
    activeItemId = ni.id; rightMode = "preview"; renderArsipView(); setStatus("Terunggah");
  };
  window.mzArsConvLoadFile = async function (file) {
    if (!file) return;
    const { text } = await extractFileTextAuto(file);
    const ta = document.getElementById("mzArsConvText");
    const ti = document.getElementById("mzArsConvTitle");
    if (ta) ta.value = text;
    if (ti) ti.value = file.name.replace(/\.[^.]+$/, "");
    setStatus("File dimuat");
  };
  window.mzArsConvExport = function () {
    const target = document.getElementById("mzArsConvTarget")?.value || "html";
    const title = (document.getElementById("mzArsConvTitle")?.value || "Hasil_Konversi").trim();
    const text = document.getElementById("mzArsConvText")?.value || "";
    if (!text.trim()) { setStatus("Teks kosong"); return; }
    if (target === "pdf" && window.MZEditorTools) { window.MZEditorTools.eksporCetakPDF(title, text, { isHtml: false }); return; }
    if (target === "doc" && window.MZEditorTools) { window.MZEditorTools.eksporWordDoc(title, text); return; }
    let out = text, mime = "text/plain;charset=utf-8";
    if (target === "html") {
      out = `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>${esc(title)}</title></head><body style="font-family:system-ui;max-width:780px;margin:24px auto;line-height:1.75;padding:0 16px;"><h1>${esc(title)}</h1><div dir="auto">${esc(text).replace(/\n/g, "<br>")}</div></body></html>`;
      mime = "text/html;charset=utf-8";
    } else if (target === "json") {
      out = JSON.stringify({ judul: title, tanggal: new Date().toISOString(), isi: text }, null, 2);
      mime = "application/json;charset=utf-8";
    } else if (target === "csv") {
      out = "Baris,Teks\n" + text.split("\n").map((ln, i) => `${i + 1},"${ln.replace(/"/g, '""')}"`).join("\n");
      mime = "text/csv;charset=utf-8";
    }
    const blob = new Blob([out], { type: mime });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = title.replace(/[^a-zA-Z0-9_-]+/g, "_") + "." + target; a.click();
    setStatus("Diunduh ." + target);
  };
  window.mzArsConvSaveAsArsip = function () {
    const judul = (document.getElementById("mzArsConvTitle")?.value || "Hasil Konversi").trim();
    const isiTeks = (document.getElementById("mzArsConvText")?.value || "").trim();
    if (!isiTeks) return;
    const fid = activeFolderId !== "__all__" ? activeFolderId : "f_riil";
    const fObj = loadFolders().find(x => x.id === fid);
    const items = loadItems();
    const ni = { id: "ars_" + Date.now().toString(36), folderId: fid, kategori: fObj ? fObj.name : "Musyawarah Riil", judul, isiTeks, sumber: "Konverter 2 Arah", tanggal: new Date().toLocaleDateString("id-ID"), ts: Date.now() };
    items.unshift(ni); saveItems(items);
    activeItemId = ni.id; rightMode = "preview"; renderArsipView(); setStatus("Tersimpan");
  };
  window.mzArsKirimOcrKeArsip = function () {
    const judul = (document.getElementById("ocrJudulKitab")?.value || "Hasil OCR Arsip").trim();
    const isiTeks = (document.getElementById("hasilOcrKitab")?.value || "").trim();
    if (!isiTeks) { setStatus("OCR masih kosong"); return; }
    const fid = activeFolderId !== "__all__" ? activeFolderId : "f_riil";
    const fObj = loadFolders().find(x => x.id === fid);
    const items = loadItems();
    const ni = { id: "ars_" + Date.now().toString(36), folderId: fid, kategori: fObj ? fObj.name : "Musyawarah Riil", judul, isiTeks, sumber: "AI OCR", tag: "ocr", tanggal: new Date().toLocaleDateString("id-ID"), ts: Date.now() };
    items.unshift(ni); saveItems(items);
    activeItemId = ni.id; rightMode = "preview"; renderArsipView(); setStatus("OCR tersimpan");
  };
  window.mzArsRewriteAndSave = async function () {
    const raw = (document.getElementById("mzArsWebPaste")?.value || "").trim();
    if (!raw) { setStatus("Tempel teks dulu"); return; }
    setStatus("Menulis ulang AI...");
    let hasil = raw;
    try { hasil = await askWorkerAI("Tulis ulang hasil bahtsul masail berikut secara rapi (Pertanyaan, Keputusan, Ibarat/Dalil) tanpa mengarang dalil:\n\n" + raw.slice(0, 8000)); } catch (_) {}
    const fid = activeFolderId !== "__all__" ? activeFolderId : "f_piss";
    const fObj = loadFolders().find(x => x.id === fid);
    const items = loadItems();
    const ni = { id: "ars_" + Date.now().toString(36), folderId: fid, kategori: fObj ? fObj.name : "Arsip PISS-KTB", judul: "Arsip Web " + new Date().toLocaleDateString("id-ID"), sumber: "Web / AI", tag: "web", isiTeks: hasil, tanggal: new Date().toLocaleDateString("id-ID"), ts: Date.now() };
    items.unshift(ni); saveItems(items);
    activeItemId = ni.id; rightMode = "preview"; renderArsipView(); setStatus("Diarsipkan");
  };
  window.mzArsRingkasAI = async function () {
    const it = allCombinedItems().find(x => x.id === activeItemId);
    if (!it || !(it.isiTeks || "").trim()) return;
    setStatus("Meringkas AI...");
    try {
      const sum = await askWorkerAI("Ringkas hasil musyawarah berikut (1. Inti Pertanyaan, 2. Keputusan, 3. Daftar Ibarat):\n\n" + it.isiTeks.slice(0, 8000));
      const locals = loadItems();
      const loc = locals.find(x => x.id === it.id);
      if (loc) { loc.ringkasanAI = sum; saveItems(locals); } else { it.ringkasanAI = sum; }
      renderArsipView(); setStatus("Ringkas selesai");
    } catch (_) { setStatus("Gagal AI"); }
  };
  window.mzArsPublishHF = async function () {
    const it = allCombinedItems().find(x => x.id === activeItemId);
    if (!it || !(it.isiTeks || "").trim()) { setStatus("Isi kosong"); return; }
    setStatus("Kirim HF...");
    try {
      const usr = (typeof window.mzPnGetUser === "function") ? window.mzPnGetUser() : null;
      const hdrs = { "Content-Type": "application/json" };
      if (usr && usr.token) hdrs["Authorization"] = "Bearer " + usr.token;
      const arBody = JSON.stringify({ id: it.id, judul: it.judul, kategori: it.kategori || "Musyawarah Riil", bidang: it.bidang || "", bab: it.bab || "", folderPath: getFolderPathLabel(loadFolders(), it.folderId), sumber: it.sumber || "Santri AI", tag: it.tag || "", tanggal: it.tanggal || new Date().toLocaleDateString("id-ID"), ringkasan: it.ringkasanAI || (it.deskripsi || it.jawaban || it.isiTeks || "").slice(0, 280), deskripsi: it.deskripsi || "", jawaban: it.jawaban || "", ibarat: it.ibarat || "", isiTeks: it.isiTeks });
      const arLabel = "Upload Arsip: " + String(it.judul || "Arsip").slice(0, 32);
      const r = (typeof window.mzUploadJsonWithProgress === "function")
        ? await window.mzUploadJsonWithProgress(getWorkerBase() + "/api/arsip/publish", hdrs, arBody, arLabel)
        : await fetch(getWorkerBase() + "/api/arsip/publish", { method: "POST", headers: hdrs, body: arBody });
      const d = await r.json().catch(() => ({}));
      if (r.status === 401 && typeof window.mzPnHandleAuth401 === "function") {
        window.mzPnHandleAuth401(d.error || "Sesi Google kedaluwarsa. Login ulang untuk menerbitkan arsip.");
      }
      if (!r.ok || !d.ok) throw new Error(d.error || ("HTTP " + r.status));
      setStatus("Terbit di HF"); window.mzArsSyncHF(true);
    } catch (e) { setStatus("Gagal HF"); }
  };
  window.mzArsSyncHF = async function (silent) {
    if (!silent) setStatus("Sinkron HF...");
    try {
      const r = await fetch(getWorkerBase() + "/api/arsip/list?refresh=" + (silent ? "0" : "1"));
      const d = await r.json().catch(() => ({}));
      if (d && d.ok && Array.isArray(d.items)) {
        const folders = loadFolders();
        hfCache = d.items.map(it => {
          const mf = folders.find(f => f.name.toLowerCase() === String(it.kategori || "").toLowerCase());
          return Object.assign({}, it, { folderId: mf ? mf.id : "f_riil", ts: Date.parse(it.updatedAt || "") || Date.now() });
        });
        if (!silent) setStatus("HF: " + hfCache.length + " arsip");
        renderArsipView();
      }
    } catch (_) { if (!silent) setStatus("Gagal HF"); }
  };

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
      const seenIds = new Set(localMatches.map(x => x.id));
      let d1Ok = false;
      try {
        const r1 = await fetch(getWorkerBase() + "/api/d1/unified-search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: query, sources: ["arsip"], limit: 10 })
        });
        const d1 = await r1.json().catch(() => ({}));
        if (d1 && d1.ok && Array.isArray(d1.arsip) && d1.arsip.length) {
          d1Ok = true;
          d1.arsip.forEach((m, idx) => {
            if (m.id && !seenIds.has(m.id)) {
              localMatches.push(Object.assign({ _source: "d1", score: Math.max(80, 98 - idx * 3) }, m));
              seenIds.add(m.id);
            }
          });
        }
      } catch (_) {}
      if (!d1Ok) {
        try {
          const r = await fetch(getWorkerBase() + "/api/arsip/match?q=" + encodeURIComponent(query));
          const d = await r.json().catch(() => ({}));
          if (d && d.ok && Array.isArray(d.matches)) {
            d.matches.forEach(m => { if (!seenIds.has(m.id)) { localMatches.push(Object.assign({ _source: "hf" }, m)); seenIds.add(m.id); } });
          }
        } catch (_) {}
      }
      return localMatches.sort((a, b) => (b.score || 0) - (a.score || 0)).slice(0, 5);
    },
    openById: function (id) {
      activeItemId = id; rightMode = "preview";
      if (typeof window.openPage === "function") {
        window.openPage("arsip");
        setTimeout(() => { window.mzArsSelectItem(id); }, 120);
      }
    }
  };
  window.mzArsRender = renderArsipView;
})();
