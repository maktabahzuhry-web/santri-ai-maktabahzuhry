/* =========================================================
   MODUL 05: ARSIP EXPLORER 3-SPLIT (v184 — FULL UPGRADE)
   1) Halaman terkunci (no outer scroll) & padding sempit fullscreen
   2) Tanpa tombol Kembali di atas judul (judul naik otomatis)
   3) Semua tombol seragam 4 tema x 2 mode (AAA contrast)
   4) Label tombol Favorit tidak terpotong
   5) Tanpa ikon panah (▾/▸) di depan folder bercabang
   6) Modal popup Tambah Arsip lengkap (Folder, Bidang Fiqih, Bab, Sumber, Tag, Masalah, Isi)
   7) Tombol Upload bebas format + Konverter 2 arah bebas di Split Kanan
   8) Tombol Web = Browser MengambangDocked di Split Kanan (lokal, Mesir, Timur Tengah)
   9) Tombol OCR = Panel OCR persis Maktabah di Split Kanan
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

  const PORTAL_BAHTSUL = [
    // Lokal / Nusantara
    { g: "Lokal / Nusantara", name: "PISS-KTB (Pustaka Ilmu Sunni Salafiyah)", url: "https://www.piss-ktb.com/" },
    { g: "Lokal / Nusantara", name: "NU Online — Bahtsul Masail", url: "https://islam.nu.or.id/bahtsul-masail" },
    { g: "Lokal / Nusantara", name: "BincangSyariah", url: "https://bincangsyariah.com/" },
    { g: "Lokal / Nusantara", name: "MUI — Fatwa Majelis Ulama Indonesia", url: "https://mui.or.id/fatwa/" },
    { g: "Lokal / Nusantara", name: "Lirboyo.net", url: "https://lirboyo.net/" },
    { g: "Lokal / Nusantara", name: "KonsultasiSyariah", url: "https://konsultasisyariah.com/" },
    { g: "Lokal / Nusantara", name: "Rumaysho", url: "https://rumaysho.com/" },
    { g: "Lokal / Nusantara", name: "NU Online — Syariah", url: "https://islam.nu.or.id/syariah" },
    // Mesir
    { g: "Mesir", name: "Dar al-Ifta al-Misriyyah (دار الإفتاء المصرية)", url: "https://www.dar-alifta.org/ar/fatawa" },
    { g: "Mesir", name: "Portal Resmi Al-Azhar (بوابة الأزهر)", url: "https://www.azhar.eg/" },
    { g: "Mesir", name: "Dar al-Ifta — English Fatwas", url: "https://www.dar-alifta.org/en/fatwa" },
    // Timur Tengah & Global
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
  let sortMode = "fav";
  let rightMode = "preview"; // preview | edit | web | ocr | converter
  let hfCache = [];
  let remoteCache = [];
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
    const st = document.getElementById("statusArsip");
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
      const ok = !!(host && host.isConnected && host.offsetParent !== null && rightMode === "web" && document.body.classList.contains("in-arsip"));
      if (!ok) { window.mzArsHideNativePortal(); return; }
      const r = host.getBoundingClientRect();
      if (r.width < 40 || r.height < 40 || r.bottom <= 0 || r.top >= (window.innerHeight || 768)) {
        window.mzArsHideNativePortal();
      }
    }, 200);
  }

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
        r.left, r.top, r.width, r.height,
        window.innerWidth || 1024, window.innerHeight || 768
      );
      _arsPortalShown = true;
      startArsPortalWatcher();
      if (forceLoad && typeof window.AndroidLauncher.loadEmbeddedAiUrl === "function") {
        window.AndroidLauncher.loadEmbeddedAiUrl("portal_bahtsul", _arsPortalLastUrl);
      }
    } catch (_) {}
  }

  window.addEventListener("resize", function () {
    if (_arsPortalRaf || !hasNativePortalBrowser() || rightMode !== "web") return;
    _arsPortalRaf = requestAnimationFrame(function () {
      _arsPortalRaf = 0;
      syncArsNativePortalRect(false);
    });
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) window.mzArsHideNativePortal();
  });
  document.addEventListener("click", function (ev) {
    if (!_arsPortalShown) return;
    const btn = ev.target && ev.target.closest ? ev.target.closest("[onclick*='goHome'],[onclick*='openPage'],.mz-nav-btn,#mzBtnHome") : null;
    if (btn) {
      window.mzArsHideNativePortal();
      document.body.classList.remove("in-arsip");
    }
  }, true);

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

  // TANPA ikon panah (▾/▸) di depan folder sesuai permintaan #5!
  function renderTreeNodes(folders, items, parentId, depth) {
    const children = folders.filter(f => (f.parentId || null) === (parentId || null));
    if (!children.length) return "";
    return children.map(f => {
      const isAct = activeFolderId === f.id;
      const desc = getDescendantIds(folders, f.id);
      const count = items.filter(it => desc.has(it.folderId)).length;
      const pad = 10 + depth * 14;
      const row = `
        <div class="mz-ars-tree-row${isAct ? " is-active" : ""}" style="padding-left:${pad}px;" onclick="mzArsSelectFolder('${esc(f.id)}')">
          <span class="mz-ars-tree-ico">${isAct ? "📂" : "📁"}</span>
          <span class="mz-ars-tree-name" title="${esc(f.name)}">${esc(f.name)}</span>
          <span class="mz-ars-tree-cnt">${count}</span>
        </div>
      `;
      return row + renderTreeNodes(folders, items, f.id, depth + 1);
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

  // Panel OCR persis seperti Maktabah di Split Kanan (#9)
  function buildArsOcrRightHtml() {
    if (typeof window.buatHtmlPanelOcrKitabMaktabah === "function") {
      return `
        <div class="mz-ars-prev-head">
          <strong>📷 AI OCR &amp; Pembaca Dokumen (Persis Maktabah)</strong>
          <div style="display:flex;gap:5px;">
            <button type="button" class="mz-ars-btn is-active" onclick="mzArsKirimOcrKeArsip()">💾 Ke Arsip</button>
            <button type="button" class="mz-ars-btn" onclick="mzArsSetRightMode('preview')">Tutup ✕</button>
          </div>
        </div>
        <div class="mz-ars-right-scroll">${window.buatHtmlPanelOcrKitabMaktabah()}</div>
      `;
    }
    return `
      <div class="mz-ars-prev-head">
        <strong>📷 AI OCR &amp; Pembaca Dokumen</strong>
        <div style="display:flex;gap:5px;">
          <button type="button" class="mz-ars-btn is-active" onclick="mzArsKirimOcrKeArsip()">💾 Ke Arsip</button>
          <button type="button" class="mz-ars-btn" onclick="mzArsSetRightMode('preview')">Tutup ✕</button>
        </div>
      </div>
      <div class="mz-ars-right-scroll">
        <div id="panelOcrKitabMaktabah" class="mz-exp-ocr-clean">
          <div class="mz-exp-ocr-inputs">
            <input id="ocrJudulKitab" type="text" placeholder="Judul arsip / dokumen...">
            <input id="ocrHalamanKitab" type="number" min="1" placeholder="Hal.">
          </div>
          <div class="mz-ocr-mode-bar">
            <label for="modeBacaOcrKitab">Mode Pembaca:</label>
            <select id="modeBacaOcrKitab" class="mz-ocr-mode-select">
              <option value="auto" selected>🤝 Auto (AI Vision + Fallback OCR)</option>
              <option value="ai">🧠 Pembaca Halaman AI (Akurat untuk Scan/Arab)</option>
              <option value="ocr">🔤 OCR Cepat (Tesseract / Teks PDF)</option>
            </select>
          </div>
          <div class="mz-exp-ocr-row mz-exp-ocr-row-3">
            <label class="mz-exp-ocr-btn"><span>📷</span><span>Foto Kamera</span><input id="inputKameraOcrKitab" type="file" accept="image/*" capture="environment" style="display:none" onchange="window.jalankanOcrFotoKitabMaktabah && jalankanOcrFotoKitabMaktabah(this.files[0]); this.value='';"></label>
            <label class="mz-exp-ocr-btn"><span>🖼️</span><span>Gambar</span><input id="inputFileOcrKitab" type="file" accept="image/*" style="display:none" onchange="window.jalankanOcrFotoKitabMaktabah && jalankanOcrFotoKitabMaktabah(this.files[0]); this.value='';"></label>
            <label class="mz-exp-ocr-btn mz-exp-ocr-btn-pdf"><span>📄</span><span>Upload PDF</span><input id="inputPdfOcrKitab" type="file" accept="application/pdf,.pdf" style="display:none" onchange="window.tanganiUploadPdfKitabMaktabah && tanganiUploadPdfKitabMaktabah(this.files[0]); this.value='';"></label>
          </div>
          <div id="statusOcrKitab" class="mz-exp-ocr-status">Status: Siap menerima foto atau PDF halaman dokumen.</div>
          <textarea id="hasilOcrKitab" dir="auto" placeholder="Teks hasil pembacaan AI atau OCR akan muncul di sini..." class="mz-exp-ocr-textarea"></textarea>
        </div>
      </div>
    `;
  }

  // Panel Browser Mengambang Docked di Split Kanan (#8)
  function buildArsWebRightHtml() {
    const groups = [...new Set(PORTAL_BAHTSUL.map(p => p.g))];
    const opts = groups.map(g =>
      `<optgroup label="${esc(g)}">${PORTAL_BAHTSUL.filter(p => p.g === g).map(p => `<option value="${esc(p.url)}"${p.url === _arsPortalLastUrl ? " selected" : ""}>${esc(p.name)}</option>`).join("")}</optgroup>`
    ).join("");
    const native = hasNativePortalBrowser();
    return `
      <div class="mz-ars-prev-head">
        <strong>🌐 Browser Bahtsul Masail (Lokal, Mesir &amp; Timur Tengah)</strong>
        <button type="button" class="mz-ars-btn" onclick="mzArsSetRightMode('preview')">Tutup ✕</button>
      </div>
      <div class="mz-ars-web-bar">
        <select id="mzArsPortalSel" onchange="mzArsLoadPortalUrl(this.value)">${opts}</select>
        <button type="button" class="mz-ars-btn" onclick="mzArsPortalNav('back')" title="Kembali">←</button>
        <button type="button" class="mz-ars-btn" onclick="mzArsPortalNav('reload')" title="Muat ulang">↻</button>
        <button type="button" class="mz-ars-btn" onclick="window.open(_arsPortalLastUrl,'_blank')" title="Buka di tab luar">↗</button>
      </div>
      <div id="mzArsPortalStage" class="mz-ars-portal-stage">
        ${native
          ? `<div style="padding:18px;text-align:center;opacity:.7;font-size:12px;">Memuat browser mengambang Android...</div>`
          : `<div class="mz-ars-web-fallback">
              <div style="font-size:13px;font-weight:800;margin-bottom:6px;">Pratinjau Web Langsung</div>
              <p style="font-size:12px;opacity:.82;margin:0 0 10px;line-height:1.5;">Pada APK Android, halaman otomatis terbuka di jendela mengambang tepat di area ini. Di browser biasa, beberapa situs memblokir iframe — klik tombol di bawah untuk membuka langsung:</p>
              <a class="mz-ars-btn is-active" style="text-decoration:none;display:inline-flex;" href="${esc(_arsPortalLastUrl)}" target="_blank" rel="noopener">↗ Buka ${esc(_arsPortalLastUrl)}</a>
            </div>`
        }
      </div>
      <div class="mz-ars-web-quick">
        <textarea id="mzArsWebPaste" dir="auto" rows="2" placeholder="Tempel teks hasil dari web di sini untuk ditulis ulang AI &amp; diarsipkan..."></textarea>
        <button type="button" class="mz-ars-btn is-active" onclick="mzArsRewriteAndSave()">✦ Tulis Ulang &amp; Arsipkan</button>
      </div>
    `;
  }

  // Panel Konverter 2 Arah Bebas di Split Kanan (#7)
  function buildArsConverterRightHtml() {
    const activeItem = activeItemId ? allCombinedItems().find(x => x.id === activeItemId) : null;
    const sample = activeItem ? (activeItem.isiTeks || "") : "";
    return `
      <div class="mz-ars-prev-head">
        <strong>⇄ Konverter Dokumen Dua Arah Bebas</strong>
        <button type="button" class="mz-ars-btn" onclick="mzArsSetRightMode('preview')">Tutup ✕</button>
      </div>
      <div class="mz-ars-right-scroll" style="padding:12px;display:flex;flex-direction:column;gap:9px;">
        <div style="font-size:12px;opacity:.85;line-height:1.45;">
          Unggah file jenis apa pun (<b>PDF, DOCX, HTML, MD, TXT, CSV, JSON</b>) lalu ubah bebas dua arah ke format tujuan.
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <label class="mz-ars-btn" style="cursor:pointer;height:36px;">
            ⬆ Pilih File Sumber
            <input type="file" accept=".pdf,.docx,.doc,.html,.htm,.md,.txt,.csv,.json,text/*,application/pdf" style="display:none" onchange="mzArsConvLoadFile(this.files[0])">
          </label>
          <select id="mzArsConvTarget" class="mz-ars-sort-sel" style="height:36px;">
            <option value="html">→ HTML (.html)</option>
            <option value="pdf">→ PDF (Cetak / Simpan PDF)</option>
            <option value="doc">→ Word (.doc)</option>
            <option value="md">→ Markdown (.md)</option>
            <option value="txt">→ Teks Polos (.txt)</option>
            <option value="json">→ JSON (.json)</option>
            <option value="csv">→ CSV (.csv)</option>
          </select>
        </div>
        <input id="mzArsConvTitle" type="text" value="${esc(activeItem ? (activeItem.judul || "Hasil_Konversi") : "Hasil_Konversi")}" placeholder="Nama file hasil konversi..." style="padding:8px 10px;border-radius:8px;border:1.2px solid var(--pk-border-strong,var(--pk-border));background:var(--pk-input-bg,var(--pk-surface-2));color:var(--pk-ink);font-size:12.5px;">
        <textarea id="mzArsConvText" dir="auto" placeholder="Teks sumber (otomatis terisi saat upload atau dari arsip aktif)..." style="min-height:220px;padding:10px;border-radius:9px;border:1.2px solid var(--pk-border-strong,var(--pk-border));background:var(--pk-input-bg,var(--pk-surface-2));color:var(--pk-ink);font-size:13px;line-height:1.65;">${esc(sample)}</textarea>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="mz-ars-btn is-active" onclick="mzArsConvExport()">⬇ Konversi &amp; Unduh</button>
          <button type="button" class="mz-ars-btn" onclick="mzArsConvSaveAsArsip()">💾 Simpan Jadi Arsip</button>
        </div>
      </div>
    `;
  }

  function renderArsipExplorer() {
    const root = document.getElementById("mzArsExplorerRoot");
    if (!root) return;
    if (rightMode !== "web") window.mzArsHideNativePortal();

    const folders = loadFolders();
    const items = allCombinedItems();
    const q = searchQuery.toLowerCase().trim();

    if (activeFolderId !== "__all__" && !folders.some(f => f.id === activeFolderId)) activeFolderId = "__all__";

    const treeHtml = `
      <div class="mz-ars-tree-row${activeFolderId === "__all__" ? " is-active" : ""}" style="padding-left:10px;" onclick="mzArsSelectFolder('__all__')">
        <span class="mz-ars-tree-ico">🗂️</span>
        <span class="mz-ars-tree-name">Semua Arsip</span>
        <span class="mz-ars-tree-cnt">${items.length}</span>
      </div>
      ${renderTreeNodes(folders, items, null, 1)}
    `;

    const subFolders = q ? [] : folders.filter(f => (activeFolderId === "__all__" ? f.parentId === null : f.parentId === activeFolderId));
    const filtered = items.filter(it => {
      const inFolder = activeFolderId === "__all__" ? true : (it.folderId === activeFolderId);
      const hay = (String(it.judul || "") + " " + String(it.tag || "") + " " + String(it.bab || "") + " " + String(it.bidang || "") + " " + String(it.isiTeks || "") + " " + String(it.kategori || "") + " " + String(it.ringkasan || "")).toLowerCase();
      return q ? hay.includes(q) : inFolder;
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
      const badge = it._source === "hf" ? "HF" : (it.tipeFile ? String(it.tipeFile).toUpperCase() : "Lokal");
      return `
        <div class="mz-ars-file-row${isAct ? " is-active" : ""}" onclick="mzArsSelectItem('${esc(it.id)}')">
          <div class="mz-ars-file-ico">${it.fav ? "⭐" : (it._source === "hf" ? "🌐" : "📄")}</div>
          <div class="mz-ars-file-info">
            <div class="mz-ars-file-title">${esc(it.judul || "Tanpa Judul")}</div>
            <div class="mz-ars-file-meta">${badge}${it.bidang ? " · " + esc(it.bidang) : ""}${it.bab ? " · " + esc(it.bab) : ""}</div>
          </div>
        </div>
      `;
    }).join("");

    let rightHtml = "";
    if (rightMode === "web") {
      rightHtml = buildArsWebRightHtml();
    } else if (rightMode === "ocr") {
      rightHtml = buildArsOcrRightHtml();
    } else if (rightMode === "converter") {
      rightHtml = buildArsConverterRightHtml();
    } else {
      const activeItem = activeItemId ? items.find(it => it.id === activeItemId) : null;
      if (!activeItem) {
        rightHtml = `
          <div class="mz-ars-prev-empty">
            <div style="font-size:36px;margin-bottom:8px;">📑</div>
            <div style="font-weight:800;font-size:15px;margin-bottom:5px;">Pratinjau Arsip</div>
            <div style="font-size:12.5px;opacity:.8;max-width:290px;margin:0 auto 14px;line-height:1.5;">
              Pilih arsip di kolom tengah, atau buka <b>Web</b>, <b>OCR</b>, maupun <b>Konversi</b> langsung di panel ini.
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
              <button type="button" class="mz-ars-btn is-active" onclick="mzArsOpenNewModal()">＋ Tambah Arsip</button>
              <button type="button" class="mz-ars-btn" onclick="mzArsSyncHF()">🔄 Sinkron HF</button>
            </div>
          </div>
        `;
      } else if (rightMode === "edit" && activeItem._source === "lokal") {
        rightHtml = `
          <div class="mz-ars-prev-head">
            <strong>✎ Edit Arsip</strong>
            <div style="display:flex;gap:5px;">
              <button type="button" class="mz-ars-btn is-active" onclick="mzArsSaveEdit()">💾 Simpan</button>
              <button type="button" class="mz-ars-btn" onclick="mzArsSetRightMode('preview')">Batal</button>
            </div>
          </div>
          <div class="mz-ars-edit-body mz-ars-right-scroll">
            <label>Judul Arsip<input id="mzArsEditJudul" type="text" value="${esc(activeItem.judul || "")}"></label>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <label>Folder<select id="mzArsEditFolder">${folders.map(f => `<option value="${esc(f.id)}"${f.id === activeItem.folderId ? " selected" : ""}>${esc(getFolderPathLabel(folders, f.id))}</option>`).join("")}</select></label>
              <label>Bidang / Bab<input id="mzArsEditBab" type="text" value="${esc(activeItem.bab || "")}" placeholder="mis. Bab Zakat"></label>
            </div>
            <label>Tag Topik (pisahkan koma)<input id="mzArsEditTag" type="text" value="${esc(activeItem.tag || "")}" placeholder="fiqih, zakat, piss-ktb"></label>
            <label>Isi Arsip (Arab / Latin)<textarea id="mzArsEditIsi" dir="auto">${esc(activeItem.isiTeks || "")}</textarea></label>
          </div>
        `;
      } else {
        const isiPlain = activeItem.isiTeks || activeItem.ringkasan || "";
        const isiView = activeItem.isiHtml || esc(isiPlain).replace(/\n/g, "<br>");
        rightHtml = `
          <div class="mz-ars-prev-head">
            <div style="min-width:0;">
              <div class="mz-ars-prev-title">${activeItem.fav ? "⭐ " : ""}${esc(activeItem.judul || "Tanpa Judul")}</div>
              <div class="mz-ars-prev-meta">${esc(activeItem.folderPath || getFolderPathLabel(folders, activeItem.folderId))}${activeItem.bidang ? " · " + esc(activeItem.bidang) : ""}${activeItem.bab ? " · " + esc(activeItem.bab) : ""} · ${esc(activeItem.tanggal || "")}</div>
            </div>
          </div>
          <div class="mz-ars-prev-actions">
            <button type="button" class="mz-ars-btn${activeItem.fav ? " is-active" : ""}" onclick="mzArsToggleFav('${esc(activeItem.id)}')">${activeItem.fav ? "★ Favorit" : "☆ Favorit"}</button>
            ${activeItem._source === "lokal" ? `<button type="button" class="mz-ars-btn" onclick="mzArsSetRightMode('edit')">✎ Edit</button>` : ""}
            <button type="button" class="mz-ars-btn" onclick="mzArsRingkasAI()">✦ Ringkas AI</button>
            <button type="button" class="mz-ars-btn" onclick="mzArsCopyActive()">📋 Salin</button>
            <button type="button" class="mz-ars-btn" onclick="mzArsReadAudio()">🔊 Audio</button>
            <button type="button" class="mz-ars-btn" onclick="mzArsSetRightMode('converter')">⇄ Konversi</button>
            <button type="button" class="mz-ars-btn is-active" onclick="mzArsPublishHF()">☁ HF</button>
            ${activeItem._source === "lokal" ? `<button type="button" class="mz-ars-btn is-del" onclick="mzArsDeleteItem('${esc(activeItem.id)}')">🗑</button>` : ""}
          </div>
          <div class="mz-ars-right-scroll">
            ${activeItem.ringkasanAI ? `<div class="mz-ars-ai-box"><strong>✦ Ringkasan &amp; Poin Keputusan AI</strong><div dir="auto">${esc(activeItem.ringkasanAI).replace(/\n/g, "<br>")}</div></div>` : ""}
            <div id="mzArsPrevContent" class="mz-ars-prev-content" dir="auto">${isiView || '<span style="opacity:.65;">Belum ada isi teks.</span>'}</div>
          </div>
        `;
      }
    }

    root.innerHTML = `
      <div class="mz-ars-toolbar">
        <div class="mz-ars-search-wrap">
          <input id="cariArsip" type="text" value="${esc(searchQuery)}" placeholder="Cari judul, bab, tag, atau istilah Arab..." oninput="mzArsOnSearch(this.value)" onkeydown="if(event.key==='Enter') jalankanCariArsip()">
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
          <button type="button" class="mz-ars-btn is-active" onclick="mzArsOpenNewModal()">＋ Arsip</button>
          <label class="mz-ars-btn" style="cursor:pointer;" title="Upload file jenis apa pun & otomatis konversi">⬆ Upload<input type="file" style="display:none" onchange="mzArsUploadAnyFile(this.files[0]); this.value='';"></label>
          <button type="button" class="mz-ars-btn${rightMode === "converter" ? " is-active" : ""}" onclick="mzArsSetRightMode(rightMode==='converter'?'preview':'converter')">⇄ Konversi</button>
          <button type="button" class="mz-ars-btn${rightMode === "web" ? " is-active" : ""}" onclick="mzArsSetRightMode(rightMode==='web'?'preview':'web')">🌐 Web</button>
          <button type="button" class="mz-ars-btn${rightMode === "ocr" ? " is-active" : ""}" onclick="mzArsSetRightMode(rightMode==='ocr'?'preview':'ocr')">📷 OCR</button>
          <button type="button" class="mz-ars-btn" onclick="mzArsSyncHF()" title="Sinkron arsip bersama Hugging Face">🔄 HF</button>
          <button type="button" class="mz-ars-btn" onclick="mzArsBackupJson()" title="Backup JSON">⬇</button>
          <label class="mz-ars-btn" style="cursor:pointer;" title="Restore JSON">⬆<input type="file" accept=".json,application/json" style="display:none" onchange="mzArsRestoreJson(this.files[0])"></label>
        </div>
      </div>

      <div class="mz-ars-split">
        <aside class="mz-ars-pane mz-ars-left">
          <div class="mz-ars-pane-head"><span>FOLDER</span></div>
          <div class="mz-ars-tree">${treeHtml}</div>
        </aside>

        <section class="mz-ars-pane mz-ars-mid">
          <div class="mz-ars-pane-head">
            <span>${q ? 'HASIL CARI' : 'ISI FOLDER'} (${subFolders.length + visibleItems.length})</span>
            ${q ? `<button type="button" class="mz-ars-mini-ico" onclick="mzArsClearSearch()">✕</button>` : ""}
          </div>
          <div class="mz-ars-list">
            ${subHtml}
            ${filesHtml}
            ${(!subFolders.length && !visibleItems.length) ? `<div class="mz-ars-empty-mid">Folder kosong.<br><button type="button" class="mz-ars-btn" style="margin-top:8px;" onclick="mzArsOpenNewModal()">＋ Tambah Arsip</button></div>` : ""}
          </div>
        </section>

        <main class="mz-ars-pane mz-ars-right">${rightHtml}</main>
      </div>
    `;

    if (rightMode === "web") {
      setTimeout(function () { syncArsNativePortalRect(true); }, 60);
    }
  }

  // Tanpa tombol ← Kembali di atas judul (#2) — judul langsung naik paling atas!
  window.MZAI_MODULES.arsip = function (content) {
    document.documentElement.classList.add("in-arsip");
    document.body.classList.add("in-arsip");
    content.innerHTML = `
      <div class="mz-ars-topbar">
        <div class="mz-ars-topbar-left">
          <h2>ARSIP MUSYAWARAH</h2>
          <p>Hasil Musyawarah &amp; Diskusi · Folder Bercabang · Konverter 2 Arah · Browser &amp; OCR · Hugging Face</p>
        </div>
        <div id="statusArsip" class="mz-ars-status-pill">Siap</div>
      </div>
      <div id="mzArsExplorerRoot" class="mz-ars-shell"></div>
    `;
    renderArsipExplorer();
    window.mzArsSyncHF(true);
  };

  // === AKSI UTAMA ===
  window.mzArsSetRightMode = function (m) {
    rightMode = m || "preview";
    renderArsipExplorer();
  };
  window.mzArsLoadPortalUrl = function (u) {
    _arsPortalLastUrl = u;
    if (hasNativePortalBrowser()) syncArsNativePortalRect(true);
    else renderArsipExplorer();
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
    activeFolderId = fid; searchQuery = "";
    if (rightMode === "edit") rightMode = "preview";
    renderArsipExplorer();
  };
  window.mzArsSelectItem = async function (id) {
    activeItemId = id; rightMode = "preview";
    const hfIt = hfCache.find(x => x.id === id);
    if (hfIt && !hfIt.isiTeks) {
      setStatus("Memuat HF...");
      try {
        const r = await fetch(getWorkerBase() + "/api/arsip/item/" + encodeURIComponent(id));
        const d = await r.json().catch(() => ({}));
        if (d && d.ok && d.item) { Object.assign(hfIt, d.item); setStatus("HF Dimuat"); }
      } catch (_) { setStatus("Gagal HF"); }
    }
    renderArsipExplorer();
  };
  window.mzArsOnSearch = function (val) { searchQuery = String(val || ""); renderArsipExplorer(); };
  window.mzArsClearSearch = function () { searchQuery = ""; renderArsipExplorer(); };
  window.mzArsSetSort = function (m) { sortMode = m || "fav"; renderArsipExplorer(); };
  window.mzArsNewFolder = function (pidOverride) {
    const folders = loadFolders();
    const pid = pidOverride !== null && pidOverride !== undefined ? pidOverride : (activeFolderId !== "__all__" ? activeFolderId : null);
    const pObj = pid ? folders.find(f => f.id === pid) : null;
    const name = (prompt(pObj ? `Nama subfolder di "${pObj.name}":` : "Nama folder utama baru:") || "").trim();
    if (!name) return;
    const nf = { id: "f_" + Date.now().toString(36), name, parentId: pid || null, builtIn: false };
    folders.push(nf); saveFolders(folders); activeFolderId = nf.id;
    renderArsipExplorer();
  };

  // #6 MODAL POPUP TAMBAH ARSIP LENGKAP
  window.mzArsOpenNewModal = function () {
    const old = document.getElementById("mzArsNewModal");
    if (old) old.remove();
    const folders = loadFolders();
    const defFid = activeFolderId !== "__all__" ? activeFolderId : (folders[0] ? folders[0].id : "f_riil");
    const m = document.createElement("div");
    m.id = "mzArsNewModal";
    m.className = "mz-exp-modal-bg";
    m.innerHTML = `
      <div class="mz-exp-modal" style="max-width:560px;width:94vw;">
        <div class="mz-exp-modal-head">
          <strong>＋ Tambah Arsip Musyawarah Baru</strong>
          <button type="button" class="mz-exp-close-x" onclick="document.getElementById('mzArsNewModal')?.remove()">✕</button>
        </div>
        <div class="mz-exp-modal-body" style="display:flex;flex-direction:column;gap:8px;max-height:76vh;overflow-y:auto;">
          <label>Judul Arsip / Masalah *<input id="mzNewArsJudul" type="text" placeholder="mis. Hukum Zakat Profesi Pegawai Negeri"></label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <label>Folder Penyimpanan
              <select id="mzNewArsFolder">${folders.map(f => `<option value="${esc(f.id)}"${f.id === defFid ? " selected" : ""}>${esc(getFolderPathLabel(folders, f.id))}</option>`).join("")}</select>
            </label>
            <label>Bidang Keilmuan
              <select id="mzNewArsBidang">
                <option value="Fiqih Ibadah">Fiqih Ibadah</option>
                <option value="Fiqih Muamalah">Fiqih Muamalah</option>
                <option value="Fiqih Munakahat">Fiqih Munakahat</option>
                <option value="Fiqih Jinayat">Fiqih Jinayat</option>
                <option value="Ushul Fiqih">Ushul Fiqih</option>
                <option value="Aqidah & Tasawuf">Aqidah &amp; Tasawuf</option>
                <option value="Tafsir & Hadits">Tafsir &amp; Hadits</option>
                <option value="Kontemporer / Umum">Kontemporer / Umum</option>
              </select>
            </label>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <label>Bab / Sub-Bahasan<input id="mzNewArsBab" type="text" placeholder="mis. Bab Zakat, Bab Shalat"></label>
            <label>Sumber / Forum<input id="mzNewArsSumber" type="text" placeholder="mis. LBMNU / PISS-KTB / Pondok"></label>
          </div>
          <label>Tag Kata Kunci (pisahkan koma)<input id="mzNewArsTag" type="text" placeholder="zakat, profesi, kontemporer"></label>
          <label>Isi / Keputusan / Ibarat (Arab &amp; Indonesia)<textarea id="mzNewArsIsi" dir="auto" rows="6" placeholder="Tuliskan deskripsi masalah, keputusan musyawarah, serta ibarah/dalil rujukan..."></textarea></label>
          <label style="flex-direction:row !important;align-items:center;gap:7px;font-weight:600;cursor:pointer;">
            <input id="mzNewArsPubHf" type="checkbox" style="width:auto !important;"> Sekaligus publikasikan ke Hugging Face (bisa diakses pengguna lain)
          </label>
          <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:4px;">
            <button type="button" class="mz-ars-btn" onclick="document.getElementById('mzArsNewModal')?.remove()">Batal</button>
            <button type="button" class="mz-ars-btn is-active" onclick="mzArsSubmitNewModal()">💾 Simpan Arsip</button>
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
    const isiTeks = (document.getElementById("mzNewArsIsi")?.value || "").trim();
    const pubHf = !!document.getElementById("mzNewArsPubHf")?.checked;
    const fObj = loadFolders().find(x => x.id === fid);
    const items = loadItems();
    const ni = {
      id: "ars_" + Date.now().toString(36),
      folderId: fid, kategori: fObj ? fObj.name : "Musyawarah Riil",
      judul, bidang, bab, sumber, tag, isiTeks,
      tanggal: new Date().toLocaleDateString("id-ID"), ts: Date.now()
    };
    items.unshift(ni); saveItems(items);
    activeFolderId = fid; activeItemId = ni.id; rightMode = "preview";
    document.getElementById("mzArsNewModal")?.remove();
    renderArsipExplorer();
    if (pubHf && isiTeks) await window.mzArsPublishHF();
    else setStatus("✓ Arsip baru tersimpan");
  };

  // #7 UPLOAD BEBAS JENIS FILE & OTOMATIS KONVERSI
  async function extractFileTextAuto(file) {
    const name = String(file.name || "");
    const ext = name.split(".").pop().toLowerCase();
    try {
      if (ext === "pdf" && window.pdfjsLib) {
        const buf = await file.arrayBuffer();
        const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
        let out = "";
        for (let p = 1; p <= Math.min(pdf.numPages, 40); p++) {
          const pg = await pdf.getPage(p);
          const tc = await pg.getTextContent();
          out += "\n--- Hal. " + p + " ---\n" + tc.items.map(x => x.str).join(" ");
        }
        return { text: out.trim(), ext };
      }
      if ((ext === "docx" || ext === "doc") && window.mammoth) {
        const buf = await file.arrayBuffer();
        const res = await window.mammoth.extractRawText({ arrayBuffer: buf });
        return { text: String(res.value || "").trim(), ext };
      }
      const txt = await file.text();
      if (ext === "html" || ext === "htm") {
        const tmp = document.createElement("div"); tmp.innerHTML = txt;
        return { text: (tmp.innerText || tmp.textContent || "").trim(), ext };
      }
      return { text: txt.trim(), ext };
    } catch (_) {
      return { text: "File terlampir: " + name + " (" + Math.round(file.size / 1024) + " KB).", ext };
    }
  }

  window.mzArsUploadAnyFile = async function (file) {
    if (!file) return;
    setStatus("Mengonversi " + file.name + "...");
    const { text, ext } = await extractFileTextAuto(file);
    const fid = activeFolderId !== "__all__" ? activeFolderId : "f_riil";
    const fObj = loadFolders().find(x => x.id === fid);
    const items = loadItems();
    const ni = {
      id: "ars_" + Date.now().toString(36), folderId: fid,
      kategori: fObj ? fObj.name : "Musyawarah Riil",
      judul: file.name.replace(/\.[^.]+$/, ""),
      tipeFile: ext || "file", sumber: "Upload (" + (ext || "file").toUpperCase() + ")",
      tag: ext || "", isiTeks: text,
      tanggal: new Date().toLocaleDateString("id-ID"), ts: Date.now()
    };
    items.unshift(ni); saveItems(items);
    activeItemId = ni.id; rightMode = "preview";
    setStatus("✓ File dikonversi & diarsipkan");
    renderArsipExplorer();
  };

  window.mzArsConvLoadFile = async function (file) {
    if (!file) return;
    const { text } = await extractFileTextAuto(file);
    const ta = document.getElementById("mzArsConvText");
    const ti = document.getElementById("mzArsConvTitle");
    if (ta) ta.value = text;
    if (ti) ti.value = file.name.replace(/\.[^.]+$/, "");
    setStatus("✓ File sumber dimuat ke konverter");
  };

  window.mzArsConvExport = function () {
    const target = document.getElementById("mzArsConvTarget")?.value || "html";
    const title = (document.getElementById("mzArsConvTitle")?.value || "Hasil_Konversi").trim();
    const text = document.getElementById("mzArsConvText")?.value || "";
    if (!text.trim()) { setStatus("Isi sumber konverter masih kosong."); return; }
    if (target === "pdf" && window.MZEditorTools) {
      window.MZEditorTools.eksporCetakPDF(title, text, { isHtml: false }); return;
    }
    if (target === "doc" && window.MZEditorTools) {
      window.MZEditorTools.eksporWordDoc(title, text); return;
    }
    let out = text, mime = "text/plain;charset=utf-8", ext = target;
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
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = title.replace(/[^a-zA-Z0-9_-]+/g, "_") + "." + ext;
    a.click();
    setStatus("✓ Diunduh sebagai ." + ext);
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
    activeItemId = ni.id; rightMode = "preview";
    setStatus("✓ Hasil konversi disimpan ke arsip");
    renderArsipExplorer();
  };

  window.mzArsKirimOcrKeArsip = function () {
    const judul = (document.getElementById("ocrJudulKitab")?.value || "Hasil OCR Arsip").trim();
    const isiTeks = (document.getElementById("hasilOcrKitab")?.value || "").trim();
    if (!isiTeks) { setStatus("Hasil OCR masih kosong."); return; }
    const fid = activeFolderId !== "__all__" ? activeFolderId : "f_riil";
    const fObj = loadFolders().find(x => x.id === fid);
    const items = loadItems();
    const ni = { id: "ars_" + Date.now().toString(36), folderId: fid, kategori: fObj ? fObj.name : "Musyawarah Riil", judul, isiTeks, sumber: "AI OCR", tag: "ocr", tanggal: new Date().toLocaleDateString("id-ID"), ts: Date.now() };
    items.unshift(ni); saveItems(items);
    activeItemId = ni.id; rightMode = "preview";
    setStatus("✓ Hasil OCR disimpan ke arsip");
    renderArsipExplorer();
  };

  window.mzArsRewriteAndSave = async function () {
    const raw = (document.getElementById("mzArsWebPaste")?.value || "").trim();
    if (!raw) { setStatus("Tempel teks dari web dulu."); return; }
    setStatus("Menulis ulang AI...");
    let hasil = raw;
    try { hasil = await askWorkerAI("Tulis ulang hasil bahtsul masail berikut secara rapi (Pertanyaan, Keputusan, Ibarat/Dalil) tanpa mengarang dalil:\n\n" + raw.slice(0, 8000)); } catch (_) {}
    const fid = activeFolderId !== "__all__" ? activeFolderId : "f_riil";
    const fObj = loadFolders().find(x => x.id === fid);
    const items = loadItems();
    const ni = { id: "ars_" + Date.now().toString(36), folderId: fid, kategori: fObj ? fObj.name : "Musyawarah Riil", judul: "Arsip Web " + new Date().toLocaleDateString("id-ID"), sumber: "Web / Tulis Ulang AI", tag: "web", isiTeks: hasil, tanggal: new Date().toLocaleDateString("id-ID"), ts: Date.now() };
    items.unshift(ni); saveItems(items);
    activeItemId = ni.id; rightMode = "preview";
    setStatus("✓ Ditulis ulang & diarsipkan");
    renderArsipExplorer();
  };

  window.mzArsToggleFav = function (id) {
    const items = loadItems();
    const it = items.find(x => x.id === id);
    if (!it) return;
    it.fav = !it.fav; saveItems(items); renderArsipExplorer();
  };
  window.mzArsSaveEdit = function () {
    const items = loadItems();
    const it = items.find(x => x.id === activeItemId);
    if (!it) return;
    it.judul = (document.getElementById("mzArsEditJudul")?.value || it.judul).trim();
    it.bab = (document.getElementById("mzArsEditBab")?.value || "").trim();
    it.tag = (document.getElementById("mzArsEditTag")?.value || "").trim();
    const nextFid = document.getElementById("mzArsEditFolder")?.value;
    if (nextFid) { it.folderId = nextFid; const f = loadFolders().find(x => x.id === nextFid); if (f) it.kategori = f.name; }
    it.isiTeks = document.getElementById("mzArsEditIsi")?.value || "";
    delete it.isiHtml;
    it.ts = Date.now();
    saveItems(items); rightMode = "preview";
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
    if (!it || !(it.isiTeks || "").trim()) return;
    setStatus("Meringkas AI...");
    try {
      const sum = await askWorkerAI("Ringkas hasil musyawarah berikut (1. Inti Pertanyaan, 2. Keputusan, 3. Daftar Ibarat):\n\n" + it.isiTeks.slice(0, 8000));
      const locals = loadItems();
      const loc = locals.find(x => x.id === it.id);
      if (loc) { loc.ringkasanAI = sum; saveItems(locals); } else { it.ringkasanAI = sum; }
      setStatus("✓ Ringkasan selesai"); renderArsipExplorer();
    } catch (e) { setStatus("Gagal AI"); }
  };
  window.mzArsPublishHF = async function () {
    const it = allCombinedItems().find(x => x.id === activeItemId);
    if (!it || !(it.isiTeks || "").trim()) { setStatus("Isi arsip kosong."); return; }
    setStatus("Mengirim ke HF...");
    try {
      const r = await fetch(getWorkerBase() + "/api/arsip/publish", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: it.id, judul: it.judul, kategori: it.kategori || "Musyawarah Riil", folderPath: getFolderPathLabel(loadFolders(), it.folderId), sumber: it.sumber || "Santri AI", tag: it.tag || "", tanggal: it.tanggal || new Date().toLocaleDateString("id-ID"), ringkasan: it.ringkasanAI || it.isiTeks.slice(0, 280), isiTeks: it.isiTeks })
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.ok) throw new Error(d.error || ("HTTP " + r.status));
      setStatus("✓ Terbit di HF"); window.mzArsSyncHF(true);
    } catch (e) { setStatus("Gagal HF: " + e.message); }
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
        if (!silent) setStatus("✓ HF: " + hfCache.length + " arsip");
        renderArsipExplorer();
      }
    } catch (_) { if (!silent) setStatus("Gagal HF"); }
  };
  window.mzArsBackupJson = function () {
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), folders: loadFolders(), items: loadItems() }, null, 2)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = "backup-arsip-santri-ai-" + new Date().toISOString().slice(0, 10) + ".json"; a.click();
    setStatus("✓ Backup diunduh");
  };
  window.mzArsRestoreJson = function (file) {
    if (!file) return;
    const rd = new FileReader();
    rd.onload = function () {
      try {
        const d = JSON.parse(String(rd.result || "{}"));
        if (Array.isArray(d.folders) && d.folders.length) saveFolders(d.folders);
        if (Array.isArray(d.items)) saveItems(d.items);
        setStatus("✓ Restore OK"); renderArsipExplorer();
      } catch (_) { setStatus("JSON tidak valid"); }
    };
    rd.readAsText(file);
  };
  window.mzArsCopyActive = async function () {
    const it = allCombinedItems().find(x => x.id === activeItemId);
    if (!it) return;
    const txt = (it.judul ? it.judul + "\n\n" : "") + (it.isiTeks || it.ringkasan || "");
    try { await navigator.clipboard.writeText(txt); }
    catch (_) { const t = document.createElement("textarea"); t.value = txt; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); }
    setStatus("✓ Disalin");
  };
  window.mzArsReadAudio = function () {
    const it = allCombinedItems().find(x => x.id === activeItemId);
    if (!it || !window.MZEditorTools) return;
    let tmp = document.getElementById("mzArsAudioTmp");
    if (!tmp) { tmp = document.createElement("textarea"); tmp.id = "mzArsAudioTmp"; tmp.style.display = "none"; document.body.appendChild(tmp); }
    tmp.value = it.isiTeks || it.ringkasan || "";
    window.MZEditorTools.bacaAudio("mzArsAudioTmp", { peran: "moderator", statusEl: "statusArsip" });
  };
  window.jalankanCariArsip = function () {
    searchQuery = (document.getElementById("cariArsip")?.value || "").trim();
    renderArsipExplorer();
  };
  window.pilihKategoriArsip = function (kategori) {
    const f = loadFolders().find(x => x.name.toLowerCase() === String(kategori || "").toLowerCase());
    activeFolderId = f ? f.id : "__all__"; renderArsipExplorer();
  };

  // Jembatan Lintas Menu (threshold ≥ 90% sesuai permintaan user!)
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
      activeItemId = id; rightMode = "preview";
      if (typeof window.openPage === "function") {
        window.openPage("arsip");
        setTimeout(() => { window.mzArsSelectItem(id); }, 120);
      }
    }
  };
  window.mzArsRender = renderArsipExplorer;
})();
