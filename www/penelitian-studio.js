/* =========================================================
   PENELITIAN v95 — STUDIO POSTER ILMIAH (ALA CANVA) &
   FEED PUBLIKASI KOMUNITAS (OPEN ACCESS / LEGAL UGC)
========================================================= */
(function initPenelitianV95() {
  const KUNCI_ARTIKEL = "mzai_artikel_jurnal_v1";
  const KUNCI_PUBLIK = "mzai_penelitian_publik_v1";
  const KUNCI_LAPOR = "mzai_penelitian_lapor_v1";

  const SEED_PUBLIK = [
    {
      id: "pub_seed_1",
      judul: "Menimbang Ulang Konsep Maslahah Mursalah di Era Kecerdasan Buatan",
      penulis: "Komunitas Kajian Maktabah Zuhry",
      bidang: "Fikih & Ushul",
      tahun: "2026",
      lisensi: "CC-BY 4.0 · Open Access",
      abstrak: "Tulisan contoh komunitas yang membahas batas etis pemanfaatan AI dalam riset keislaman tanpa meninggalkan otoritas kitab turats dan verifikasi sanad keilmuan.",
      isi: "Kecerdasan buatan dapat mempercepat penelusuran teks dan perbandingan pendapat, tetapi keputusan hukum dan verifikasi ibarat tetap berada pada otoritas keilmuan manusia yang memahami konteks dan kaidah ushul.",
      suka: 18
    },
    {
      id: "pub_seed_2",
      judul: "Panduan Praktis Menulis Artikel Jurnal Berbasis Kitab Kuning",
      penulis: "Tim Riset Santri AI",
      bidang: "Metodologi & Umum",
      tahun: "2026",
      lisensi: "Karya Santri · Open Access",
      abstrak: "Ringkasan langkah mengubah hasil diskusi Bahtsul Masail menjadi artikel jurnal ilmiah terstruktur (IMRAD) lengkap dengan sitasi standar APA 7.",
      isi: "Mulai dari perumusan masalah yang tajam (tasawwur), pemetaan khilafiyah dalam matriks sintesis, hingga penulisan kesimpulan yang terukur dengan rujukan yang dapat diverifikasi.",
      suka: 27
    }
  ];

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
  function loadPublik() {
    const raw = loadJson(KUNCI_PUBLIK, null);
    if (Array.isArray(raw) && raw.length) return raw;
    saveJson(KUNCI_PUBLIK, SEED_PUBLIK);
    return SEED_PUBLIK.slice();
  }

  window.mzPnBukaV95Panel = function (mode) {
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
        (mode === "publik" && id === "mzPnCmdPublik") ||
        (mode === "studio_poster" && id === "mzPnCmdStudio")
      );
    });

    if (mode === "publik") {
      if (titleEl) titleEl.textContent = "FEED PUBLIKASI KOMUNITAS (OPEN ACCESS)";
      if (statusEl) statusEl.textContent = "UNGGAH KARYA ASLI / OPEN ACCESS · DILENGKAPI PERNYATAAN HAK CIPTA & LAPORKAN";
      if (bc) bc.innerHTML = `<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Publikasi Komunitas</strong>`;
      renderPublikPanel(bodyEl);
    } else if (mode === "studio_poster") {
      if (titleEl) titleEl.textContent = "STUDIO POSTER & KARTU ILMIAH (ALA CANVA)";
      if (statusEl) statusEl.textContent = "DESAIN KUTIPAN / RINGKASAN JURNAL SIAP UNDUH PNG (1:1 · 4:5 · 9:16)";
      if (bc) bc.innerHTML = `<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Studio Poster</strong>`;
      renderStudioPanel(bodyEl);
    }
  };

  /* ---- 1. FEED PUBLIKASI KOMUNITAS ---- */
  function renderPublikPanel(bodyEl) {
    const items = loadPublik();
    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card">
        <div class="mz-pn-subtabs">
          <button type="button" class="is-active" id="mzPnPubTabFeed" onclick="mzPnSwitchPubTab('feed')">🏛 Feed Publikasi</button>
          <button type="button" id="mzPnPubTabRak" onclick="mzPnSwitchPubTab('rak')">📚 Rak Baca</button>
          <button type="button" id="mzPnPubTabProfil" onclick="mzPnSwitchPubTab('profil')">👤 Profil Peneliti</button>
        </div>
        <div id="mzPnPubPaneFeed">
          <div class="mz-pn-pro-toolbar">
            <input id="mzPnPubCari" type="search" placeholder="Cari lintas bahasa (ID / EN / Arab, mis. riba / usury / الربا)..." oninput="mzPnFilterPublik(this.value)" style="flex:1;min-width:180px;">
            <button type="button" class="is-gold" onclick="mzPnBukaFormTerbit()">＋ Terbitkan Karya Saya</button>
            <button type="button" onclick="mzPnPublikSyncSmz()">☁ Sinkron SMZ</button>
          </div>
          <div class="mz-pn-legal-note">
            <b>Aturan Publikasi Aman:</b> Hanya unggah karya asli sendiri, berlisensi Open Access (CC-BY), atau domain publik. Dilarang mengunggah buku/jurnal berhak cipta tanpa izin.
          </div>
          <div id="mzPnPubList" style="margin-top:10px;"></div>
        </div>
        <div id="mzPnPubPaneRak" style="display:none;"></div>
        <div id="mzPnPubPaneProfil" style="display:none;"></div>
      </div>
    `;
    window.mzPnFilterPublik("");
  }

  window.mzPnFilterPublik = function (q) {
    const box = document.getElementById("mzPnPubList");
    if (!box) return;
    const low = String(q || "").toLowerCase();
    const list = loadPublik().filter(function (p) {
      if (!low) return true;
      const hay = [p.judul, p.penulis, p.bidang, p.abstrak, p.isi || ""].join(" ").toLowerCase();
      return window.mzPnCrossLingualMatch ? window.mzPnCrossLingualMatch(hay, low) : hay.indexOf(low) !== -1;
    });
    if (!list.length) {
      box.innerHTML = `<div style="opacity:.75;font-size:12.5px;">Tidak ada publikasi yang cocok.</div>`;
      return;
    }
    box.innerHTML = list.map(function (p) {
      return `
        <article class="mz-pn-pub-card">
          <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
            <span class="mz-pn-lic-pill">${esc(p.lisensi || "Open Access")}</span>
            <small style="opacity:.72;">${esc(p.bidang || "Umum")} · ${esc(p.tahun || "")}</small>
          </div>
          <h4 style="margin:2px 0 4px;font-size:14px;">${esc(p.judul)}</h4>
          <div style="font-size:11.5px;opacity:.82;margin-bottom:6px;">Oleh <b>${esc(p.penulis)}</b></div>
          <p style="font-size:12.5px;line-height:1.55;margin:0 0 8px;text-align:justify;">${esc(p.abstrak)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <button type="button" class="mz-exp-cover-edit-btn" onclick="mzPnSimpanPublikKePustaka('${esc(p.id)}')">＋ Simpan ke Pustaka</button>
            <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnSukaPublik('${esc(p.id)}')">👍 ${Number(p.suka || 0)}</button>
            <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnToggleUlasan('${esc(p.id)}')">💬 Ulasan (${(window.mzPnGetUlasanCount ? window.mzPnGetUlasanCount(p.id) : 0)})</button>
            <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnLaporkanPublik('${esc(p.id)}')">⚑ Laporkan</button>
          </div>
          <div id="mzPnRevBox_${esc(p.id)}" class="mz-pn-rev-box" style="display:none;"></div>
        </article>
      `;
    }).join("");
  };

  window.mzPnSimpanPublikKePustaka = function (pubId) {
    const p = loadPublik().find(function (x) { return x.id === pubId; });
    if (!p) return;
    const arts = loadJson(KUNCI_ARTIKEL, []);
    arts.unshift({
      id: "art_pub_" + Date.now(),
      judul: p.judul,
      penulis: p.penulis,
      jurnal: "Publikasi Komunitas Maktabah Zuhry",
      tahun: p.tahun || String(new Date().getFullYear()),
      vol: p.lisensi || "Open Access",
      doi: "",
      kategori: p.bidang || "Metodologi & Umum",
      kataKunci: "open access, publikasi komunitas",
      abstrak: p.abstrak || "",
      isi: (p.abstrak || "") + "\n\n" + (p.isi || ""),
      statusBaca: "Belum Dibaca"
    });
    saveJson(KUNCI_ARTIKEL, arts);
    toast("Artikel disimpan ke Perpustakaan Penelitian Anda!");
  };

  window.mzPnSukaPublik = function (pubId) {
    const list = loadPublik();
    const idx = list.findIndex(function (x) { return x.id === pubId; });
    if (idx !== -1) {
      list[idx].suka = Number(list[idx].suka || 0) + 1;
      saveJson(KUNCI_PUBLIK, list);
      window.mzPnFilterPublik(document.getElementById("mzPnPubCari")?.value || "");
    }
  };

  window.mzPnLaporkanPublik = function (pubId) {
    const alasan = (prompt("Alasan laporan (mis. dugaan pelanggaran hak cipta / spam / konten tidak pantas):") || "").trim();
    if (!alasan) return;
    const lapor = loadJson(KUNCI_LAPOR, []);
    lapor.unshift({ pubId: pubId, alasan: alasan, waktu: new Date().toISOString() });
    saveJson(KUNCI_LAPOR, lapor);
    toast("Laporan dicatat untuk peninjauan pengelola.");
  };

  window.mzPnBukaFormTerbit = function () {
    const old = document.getElementById("mzPnPublishModal");
    if (old) old.remove();
    const m = document.createElement("div");
    m.id = "mzPnPublishModal";
    m.className = "mz-pn-modal-backdrop";
    m.innerHTML = `
      <div class="mz-pn-modal-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong style="font-size:15px;color:var(--pk-accent);">🏛 Terbitkan Karya Ilmiah</strong>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="document.getElementById('mzPnPublishModal').remove()">✕</button>
        </div>
        <div class="mz-pn-edit-form">
          <label>Judul Karya *<input id="mzPnPubJdl" placeholder="Judul artikel atau ringkasan penelitian..."></label>
          <label>Nama Penulis *<input id="mzPnPubPen" placeholder="Nama lengkap penulis"></label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <label>Bidang<select id="mzPnPubBid"><option>Fikih & Ushul</option><option>Tafsir & Hadits</option><option>Pendidikan Islam</option><option>Ekonomi Syariah</option><option>Sejarah & Pemikiran</option><option>Metodologi & Umum</option></select></label>
            <label>Lisensi<select id="mzPnPubLic"><option>CC-BY 4.0 · Open Access</option><option>Karya Santri · Open Access</option><option>Domain Publik</option></select></label>
          </div>
          <label>Abstrak / Ringkasan *<textarea id="mzPnPubAbs" rows="3"></textarea></label>
          <label>Isi Ringkas / Artikel<textarea id="mzPnPubIsi" rows="4"></textarea></label>
          <label style="flex-direction:row;align-items:flex-start;gap:8px;font-size:11.5px;font-weight:600;margin-top:4px;">
            <input type="checkbox" id="mzPnPubAgree" style="margin-top:2px;">
            <span>Saya menyatakan karya ini adalah tulisan asli saya / berlisensi Open Access / domain publik dan tidak melanggar hak cipta pihak lain.</span>
          </label>
          <button type="button" class="mz-exp-cover-edit-btn" style="margin-top:8px;" onclick="mzPnSimpanTerbit()">🚀 Terbitkan ke Feed</button>
        </div>
      </div>
    `;
    m.addEventListener("click", function (ev) { if (ev.target === m) m.remove(); });
    document.body.appendChild(m);
  };

  window.mzPnSimpanTerbit = function () {
    if (!document.getElementById("mzPnPubAgree")?.checked) {
      alert("Harap centang pernyataan hak cipta terlebih dahulu.");
      return;
    }
    const judul = (document.getElementById("mzPnPubJdl")?.value || "").trim();
    const penulis = (document.getElementById("mzPnPubPen")?.value || "").trim();
    const abstrak = (document.getElementById("mzPnPubAbs")?.value || "").trim();
    if (!judul || !penulis || !abstrak) {
      alert("Judul, Penulis, dan Abstrak wajib diisi.");
      return;
    }
    const list = loadPublik();
    list.unshift({
      id: "pub_" + Date.now(),
      judul: judul,
      penulis: penulis,
      bidang: document.getElementById("mzPnPubBid")?.value || "Metodologi & Umum",
      tahun: String(new Date().getFullYear()),
      lisensi: document.getElementById("mzPnPubLic")?.value || "CC-BY 4.0 · Open Access",
      abstrak: abstrak,
      isi: document.getElementById("mzPnPubIsi")?.value || "",
      suka: 0
    });
    saveJson(KUNCI_PUBLIK, list);
    document.getElementById("mzPnPublishModal")?.remove();
    window.mzPnFilterPublik("");
    toast("Karya berhasil diterbitkan ke Feed Publikasi!");
  };

  /* ---- 2. STUDIO POSTER & KARTU ILMIAH (ALA CANVA — CANVAS PNG) ---- */
  const MZ_STUDIO_THEMES = (function () {
    const names = [
      // 1-20: Pesantren & Klasik Islami
      ["emerald_gold", "Emerald Gold"], ["zamrud_madinah", "Zamrud Madinah"], ["parchment_turats", "Turats Parchment"], ["khat_andalus", "Khat Andalus"],
      ["hijau_pesantren", "Hijau Pesantren"], ["sutra_hijaz", "Sutra Hijaz"], ["emas_nabawi", "Emas Nabawi"], ["marmer_nabawi", "Marmer Nabawi"],
      ["kubah_aqsa", "Kubah Aqsa"], ["tint_qalam", "Tinta Qalam"], ["safran_fustat", "Safran Fustat"], ["zaitun_syam", "Zaitun Syam"],
      ["kurma_madinah", "Kurma Madinah"], ["pualam_cordoba", "Pualam Cordoba"], ["nilam_baghdad", "Nilam Baghdad"], ["langit_fajar", "Langit Fajar"],
      ["rembang_maghrib", "Rembang Maghrib"], ["malam_qiyam", "Malam Qiyam"], ["firdaus_sage", "Firdaus Sage"], ["manuskrip_kuno", "Manuskrip Kuno"],
      // 21-40: Akademik & Jurnal Elegan
      ["royal_navy", "Royal Navy"], ["oxford_blue", "Oxford Blue"], ["cambridge_teal", "Cambridge Teal"], ["harvard_crimson", "Harvard Crimson"],
      ["slate_scholar", "Slate Scholar"], ["ivory_thesis", "Ivory Thesis"], ["charcoal_paper", "Charcoal Paper"], ["graphite_ink", "Graphite Ink"],
      ["library_oak", "Library Oak"], ["burgundy_folio", "Burgundy Folio"], ["prussian_desk", "Prussian Desk"], ["sepia_archive", "Sepia Archive"],
      ["academic_plum", "Academic Plum"], ["sage_journal", "Sage Journal"], ["cobalt_review", "Cobalt Review"], ["stone_monograph", "Stone Monograph"],
      ["linen_abstract", "Linen Abstract"], ["steel_citation", "Steel Citation"], ["indigo_campus", "Indigo Campus"], ["amber_library", "Amber Library"],
      // 41-60: Nusantara & Alam
      ["sogan_jawa", "Sogan Jawa"], ["batik_parang", "Batik Parang"], ["jati_jepara", "Jati Jepara"], ["merapi_mist", "Merapi Mist"],
      ["rimba_borneo", "Rimba Borneo"], ["samudra_nusa", "Samudra Nusa"], ["senja_bali", "Senja Bali"], ["kabut_bromo", "Kabut Bromo"],
      ["padi_menguning", "Padi Menguning"], ["daun_kelor", "Daun Kelor"], ["tanah_liat", "Tanah Liat"], ["cendana_timur", "Cendana Timur"],
      ["kopi_gayo", "Kopi Gayo"], ["teh_preanger", "Teh Preanger"], ["kayu_manis", "Kayu Manis"], ["pandan_wangi", "Pandan Wangi"],
      ["terumbu_karimun", "Terumbu Karimun"], ["ombak_parangtritis", "Ombak Parangtritis"], ["mentari_pagi", "Mentari Pagi"], ["gerimis_senja", "Gerimis Senja"],
      // 61-80: Pastel & Minimalis Lembut
      ["cream_minimal", "Cream Minimal"], ["blush_soft", "Blush Soft"], ["lavender_mist", "Lavender Mist"], ["sky_breeze", "Sky Breeze"],
      ["mint_whisper", "Mint Whisper"], ["peach_paper", "Peach Paper"], ["sand_dune", "Sand Dune"], ["rose_quartz", "Rose Quartz"],
      ["lilac_cloud", "Lilac Cloud"], ["butter_silk", "Butter Silk"], ["ice_porcelain", "Ice Porcelain"], ["pearl_gray", "Pearl Gray"],
      ["apricot_glow", "Apricot Glow"], ["pistachio_light", "Pistachio Light"], ["periwinkle_soft", "Periwinkle Soft"], ["cotton_candy", "Cotton Candy"],
      ["oat_milk", "Oat Milk"], ["warm_alabaster", "Warm Alabaster"], ["dusty_rose", "Dusty Rose"], ["seafoam_calm", "Seafoam Calm"],
      // 81-100: Modern, Mewah & Tegas
      ["minimal_midnight", "Minimal Midnight"], ["obsidian_gold", "Obsidian Gold"], ["cyber_teal", "Cyber Teal"], ["aurora_violet", "Aurora Violet"],
      ["sunset_coral", "Sunset Coral"], ["electric_indigo", "Electric Indigo"], ["emerald_noir", "Emerald Noir"], ["ruby_velvet", "Ruby Velvet"],
      ["copper_bronze", "Copper Bronze"], ["silver_frost", "Silver Frost"], ["nordic_fjord", "Nordic Fjord"], ["tokyo_sakura", "Tokyo Sakura"],
      ["kyoto_moss", "Kyoto Moss"], ["graphite_lime", "Graphite Lime"], ["velvet_wine", "Velvet Wine"], ["ocean_abyss", "Ocean Abyss"],
      ["solar_amber", "Solar Amber"], ["metro_carbon", "Metro Carbon"], ["plum_aurora", "Plum Aurora"], ["pure_monochrome", "Pure Monochrome"]
    ];
    function hslToHex(h, s, l) {
      h = ((h % 360) + 360) % 360; s /= 100; l /= 100;
      const a = s * Math.min(l, 1 - l);
      const f = function (n) {
        const k = (n + h / 30) % 12;
        const c = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * c).toString(16).padStart(2, "0");
      };
      return "#" + f(0) + f(8) + f(4);
    }
    const baseHue = [
      158,152,38,24,142,165,42,35,44,210,36,88,28,32,225,205,18,238,118,34,
      216,220,182,350,210,40,220,215,28,345,208,32,290,135,218,35,36,204,232,38,
      28,22,26,195,148,200,14,22,48,132,16,32,20,120,24,145,188,204,34,212,
      38,348,265,200,152,22,36,342,272,48,195,210,24,98,228,332,38,36,345,168,
      224,42,182,268,12,235,160,348,24,212,196,344,128,88,336,206,36,220,292,0
    ];
    const obj = {};
    names.forEach(function (pair, idx) {
      const id = pair[0], label = pair[1];
      const h = baseHue[idx] || ((idx * 37) % 360);
      const isLight = (idx >= 60 && idx < 80) || [2, 7, 13, 25, 31, 36, 48].indexOf(idx) !== -1;
      const isMono = idx === 99;
      if (isMono) {
        obj[id] = { label: label, bg1: "#141414", bg2: "#2d2d2d", accent: "#e5e5e5", text: "#ffffff", sub: "#d4d4d4" };
      } else if (isLight) {
        obj[id] = {
          label: label,
          bg1: hslToHex(h, 38, 95),
          bg2: hslToHex(h + 10, 32, 87),
          accent: hslToHex(h, 58, 30),
          text: hslToHex(h, 30, 14),
          sub: hslToHex(h, 20, 28)
        };
      } else {
        obj[id] = {
          label: label,
          bg1: hslToHex(h, 46, 13),
          bg2: hslToHex(h + 14, 48, 23),
          accent: hslToHex((h + 38) % 360, 72, 66),
          text: "#f8f6f0",
          sub: hslToHex(h, 18, 84)
        };
      }
    });
    // Tetap pertahankan 4 warna favorit klasik persis
    obj.emerald_gold = { label: "Emerald Gold", bg1: "#0d281f", bg2: "#1b4d3e", accent: "#e0be68", text: "#f7f3e8", sub: "#cbd5d0" };
    obj.royal_navy = { label: "Royal Navy", bg1: "#0f1e36", bg2: "#1d3557", accent: "#eab308", text: "#f8fafc", sub: "#cbd5e1" };
    obj.parchment_turats = { label: "Turats Parchment", bg1: "#f5ebd6", bg2: "#e8d6b3", accent: "#7c5319", text: "#261e12", sub: "#5a4628" };
    obj.minimal_midnight = { label: "Minimal Midnight", bg1: "#0b0d12", bg2: "#1c2029", accent: "#d4af37", text: "#f5f5f4", sub: "#a8a29e" };
    return obj;
  })();

  let _mzStAlign = "center";
  let _mzStLastId = "mzPnStBody";
  let _mzStLastRange = null;
  let _mzStLineH = 1.45;
  let _mzStBaseColor = "";

  function saveStRange() {
    const sel = window.getSelection ? window.getSelection() : null;
    if (!sel || !sel.rangeCount) return;
    const rng = sel.getRangeAt(0);
    const node = rng.commonAncestorContainer;
    const el = node.nodeType === 1 ? node : node.parentElement;
    const ed = el && el.closest ? el.closest(".mz-st-rich-ed") : null;
    if (ed) {
      _mzStLastId = ed.id;
      _mzStLastRange = rng.cloneRange();
      syncStFmtBtns();
    }
  }
  ["mouseup", "keyup", "focusin", "touchend", "input", "selectionchange"].forEach(function (evName) {
    document.addEventListener(evName, saveStRange);
  });

  function syncStFmtBtns() {
    try {
      const b = document.getElementById("mzStBtnB");
      const i = document.getElementById("mzStBtnI");
      const u = document.getElementById("mzStBtnU");
      const setBtn = function (btn, on) {
        if (!btn) return;
        btn.classList.toggle("is-active", !!on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      };
      const sel = window.getSelection ? window.getSelection() : null;
      let inStudio = false;
      if (sel && sel.rangeCount) {
        const n = sel.getRangeAt(0).commonAncestorContainer;
        const el = n.nodeType === 1 ? n : n.parentElement;
        inStudio = !!(el && el.closest && el.closest(".mz-st-rich-ed"));
      }
      if (!inStudio && !document.activeElement?.closest?.(".mz-st-rich-ed")) return;
      setBtn(b, document.queryCommandState("bold"));
      setBtn(i, document.queryCommandState("italic"));
      setBtn(u, document.queryCommandState("underline"));
      ["Left","Center","Right","Justify"].forEach(function (k) {
        setBtn(document.getElementById("mzStAl" + k), k.toLowerCase() === _mzStAlign);
      });
    } catch (e) {}
  }

  function restoreStRange(requireSel) {
    const sel = window.getSelection ? window.getSelection() : null;
    if (!sel) return null;
    const ed = document.getElementById(_mzStLastId) || document.getElementById("mzPnStBody");
    if (_mzStLastRange) {
      try {
        sel.removeAllRanges();
        sel.addRange(_mzStLastRange.cloneRange());
      } catch (e) {}
    } else if (ed) {
      ed.focus();
      const r = document.createRange();
      r.selectNodeContents(ed);
      r.collapse(false);
      sel.removeAllRanges();
      sel.addRange(r);
    }
    if (requireSel && sel.isCollapsed) {
      return sel; // Tetap izinkan toggle format aktif untuk ketikan berikutnya
    }
    return sel;
  }

  window.mzPnStudioSetAlign = function (al) {
    _mzStAlign = al;
    ["Left","Center","Right","Justify"].forEach(function (k) {
      const b = document.getElementById("mzStAl" + k);
      const on = k.toLowerCase() === al;
      if (b) { b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", on ? "true" : "false"); }
    });
    window.mzPnStudioDraw();
  };

  window.mzPnStudioCmd = function (cmd) {
    const ed = document.getElementById(_mzStLastId) || document.getElementById("mzPnStBody");
    if (ed) ed.focus();
    restoreStRange(false);
    try { document.execCommand(cmd, false, null); } catch (e) {}
    saveStRange();
    syncStFmtBtns();
    setTimeout(syncStFmtBtns, 0);
    setTimeout(syncStFmtBtns, 45);
    window.mzPnStudioDraw();
  };

  window.mzPnStudioStyleSel = function (prop, val) {
    const ed = document.getElementById(_mzStLastId) || document.getElementById("mzPnStBody");
    if (ed) ed.focus();
    const sel = restoreStRange(true);
    if (!sel || !sel.rangeCount) return;
    if (sel.isCollapsed) {
      if (prop === "color") {
        _mzStBaseColor = val;
        if (ed) ed.style.color = val;
        window.mzPnStudioDraw();
        if (typeof toast === "function") toast("Warna diterapkan ke seluruh kolom aktif (atau blok sebagian teks dulu).");
      } else {
        if (typeof toast === "function") toast("Blok teks dulu di Judul / Kutipan / Penulis untuk memformat bagian itu saja.");
      }
      return;
    }
    const rng = sel.getRangeAt(0);
    const sp = document.createElement("span");
    sp.style[prop] = val;
    try { rng.surroundContents(sp); } catch (e) { sp.appendChild(rng.extractContents()); rng.insertNode(sp); }
    if (ed && typeof ed.focus === "function") { try { ed.focus({ preventScroll: true }); } catch (e) {} }
    sel.removeAllRanges();
    const nr = document.createRange();
    nr.selectNodeContents(sp);
    sel.addRange(nr);
    _mzStLastRange = nr.cloneRange();
    setTimeout(function () {
      try {
        if (ed) ed.focus({ preventScroll: true });
        const s2 = window.getSelection();
        if (s2 && _mzStLastRange) { s2.removeAllRanges(); s2.addRange(_mzStLastRange.cloneRange()); }
      } catch (e) {}
      syncStFmtBtns();
    }, 10);
    syncStFmtBtns();
    window.mzPnStudioDraw();
  };

  window.mzPnStudioSetLineH = function (val) {
    const n = parseFloat(val);
    if (!isNaN(n) && n >= 0.9 && n <= 3.0) {
      _mzStLineH = n;
      document.querySelectorAll(".mz-st-rich-ed").forEach(function (el) {
        el.style.lineHeight = String(n);
      });
      window.mzPnStudioDraw();
    }
  };

  function renderStudioPanel(bodyEl) {
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const first = arts[0] || { judul: "Integrasi Maqashid al-Syariah dalam Fatwa Modern", penulis: "Dr. H. Ahmad Fauzi", jurnal: "Jurnal Al-Ahkam", tahun: "2024", abstrak: "Prinsip maqashid al-syariah diterapkan secara proporsional tanpa meninggalkan kaidah ushul fikih klasik." };
    const opts = arts.map(function (a, i) {
      return `<option value="${i}">${esc((a.judul || "").slice(0, 60))}</option>`;
    }).join("");
    const themeKeys = Object.keys(MZ_STUDIO_THEMES);
    const themeOpts = themeKeys.map(function (k, idx) {
      return `<option value="${k}">${idx + 1}. ${esc(MZ_STUDIO_THEMES[k].label)}</option>`;
    }).join("");

    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card">
        <div class="mz-pn-studio-grid">
          <div class="mz-pn-edit-form">
            <label>Tarik dari Pustaka Artikel<select id="mzPnStPick" onchange="mzPnStudioLoadArt(this.value)"><option value="">— Pilih artikel —</option>${opts}</select></label>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <label>Tema Poster (${themeKeys.length} Tema)<select id="mzPnStTheme" onchange="mzPnStudioDraw()">${themeOpts}</select></label>
              <label>Ukuran Kanvas<select id="mzPnStRatio" onchange="mzPnStudioDraw()">
                <option value="1:1">1:1 (Feed IG / WA)</option>
                <option value="4:5">4:5 (Portrait)</option>
                <option value="9:16">9:16 (Story)</option>
              </select></label>
            </div>

            <!-- Toolbar Edit Poster 2 Baris Rapi & Seragam (Berlaku per teks yang diblok!) -->
            <div class="mz-st-toolbar">
              <div class="mz-st-tb-row1">
                <select id="mzPnStFont" class="mz-pn-fmt-select" onmousedown="event.stopPropagation()" onchange="mzPnStudioStyleSel('fontFamily',this.value)" title="Terapkan font ke teks yang diblok">
                  <option value='Georgia, "Amiri", serif'>Georgia</option>
                  <option value='"Times New Roman", "Amiri", serif'>Times New Roman</option>
                  <option value='"Amiri", Georgia, serif'>Amiri (Arab)</option>
                  <option value='"Garamond", serif'>Garamond</option>
                  <option value='Arial, sans-serif'>Arial</option>
                  <option value='"Plus Jakarta Sans", sans-serif'>Plus Jakarta Sans</option>
                  <option value='"Courier New", monospace'>Courier New</option>
                </select>
                <label class="mz-pn-fmt-num" title="Ukuran font teks yang diblok (px) + Enter">
                  <span>px</span>
                  <input id="mzPnStSelSize" type="number" min="12" max="76" step="1" value="28" onchange="mzPnStudioStyleSel('fontSize',this.value+'px')" onkeydown="if(event.key==='Enter'){event.preventDefault();mzPnStudioStyleSel('fontSize',this.value+'px');}">
                </label>
                <label class="mz-pn-fmt-num" title="Spasi antarbaris poster (1.0–2.6)">
                  <span>Spasi</span>
                  <input id="mzPnStLineH" type="number" min="0.9" max="3.0" step="0.05" value="1.45" oninput="mzPnStudioSetLineH(this.value)" onchange="mzPnStudioSetLineH(this.value)">
                </label>
                <label class="mz-st-color-wrap" title="Warna font (untuk teks yang diblok atau kolom aktif)">
                  <span>A</span>
                  <input id="mzPnStColor" type="color" value="#1e1610" onmousedown="event.stopPropagation()" onchange="mzPnStudioStyleSel('color',this.value)">
                </label>
              </div>
              <div class="mz-st-tb-row2">
                <button type="button" id="mzStAlLeft" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Rata Kiri" onclick="mzPnStudioSetAlign('left')">≡L</button>
                <button type="button" id="mzStAlCenter" class="mz-pn-act-btn is-active" aria-pressed="true" onmousedown="event.preventDefault()" title="Rata Tengah" onclick="mzPnStudioSetAlign('center')">≡C</button>
                <button type="button" id="mzStAlRight" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Rata Kanan" onclick="mzPnStudioSetAlign('right')">≡R</button>
                <button type="button" id="mzStAlJustify" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Rata Kiri-Kanan (Justify)" onclick="mzPnStudioSetAlign('justify')">≡J</button>
                <button type="button" id="mzStBtnB" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Tebalkan teks yang diblok" onclick="mzPnStudioCmd('bold')"><b>B</b></button>
                <button type="button" id="mzStBtnI" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Miringkan teks yang diblok" onclick="mzPnStudioCmd('italic')"><i>I</i></button>
                <button type="button" id="mzStBtnU" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Garis bawah teks yang diblok" onclick="mzPnStudioCmd('underline')"><u>U</u></button>
              </div>
            </div>

            <div class="mz-pn-rich-field"><div class="mz-pn-rich-lbl">Judul Poster (bisa blok &amp; format sebagian teks)</div><div id="mzPnStTitle" class="mz-st-rich-ed" contenteditable="true" oninput="mzPnStudioDraw()">${esc(first.judul)}</div></div>
            <div class="mz-pn-rich-field"><div class="mz-pn-rich-lbl">Kutipan / Intisari (bisa blok &amp; format sebagian teks)</div><div id="mzPnStBody" class="mz-st-rich-ed is-body" contenteditable="true" oninput="mzPnStudioDraw()">${esc(first.abstrak || first.isi || "")}</div></div>
            <div class="mz-pn-rich-field"><div class="mz-pn-rich-lbl">Penulis · Jurnal · Tahun (bisa blok &amp; format sebagian teks)</div><div id="mzPnStMeta" class="mz-st-rich-ed" contenteditable="true" oninput="mzPnStudioDraw()">${esc((first.penulis || "-") + " · " + (first.jurnal || "") + " (" + (first.tahun || "") + ")")}</div></div>
            <button type="button" class="is-gold" style="margin-top:4px;" onclick="mzPnStudioDownload()">⬇ Unduh Poster PNG</button>
          </div>
          <div class="mz-pn-studio-preview">
            <canvas id="mzPnStudioCanvas" width="720" height="720" style="max-width:100%;height:auto;border-radius:12px;border:1.5px solid var(--pk-border-strong);"></canvas>
          </div>
        </div>
      </div>
    `;
    window.mzPnStudioDraw();
  }

  window.mzPnStudioLoadArt = function (idxStr) {
    if (idxStr === "") return;
    const a = loadJson(KUNCI_ARTIKEL, [])[Number(idxStr)];
    if (!a) return;
    const tEl = document.getElementById("mzPnStTitle");
    const bEl = document.getElementById("mzPnStBody");
    const mEl = document.getElementById("mzPnStMeta");
    if (tEl) tEl.textContent = a.judul || "";
    if (bEl) bEl.textContent = (a.abstrak || a.isi || "").slice(0, 320);
    if (mEl) mEl.textContent = (a.penulis || "-") + " · " + (a.jurnal || "") + " (" + (a.tahun || "") + ")";
    window.mzPnStudioDraw();
  };

  // Parse contenteditable HTML menjadi token kata berformat (bold, italic, underline, font, size)
  function extractRichTokens(el, baseFont, baseSize, baseBold, baseItalic) {
    const tokens = [];
    if (!el) return tokens;
    const walk = function (node, st) {
      if (node.nodeType === 3) {
        const parts = node.textContent.replace(/\r/g, "").split(/(\s+)/);
        parts.forEach(function (p) {
          if (!p) return;
          if (p.indexOf("\n") !== -1) {
            p.split("\n").forEach(function (sub, idx) {
              if (idx > 0) tokens.push({ br: true });
              if (sub.trim()) tokens.push(Object.assign({ text: sub }, st));
            });
          } else if (/^\s+$/.test(p)) {
            if (tokens.length && !tokens[tokens.length - 1].br) tokens.push(Object.assign({ text: " ", space: true }, st));
          } else {
            tokens.push(Object.assign({ text: p }, st));
          }
        });
        return;
      }
      if (node.nodeType !== 1) return;
      const tag = node.tagName.toUpperCase();
      if (tag === "BR") { tokens.push({ br: true }); return; }
      const next = Object.assign({}, st);
      if (tag === "B" || tag === "STRONG") next.bold = true;
      if (tag === "I" || tag === "EM") next.italic = true;
      if (tag === "U") next.underline = true;
      if (node.style) {
        if (node.style.fontWeight === "bold" || Number(node.style.fontWeight) >= 600) next.bold = true;
        if (node.style.fontStyle === "italic") next.italic = true;
        if (node.style.textDecoration && node.style.textDecoration.indexOf("underline") !== -1) next.underline = true;
        if (node.style.fontFamily) next.font = node.style.fontFamily;
        if (node.style.fontSize) {
          const px = parseFloat(node.style.fontSize);
          if (!isNaN(px) && px >= 10) next.size = px;
        }
        if (node.style.color) next.color = node.style.color;
      }
      if (tag === "FONT" && node.getAttribute("color")) next.color = node.getAttribute("color");
      const isBlock = (tag === "DIV" || tag === "P");
      if (isBlock && tokens.length && !tokens[tokens.length - 1].br) tokens.push({ br: true });
      node.childNodes.forEach(function (ch) { walk(ch, next); });
      if (isBlock && tokens.length && !tokens[tokens.length - 1].br) tokens.push({ br: true });
    };
    walk(el, { font: baseFont, size: baseSize, bold: baseBold, italic: baseItalic, underline: false });
    return tokens;
  }

  function layoutRichLines(ctx, tokens, maxW) {
    const lines = [];
    let cur = [], curW = 0;
    const setFont = function (tk) {
      ctx.font = (tk.italic ? "italic " : "") + (tk.bold ? "bold " : "") + Math.round(tk.size) + "px " + tk.font;
    };
    tokens.forEach(function (tk) {
      if (tk.br) {
        lines.push({ items: cur, w: curW, isParaEnd: true });
        cur = []; curW = 0;
        return;
      }
      setFont(tk);
      const tw = ctx.measureText(tk.text).width;
      if (tk.space && !cur.length) return;
      if (!tk.space && cur.length && curW + tw > maxW) {
        // Trim trailing space
        while (cur.length && cur[cur.length - 1].space) { curW -= cur.pop().w; }
        lines.push({ items: cur, w: curW, isParaEnd: false });
        cur = []; curW = 0;
      }
      cur.push(Object.assign({ w: tw }, tk));
      curW += tw;
    });
    if (cur.length) {
      while (cur.length && cur[cur.length - 1].space) { curW -= cur.pop().w; }
      lines.push({ items: cur, w: curW, isParaEnd: true });
    }
    return lines;
  }

  function drawRichBlock(ctx, lines, xLeft, maxW, startY, lineH, align, color) {
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.textAlign = "left";
    let y = startY;
    lines.forEach(function (ln) {
      if (!ln.items.length) { y += Math.round(lineH * 0.55); return; }
      const wordsOnly = ln.items.filter(function (it) { return !it.space; });
      const spaceCount = ln.items.filter(function (it) { return it.space; }).length;
      const useJustify = (align === "justify" && !ln.isParaEnd && wordsOnly.length > 1 && spaceCount > 0);
      const extraGap = useJustify ? Math.max(0, (maxW - ln.w) / spaceCount) : 0;
      let x = xLeft;
      if (align === "center") x = xLeft + (maxW - ln.w) / 2;
      else if (align === "right") x = xLeft + (maxW - ln.w);
      ln.items.forEach(function (it) {
        const tkColor = it.color || color;
        ctx.fillStyle = tkColor;
        ctx.strokeStyle = tkColor;
        ctx.font = (it.italic ? "italic " : "") + (it.bold ? "bold " : "") + Math.round(it.size) + "px " + it.font;
        if (!it.space) {
          ctx.fillText(it.text, x, y);
          if (it.underline) {
            ctx.lineWidth = Math.max(1.2, it.size / 18);
            ctx.beginPath();
            ctx.moveTo(x, y + 3);
            ctx.lineTo(x + it.w, y + 3);
            ctx.stroke();
          }
        }
        x += it.w + (it.space ? extraGap : 0);
      });
      y += lineH;
    });
    return y;
  }

  window.mzPnStudioDraw = function () {
    const c = document.getElementById("mzPnStudioCanvas");
    if (!c) return;
    const ratio = document.getElementById("mzPnStRatio")?.value || "1:1";
    const theme = document.getElementById("mzPnStTheme")?.value || "emerald_gold";
    const baseFont = 'Georgia, "Amiri", serif';

    const w = 720;
    const h = ratio === "4:5" ? 900 : (ratio === "9:16" ? 1280 : 720);
    c.width = w; c.height = h;
    const ctx = c.getContext("2d");

    const palettes = MZ_STUDIO_THEMES[theme] || MZ_STUDIO_THEMES.emerald_gold;
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, palettes.bg1);
    grad.addColorStop(1, palettes.bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Bingkai ganda + ornamen sudut tipis elegan
    const bx = 34, by = 34, bw = w - 68, bh = h - 78;
    ctx.strokeStyle = palettes.accent;
    ctx.lineWidth = 3;
    ctx.strokeRect(bx, by, bw, bh);
    ctx.lineWidth = 1;
    ctx.strokeRect(bx + 10, by + 10, bw - 20, bh - 20);
    const cm = 14;
    ctx.fillStyle = palettes.accent;
    ctx.fillRect(bx - 3, by - 3, cm, 3); ctx.fillRect(bx - 3, by - 3, 3, cm);
    ctx.fillRect(bx + bw - cm + 3, by - 3, cm, 3); ctx.fillRect(bx + bw, by - 3, 3, cm);
    ctx.fillRect(bx - 3, by + bh, cm, 3); ctx.fillRect(bx - 3, by + bh - cm + 3, 3, cm);
    ctx.fillRect(bx + bw - cm + 3, by + bh, cm, 3); ctx.fillRect(bx + bw, by + bh - cm + 3, 3, cm);

    const padX = 76;
    const maxW = w - padX * 2;

    const tLines = layoutRichLines(ctx, extractRichTokens(document.getElementById("mzPnStTitle"), baseFont, 36, true, false), maxW);
    const bLines = layoutRichLines(ctx, extractRichTokens(document.getElementById("mzPnStBody"), baseFont, 23, false, false), maxW);
    const mLines = layoutRichLines(ctx, extractRichTokens(document.getElementById("mzPnStMeta"), "sans-serif", 19, true, false), maxW);

    const lhScale = (parseFloat(document.getElementById('mzPnStLineH')?.value) || _mzStLineH || 1.45) / 1.45;
    const tLH = Math.round(46 * lhScale), bLH = Math.round(35 * lhScale), mLH = Math.round(26 * lhScale);
    const totalH = tLines.length * tLH + 22 + 3 + 34 + bLines.length * bLH;
    const usableTop = by + 44;
    const usableBot = (by + bh) - mLines.length * mLH - 36;
    let y = Math.max(usableTop + 34, usableTop + ((usableBot - usableTop) - totalH) / 2 + 30);

    y = drawRichBlock(ctx, tLines, padX, maxW, y, tLH, _mzStAlign === "justify" ? "center" : _mzStAlign, palettes.text);
    ctx.fillStyle = palettes.accent;
    const divX = _mzStAlign === "left" ? padX : (_mzStAlign === "right" ? (padX + maxW - 104) : (w / 2 - 52));
    ctx.fillRect(divX, y - tLH + 40, 104, 2.5);
    y += 30;
    drawRichBlock(ctx, bLines, padX, maxW, y, bLH, _mzStAlign, palettes.sub);

    const fy = (by + bh) - 20 - (mLines.length - 1) * mLH;
    drawRichBlock(ctx, mLines, padX, maxW, fy, mLH, _mzStAlign === "justify" ? "center" : _mzStAlign, palettes.accent);

    // Watermark kecil & sederhana di pojok kiri bawah DI LUAR border/bingkai
    ctx.save();
    ctx.globalAlpha = 0.68;
    ctx.fillStyle = palettes.sub;
    ctx.font = "500 12px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("Santri AI · Maktabah Zuhry", 36, h - 18);
    ctx.restore();
  };

  window.mzPnStudioDownload = function () {
    const c = document.getElementById("mzPnStudioCanvas");
    if (!c) return;
    const url = c.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = "poster-ilmiah-santri-ai.png";
    document.body.appendChild(a); a.click(); a.remove();
    toast("Poster PNG siap dibagikan!");
  };
})();


/* =========================================================
   PENELITIAN v96 — SCHOLAR & SCRIBD KILLER SUITE
   1. Pencarian Lintas Bahasa Arab–Indonesia–Inggris
   2. Tautan Balik ke Kitab Turats
   3. Profil Peneliti & Portofolio Terverifikasi
   4. Rak Baca Terkurasi (Reading Lists)
   5. Open Peer-Review Ringan pada Publikasi Komunitas
========================================================= */
(function initPenelitianV96() {
  const KUNCI_ARTIKEL = "mzai_artikel_jurnal_v1";
  const KUNCI_PROFIL = "mzai_peneliti_profil_v1";
  const KUNCI_RAK = "mzai_penelitian_rak_v1";
  const KUNCI_REV = "mzai_penelitian_reviews_v1";
  const KUNCI_PUBLIK = "mzai_penelitian_publik_v1";

  const SYN_GROUPS = [
    ["riba", "bunga", "usury", "interest", "الربا"],
    ["zakat", "alms", "charity", "الزكاة"],
    ["wakaf", "waqf", "endowment", "الوقف"],
    ["maqashid", "maqasid", "objectives", "tujuan syariah", "المقاصد"],
    ["ijtihad", "reasoning", "jurisprudential", "الاجتهاد"],
    ["murabahah", "markup", "cost-plus", "المرابحة"],
    ["hadits", "hadith", "sunnah", "الحديث"],
    ["tafsir", "exegesis", "interpretation", "التفسير"],
    ["fikih", "fiqih", "fiqh", "jurisprudence", "الفقه"],
    ["maslahah", "maslahat", "welfare", "public interest", "المصلحة"],
    ["fatwa", "ruling", "legal opinion", "الفتوى"],
    ["nikah", "marriage", "pernikahan", "النكاح"],
    ["waris", "faraidh", "inheritance", "الميراث"],
    ["pesantren", "boarding school", "madrasah", "معهد"]
  ];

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

  /* ---- 1. Pencarian Lintas Bahasa ID ↔ EN ↔ AR ---- */
  window.mzPnCrossLingualMatch = function (haystackLower, query) {
    const q = String(query || "").toLowerCase().trim();
    if (!q) return true;
    const hay = String(haystackLower || "").toLowerCase();
    if (hay.indexOf(q) !== -1) return true;
    const terms = q.split(/\s+/).filter(Boolean);
    return terms.every(function (term) {
      if (hay.indexOf(term) !== -1) return true;
      for (let i = 0; i < SYN_GROUPS.length; i++) {
        const g = SYN_GROUPS[i];
        if (g.some(function (w) { return w.indexOf(term) !== -1 || term.indexOf(w) !== -1; })) {
          if (g.some(function (w) { return hay.indexOf(w.toLowerCase()) !== -1; })) return true;
        }
      }
      return false;
    });
  };

  /* ---- 2. Tautan Balik ke Kitab Turats ---- */
  window.mzPnTautkanTurats = function (artId) {
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const idx = arts.findIndex(function (a) { return a.id === artId; });
    if (idx === -1) return;
    const ref = (prompt("Tulis rujukan kitab turats terkait (mis. Fathul Mu'in, Bab Buyu', hlm. 45):") || "").trim();
    if (!ref) return;
    arts[idx].turatsLink = (arts[idx].turatsLink ? arts[idx].turatsLink + "\n" : "") + "• " + ref;
    saveJson(KUNCI_ARTIKEL, arts);
    const box = document.getElementById("mzPnTuratsLinks_" + artId);
    if (box) box.innerHTML = esc(arts[idx].turatsLink).replace(/\n/g, "<br>");
    toast("Tautan kitab turats ditambahkan!");
  };

  /* ---- Subtab Switcher Publikasi ---- */
  window.mzPnSwitchPubTab = function (tab) {
    ["Feed", "Rak", "Profil"].forEach(function (t) {
      const btn = document.getElementById("mzPnPubTab" + t);
      const pane = document.getElementById("mzPnPubPane" + t);
      const on = t.toLowerCase() === tab;
      if (btn) btn.classList.toggle("is-active", on);
      if (pane) pane.style.display = on ? "block" : "none";
    });
    if (tab === "rak") renderRakBaca();
    if (tab === "profil") renderProfilPeneliti();
  };

  /* ---- 3. Profil Peneliti & Portofolio Terverifikasi ---- */
  function renderProfilPeneliti() {
    const box = document.getElementById("mzPnPubPaneProfil");
    if (!box) return;
    const pf = loadJson(KUNCI_PROFIL, { nama: "", afiliasi: "", keahlian: "", bio: "", orcid: "" });
    const pubs = loadJson(KUNCI_PUBLIK, []);
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const revs = loadJson(KUNCI_REV, []);
    const myPubs = pf.nama ? pubs.filter(function (p) { return String(p.penulis || "").toLowerCase().indexOf(pf.nama.toLowerCase()) !== -1; }) : pubs;
    const totalLikes = myPubs.reduce(function (s, p) { return s + Number(p.suka || 0); }, 0);

    box.innerHTML = `
      <div class="mz-pn-stats-grid" style="margin-bottom:12px;">
        <div><strong>${arts.length}</strong><span>Artikel Pustaka</span></div>
        <div><strong>${myPubs.length}</strong><span>Karya Terbit</span></div>
        <div><strong>${totalLikes}</strong><span>Total Apresiasi</span></div>
        <div><strong>${revs.length}</strong><span>Total Ulasan</span></div>
      </div>
      <div class="mz-pn-edit-form">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <label>Nama Peneliti<input id="mzPnPfNama" value="${esc(pf.nama)}" placeholder="Nama lengkap & gelar..."></label>
          <label>Afiliasi / Pesantren / Kampus<input id="mzPnPfAfil" value="${esc(pf.afiliasi)}" placeholder="Contoh: PP. Maktabah Zuhry"></label>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <label>Bidang Keahlian<input id="mzPnPfBid" value="${esc(pf.keahlian)}" placeholder="Fikih Kontemporer, Ushul..."></label>
          <label>ORCID / Google Scholar URL<input id="mzPnPfOrcid" value="${esc(pf.orcid)}" placeholder="https://orcid.org/..."></label>
        </div>
        <label>Bio Singkat Peneliti<textarea id="mzPnPfBio" rows="3" placeholder="Fokus penelitian dan minat keilmuan...">${esc(pf.bio)}</textarea></label>
        <button type="button" class="mz-exp-cover-edit-btn" style="align-self:flex-start;" onclick="mzPnSimpanProfil()">💾 Simpan Profil Peneliti</button>
      </div>
    `;
  }

  window.mzPnSimpanProfil = function () {
    saveJson(KUNCI_PROFIL, {
      nama: (document.getElementById("mzPnPfNama")?.value || "").trim(),
      afiliasi: (document.getElementById("mzPnPfAfil")?.value || "").trim(),
      keahlian: (document.getElementById("mzPnPfBid")?.value || "").trim(),
      orcid: (document.getElementById("mzPnPfOrcid")?.value || "").trim(),
      bio: (document.getElementById("mzPnPfBio")?.value || "").trim()
    });
    toast("Profil peneliti berhasil disimpan!");
    renderProfilPeneliti();
  };

  /* ---- 4. Rak Baca Terkurasi (Reading Lists) ---- */
  function renderRakBaca() {
    const box = document.getElementById("mzPnPubPaneRak");
    if (!box) return;
    const raks = loadJson(KUNCI_RAK, []);
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const listHtml = raks.map(function (r) {
      const items = (r.artIds || []).map(function (id) {
        const a = arts.find(function (x) { return x.id === id; });
        return a ? `<li>${esc(a.judul)} <small>(${esc(a.tahun || "-")})</small></li>` : "";
      }).join("");
      return `
        <div class="mz-pn-pub-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong>📚 ${esc(r.nama)}</strong>
            <div style="display:flex;gap:5px;flex-wrap:wrap;">
              <button type="button" class="mz-exp-cover-reset-btn" style="padding:3px 9px;font-size:10.5px;" onclick="mzPnEditRak('${esc(r.id)}')">✎ Atur Isi</button>
              <button type="button" class="mz-exp-cover-reset-btn" style="padding:3px 9px;font-size:10.5px;" onclick="mzPnBagikanRak('${esc(r.id)}')">📤 Bagikan</button>
              <button type="button" class="mz-exp-cover-reset-btn" style="padding:3px 9px;font-size:10.5px;" onclick="mzPnHapusRak('${esc(r.id)}')">Hapus</button>
            </div>
          </div>
          ${r.desc ? `<div style="font-size:11.5px;opacity:.8;margin:4px 0;">${esc(r.desc)}</div>` : ""}
          <ul style="margin:6px 0 0 18px;font-size:12px;">${items || "<li><em>Belum ada artikel</em></li>"}</ul>
        </div>
      `;
    }).join("") || `<div style="font-size:12.5px;opacity:.75;">Belum ada rak baca terkurasi. Tekan tombol di atas untuk membuatnya.</div>`;

    box.innerHTML = `
      <div class="mz-pn-pro-toolbar">
        <button type="button" class="is-gold" onclick="mzPnBuatRakBaru()">＋ Buat Rak Baca Baru</button>
      </div>
      ${listHtml}
    `;
  }

  function openRakModal(editId) {
    const existing = document.getElementById("mzPnRakModal");
    if (existing) existing.remove();
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const raks = loadJson(KUNCI_RAK, []);
    const target = editId ? raks.find(function (x) { return x.id === editId; }) : null;
    const selectedSet = new Set(target ? (target.artIds || []) : []);

    const listRows = arts.map(function (a) {
      const checked = selectedSet.has(a.id) ? "checked" : "";
      const meta = [a.penulis || "-", a.tahun || "-"].join(" • ");
      return `
        <label class="mz-pn-rak-item" data-search="${esc((a.judul + " " + (a.penulis || "") + " " + (a.tahun || "")).toLowerCase())}" style="display:flex;align-items:flex-start;gap:8px;padding:7px 8px;border:1px solid var(--mz-border,rgba(128,128,128,.25));border-radius:8px;cursor:pointer;font-size:12px;">
          <input type="checkbox" class="mz-pn-rak-cb" value="${esc(a.id)}" ${checked} style="margin-top:2px;flex-shrink:0;">
          <span style="min-width:0;line-height:1.35;">
            <strong style="display:block;">${esc(a.judul)}</strong>
            <small style="opacity:.75;">${esc(meta)}</small>
          </span>
        </label>
      `;
    }).join("") || `<div style="font-size:12px;opacity:.75;padding:8px;">Belum ada artikel di pustaka. Tambahkan artikel terlebih dahulu.</div>`;

    const modal = document.createElement("div");
    modal.id = "mzPnRakModal";
    modal.className = "mz-exp-modal-bg";
    modal.innerHTML = `
      <div class="mz-exp-modal" style="max-width:520px;width:94vw;">
        <div class="mz-exp-modal-head">
          <strong>${target ? "✎ Atur Isi Rak Baca" : "📚 Buat Rak Baca Baru"}</strong>
          <button type="button" class="mz-exp-close-x" onclick="document.getElementById('mzPnRakModal')?.remove()">✕</button>
        </div>
        <div class="mz-exp-modal-body" style="display:flex;flex-direction:column;gap:8px;">
          <label>Nama Rak Baca<input id="mzPnRakNama" placeholder="mis. 10 Rujukan Utama Fikih AI" value="${esc(target ? target.nama : "")}"></label>
          <label>Deskripsi Singkat (opsional)<input id="mzPnRakDesc" placeholder="Catatan kurasi singkat..." value="${esc(target ? (target.desc || "") : "")}"></label>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <input id="mzPnRakCari" placeholder="🔍 Filter artikel..." style="flex:1;min-width:140px;padding:6px 8px;border-radius:7px;border:1px solid var(--mz-border,rgba(128,128,128,.3));font-size:12px;">
            <button type="button" class="mz-exp-cover-reset-btn" style="padding:5px 8px;font-size:11px;" onclick="document.querySelectorAll('#mzPnRakModal .mz-pn-rak-item').forEach(function(el){ if(el.style.display!=='none'){ var cb=el.querySelector('input'); if(cb) cb.checked=true; } })">Pilih Semua</button>
            <button type="button" class="mz-exp-cover-reset-btn" style="padding:5px 8px;font-size:11px;" onclick="document.querySelectorAll('#mzPnRakModal .mz-pn-rak-cb').forEach(function(cb){ cb.checked=false; })">Kosongkan</button>
          </div>
          <div id="mzPnRakList" style="max-height:240px;overflow-y:auto;display:flex;flex-direction:column;gap:5px;padding-right:2px;">
            ${listRows}
          </div>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:4px;">
            <button type="button" class="mz-exp-cover-reset-btn" onclick="document.getElementById('mzPnRakModal')?.remove()">Batal</button>
            <button type="button" class="mz-exp-cover-edit-btn" onclick="mzPnSimpanRakModal('${esc(editId || "")}')">💾 ${target ? "Simpan Perubahan" : "Buat Rak Baca"}</button>
          </div>
        </div>
      </div>
    `;
    modal.addEventListener("click", function (ev) { if (ev.target === modal) modal.remove(); });
    document.body.appendChild(modal);
    const cariEl = document.getElementById("mzPnRakCari");
    if (cariEl) {
      cariEl.addEventListener("input", function () {
        const q = (cariEl.value || "").trim().toLowerCase();
        modal.querySelectorAll(".mz-pn-rak-item").forEach(function (el) {
          const h = el.getAttribute("data-search") || "";
          el.style.display = (!q || h.indexOf(q) !== -1) ? "flex" : "none";
        });
      });
    }
  }

  window.mzPnBuatRakBaru = function () { openRakModal(""); };
  window.mzPnEditRak = function (id) { openRakModal(id); };

  window.mzPnSimpanRakModal = function (editId) {
    const nama = ((document.getElementById("mzPnRakNama") || {}).value || "").trim();
    const desc = ((document.getElementById("mzPnRakDesc") || {}).value || "").trim();
    if (!nama) {
      alert("Nama Rak Baca wajib diisi.");
      return;
    }
    const artIds = Array.from(document.querySelectorAll("#mzPnRakModal .mz-pn-rak-cb:checked")).map(function (cb) { return cb.value; });
    const raks = loadJson(KUNCI_RAK, []);
    if (editId) {
      const idx = raks.findIndex(function (x) { return x.id === editId; });
      if (idx !== -1) {
        raks[idx].nama = nama;
        raks[idx].desc = desc;
        raks[idx].artIds = artIds;
      }
      saveJson(KUNCI_RAK, raks);
      toast("Rak baca diperbarui (" + artIds.length + " artikel dipilih).");
    } else {
      raks.unshift({ id: "rak_" + Date.now(), nama: nama, desc: desc, artIds: artIds });
      saveJson(KUNCI_RAK, raks);
      toast("Rak baca dibuat (" + artIds.length + " artikel dipilih).");
    }
    const modal = document.getElementById("mzPnRakModal");
    if (modal) modal.remove();
    renderRakBaca();
  };

  window.mzPnHapusRak = function (id) {
    saveJson(KUNCI_RAK, loadJson(KUNCI_RAK, []).filter(function (r) { return r.id !== id; }));
    renderRakBaca();
  };

  window.mzPnBagikanRak = function (id) {
    const r = loadJson(KUNCI_RAK, []).find(function (x) { return x.id === id; });
    if (!r) return;
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const lines = ["📚 RAK BACA: " + r.nama].concat(r.desc ? [r.desc] : []).concat(
      (r.artIds || []).map(function (aid, i) {
        const a = arts.find(function (x) { return x.id === aid; });
        return a ? (i + 1) + ". " + a.judul + " — " + (a.penulis || "-") + " (" + (a.tahun || "-") + ")" : "";
      }).filter(Boolean)
    ).join("\n");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lines).then(function () { toast("Daftar rak baca disalin!"); });
    } else alert(lines);
  };

  /* ---- 5. Open Peer-Review Ringan ---- */
  window.mzPnGetUlasanCount = function (pubId) {
    return loadJson(KUNCI_REV, []).filter(function (r) { return r.pubId === pubId; }).length;
  };

  window.mzPnToggleUlasan = function (pubId) {
    const box = document.getElementById("mzPnRevBox_" + pubId);
    if (!box) return;
    const open = box.style.display === "none" || !box.style.display;
    box.style.display = open ? "block" : "none";
    if (!open) return;
    const revs = loadJson(KUNCI_REV, []).filter(function (r) { return r.pubId === pubId; });
    const items = revs.map(function (r) {
      return `<div class="mz-pn-rev-item"><span class="mz-pn-rev-cat">${esc(r.kategori)}</span> <b>${esc(r.nama || "Pengulas")}</b><p>${esc(r.isi)}</p></div>`;
    }).join("") || `<div style="font-size:11.5px;opacity:.75;margin-bottom:6px;">Belum ada ulasan sejawat. Jadilah pengulas pertama!</div>`;

    box.innerHTML = `
      ${items}
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
        <select id="mzPnRevCat_${esc(pubId)}" style="padding:5px 7px;border-radius:8px;font-size:11.5px;">
          <option>Setuju</option>
          <option>Perlu Dalil Tambahan</option>
          <option>Saran Metode</option>
          <option>Koreksi Bahasa</option>
        </select>
        <input id="mzPnRevTxt_${esc(pubId)}" placeholder="Tulis tanggapan ilmiah singkat..." style="flex:1;min-width:150px;padding:5px 8px;border-radius:8px;font-size:11.5px;">
        <button type="button" class="mz-exp-cover-edit-btn" style="padding:5px 10px;font-size:11px;" onclick="mzPnKirimUlasan('${esc(pubId)}')">Kirim</button>
      </div>
    `;
  };

  window.mzPnKirimUlasan = function (pubId) {
    const txt = (document.getElementById("mzPnRevTxt_" + pubId)?.value || "").trim();
    if (!txt) return;
    const cat = document.getElementById("mzPnRevCat_" + pubId)?.value || "Setuju";
    const pf = loadJson(KUNCI_PROFIL, {});
    const all = loadJson(KUNCI_REV, []);
    all.unshift({
      id: "rv_" + Date.now(),
      pubId: pubId,
      kategori: cat,
      nama: pf.nama || "Peneliti Santri AI",
      isi: txt,
      waktu: new Date().toISOString()
    });
    saveJson(KUNCI_REV, all);
    toast("Ulasan sejawat dikirim!");
    const box = document.getElementById("mzPnRevBox_" + pubId);
    if (box) { box.style.display = "none"; window.mzPnToggleUlasan(pubId); }
  };
})();


/* =========================================================
   PENELITIAN v97 — KEDALAMAN, KECEPATAN KERJA & PRESENTASI
   1. Generator Slide Presentasi Seminar / Sidang Interaktif
   2. Pemeriksa Kesamaan Kalimat Lokal (Self-Plagiarism Check)
   3. Checklist Kesiapan Pengajuan Jurnal (SINTA / Kampus)
   4. Sinkron Publikasi Komunitas ke Kanal SMZ
========================================================= */
(function initPenelitianV97() {
  const KUNCI_ARTIKEL = "mzai_artikel_jurnal_v1";
  const KUNCI_KUTIPAN = "mzai_penelitian_kutipan_v1";
  const KUNCI_DRAF = "mzai_penelitian_draf_v1";
  const KUNCI_PUBLIK = "mzai_penelitian_publik_v1";

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; }
  }
  function toast(m) {
    if (typeof mzShowToast === "function") mzShowToast(m);
    else alert(m);
  }
  function wordCount(s) {
    return String(s || "").trim().split(/\s+/).filter(Boolean).length;
  }

  /* ---- 1. Generator Slide Presentasi Seminar / Sidang ---- */
  window.mzPnBukaSlideSidang = function () {
    window.mzPnSaveDraf && window.mzPnSaveDraf();
    const d = loadJson(KUNCI_DRAF, {});
    const jdl = d.judul || "Presentasi Karya Ilmiah";
    const pen = d.penulis || "Penyusun";
    const makeBullets = function (txt) {
      const s = String(txt || "").trim();
      if (!s) return ["(Belum diisi — lengkapi pada Draf Karya)"];
      return s.split(/\n+|(?<=[.!?])\s+/).map(function (x) { return x.trim(); }).filter(function (x) { return x.length > 6; }).slice(0, 5);
    };
    const slides = [
      { kind: "cover", title: jdl, sub: "Disusun oleh: " + pen, kicker: "SEMINAR / SIDANG ILMIAH · SANTRI AI" },
      { kind: "list", title: "1. Pendahuluan & Latar Belakang", items: makeBullets(d.s1) },
      { kind: "list", title: "2. Tinjauan Pustaka", items: makeBullets(d.s2) },
      { kind: "list", title: "3. Metodologi Penelitian", items: makeBullets(d.s3) },
      { kind: "list", title: "4. Hasil & Pembahasan", items: makeBullets(d.s4) },
      { kind: "list", title: "5. Kesimpulan & Saran", items: makeBullets(d.s5) },
      { kind: "list", title: "6. Daftar Pustaka Utama", items: makeBullets(d.s6) }
    ];

    let idx = 0;
    const old = document.getElementById("mzPnSlideOverlay");
    if (old) old.remove();
    const ov = document.createElement("div");
    ov.id = "mzPnSlideOverlay";
    ov.className = "mz-pn-slide-ov";
    ov.innerHTML =
      '<div class="mz-pn-slide-bar">' +
        '<button type="button" class="mz-exp-back-btn" id="mzSlideClose">← Kembali</button>' +
        '<div id="mzSlideCount" style="font-weight:800;font-size:13px;color:#e8c97a;">1 / ' + slides.length + '</div>' +
        '<div style="display:flex;gap:6px;">' +
          '<button type="button" class="mz-exp-cover-reset-btn" id="mzSlidePrev">‹ Sebelumnya</button>' +
          '<button type="button" class="mz-exp-cover-edit-btn" id="mzSlideNext">Berikutnya ›</button>' +
        '</div>' +
      '</div>' +
      '<div class="mz-pn-slide-stage"><div id="mzSlideCard" class="mz-pn-slide-card"></div></div>';
    document.body.appendChild(ov);

    const draw = function () {
      const s = slides[idx];
      const card = ov.querySelector("#mzSlideCard");
      ov.querySelector("#mzSlideCount").textContent = (idx + 1) + " / " + slides.length;
      if (s.kind === "cover") {
        card.innerHTML = '<div class="mz-pn-sl-kicker">' + esc(s.kicker) + '</div><h1>' + esc(s.title) + '</h1><div class="mz-pn-sl-line"></div><p class="mz-pn-sl-sub">' + esc(s.sub) + '</p>';
      } else {
        card.innerHTML = '<h2>' + esc(s.title) + '</h2><ul>' + s.items.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join("") + '</ul>';
      }
    };
    draw();

    const onKey = function (ev) {
      if (ev.key === "ArrowRight" || ev.key === " ") { if (idx < slides.length - 1) { idx++; draw(); } }
      else if (ev.key === "ArrowLeft") { if (idx > 0) { idx--; draw(); } }
      else if (ev.key === "Escape") { cleanup(); }
    };
    const cleanup = function () {
      document.removeEventListener("keydown", onKey);
      ov.remove();
    };
    document.addEventListener("keydown", onKey);
    ov.querySelector("#mzSlideClose").onclick = cleanup;
    ov.querySelector("#mzSlidePrev").onclick = function () { if (idx > 0) { idx--; draw(); } };
    ov.querySelector("#mzSlideNext").onclick = function () { if (idx < slides.length - 1) { idx++; draw(); } };
  };

  /* ---- 2. Pemeriksa Kesamaan Kalimat Lokal (Self-Plagiarism) ---- */
  function toSet(s) {
    return new Set(String(s || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(function (w) { return w.length >= 4; }));
  }
  function jaccard(a, b) {
    if (!a.size || !b.size) return 0;
    let inter = 0;
    a.forEach(function (w) { if (b.has(w)) inter++; });
    return inter / (a.size + b.size - inter);
  }

  window.mzPnCekKesamaanDraf = function () {
    window.mzPnSaveDraf && window.mzPnSaveDraf();
    const out = document.getElementById("mzPnDrafAuditOut");
    if (!out) return;
    const d = loadJson(KUNCI_DRAF, {});
    const draftText = ((d.s1 || "") + " " + (d.s4 || "")).trim();
    if (!draftText) {
      out.style.display = "block";
      out.innerHTML = `<div class="mz-pn-legal-note">Isi bagian <b>Pendahuluan</b> atau <b>Hasil &amp; Pembahasan</b> terlebih dahulu untuk diperiksa.</div>`;
      return;
    }
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const quotes = loadJson(KUNCI_KUTIPAN, []);
    const corpus = [];
    arts.forEach(function (a) {
      String((a.abstrak || "") + " " + (a.isi || "")).split(/[.!?\n]+/).forEach(function (sent) {
        if (wordCount(sent) >= 6) corpus.push({ src: a.judul, set: toSet(sent) });
      });
    });
    quotes.forEach(function (q) {
      if (wordCount(q.teks) >= 6) corpus.push({ src: "Kutipan: " + (q.judul || ""), set: toSet(q.teks) });
    });

    const flagged = [];
    draftText.split(/[.!?\n]+/).forEach(function (sent) {
      if (wordCount(sent) < 7) return;
      const ss = toSet(sent);
      let best = 0, bestSrc = "";
      corpus.forEach(function (c) {
        const sc = jaccard(ss, c.set);
        if (sc > best) { best = sc; bestSrc = c.src; }
      });
      if (best >= 0.45) flagged.push({ sent: sent.trim(), pct: Math.round(best * 100), src: bestSrc });
    });

    out.style.display = "block";
    if (!flagged.length) {
      out.innerHTML = `<div class="mz-pn-ok-banner">✓ Tidak ditemukan kalimat dengan kemiripan tinggi (&ge;45%) terhadap pustaka lokal Anda.</div>`;
      return;
    }
    out.innerHTML = `<div class="mz-pn-audit-box"><b>🔍 Ditemukan ${flagged.length} kalimat mirip sumber pustaka (disarankan parafrasa / beri tanda kutip):</b>` +
      flagged.slice(0, 8).map(function (f) {
        return `<div style="margin-top:6px;padding-top:6px;border-top:1px dashed color-mix(in srgb,var(--pk-border-strong) 45%,transparent);">
          <span style="color:#f59e0b;font-weight:800;">${f.pct}% mirip</span> dengan <i>${esc(f.src)}</i><br>"${esc(f.sent)}"
        </div>`;
      }).join("") + `</div>`;
  };

  /* ---- 3. Checklist Kesiapan Pengajuan Jurnal ---- */
  window.mzPnCekSiapJurnal = function () {
    window.mzPnSaveDraf && window.mzPnSaveDraf();
    const out = document.getElementById("mzPnDrafAuditOut");
    if (!out) return;
    const d = loadJson(KUNCI_DRAF, {});
    const totalWords = wordCount([d.s1, d.s2, d.s3, d.s4, d.s5].join(" "));
    const inTextFn = ((d.s4 || "").match(/\[\d+\]/g) || []).length;
    const listedFn = ((d.s6 || "").match(/^\[\d+\]/gm) || []).length;
    const checks = [
      { ok: Boolean((d.judul || "").trim()) && wordCount(d.judul) <= 22, label: "Judul tersedia & ringkas (" + wordCount(d.judul) + " kata, ideal ≤22)" },
      { ok: Boolean((d.penulis || "").trim()), label: "Nama penulis / penyusun terisi" },
      { ok: wordCount(d.s1) >= 60, label: "Pendahuluan memadai (" + wordCount(d.s1) + " kata)" },
      { ok: wordCount(d.s2) >= 40, label: "Tinjauan Pustaka terisi (" + wordCount(d.s2) + " kata)" },
      { ok: wordCount(d.s3) >= 25, label: "Metodologi Penelitian dijelaskan (" + wordCount(d.s3) + " kata)" },
      { ok: wordCount(d.s4) >= 100, label: "Hasil & Pembahasan terisi (" + wordCount(d.s4) + " kata)" },
      { ok: wordCount(d.s5) >= 25, label: "Kesimpulan & Saran terisi (" + wordCount(d.s5) + " kata)" },
      { ok: Boolean((d.s6 || "").trim()) && inTextFn === listedFn, label: "Daftar Pustaka & konsistensi footnote cocok (" + inTextFn + " di teks / " + listedFn + " di daftar)" }
    ];
    const score = checks.filter(function (c) { return c.ok; }).length;
    out.style.display = "block";
    out.innerHTML = `<div class="mz-pn-audit-box">
      <div style="font-weight:900;color:var(--pk-accent);margin-bottom:6px;">✅ Skor Kesiapan Jurnal: ${score} / ${checks.length} &middot; Total: ${totalWords.toLocaleString("id-ID")} kata</div>
      ${checks.map(function (c) {
        return `<div style="font-size:12px;margin:3px 0;">${c.ok ? '<span style="color:#16a34a;">✔</span>' : '<span style="color:#f59e0b;">○</span>'} ${esc(c.label)}</div>`;
      }).join("")}
    </div>`;
  };

  /* ---- 4. Sinkron Publikasi Komunitas ke SMZ ---- */
  window.mzPnPublikSyncSmz = function () {
    const pubs = loadJson(KUNCI_PUBLIK, []);
    if (!window.MZEditorTools || !window.MZEditorTools.simpanJsonKeDrive) {
      toast("Koneksi Drive/SMZ belum aktif.");
      return;
    }
    const payload = { app: "Santri AI — Feed Publikasi Komunitas", version: "v97", updatedAt: new Date().toISOString(), items: pubs };
    window.MZEditorTools.simpanJsonKeDrive("SMZ_Publikasi", "Publikasi_Komunitas_" + new Date().toISOString().slice(0, 10), payload, null)
      .then(function () { toast("Feed Publikasi tersinkron ke SMZ Drive (" + pubs.length + " karya)!"); })
      .catch(function (err) { toast("Gagal sinkron SMZ: " + (err.message || err)); });
  };
})();


