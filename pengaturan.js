/* =========================================================
   MODUL 06: PENGATURAN SISTEM, AI, TAMPILAN & KEILMUAN
========================================================= */
(function injectStylePengaturan() {
  if (document.getElementById("mzai-style-pengaturan")) return;
  const style = document.createElement("style");
  style.id = "mzai-style-pengaturan";
  style.textContent = `
    .auth-page {
      width: min(460px, 92%);
      margin: 25px auto 55px;
      padding: 28px 25px;
      border: 1px solid rgba(228,199,134,.45);
      border-radius: 20px;
      background: linear-gradient(145deg, rgba(229,239,221,.15), rgba(4,49,35,.78), rgba(2,20,16,.86));
      backdrop-filter: blur(18px);
      box-shadow: 0 20px 45px rgba(0,0,0,.45), inset 0 1px 2px rgba(255,255,255,.2);
    }
    .auth-title { color: var(--gold); font-family: 'Cinzel', serif; text-align: center; font-size: 21px; margin: 0 0 8px; }
    .auth-description { color: #d4ded4; font-size: 12px; text-align: center; line-height: 1.8; margin-bottom: 24px; }
    .auth-page label { display: block; color: var(--gold); font-size: 12px; margin: 15px 0 7px; }
    .auth-page input {
      width: 100%; padding: 13px; border: 1px solid rgba(228,199,134,.35); border-radius: 10px;
      background: rgba(0,15,11,.55); color: white; font-family: inherit; font-size: 14px; outline: none;
    }
    .auth-page input:focus { border-color: var(--gold); box-shadow: 0 0 12px rgba(228,199,134,.15); }
    .auth-switch { margin-top: 20px; text-align: center; color: #e5d8b9; font-size: 12px; }
    .auth-switch button { border: none; background: none; color: var(--gold); font-weight: 700; cursor: pointer; }
    .auth-brand { text-align: center; padding: 30px 15px 10px; }
    .auth-brand img { width: 85px; height: 85px; object-fit: contain; }
    .auth-brand p { max-width: 600px; margin: 15px auto; color: #e1e8df; font-size: 12px; line-height: 1.9; }

    .mzai-control { display: flex; flex-direction: column; gap: 17px; width: 100%; }
    .mzai-panel {
      width: 100%; box-sizing: border-box; padding: 17px;
      border: 1px solid rgba(228,199,134,.32); border-radius: 15px;
      background: rgba(5,32,25,.66); backdrop-filter: blur(12px);
      box-shadow: 0 5px 18px rgba(0,0,0,.12);
    }
    .mzai-section-title { color: var(--gold); font-family: 'Cinzel',serif; font-size: 15px; font-weight: 700; margin: 0 0 5px; letter-spacing: .7px; }
    .mzai-section-desc { font-size: 11px; line-height: 1.6; opacity: .75; margin: 0 0 14px; }
    .mzai-grid-four { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 9px; width: 100%; }
    .mzai-provider-card {
      min-width: 0; box-sizing: border-box; padding: 10px 7px;
      border: 1px solid rgba(228,199,134,.24); border-radius: 11px;
      background: rgba(255,255,255,.045); display: flex; flex-direction: column; gap: 7px;
    }
    .mzai-provider-head { display: flex; justify-content: space-between; align-items: center; gap: 3px; }
    .mzai-provider-icon { color: var(--gold); font-size: 19px; }
    .mzai-provider-card strong { font-size: 11px; line-height: 1.4; min-height: 30px; overflow-wrap: anywhere; }
    .mzai-provider-card small { font-size: 9px; opacity: .65; }
    .mzai-provider-card input[type="text"] {
      width: 100%; min-width: 0; box-sizing: border-box; padding: 7px 5px;
      border-radius: 6px; border: 1px solid rgba(228,199,134,.25); background: rgba(0,0,0,.2); color: inherit; font-size: 9px;
    }
    .mzai-switch { position: relative; display: inline-block; width: 29px; height: 16px; flex-shrink: 0; }
    .mzai-switch input { opacity: 0; width: 0; height: 0; }
    .mzai-slider { position: absolute; cursor: pointer; inset: 0; background: #555; border-radius: 20px; transition: .25s; }
    .mzai-slider:before { content: ""; position: absolute; width: 10px; height: 10px; left: 3px; top: 3px; background: white; border-radius: 50%; transition: .25s; }
    .mzai-switch input:checked + .mzai-slider { background: #b99a61; }
    .mzai-switch input:checked + .mzai-slider:before { transform: translateX(13px); }
    .mzai-companion-card {
      min-width: 0; text-align: center; padding: 12px 4px;
      border: 1px solid rgba(228,199,134,.25); border-radius: 10px; background: rgba(255,255,255,.045);
    }
    .mzai-companion-card span { display: block; color: var(--gold); font-size: 19px; margin-bottom: 5px; }
    .mzai-companion-card strong { display: block; font-size: 10px; line-height: 1.4; }
    .mzai-companion-card select {
      width: 100%; box-sizing: border-box; margin-top: 8px; padding: 7px 2px; font-size: 9px;
      border-radius: 6px; color: inherit; background: #12382d; border: 1px solid rgba(228,199,134,.3);
    }
    .mzai-model-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .mzai-model-field { display: flex; flex-direction: column; gap: 6px; }
    .mzai-model-field label { font-size: 11px; font-weight: 600; }
    .mzai-model-field select {
      width: 100%; box-sizing: border-box; padding: 10px; border-radius: 7px;
      color: inherit; background: #12382d; border: 1px solid rgba(228,199,134,.3); font-size: 11px;
    }
    .mzai-agent-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
    .mzai-agent-card {
      min-width: 0; box-sizing: border-box; padding: 13px;
      border: 1px solid rgba(228,199,134,.25); border-radius: 11px; background: rgba(255,255,255,.045);
    }
    .mzai-agent-number { color: var(--gold); font-size: 9px; letter-spacing: 1px; margin-bottom: 5px; }
    .mzai-agent-card h4 { margin: 0 0 4px; font-family: 'Cinzel',serif; font-size: 16px; color: var(--gold); }
    .mzai-agent-card strong { font-size: 10px; }
    .mzai-agent-card p { font-size: 10px; line-height: 1.6; opacity: .8; margin: 7px 0 0; }
    .mzai-save {
      width: 100%; padding: 13px; border: 1px solid var(--gold); border-radius: 9px;
      background: linear-gradient(135deg,#b99a61,#e4c786); color: #10251d; font-weight: 800; letter-spacing: 1px; font-size: 12px; cursor: pointer;
    }
    .mzai-status { font-size: 11px; text-align: center; margin-top: 9px; color: var(--gold); }

    .mzt-theme-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
    .mzt-theme-card {
      min-width: 0; overflow: hidden; border: 1px solid rgba(228,199,134,.3);
      border-radius: 13px; background: rgba(5,32,25,.65); padding: 8px; text-align: center;
    }
    .mzt-theme-preview { height: 105px; border-radius: 9px; margin-bottom: 9px; position: relative; overflow: hidden; }
    .mzt-preview-digital { background: radial-gradient(circle at 75% 20%, #527b55, transparent 40%), linear-gradient(135deg,#061c16,#0a3429 65%,#b99a61); }
    .mzt-preview-jawa { background: radial-gradient(ellipse at 50% 15%,#f7e9c7,transparent 55%), linear-gradient(145deg,#d9d0ad,#83966b 55%,#425b3d); }
    .mzt-preview-arab { background: radial-gradient(circle at 70% 20%,#d5a66c,transparent 35%), linear-gradient(145deg,#211912,#493326 60%,#98704b); }
    .mzt-preview-panel {
      position: absolute; left: 12%; right: 12%; bottom: 12px; height: 32px;
      border-radius: 6px; border: 1px solid rgba(255,255,255,.35); background: rgba(255,255,255,.16); backdrop-filter: blur(5px);
    }
    .mzt-theme-card h4 { font-size: 10px; line-height: 1.5; min-height: 30px; margin: 5px 0; color: var(--gold); }
    .mzt-theme-card p { font-size: 9px; line-height: 1.5; min-height: 40px; opacity: .75; margin: 4px 0 9px; }
    .mzt-theme-button {
      width: 100%; padding: 9px 3px; border: 1px solid var(--gold); border-radius: 7px;
      background: transparent; color: var(--gold); font-size: 9px; font-weight: 700; cursor: pointer;
    }
    .mzt-theme-card.active { border: 2px solid var(--gold); background: rgba(228,199,134,.09); }
    .mzt-theme-card.active .mzt-theme-button { background: var(--gold); color: #10251d; }
    .mzt-theme-status { padding: 12px; border: 1px solid rgba(228,199,134,.25); border-radius: 9px; color: var(--gold); font-size: 11px; text-align: center; }

    .mzb-background-preview {
      width: 100%; min-height: 150px; border: 1px dashed rgba(228,199,134,.5);
      border-radius: 10px; overflow: hidden; background: rgba(255,255,255,.04);
      display: flex; align-items: center; justify-content: center; text-align: center;
    }
    .mzb-background-actions, .mzc-color-actions, .mzai-panel .mzt-actions {
      display: grid !important; grid-template-columns: 1fr 1fr !important; gap: 10px !important; width: 100% !important; margin-top: 15px !important;
    }
    .mzb-btn-reset {
      width: 100%; height: 42px; border-radius: 7px; font-size: 10px; font-weight: 700;
      color: #d8c9a9 !important; background: rgba(255,255,255,.035) !important; border: 1px solid rgba(228,199,134,.35) !important; cursor: pointer;
    }
    .mzc-color-grid, .mzt-size-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; width: 100%; }
    .mzc-setting-item, .mzt-size-card {
      min-width: 0; padding: 11px; border: 1px solid rgba(228,199,134,.28); border-radius: 12px; background: rgba(5,32,25,.55);
    }
    .mzc-setting-item label, .mzt-size-card > label { display: block; font-size: 10px; font-weight: 700; margin-bottom: 8px; color: var(--gold); }
    .mzc-color-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .mzc-color-pair input[type="color"], .mzt-size-card input[type="color"] { width: 100%; height: 34px; padding: 2px; border-radius: 7px; border: 1px solid rgba(228,199,134,.28); background: transparent; }
    .mzt-size-card select { width: 100%; padding: 7px 4px; border-radius: 7px; border: 1px solid rgba(228,199,134,.28); background: #061c16; color: #f5f0e5; font-size: 10px; }
    .mzt-size-card input[type="range"], .mzc-transparency input[type="range"] { width: 100%; accent-color: var(--gold); }
    .mzt-preview {
      min-height: 72px; display: flex; justify-content: center; align-items: center; padding: 8px 4px; margin: 7px 0;
      overflow-wrap: anywhere; text-align: center; border-radius: 8px; background: rgba(0,0,0,.25); color: #f5f0e5;
    }
    .mzki-group { background: rgba(5,32,25,.55); border: 1px solid rgba(228,199,134,.25); border-radius: 14px; padding: 16px; margin-bottom: 15px; }
    .mzki-group h3 { color: #e4c786; font-family: 'Cormorant Garamond', serif; font-size: 21px; margin: 0 0 12px; }
    .mzki-options { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; }
    .mzki-option {
      display: flex; align-items: flex-start; gap: 9px; padding: 10px; border-radius: 9px;
      background: rgba(255,255,255,.035); border: 1px solid rgba(228,199,134,.12); font-size: 12px; line-height: 1.5; cursor: pointer;
    }
    .mzki-option input { accent-color: #d6b66e; margin-top: 3px; flex-shrink: 0; }
    @media(max-width:480px) {
      .mzai-grid-four { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .mzki-options { grid-template-columns: 1fr; }
    }
  `;
  document.head.appendChild(style);
})();

window.MZAI_MODULES = window.MZAI_MODULES || {};
window.__mzSettingsHistory = window.__mzSettingsHistory || [];
window.__mzActiveSettingsTab = window.__mzActiveSettingsTab || "tampilan";

window.MZAI_MODULES.pengaturan = function(content) {
  document.body.classList.add("in-settings");
  window.__mzSettingsHistory = [];
  const startTab = window.__mzActiveSettingsTab || "tampilan";
  renderPengaturanTabsShell(content, startTab, false);
};

function renderPengaturanTabsShell(content, activeTab, pushHistory) {
  if (!content) content = document.getElementById("pageContent");
  if (!content) return;
  const tabs = [
    ["profil",   "👤 Profil"],
    ["tampilan", "🖥️ Tampilan"],
    ["ai",       "🤖 Mesin AI"],
    ["byok",     "🔑 API Key"],
    ["ilmiah",   "📚 Keilmuan"],
    ["tentang",  "ℹ️ Tentang"]
  ];
  if (pushHistory && window.__mzActiveSettingsTab && window.__mzActiveSettingsTab !== activeTab) {
    window.__mzSettingsHistory.push(window.__mzActiveSettingsTab);
  }
  window.__mzActiveSettingsTab = activeTab;

  window.__mzBackHandler = function() {
    if (window.__mzSettingsHistory && window.__mzSettingsHistory.length > 0) {
      const prevTab = window.__mzSettingsHistory.pop();
      renderPengaturanTabsShell(content, prevTab, false);
      return true;
    }
    return false;
  };

  const tabBtns = tabs.map(([id, label]) => `
    <button type="button" class="pk-set-tab ${id === activeTab ? "active" : ""}" onclick="bukaPengaturan('${id}')">${label}</button>
  `).join("");

  content.innerHTML = `
    <div class="pk-set-topbar">
      <div class="pk-set-topbar-left">
        <span class="pk-set-badge">⚙ PENGATURAN</span>
        <span class="pk-set-title">Pusat Kendali Santri AI</span>
      </div>
      <div class="pk-set-topbar-right">
        <button type="button" id="pkSetSaveBtn" class="pk-set-save-pill" onclick="simpanTabAktifPengaturan()" style="${["profil","ai","ilmiah"].includes(activeTab) ? "" : "display:none;"}">Simpan</button>
        <button type="button" class="pk-set-back-pill" onclick="if(typeof goHome==='function'){goHome();}else{document.querySelectorAll('.page').forEach(function(el){el.style.display='none';});var h=document.getElementById('home')||document.getElementById('beranda');if(h)h.style.display='block';}">← Kembali</button>
      </div>
    </div>
    <div class="pk-set-tabs" role="tablist">${tabBtns}</div>
    <div id="pkSettingsBody" class="pk-set-body"></div>
  `;
  isiTabPengaturan(activeTab);
}

function bukaPengaturan(menu) {
  const body = document.getElementById("pkSettingsBody");
  if (!body) {
    renderPengaturanTabsShell(document.getElementById("pageContent"), menu, false);
    return;
  }
  if (window.__mzActiveSettingsTab !== menu) {
    window.__mzSettingsHistory.push(window.__mzActiveSettingsTab);
    window.__mzActiveSettingsTab = menu;
  }
  document.querySelectorAll(".pk-set-tab").forEach(btn => {
    const oc = btn.getAttribute("onclick") || "";
    btn.classList.toggle("active", oc.indexOf("'" + menu + "'") !== -1);
  });
  const saveBtn = document.getElementById("pkSetSaveBtn");
  if (saveBtn) saveBtn.style.display = ["profil", "ai", "ilmiah"].includes(menu) ? "" : "none";
  isiTabPengaturan(menu);
}

function simpanTabAktifPengaturan() {
  const tab = window.__mzActiveSettingsTab || "";
  if (tab === "ai" && typeof simpanKonfigurasiAI === "function") simpanKonfigurasiAI();
  else if (tab === "ilmiah" && typeof simpanPreferensiKeilmuanMZAI === "function") simpanPreferensiKeilmuanMZAI();
  else if (tab === "profil" && typeof simpanProfilPenggunaMZAI === "function") simpanProfilPenggunaMZAI();
  const saveBtn = document.getElementById("pkSetSaveBtn");
  if (saveBtn) {
    const oldTxt = saveBtn.textContent;
    saveBtn.textContent = "Tersimpan";
    setTimeout(() => { saveBtn.textContent = oldTxt; }, 1400);
  }
}
window.simpanTabAktifPengaturan = simpanTabAktifPengaturan;

function isiTabPengaturan(menu) {
  const content = document.getElementById("pkSettingsBody");
  if (!content) return;
  if (menu === "byok") {
    content.innerHTML = '<div id="mzByokMount"></div>';
    if (window.MZ_BYOK && typeof window.MZ_BYOK.renderSettingsCard === "function") {
      window.MZ_BYOK.renderSettingsCard(document.getElementById("mzByokMount"));
    } else {
      content.innerHTML = '<div style="padding:14px;border-radius:10px;border:1px solid rgba(200,50,50,.3);">Modul <b>byok-keys.js</b> belum termuat. Silakan muat ulang aplikasi.</div>';
    }
    return;
  }
  let isiHalaman = "";
  if (menu === "ai") {
    const pilihan = ambilPendampingAI();
    const slot5Pilih = localStorage.getItem("mzai_slot5_provider_v1") || "cloudflare";
    const daftarSlot5 = [
      ["cloudflare", "Cloudflare AI"],
      ["deepseek", "DeepSeek"],
      ["mistral", "Mistral AI"],
      ["together", "Together AI"],
      ["fireworks", "Fireworks AI"],
      ["perplexity", "Perplexity AI"],
      ["xai", "xAI (Grok)"],
      ["huggingface", "Hugging Face"]
    ];
    const provider = [
      ["gemini", "Gemini AI"],
      ["openrouter", "OpenRouter"],
      ["cohere", "Cohere"],
      ["groq", "Groq"],
      ["cloudflare", "Cloudflare AI", true],
      ["pollinations", "Pollinations AI"]
    ];

    const kartuProvider = provider.map(p => {
      if (p[2]) {
        const opsiSlot5 = daftarSlot5.map(([id, lbl]) =>
          `<option value="${id}" ${id === slot5Pilih ? "selected" : ""}>${lbl}</option>`
        ).join("");
        return `
          <div class="mzai-provider-card">
            <div class="mzai-provider-head">
              <span class="mzai-provider-icon">✦</span>
              <label class="mzai-switch">
                <input type="checkbox" id="provider_cloudflare" data-provider="cloudflare">
                <span class="mzai-slider"></span>
              </label>
            </div>
            <select id="slot5ProviderSelect" class="mzai-slot5-select" onchange="ubahSlot5ProviderMZAI(this.value)" title="Pilih mesin AI">${opsiSlot5}</select>
            <small>Pilih mesin AI fleksibel</small>
          </div>
        `;
      }
      return `
        <div class="mzai-provider-card">
          <div class="mzai-provider-head">
            <span class="mzai-provider-icon">✦</span>
            <label class="mzai-switch">
              <input type="checkbox" id="provider_${p[0]}" data-provider="${p[0]}">
              <span class="mzai-slider"></span>
            </label>
          </div>
          <strong>${p[1]}</strong>
          <small>Aktifkan mesin AI</small>
        </div>
      `;
    }).join("");

    const daftarAgen = [
      { id: "ahmad", nama: "AHMAD", gelar: "Sang Moderator", tugas: "Asisten utama seluruh aplikasi. Hangat, bijaksana, ramah, komunikatif, dan mampu memimpin diskusi." },
      { id: "rojih", nama: "ROJIH", gelar: "Kiai Ahli Fikih", tugas: "Menguasai fikih empat mazhab, ushul fikih, qawaid fiqhiyyah, fatwa klasik dan kontemporer." },
      { id: "dhiya", nama: "DHIYA'", gelar: "Kiai Peneliti Turats", tugas: "Meneliti kitab, ibarah, nahwu, sharaf, syarah, hasyiyah, dan perbedaan edisi." },
      { id: "zain", nama: "ZAIN", gelar: "Kiai Analis Dalil", tugas: "Menganalisis Al-Qur'an, hadis, tafsir, sanad, matan, nasikh-mansukh, dan kekuatan istidlal." },
      { id: "umar", nama: "UMAR", gelar: "Kiai Ahli Nalar", tugas: "Menguasai mantiq, filsafat, ilmu kalam, nahwu, sharaf, balaghah, dan munazharah." },
      { id: "ali", nama: "ALI", gelar: "Kiai Ahli Tarjih", tugas: "Mengintegrasikan berbagai disiplin keilmuan sebagai pentarjih dan mushohih." }
    ];
    const kartuAgen = daftarAgen.map(a => `
      <div class="mzai-agent-card">
        <div class="mzai-agent-number">AGEN ${a.id.toUpperCase()}</div>
        <h4>${a.nama}</h4>
        <strong>${a.gelar}</strong>
        <p>${a.tugas}</p>
      </div>
    `).join("");

    isiHalaman = `
      <div class="mzai-control pk-ai-two-col">
        <div class="mzai-panel">
          <h3 class="mzai-section-title">01 · MESIN KECERDASAN AI</h3>
          <p class="mzai-section-desc">Aktifkan beberapa provider AI sekaligus sesuai kebutuhan Anda.</p>
          <div class="mzai-grid-four">${kartuProvider}</div>
          <div class="pk-panel-divider"></div>
          <h3 class="mzai-section-title">02 · MANAJEMEN PENDAMPING AI</h3>
          <p class="mzai-section-desc">Pilih karakter pendamping untuk masing-masing fitur.</p>
          <div class="mzai-grid-four">
            <div class="mzai-companion-card"><span>▤</span><strong>Maktabah Digital</strong><select id="pendampingMaktabah" onchange="ubahPendampingAI('maktabah',this.value)">${buatPilihanAgen(pilihan.maktabah)}</select></div>
            <div class="mzai-companion-card"><span>⌕</span><strong>Pencarian Ibarat</strong><select id="pendampingIbarah" onchange="ubahPendampingAI('ibarah',this.value)">${buatPilihanAgen(pilihan.ibarah)}</select></div>
            <div class="mzai-companion-card"><span>⌘</span><strong>Asisten Penelitian</strong><select id="pendampingPenelitian" onchange="ubahPendampingAI('penelitian',this.value)">${buatPilihanAgen(pilihan.penelitian)}</select></div>
            <div class="mzai-companion-card"><span>▣</span><strong>Arsip Musyawarah</strong><select id="pendampingArsip" onchange="ubahPendampingAI('arsip',this.value)">${buatPilihanAgen(pilihan.arsip)}</select></div>
          </div>
          <div id="statusPengaturanAI" class="mzai-status"></div>
        </div>
        <div class="mzai-panel">
          <h3 class="mzai-section-title">03 · PENGATURAN MODEL AI</h3>
          <div class="mzai-model-row">
            <div class="mzai-model-field"><label>Model Utama</label><select id="modelUtama"></select></div>
            <div class="mzai-model-field"><label>Analisis Mendalam</label><select id="modelMendalam"></select></div>
            <div class="mzai-model-field"><label>Respons Cepat</label><select id="modelCepat"></select></div>
            <div class="mzai-model-field"><label>Model Cadangan</label><select id="modelCadangan"></select></div>
          </div>
          <div style="margin-top:14px" class="mzai-model-field">
            <label>Gaya Analisis</label>
            <select id="aiStyle"><option value="ringkas">Ringkas</option><option value="moderated" selected>Moderat</option><option value="mendalam">Mendalam</option></select>
          </div>
          <div class="pk-panel-divider"></div>
          <h3 class="mzai-section-title">04 · MANAJEMEN ENAM KARAKTER AGEN</h3>
          <div class="mzai-agent-grid">${kartuAgen}</div>
        </div>
        <div class="mzai-panel pk-span-full">
          <div class="pk-aihub-cfg-head">
            <div>
              <h3 class="mzai-section-title" style="margin-bottom:4px;">05 · STATUS LOGIN APLIKASI AI HUB</h3>
              <p class="mzai-section-desc" style="margin-bottom:0;">Pilih satu aplikasi AI untuk mengatur status <strong>Login Tersimpan</strong>, tampilan di <strong>AI Hub</strong>, dan tautan web-nya. Sesi login tersimpan aman di browser Anda (atau WebView Jarvis).</p>
            </div>
            <button type="button" class="pk-aihub-reset-btn" onclick="resetDaftarAiHubMZAI()">Reset 24 Default</button>
          </div>
          <div id="pkAiHubConfigGrid" class="pk-aihub-single-cfg"></div>
        </div>
      </div>
    `;
  } else if (menu === "tampilan") {
    const temaAktif = localStorage.getItem("mzai_tema") || "jarvis";
    isiHalaman = buatHtmlPengaturanTampilan(temaAktif);
  } else if (menu === "profil") {
    isiHalaman = buatHtmlProfilPengguna();
  } else if (menu === "ilmiah") {
    isiHalaman = buatHtmlPengaturanIlmiah();
  } else if (menu === "tentang") {
    isiHalaman = `
      <div class="mzai-control">
        <div class="mzai-panel">
          <h3 class="mzai-section-title">01 · TENTANG SANTRI AI</h3>
          <p class="mzai-section-desc"><strong>Santri AI — Maktabah Zuhry</strong> adalah ruang riset digital turats dan forum Bahtsul Masail berbasis aplikasi web modern (PWA) yang memadukan khazanah keilmuan pesantren klasik dengan asisten kecerdasan buatan.</p>
          <p class="mzai-section-desc">Dirancang ringan, cepat, dan nyaman dipakai di ponsel maupun tablet (mode potrait &amp; lanskap) untuk membantu santri, ustadz, dan peneliti menelusuri referensi kitab secara sistematis.</p>
          <p class="mzai-section-desc" style="margin-bottom:0;"><strong>Versi Aplikasi:</strong> v28 · <strong>Arsitektur:</strong> PWA Offline-Ready · <strong>Visual:</strong> 4 Tema × 2 Mode (Gelap &amp; Terang) murni CSS/SVG 3D tanpa gambar latar berat.</p>
        </div>
        <div class="mzai-panel">
          <h3 class="mzai-section-title">02 · ENAM FITUR UTAMA</h3>
          <p class="mzai-section-desc" style="margin-bottom:0;line-height:1.75;">
            • <strong>Maktabah Digital:</strong> Perpustakaan kitab turats terstruktur untuk membaca, menandai, dan menelaah naskah klasik.<br>
            • <strong>Pencarian Ibarat:</strong> Mesin telusur teks Arab dan sumber rujukan kitab untuk menemukan ibarah dengan cepat.<br>
            • <strong>Bahtsul Masail:</strong> Forum diskusi ilmiah interaktif bersama enam agen AI lintas disiplin keilmuan.<br>
            • <strong>Asisten Penelitian:</strong> Bantu menyusun analisis masalah, komparasi mazhab, dalil, dan argumentasi ilmiah.<br>
            • <strong>Arsip Musyawarah:</strong> Menyimpan hasil pembahasan, catatan riset, dan keputusan bahtsul masail.<br>
            • <strong>Pusat Kendali Pengaturan:</strong> Atur profil, tema &amp; tipografi, mesin multi-AI, serta preferensi keilmuan.
          </p>
        </div>
        <div class="mzai-panel">
          <h3 class="mzai-section-title">03 · ENAM KARAKTER KIAI AI</h3>
          <p class="mzai-section-desc" style="margin-bottom:0;line-height:1.75;">
            • <strong>AHMAD (Moderator):</strong> Asisten utama yang hangat, bijaksana, dan memandu alur diskusi.<br>
            • <strong>ROJIH (Ahli Fikih):</strong> Fokus pada fikih empat mazhab, ushul fikih, dan qawaid fiqhiyyah.<br>
            • <strong>DHIYA' (Peneliti Turats):</strong> Mendalami kitab, ibarah, nahwu, sharaf, syarah, dan hasyiyah.<br>
            • <strong>ZAIN (Analis Dalil):</strong> Menganalisis Al-Qur'an, hadis, tafsir, sanad, matan, dan istidlal.<br>
            • <strong>UMAR (Ahli Nalar):</strong> Menguasai mantiq, ilmu kalam, balaghah, dan teknik munazharah.<br>
            • <strong>ALI (Ahli Tarjih):</strong> Mengintegrasikan berbagai disiplin ilmu sebagai pentarjih dan mushohih.
          </p>
        </div>
        <div class="mzai-panel">
          <h3 class="mzai-section-title">04 · TEMA, TIPOGRAFI &amp; MULTI-AI</h3>
          <p class="mzai-section-desc" style="margin-bottom:0;line-height:1.75;">
            • <strong>4 Tema × 2 Mode:</strong> <em>Jarvis</em> (portal digital), <em>Jawa</em> (gapura Menara Kudus &amp; dedaunan), <em>Arab</em> (gerbang masjid &amp; partikel pasir), serta <em>Jepang</em> (torii, Gunung Fuji &amp; sakura).<br>
            • <strong>Tipografi Fleksibel:</strong> Atur jenis font, ukuran huruf, jarak baris, dan warna khusus untuk <em>Naskah Kitab</em> dan <em>Hasil AI</em>.<br>
            • <strong>Dukungan Multi-Provider AI:</strong> Hubungkan Gemini, OpenRouter, Groq, Cohere, Cloudflare AI, NVIDIA NIM, dan lainnya sekaligus.<br>
            • <strong>Akses Publik &amp; Keamanan:</strong> Akses bebas tanpa input token; penulisan artikel bersama dilindungi Login Google &amp; pembatasan laju (rate limit) di Worker.
          </p>
        </div>
      </div>
    `;
  }

  content.innerHTML = isiHalaman;

  if (menu === "ai" && typeof muatKonfigurasiAI === "function") muatKonfigurasiAI();
  if (menu === "tampilan") {
    if (typeof muatPilihanTemaMZAI === "function") muatPilihanTemaMZAI();
    if (typeof muatTipografiTambahanMZAI === "function") muatTipografiTambahanMZAI();
  }
  if (menu === "profil" && typeof muatProfilPenggunaMZAI === "function") muatProfilPenggunaMZAI();
  if (menu === "ilmiah" && typeof muatPreferensiKeilmuanMZAI === "function") muatPreferensiKeilmuanMZAI();
}

/* =========================================================
   HTML & LOGIKA TAMPILAN, WARNA, TIPOGRAFI & KEILMUAN
========================================================= */
function buatHtmlPengaturanTampilan(temaAktif) {
  const opsiFont = `
    <option value="'Cinzel', serif">1. Cinzel</option>
    <option value="'Cormorant Garamond', serif">2. Cormorant Garamond</option>
    <option value="'Playfair Display', serif">3. Playfair Display</option>
    <option value="'Bodoni Moda', serif">4. Bodoni Moda</option>
    <option value="'Amiri', serif">5. Amiri</option>
    <option value="'Scheherazade New', serif">6. Scheherazade New</option>
    <option value="'Aref Ruqaa', serif">7. Aref Ruqaa</option>
    <option value="'Reem Kufi', sans-serif">8. Reem Kufi</option>
    <option value="'El Messiri', sans-serif">9. El Messiri</option>
    <option value="'Lora', serif">10. Lora</option>
    <option value="'Merriweather', serif">11. Merriweather</option>
    <option value="'Source Sans 3', sans-serif">12. Source Sans 3</option>
    <option value="'Plus Jakarta Sans', sans-serif">13. Plus Jakarta Sans</option>
    <option value="Calibri, 'Segoe UI', Arial, sans-serif">14. Calibri</option>
  `;
  return `
    <div class="mzai-control">
      <div class="mzai-panel">
        <h3 class="mzai-section-title">01 · PILIH TEMA APLIKASI (4 TEMA)</h3>
        <div class="mzt-theme-grid">
          <div class="mzt-theme-card" data-theme-card="jarvis">
            <div class="mzt-theme-preview mzt-preview-jarvis"><div class="mzt-preview-panel"></div></div>
            <h4>JARVIS</h4>
            <p>Digital HUD cyan-biru dengan sirkuit &amp; pulsa sinyal.</p>
            <button class="mzt-theme-button" onclick="pilihTemaMZAI('jarvis')">PILIH TEMA</button>
          </div>
          <div class="mzt-theme-card" data-theme-card="jawa">
            <div class="mzt-theme-preview mzt-preview-jawa"><div class="mzt-preview-panel"></div></div>
            <h4>JAWA</h4>
            <p>Serat kayu jati, emas keraton &amp; debu cahaya hangat.</p>
            <button class="mzt-theme-button" onclick="pilihTemaMZAI('jawa')">PILIH TEMA</button>
          </div>
          <div class="mzt-theme-card" data-theme-card="arab">
            <div class="mzt-theme-preview mzt-preview-arab"><div class="mzt-preview-panel"></div></div>
            <h4>ARAB</h4>
            <p>Zamrud, emas kaligrafi &amp; pola Rub el Hizb 3D.</p>
            <button class="mzt-theme-button" onclick="pilihTemaMZAI('arab')">PILIH TEMA</button>
          </div>
          <div class="mzt-theme-card" data-theme-card="jepang">
            <div class="mzt-theme-preview mzt-preview-jepang"><div class="mzt-preview-panel"></div></div>
            <h4>JEPANG</h4>
            <p>Gelap: malam sakura • Terang: merah muda sakura.</p>
            <button class="mzt-theme-button" onclick="pilihTemaMZAI('jepang')">PILIH TEMA</button>
          </div>
        </div>
        <div class="pk-mode-switch-row">
          <button type="button" class="pk-mode-btn" data-mode-btn="dark" onclick="pilihModeMZAI('dark')">🌙 MODE GELAP (DARK)</button>
          <button type="button" class="pk-mode-btn" data-mode-btn="light" onclick="pilihModeMZAI('light')">☀️ MODE TERANG (LIGHT)</button>
        </div>
        <div class="mzt-theme-status" id="statusTemaMZAI" style="margin-top:12px;">
          Tema aktif: <strong>${String(temaAktif || "jarvis").toUpperCase()}</strong>
        </div>
      </div>
      <div class="mzai-panel">
        <h3 class="mzai-section-title">02 · TIPOGRAFI NASKAH &amp; HASIL AI</h3>
        <div class="mzt-size-grid">
          <div class="mzt-size-card" data-typo="naskah">
            <label>TIPOGRAFI NASKAH KITAB</label>
            <div class="mzt-preview">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</div>
            <small>JENIS FONT</small>
            <select data-prop="font" onchange="ubahPratinjauTipografiTambahanMZAI(this)">${opsiFont}</select>
            <small>UKURAN HURUF</small>
            <input type="range" data-prop="size" min="14" max="36" value="22" oninput="ubahPratinjauTipografiTambahanMZAI(this)">
            <small>JARAK BARIS</small>
            <input type="range" data-prop="line" min="1.2" max="2.5" step=".1" value="1.9" oninput="ubahPratinjauTipografiTambahanMZAI(this)">
            <small>WARNA HURUF</small>
            <input type="color" data-prop="color" value="#262118" oninput="ubahPratinjauTipografiTambahanMZAI(this)">
          </div>
          <div class="mzt-size-card" data-typo="hasilAI">
            <label>TIPOGRAFI HASIL AI</label>
            <div class="mzt-preview">Segala puji bagi Allah, Tuhan semesta alam.</div>
            <small>JENIS FONT</small>
            <select data-prop="font" onchange="ubahPratinjauTipografiTambahanMZAI(this)">${opsiFont}</select>
            <small>UKURAN HURUF</small>
            <input type="range" data-prop="size" min="12" max="26" value="15" oninput="ubahPratinjauTipografiTambahanMZAI(this)">
            <small>JARAK BARIS</small>
            <input type="range" data-prop="line" min="1.2" max="2.5" step=".1" value="1.8" oninput="ubahPratinjauTipografiTambahanMZAI(this)">
            <small>WARNA HURUF</small>
            <input type="color" data-prop="color" value="#f5f0e5" oninput="ubahPratinjauTipografiTambahanMZAI(this)">
          </div>
        </div>
        <div class="mzt-actions">
          <button class="mzb-btn-apply" style="margin:0;height:42px;" onclick="terapkanTipografiTambahanMZAI()">✦ TERAPKAN</button>
          <button class="mzb-btn-reset" onclick="pulihkanTipografiTambahanMZAI()">PULIHKAN BAWAAN</button>
        </div>
        <p id="statusTipografiTambahanMZAI" style="font-size:11px;color:var(--gold);text-align:center;margin-top:8px;"></p>
      </div>
    </div>
  `;
}

function buatHtmlPengaturanIlmiah() {
  const buatGrup = (judul, grup, daftar) => `
    <div class="mzki-group">
      <h3>${judul}</h3>
      <div class="mzki-options">
        ${daftar.map(v => `
          <label class="mzki-option">
            <input type="checkbox" data-mzki-group="${grup}" value="${v}" checked>
            <span>${v}</span>
          </label>
        `).join("")}
      </div>
    </div>
  `;
  return `
    <div id="preferensiKeilmuanMZAI" class="mzai-control">
      <div class="mzai-panel">
        <h3 class="mzai-section-title">01 · BIDANG KEILMUAN</h3>
        <p class="mzai-section-desc">Pilih fokus bidang agar pencarian AI terarah sesuai kajian Anda.</p>
        <div class="mzki-options">
          ${["Fikih dan perbandingan empat mazhab", "Ushul Fikih dan Qawaid Fiqhiyyah", "Al-Qur'an dan Tafsir", "Hadis dan Ilmu Hadis", "Akidah dan Ilmu Kalam", "Tasawuf dan Akhlak", "Nahwu, Sharaf, dan Balaghah", "Tarikh dan Sirah"].map(v => `
            <label class="mzki-option">
              <input type="checkbox" data-mzki-group="bidang" value="${v}" checked>
              <span>${v}</span>
            </label>
          `).join("")}
        </div>
      </div>
      <div class="mzai-panel">
        <h3 class="mzai-section-title">02 · MAZHAB DAN MANHAJ</h3>
        <p class="mzai-section-desc">Tentukan mazhab atau manhaj utama sebagai acuan analisis AI.</p>
        <div class="mzki-options">
          ${["Mazhab Syafi'i", "Mazhab Hanafi", "Mazhab Maliki", "Mazhab Hanbali", "Asy'ariyah", "Maturidiyah", "Pendekatan komparatif"].map(v => `
            <label class="mzki-option">
              <input type="checkbox" data-mzki-group="mazhab" value="${v}" checked>
              <span>${v}</span>
            </label>
          `).join("")}
        </div>
        <p id="statusPreferensiMZAI" class="mzai-status" style="margin-top:10px;"></p>
      </div>
    </div>
  `;
}

/* --- FUNGSI PREFERENSI KEILMUAN --- */
const KUNCI_PREFERENSI_MZAI = "mzai_preferensi_keilmuan_v1";
function pilihSemuaPreferensiKeilmuanMZAI() {
  document.querySelectorAll("#preferensiKeilmuanMZAI input[type='checkbox']").forEach(el => el.checked = true);
  const st = document.getElementById("statusPreferensiMZAI");
  if (st) st.textContent = "Semua pilihan telah diaktifkan.";
}
function simpanPreferensiKeilmuanMZAI() {
  const hasil = {};
  document.querySelectorAll("#preferensiKeilmuanMZAI input[type='checkbox']").forEach(el => {
    const g = el.dataset.mzkiGroup;
    if (!hasil[g]) hasil[g] = [];
    if (el.checked) hasil[g].push(el.value);
  });
  localStorage.setItem(KUNCI_PREFERENSI_MZAI, JSON.stringify(hasil));
  const st = document.getElementById("statusPreferensiMZAI");
  if (st) st.textContent = "Preferensi keilmuan berhasil disimpan.";
}
function muatPreferensiKeilmuanMZAI() {
  let tersimpan = null;
  try { tersimpan = JSON.parse(localStorage.getItem(KUNCI_PREFERENSI_MZAI)); } catch (e) {}
  document.querySelectorAll("#preferensiKeilmuanMZAI input[type='checkbox']").forEach(el => {
    const g = el.dataset.mzkiGroup;
    el.checked = (tersimpan && Array.isArray(tersimpan[g])) ? tersimpan[g].includes(el.value) : true;
  });
}

/* --- FUNGSI TEMA, BACKGROUND & WARNA --- */
function terapkanTema(namaTema) {
  const norm = (namaTema === "digital" || namaTema === "kreator") ? "jarvis" : (namaTema === "kutub" ? "jepang" : namaTema);
  if (typeof window.pkSetTheme === "function") {
    return window.pkSetTheme(norm);
  }
  const valid = ["jarvis", "jawa", "arab", "jepang"];
  const finalTema = valid.includes(norm) ? norm : "jarvis";
  document.body.setAttribute("data-theme", finalTema);
  localStorage.setItem("mzai_tema", finalTema);
  return finalTema;
}
function pilihTemaMZAI(namaTema) {
  terapkanTema(namaTema);
  muatPilihanTemaMZAI();
}
function pilihModeMZAI(mode) {
  const finalMode = mode === "light" ? "light" : "dark";
  if (typeof window.pkSetMode === "function") {
    window.pkSetMode(finalMode);
  } else {
    document.body.setAttribute("data-submode", finalMode);
    localStorage.setItem("mzai_submode", finalMode);
  }
  muatPilihanTemaMZAI();
}
terapkanTema(localStorage.getItem("mzai_tema") || "jarvis");

function muatPilihanTemaMZAI() {
  const cfg = typeof window.pkGetThemeConfig === "function"
    ? window.pkGetThemeConfig()
    : { theme: localStorage.getItem("mzai_tema") || "jarvis", mode: localStorage.getItem("mzai_submode") || "dark" };
  document.querySelectorAll("[data-theme-card]").forEach(kartu => {
    const aktif = kartu.getAttribute("data-theme-card") === cfg.theme;
    kartu.classList.toggle("active", aktif);
    const btn = kartu.querySelector("button");
    if (btn) btn.textContent = aktif ? "TEMA AKTIF" : "PILIH TEMA";
  });
  document.querySelectorAll("[data-mode-btn]").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-mode-btn") === cfg.mode);
  });
  const st = document.getElementById("statusTemaMZAI");
  if (st) {
    st.innerHTML = "Tema aktif: <strong>" + cfg.theme.toUpperCase() + "</strong> · Mode: <strong>" + cfg.mode.toUpperCase() + "</strong>";
  }
}

let mzaiBackgroundSementara = null;
function pratinjauBackgroundMZAI(input) {
  const file = input.files && input.files[0];
  if (!file || !file.type.startsWith("image/")) return;
  if (file.size > 2 * 1024 * 1024) {
    alert("Ukuran foto background maksimal 2 MB agar aplikasi tetap ringan.");
    input.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = function(e) {
    mzaiBackgroundSementara = e.target.result;
    const prev = document.getElementById("mzaiBackgroundPreview");
    const ph = document.getElementById("mzaiBackgroundPlaceholder");
    if (prev) { prev.src = mzaiBackgroundSementara; prev.style.display = "block"; }
    if (ph) ph.style.display = "none";
  };
  reader.readAsDataURL(file);
}
function ubahKegelapanBackgroundMZAI(nilai) {
  const angka = Number(nilai);
  const lbl = document.getElementById("mzaiNilaiGelap");
  if (lbl) lbl.textContent = "Kegelapan: " + angka + "%";
  const tersimpan = localStorage.getItem("mzai_background");
  if (tersimpan) {
    terapkanBackgroundKeHalamanMZAI(tersimpan, angka);
    localStorage.setItem("mzai_background_gelap", angka);
  }
}
function terapkanBackgroundKeHalamanMZAI(gambar, gelap) {
  const t = Number(gelap) / 100;
  document.body.style.backgroundImage = `linear-gradient(rgba(0,0,0,${t}),rgba(0,0,0,${t})),url('${gambar}')`;
}
function terapkanBackgroundMZAI() {
  if (!mzaiBackgroundSementara) { alert("Silakan pilih foto terlebih dahulu."); return; }
  const st = document.getElementById("mzaiBackgroundStatus");
  if (st) st.textContent = "Sedang mengunggah foto ke Google Drive...";
  const gelap = document.getElementById("mzaiBackgroundGelap")?.value || 35;
  google.script.run
    .withSuccessHandler(function(res) {
      if (!res || !res.berhasil) { if (st) st.textContent = "Gagal menyimpan background."; return; }
      localStorage.setItem("mzai_background", res.url);
      localStorage.setItem("mzai_background_gelap", gelap);
      terapkanBackgroundKeHalamanMZAI(res.url, gelap);
      if (st) st.textContent = "Background berhasil diterapkan!";
    })
    .withFailureHandler(function(err) { if (st) st.textContent = "Gagal: " + err.message; })
    .simpanBackgroundKeDrive(mzaiBackgroundSementara, "bg-maktabah-" + Date.now());
}
function muatBackgroundMZAI() {
  const img = localStorage.getItem("mzai_background");
  const gelap = localStorage.getItem("mzai_background_gelap") || "35";
  if (img) {
    terapkanBackgroundKeHalamanMZAI(img, gelap);
  }
}
muatBackgroundMZAI();

function resetBackgroundMZAI() {
  localStorage.removeItem("mzai_background");
  localStorage.removeItem("mzai_background_gelap");
  document.body.style.removeProperty("background-image");
  const st = document.getElementById("mzaiBackgroundStatus");
  if (st) st.textContent = "Background bawaan dipulihkan.";
}
function ubahTransparansiMZAI(val) {
  const lbl = document.getElementById("mzaiLabelTransparansi");
  if (lbl) lbl.textContent = "Transparansi: " + val + "%";
}
function terapkanWarnaMZAI() {
  const elA1 = document.getElementById("mzaiWarnaAksen");
  const elA2 = document.getElementById("mzaiWarnaAksen2");
  const elT1 = document.getElementById("mzaiWarnaTombol");
  const elT2 = document.getElementById("mzaiWarnaTombol2");
  const elOp = document.getElementById("mzaiTransparansi");
  if (!elA1 || !elA2 || !elT1 || !elT2 || !elOp) {
    console.warn("[pengaturan] Kontrol kustom warna tidak ditemukan pada tema aktif.");
    return;
  }
  const a1 = elA1.value;
  const a2 = elA2.value;
  const t1 = elT1.value;
  const t2 = elT2.value;
  const op = elOp.value;
  document.body.style.setProperty("--mzai-user-accent", a1);
  document.body.style.setProperty("--mzai-user-accent-2", a2);
  document.body.style.setProperty("--mzai-user-button", t1);
  document.body.style.setProperty("--mzai-user-button-2", t2);
  document.body.style.setProperty("--mzai-user-opacity", op / 100);
  localStorage.setItem("mzai_user_accent", a1);
  localStorage.setItem("mzai_user_accent_2", a2);
  localStorage.setItem("mzai_user_button", t1);
  localStorage.setItem("mzai_user_button_2", t2);
  localStorage.setItem("mzai_user_opacity", op);
  alert("Pengaturan warna berhasil diterapkan.");
}
function muatPengaturanWarnaMZAI() {
  const a1 = localStorage.getItem("mzai_user_accent") || "#e4c786";
  const a2 = localStorage.getItem("mzai_user_accent_2") || "#b18a53";
  const t1 = localStorage.getItem("mzai_user_button") || "#c6a568";
  const t2 = localStorage.getItem("mzai_user_button_2") || "#947044";
  const op = localStorage.getItem("mzai_user_opacity") || "85";
  document.body.style.setProperty("--mzai-user-accent", a1);
  document.body.style.setProperty("--mzai-user-accent-2", a2);
  document.body.style.setProperty("--mzai-user-button", t1);
  document.body.style.setProperty("--mzai-user-button-2", t2);
  document.body.style.setProperty("--mzai-user-opacity", Number(op) / 100);
}
muatPengaturanWarnaMZAI();

function pulihkanWarnaBawaanMZAI() {
  ["mzai_user_accent", "mzai_user_accent_2", "mzai_user_button", "mzai_user_button_2", "mzai_user_opacity"].forEach(k => localStorage.removeItem(k));
  muatPengaturanWarnaMZAI();
  alert("Warna bawaan dipulihkan.");
}

/* --- FUNGSI TIPOGRAFI --- */
const mzaiTipografiTambahanDefault = {
  naskah: { font: "'Amiri', serif", size: 22, line: 1.9, color: "#262118" },
  hasilAI: { font: "'Plus Jakarta Sans', sans-serif", size: 15, line: 1.8, color: "#f5f0e5" }
};
function ubahPratinjauTipografiTambahanMZAI(input) {
  const kartu = input.closest(".mzt-size-card");
  if (!kartu) return;
  const key = kartu.dataset.typo;
  const preview = kartu.querySelector(".mzt-preview");
  kartu.querySelectorAll("[data-prop]").forEach(el => {
    const p = el.dataset.prop;
    if (p === "font") { preview.style.fontFamily = el.value; document.documentElement.style.setProperty(`--mzai-${key}-font`, el.value); }
    if (p === "size") { preview.style.fontSize = el.value + "px"; document.documentElement.style.setProperty(`--mzai-${key}-size`, el.value + "px"); }
    if (p === "line") { preview.style.lineHeight = el.value; document.documentElement.style.setProperty(`--mzai-${key}-line`, el.value); }
    if (p === "color") { preview.style.color = el.value; document.documentElement.style.setProperty(`--mzai-${key}-color`, el.value); }
  });
}
function terapkanTipografiTambahanMZAI() {
  ["naskah", "hasilAI"].forEach(key => {
    const kartu = document.querySelector(`.mzt-size-card[data-typo="${key}"]`);
    if (!kartu) return;
    const data = {};
    kartu.querySelectorAll("[data-prop]").forEach(el => data[el.dataset.prop] = el.value);
    localStorage.setItem("mzai_typo_tambahan_" + key, JSON.stringify(data));
  });
  const st = document.getElementById("statusTipografiTambahanMZAI");
  if (st) st.textContent = "Pengaturan tipografi berhasil disimpan.";
}
function muatTipografiTambahanMZAI() {
  ["naskah", "hasilAI"].forEach(key => {
    let data = { ...mzaiTipografiTambahanDefault[key] };
    try { const s = localStorage.getItem("mzai_typo_tambahan_" + key); if (s) data = { ...data, ...JSON.parse(s) }; } catch (e) {}
    document.documentElement.style.setProperty(`--mzai-${key}-font`, data.font);
    document.documentElement.style.setProperty(`--mzai-${key}-size`, data.size + "px");
    document.documentElement.style.setProperty(`--mzai-${key}-line`, data.line);
    document.documentElement.style.setProperty(`--mzai-${key}-color`, data.color);
  });
}
muatTipografiTambahanMZAI();
function pulihkanTipografiTambahanMZAI() {
  ["naskah", "hasilAI"].forEach(k => localStorage.removeItem("mzai_typo_tambahan_" + k));
  muatTipografiTambahanMZAI();
  const st = document.getElementById("statusTipografiTambahanMZAI");
  if (st) st.textContent = "Tipografi bawaan dipulihkan.";
}

/* --- FUNGSI KONFIGURASI AI & PENDAMPING --- */
const DAFTAR_SLOT5_LABEL_MZAI = {
  cloudflare: "Cloudflare AI",
  deepseek: "DeepSeek",
  mistral: "Mistral AI",
  together: "Together AI",
  fireworks: "Fireworks AI",
  perplexity: "Perplexity AI",
  xai: "xAI (Grok)",
  huggingface: "Hugging Face"
};
const DAFTAR_PROVIDER_MZAI = [
  ["gemini", "Gemini AI"],
  ["openrouter", "OpenRouter"],
  ["cohere", "Cohere"],
  ["groq", "Groq"],
  ["cloudflare", "Cloudflare AI"],
  ["pollinations", "Pollinations AI"]
];
function ubahSlot5ProviderMZAI(val) {
  try { localStorage.setItem("mzai_slot5_provider_v1", val); } catch (e) {}
  perbaruiPilihanProvider();
}
window.ubahSlot5ProviderMZAI = ubahSlot5ProviderMZAI;

function ambilPendampingAI() {
  const awal = { maktabah: "ahmad", ibarah: "dhiya", penelitian: "umar", arsip: "ahmad" };
  try { const s = localStorage.getItem("mzai_pendamping"); return s ? { ...awal, ...JSON.parse(s) } : awal; } catch (e) { return awal; }
}
function buatPilihanAgen(terpilih) {
  return [["ahmad", "Ahmad"], ["rojih", "Rojih"], ["dhiya", "Dhiya'"], ["zain", "Zain"], ["umar", "Umar"], ["ali", "Ali"]]
    .map(a => `<option value="${a[0]}" ${a[0] === terpilih ? "selected" : ""}>${a[1]}</option>`).join("");
}
function ubahPendampingAI(fitur, agen) {
  const p = ambilPendampingAI();
  p[fitur] = agen;
  localStorage.setItem("mzai_pendamping", JSON.stringify(p));
}
function ambilKonfigurasiAI() {
  try { return JSON.parse(localStorage.getItem("mzai_multi_ai") || "{}"); } catch (e) { return {}; }
}
function perbaruiPilihanProvider() {
  const aktif = DAFTAR_PROVIDER_MZAI.filter(p => document.getElementById("provider_" + p[0])?.checked);
  const slot5Val = localStorage.getItem("mzai_slot5_provider_v1") || "cloudflare";
  const opsi = aktif.map(p => {
    const lbl = p[0] === "cloudflare" ? (DAFTAR_SLOT5_LABEL_MZAI[slot5Val] || p[1]) : p[1];
    return `<option value="${p[0]}">${lbl}</option>`;
  }).join("");
  ["modelUtama", "modelMendalam", "modelCepat", "modelCadangan"].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const lama = el.value;
    el.innerHTML = `<option value="">-- Pilih Provider --</option>` + opsi;
    if (aktif.some(p => p[0] === lama)) el.value = lama;
  });
}
function simpanKonfigurasiAI() {
  const cfg = {
    providers: {},
    modelUtama: document.getElementById("modelUtama")?.value || "",
    modelMendalam: document.getElementById("modelMendalam")?.value || "",
    modelCepat: document.getElementById("modelCepat")?.value || "",
    modelCadangan: document.getElementById("modelCadangan")?.value || "",
    style: document.getElementById("aiStyle")?.value || "moderated"
  };
  DAFTAR_PROVIDER_MZAI.forEach(p => {
    cfg.providers[p[0]] = {
      aktif: !!document.getElementById("provider_" + p[0])?.checked,
      model: document.querySelector(`[data-provider-model="${p[0]}"]`)?.value.trim() || ""
    };
  });
  localStorage.setItem("mzai_multi_ai", JSON.stringify(cfg));
  if (typeof simpanDaftarAiHubMZAI === "function") simpanDaftarAiHubMZAI();
  const st = document.getElementById("statusPengaturanAI");
  if (st) st.textContent = "Preferensi AI & 24 Aplikasi AI Hub berhasil disimpan.";
}
function muatKonfigurasiAI() {
  const cfg = ambilKonfigurasiAI();
  DAFTAR_PROVIDER_MZAI.forEach(p => {
    const item = (cfg.providers && cfg.providers[p[0]]) || {};
    const cb = document.getElementById("provider_" + p[0]);
    const inp = document.querySelector(`[data-provider-model="${p[0]}"]`);
    if (cb) { cb.checked = !!item.aktif; cb.addEventListener("change", perbaruiPilihanProvider); }
    if (inp) inp.value = item.model || "";
  });
  perbaruiPilihanProvider();
  ["modelUtama", "modelMendalam", "modelCepat", "modelCadangan"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = cfg[id] || "";
  });
  const styleEl = document.getElementById("aiStyle");
  if (styleEl && cfg.style) styleEl.value = cfg.style;
  if (typeof renderDaftarAiHubConfigMZAI === "function") renderDaftarAiHubConfigMZAI();
}

function simpanIdBgJawaDariInput() {
  const input = document.getElementById("inputBgJawaDriveId");
  if (!input || !input.value.trim()) {
    alert("Masukkan ID File atau Link Google Drive terlebih dahulu.");
    return;
  }
  if (typeof window.setBackgroundJawaDrive === "function") {
    window.setBackgroundJawaDrive(input.value.trim());
    if (typeof terapkanTema === "function") terapkanTema("jawa");
    alert("Background tema Jawa dari Google Drive berhasil diterapkan.");
  }
}

window.bukaPengaturan = bukaPengaturan;
window.buatHtmlPengaturanTampilan = buatHtmlPengaturanTampilan;
window.buatHtmlPengaturanIlmiah = buatHtmlPengaturanIlmiah;
window.pilihSemuaPreferensiKeilmuanMZAI = pilihSemuaPreferensiKeilmuanMZAI;
window.simpanPreferensiKeilmuanMZAI = simpanPreferensiKeilmuanMZAI;
window.muatPreferensiKeilmuanMZAI = muatPreferensiKeilmuanMZAI;
window.terapkanTema = terapkanTema;
window.pilihTemaMZAI = pilihTemaMZAI;
window.muatPilihanTemaMZAI = muatPilihanTemaMZAI;
window.pratinjauBackgroundMZAI = pratinjauBackgroundMZAI;
window.ubahKegelapanBackgroundMZAI = ubahKegelapanBackgroundMZAI;
window.terapkanBackgroundKeHalamanMZAI = terapkanBackgroundKeHalamanMZAI;
window.terapkanBackgroundMZAI = terapkanBackgroundMZAI;
window.muatBackgroundMZAI = muatBackgroundMZAI;
window.resetBackgroundMZAI = resetBackgroundMZAI;
window.ubahTransparansiMZAI = ubahTransparansiMZAI;
window.terapkanWarnaMZAI = terapkanWarnaMZAI;
window.muatPengaturanWarnaMZAI = muatPengaturanWarnaMZAI;
window.pulihkanWarnaBawaanMZAI = pulihkanWarnaBawaanMZAI;
window.ubahPratinjauTipografiTambahanMZAI = ubahPratinjauTipografiTambahanMZAI;
window.terapkanTipografiTambahanMZAI = terapkanTipografiTambahanMZAI;
window.muatTipografiTambahanMZAI = muatTipografiTambahanMZAI;
window.pulihkanTipografiTambahanMZAI = pulihkanTipografiTambahanMZAI;
window.ambilPendampingAI = ambilPendampingAI;
window.buatPilihanAgen = buatPilihanAgen;
window.ubahPendampingAI = ubahPendampingAI;
window.ambilKonfigurasiAI = ambilKonfigurasiAI;
window.perbaruiPilihanProvider = perbaruiPilihanProvider;
window.simpanKonfigurasiAI = simpanKonfigurasiAI;
window.muatKonfigurasiAI = muatKonfigurasiAI;
window.simpanIdBgJawaDariInput = simpanIdBgJawaDariInput;


/* --- FUNGSI PROFIL PENGGUNA & TOKEN KEAMANAN --- */
const DAFTAR_USER_API_KEY_MZAI = [
  ["gemini", "Gemini AI"],
  ["openrouter", "OpenRouter"],
  ["groq", "Groq"],
  ["cohere", "Cohere"],
  ["cloudflare", "Cloudflare AI"],
  ["deepseek", "DeepSeek"],
  ["mistral", "Mistral AI"],
  ["together", "Together AI"],
  ["fireworks", "Fireworks AI"],
  ["perplexity", "Perplexity AI"],
  ["xai", "xAI (Grok)"],
  ["huggingface", "Hugging Face"],
  ["pollinations", "Pollinations AI"]
];

function ambilUserApiKeysMZAI() {
  try { return JSON.parse(localStorage.getItem("mzai_user_api_keys_v1") || "{}"); } catch (e) { return {}; }
}

function buatHtmlProfilPengguna() {
  const opsiMesin = DAFTAR_USER_API_KEY_MZAI.map(([id, label]) =>
    `<option value="${id}">${label}</option>`
  ).join("");

  return `
    <div class="mzai-control">
      <div class="mzai-panel">
        <h3 class="mzai-section-title">01 · IDENTITAS PENGGUNA</h3>
        <p class="mzai-section-desc">Data ini digunakan sebagai label kurator saat verifikasi kamus atau catatan santri.</p>
        <div class="mzai-model-row" style="grid-template-columns:1fr;">
          <div class="mzai-model-field">
            <label for="profilNama">Nama Lengkap / Panggilan</label>
            <input type="text" id="profilNama" placeholder="Contoh: Ahmad Zuhry">
          </div>
          <div class="mzai-model-field">
            <label for="profilLembaga">Pondok Pesantren / Lembaga</label>
            <input type="text" id="profilLembaga" placeholder="Contoh: PP. Maktabah Zuhry">
          </div>
          <div class="mzai-model-field">
            <label for="profilEmail">Email (opsional)</label>
            <input type="email" id="profilEmail" placeholder="nama@domain.com">
          </div>
        </div>
        <div id="statusProfilMZAI" class="mzai-status"></div>
      </div>
      <div class="mzai-panel">
        <h3 class="mzai-section-title">02 · API KEY MESIN AI PRIBADI</h3>
        <p class="mzai-section-desc">Pilih mesin AI lalu masukkan API key pribadi Anda sebagai cadangan jika kuota Santri AI habis. Kunci tersimpan lokal di perangkat Anda.</p>
        <div class="mzai-model-row" style="grid-template-columns:1fr;gap:12px;">
          <div class="mzai-model-field">
            <label for="userApiKeyProvider">Pilih Mesin AI</label>
            <select id="userApiKeyProvider" onchange="gantiPilihanApiKeyProfilMZAI(this.value)">
              ${opsiMesin}
            </select>
          </div>
          <div class="mzai-model-field">
            <label for="userApiKeyInput">API Key</label>
            <input type="password" id="userApiKeyInput" placeholder="Tempel API key mesin AI yang dipilih..." autocomplete="off">
          </div>
        </div>
        <p id="statusApiKeyTersimpanMZAI" class="mzai-section-desc" style="margin:10px 0 0;font-size:11.5px;opacity:0.85;"></p>
      </div>
      <div class="mzai-panel">
        <h3 class="mzai-section-title">03 · AKUN GOOGLE (LOGIN APLIKASI)</h3>
        <p id="statusAkunGoogleMZAI" class="mzai-section-desc">Memeriksa status akun Google...</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button type="button" id="btnAkunGoogleLoginMZAI" class="mzai-btn-primary" onclick="if(window.mzPnLoginGoogleHF)window.mzPnLoginGoogleHF();">🔐 Masuk dengan Google</button>
          <button type="button" id="btnAkunGoogleLogoutMZAI" class="mzai-btn-secondary" style="display:none;" onclick="if(window.mzPnLogoutUser)window.mzPnLogoutUser();">Keluar</button>
        </div>
      </div>
      <div class="mzai-panel">
        <h3 class="mzai-section-title">04 · STATUS KONEKSI WORKER</h3>
        <p class="mzai-section-desc">Aplikasi berjalan dalam mode publik bebas (tanpa perlu mengisi token). Tekan tombol di bawah untuk memeriksa status koneksi server Santri AI.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button type="button" class="mzai-btn-primary" onclick="cekKoneksiWorkerMZAI()">Cek Koneksi Worker</button>
          <span id="statusKoneksiWorkerMZAI" style="font-size:12px;opacity:0.9;"></span>
        </div>
      </div>
      <div class="mzai-panel">
        <h3 class="mzai-section-title">05 · INDEKS PENCARIAN CEPAT (D1 FTS5)</h3>
        <p class="mzai-section-desc">Sinkronkan katalog kitab dari Hugging Face ke database Cloudflare D1 (FTS5) agar pencarian judul dan ibarah jauh lebih cepat. Memerlukan login Google admin untuk sync massal.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px;">
          <button type="button" class="mzai-btn-secondary" onclick="cekStatusD1MZAI()">Cek Status D1</button>
          <button type="button" id="btnSyncD1MZAI" class="mzai-btn-primary" onclick="syncKatalogD1MZAI()">⚡ Sync Kitab</button>
          <button type="button" id="btnSyncArtikelD1MZAI" class="mzai-btn-secondary" onclick="syncModeD1MZAI('artikel')">📄 Sync Artikel</button>
          <button type="button" id="btnSyncArsipD1MZAI" class="mzai-btn-secondary" onclick="syncModeD1MZAI('arsip')">🗂 Sync Arsip</button>
          <span id="statusD1MZAI" style="font-size:12px;opacity:0.9;"></span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <input type="text" id="inputKitabIdD1MZAI" placeholder="ID kitab (opsional, mis. fathul_qorib)" style="flex:1;min-width:180px;padding:7px 10px;border-radius:8px;border:1px solid rgba(255,255,255,0.22);background:rgba(0,0,0,0.2);color:inherit;font-size:12px;">
          <button type="button" class="mzai-btn-secondary" onclick="syncSatuKitabD1MZAI()">Sync Halaman Kitab</button>
        </div>
      </div>
    </div>
  `;
}

function perbaruiRingkasanApiKeyMZAI() {
  const info = document.getElementById("statusApiKeyTersimpanMZAI");
  if (!info) return;
  const keys = ambilUserApiKeysMZAI();
  const aktif = DAFTAR_USER_API_KEY_MZAI.filter(([id]) => keys[id]).map(([, lbl]) => lbl);
  info.textContent = aktif.length
    ? "API key tersimpan: " + aktif.join(", ")
    : "Belum ada API key pribadi yang tersimpan.";
}

function gantiPilihanApiKeyProfilMZAI(providerId) {
  const keys = ambilUserApiKeysMZAI();
  const inp = document.getElementById("userApiKeyInput");
  if (inp) inp.value = keys[providerId] || "";
}

function muatProfilPenggunaMZAI() {
  let p = {};
  try { p = JSON.parse(localStorage.getItem("mzai_profil_pengguna_v1") || "{}"); } catch (e) {}
  const n = document.getElementById("profilNama");
  const l = document.getElementById("profilLembaga");
  const e = document.getElementById("profilEmail");
  if (n) n.value = p.nama || "";
  if (l) l.value = p.lembaga || "";
  if (e) e.value = p.email || "";

  const sel = document.getElementById("userApiKeyProvider");
  const cur = (sel && sel.value) || "gemini";
  gantiPilihanApiKeyProfilMZAI(cur);
  perbaruiRingkasanApiKeyMZAI();
  if (typeof perbaruiStatusAkunGoogleMZAI === "function") perbaruiStatusAkunGoogleMZAI();
}

function perbaruiStatusAkunGoogleMZAI() {
  const st = document.getElementById("statusAkunGoogleMZAI");
  const btnIn = document.getElementById("btnAkunGoogleLoginMZAI");
  const btnOut = document.getElementById("btnAkunGoogleLogoutMZAI");
  const u = (typeof window.mzPnGetUser === "function") ? window.mzPnGetUser() : null;
  if (st) {
    st.textContent = u
      ? ("Masuk sebagai: " + (u.name || "Pengguna") + " (" + u.email + ")")
      : "Belum login. Masuk dengan Google untuk menyumbang & menyinkronkan artikel ke Hugging Face.";
  }
  if (btnIn) btnIn.style.display = u ? "none" : "";
  if (btnOut) btnOut.style.display = u ? "" : "none";
}
window.perbaruiStatusAkunGoogleMZAI = perbaruiStatusAkunGoogleMZAI;

function simpanProfilPenggunaMZAI() {
  const data = {
    nama: (document.getElementById("profilNama")?.value || "").trim(),
    lembaga: (document.getElementById("profilLembaga")?.value || "").trim(),
    email: (document.getElementById("profilEmail")?.value || "").trim(),
    diperbaruiPada: new Date().toISOString()
  };
  const keys = ambilUserApiKeysMZAI();
  const sel = document.getElementById("userApiKeyProvider");
  const inp = document.getElementById("userApiKeyInput");
  if (sel && inp) {
    const val = inp.value.trim();
    if (val) keys[sel.value] = val;
    else delete keys[sel.value];
  }
  try {
    localStorage.setItem("mzai_profil_pengguna_v1", JSON.stringify(data));
    localStorage.setItem("mzai_user_api_keys_v1", JSON.stringify(keys));
    localStorage.removeItem("mz_api_token");
  } catch (err) {}
  perbaruiRingkasanApiKeyMZAI();
  const st = document.getElementById("statusProfilMZAI");
  if (st) st.textContent = "Profil & API key pribadi berhasil disimpan.";
}

async function cekKoneksiWorkerMZAI() {
  const el = document.getElementById("statusKoneksiWorkerMZAI");
  const cfg = window.MZ_CONFIG || {};
  const workerUrl = String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").replace(/\/+$/, "");
  if (el) el.textContent = "Memeriksa...";
  try {
    const r = await fetch(workerUrl + "/api/health");
    const d = await r.json();
    if (!r.ok || !d || !d.ok) {
      if (el) el.textContent = "Gagal: HTTP " + r.status;
      return;
    }
    const warn = [];
    if (!d.hasAppToken) warn.push("APP_TOKEN belum diset (aman jika brankaz-mz tidak mewajibkan)");
    if (!d.hasGoogleClientId) warn.push("GOOGLE_CLIENT_ID belum diset");
    const d1Info = d.hasD1 ? "D1 FTS5 aktif" : "D1 belum di-bind";
    if (el) {
      el.textContent = warn.length
        ? "Worker OK (" + d1Info + ") · Catatan: " + warn.join("; ")
        : "Worker OK (" + d1Info + ") · Semua siap (" + (d.brankas || "aktif") + ")";
    }
  } catch (e) {
    if (el) el.textContent = "Tidak terhubung: " + (e.message || e);
  }
}

window.cekKoneksiWorkerMZAI = cekKoneksiWorkerMZAI;

function getWorkerBaseD1MZAI() {
  const cfg = window.MZ_CONFIG || {};
  return String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").replace(/\/+$/, "");
}

async function cekStatusD1MZAI() {
  const el = document.getElementById("statusD1MZAI");
  if (el) el.textContent = "Memeriksa D1...";
  try {
    const r = await fetch(getWorkerBaseD1MZAI() + "/api/d1/status?t=" + Date.now());
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.ok) {
      if (el) el.textContent = "Gagal: " + (d.error || ("HTTP " + r.status));
      return;
    }
    if (!d.bound) {
      if (el) el.textContent = "Binding DB belum terpasang di Worker.";
      return;
    }
    if (el) el.textContent = "D1 Aktif · " + (d.totalKitab || 0) + " kitab (" + (d.totalHalaman || 0) + " hal.), " + (d.totalArtikel || 0) + " artikel, " + (d.totalArsip || 0) + " arsip.";
  } catch (e) {
    if (el) el.textContent = "Gagal cek D1: " + (e.message || e);
  }
}

async function syncKatalogD1MZAI() {
  const el = document.getElementById("statusD1MZAI");
  const btn = document.getElementById("btnSyncD1MZAI");
  const usr = (typeof window.mzPnGetUser === "function") ? window.mzPnGetUser() : null;
  if (!usr || !usr.token) {
    if (el) el.textContent = "Silakan login Google admin terlebih dahulu.";
    if (typeof window.mzPnLoginGoogleHF === "function") window.mzPnLoginGoogleHF();
    return;
  }
  if (btn) btn.disabled = true;
  try {
    let offset = 0;
    const limit = 200;
    let totalSynced = 0;
    let totalIndex = 0;
    while (true) {
      if (el) el.textContent = "Menyinkronkan katalog (" + offset + (totalIndex ? " / " + totalIndex : "") + ")...";
      const r = await fetch(getWorkerBaseD1MZAI() + "/api/d1/sync-kitab", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + usr.token
        },
        body: JSON.stringify({ mode: "index", offset: offset, limit: limit })
      });
      const d = await r.json().catch(() => ({}));
      if (r.status === 401 && typeof window.mzPnHandleAuth401 === "function") {
        window.mzPnHandleAuth401(d.error || "Sesi Google kedaluwarsa. Login ulang untuk sync D1.");
        if (el) el.textContent = "Sesi login berakhir.";
        return;
      }
      if (!r.ok || !d.ok) {
        if (el) el.textContent = "Gagal sync: " + (d.error || ("HTTP " + r.status));
        return;
      }
      totalSynced += Number(d.synced || 0);
      totalIndex = Number(d.totalIndex || totalSynced);
      if (!d.hasMore) break;
      offset = Number(d.nextOffset || (offset + limit));
    }
    if (el) el.textContent = "Selesai · " + totalSynced + " dari " + totalIndex + " katalog kitab masuk D1.";
    if (typeof mzShowToast === "function") mzShowToast("⚡ Sync D1 selesai: " + totalSynced + " kitab");
  } catch (e) {
    if (el) el.textContent = "Error sync D1: " + (e.message || e);
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function syncSatuKitabD1MZAI() {
  const el = document.getElementById("statusD1MZAI");
  const inp = document.getElementById("inputKitabIdD1MZAI");
  const kitabId = String((inp && inp.value) || "").trim();
  if (!kitabId) {
    if (el) el.textContent = "Masukkan ID kitab terlebih dahulu.";
    if (inp) inp.focus();
    return;
  }
  const usr = (typeof window.mzPnGetUser === "function") ? window.mzPnGetUser() : null;
  if (!usr || !usr.token) {
    if (el) el.textContent = "Silakan login Google terlebih dahulu.";
    if (typeof window.mzPnLoginGoogleHF === "function") window.mzPnLoginGoogleHF();
    return;
  }
  if (el) el.textContent = "Mengindeks halaman kitab " + kitabId + "...";
  try {
    const r = await fetch(getWorkerBaseD1MZAI() + "/api/d1/sync-kitab", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + usr.token
      },
      body: JSON.stringify({ id: kitabId, includePages: true })
    });
    const d = await r.json().catch(() => ({}));
    if (r.status === 401 && typeof window.mzPnHandleAuth401 === "function") {
      window.mzPnHandleAuth401(d.error || "Sesi Google kedaluwarsa.");
      if (el) el.textContent = "Sesi login berakhir.";
      return;
    }
    if (!r.ok || !d.ok) {
      if (el) el.textContent = "Gagal sync kitab: " + (d.error || ("HTTP " + r.status));
      return;
    }
    if (el) el.textContent = "Berhasil · " + d.id + " (" + (d.pagesWritten || 0) + " halaman terindeks ke D1).";
    if (typeof mzShowToast === "function") mzShowToast("⚡ " + d.id + " terindeks (" + (d.pagesWritten || 0) + " hal.)");
  } catch (e) {
    if (el) el.textContent = "Error: " + (e.message || e);
  }
}
window.cekStatusD1MZAI = cekStatusD1MZAI;
async function syncModeD1MZAI(mode) {
  const label = mode === "artikel" ? "artikel" : (mode === "arsip" ? "arsip" : "katalog kitab");
  const apiMode = (mode === "artikel" || mode === "arsip") ? mode : "index";
  const el = document.getElementById("statusD1MZAI");
  const btnId = mode === "artikel" ? "btnSyncArtikelD1MZAI" : (mode === "arsip" ? "btnSyncArsipD1MZAI" : "btnSyncD1MZAI");
  const btn = document.getElementById(btnId);
  const usr = (typeof window.mzPnGetUser === "function") ? window.mzPnGetUser() : null;
  if (!usr || !usr.token) {
    if (el) el.textContent = "Silakan login Google admin terlebih dahulu.";
    if (typeof window.mzPnLoginGoogleHF === "function") window.mzPnLoginGoogleHF();
    return;
  }
  if (btn) btn.disabled = true;
  try {
    let offset = 0;
    const limit = mode === "arsip" ? 50 : 100;
    let totalSynced = 0;
    let totalIndex = 0;
    while (true) {
      if (el) el.textContent = "Menyinkronkan " + label + " (" + offset + (totalIndex ? " / " + totalIndex : "") + ")...";
      const r = await fetch(getWorkerBaseD1MZAI() + "/api/d1/sync-kitab", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + usr.token
        },
        body: JSON.stringify({ mode: apiMode, offset: offset, limit: limit })
      });
      const d = await r.json().catch(() => ({}));
      if (r.status === 401 && typeof window.mzPnHandleAuth401 === "function") {
        window.mzPnHandleAuth401(d.error || "Sesi Google kedaluwarsa. Login ulang untuk sync D1.");
        if (el) el.textContent = "Sesi login berakhir.";
        return;
      }
      if (!r.ok || !d.ok) {
        if (el) el.textContent = "Gagal sync " + label + ": " + (d.error || ("HTTP " + r.status));
        return;
      }
      totalSynced += Number(d.synced || 0);
      totalIndex = Number(d.totalIndex || totalSynced);
      if (!d.hasMore) break;
      offset = Number(d.nextOffset || (offset + limit));
    }
    if (el) el.textContent = "Selesai · " + totalSynced + " dari " + totalIndex + " " + label + " masuk D1.";
    if (typeof mzShowToast === "function") mzShowToast("⚡ Sync " + label + " selesai: " + totalSynced);
  } catch (e) {
    if (el) el.textContent = "Error sync " + label + ": " + (e.message || e);
  } finally {
    if (btn) btn.disabled = false;
  }
}
window.syncModeD1MZAI = syncModeD1MZAI;
window.syncKatalogD1MZAI = syncKatalogD1MZAI;
window.syncSatuKitabD1MZAI = syncSatuKitabD1MZAI;

window.gantiPilihanApiKeyProfilMZAI = gantiPilihanApiKeyProfilMZAI;
window.buatHtmlProfilPengguna = buatHtmlProfilPengguna;
window.muatProfilPenggunaMZAI = muatProfilPenggunaMZAI;
window.simpanProfilPenggunaMZAI = simpanProfilPenggunaMZAI;

/* --- PENGATURAN 24 WEB AI CHAT UNTUK AI HUB --- */
const DEFAULT_AI_HUB_FALLBACK_MZAI = [
  { id: "gemini", name: "Gemini", url: "https://gemini.google.com/app", icon: "✦", active: true, note: "" },
  { id: "chatgpt", name: "ChatGPT", url: "https://chatgpt.com", icon: "◈", active: true, note: "" },
  { id: "claude", name: "Claude", url: "https://claude.ai", icon: "✺", active: true, note: "" },
  { id: "deepseek", name: "DeepSeek", url: "https://chat.deepseek.com", icon: "◆", active: true, note: "" },
  { id: "perplexity", name: "Perplexity", url: "https://www.perplexity.ai", icon: "⌖", active: true, note: "" },
  { id: "grok", name: "Grok", url: "https://grok.com", icon: "⚡", active: true, note: "" },
  { id: "copilot", name: "Copilot", url: "https://copilot.microsoft.com", icon: "◎", active: true, note: "" },
  { id: "metaai", name: "Meta AI", url: "https://www.meta.ai", icon: "◐", active: true, note: "" },
  { id: "qwen", name: "Qwen", url: "https://chat.qwen.ai", icon: "◇", active: true, note: "" },
  { id: "kimi", name: "Kimi", url: "https://kimi.ai", icon: "☽", active: true, note: "" },
  { id: "zai", name: "ChatGLM", url: "https://chat.z.ai", icon: "⬡", active: true, note: "" },
  { id: "mistral", name: "Le Chat", url: "https://chat.mistral.ai", icon: "▲", active: true, note: "" },
  { id: "notebooklm", name: "NotebookLM", url: "https://notebooklm.google.com", icon: "▤", active: true, note: "" },
  { id: "aistudio", name: "AI Studio", url: "https://aistudio.google.com", icon: "⌘", active: true, note: "" },
  { id: "poe", name: "Poe", url: "https://poe.com", icon: "⬢", active: true, note: "" },
  { id: "you", name: "You.com", url: "https://you.com", icon: "◉", active: true, note: "" },
  { id: "pi", name: "Pi AI", url: "https://pi.ai", icon: "π", active: true, note: "" },
  { id: "huggingchat", name: "HuggingChat", url: "https://huggingface.co/chat", icon: "☻", active: true, note: "" },
  { id: "duckai", name: "Duck.ai", url: "https://duck.ai", icon: "◒", active: true, note: "" },
  { id: "groq", name: "Groq Chat", url: "https://groq.com", icon: "»", active: true, note: "" },
  { id: "cohere", name: "Cohere Coral", url: "https://coral.cohere.com", icon: "◌", active: true, note: "" },
  { id: "phind", name: "Phind", url: "https://www.phind.com", icon: "⌕", active: true, note: "" },
  { id: "character", name: "Character.AI", url: "https://character.ai", icon: "☺", active: true, note: "" },
  { id: "venice", name: "Venice AI", url: "https://venice.ai/chat", icon: "❖", active: true, note: "" }
];

function ambilDaftarAiHubMZAI() {
  if (typeof window.pkAiHubLoadApps === "function") return window.pkAiHubLoadApps();
  try {
    const s = JSON.parse(localStorage.getItem("mzai_aihub_apps_v1") || "null");
    if (Array.isArray(s) && s.length > 0) return s;
  } catch (e) {}
  return DEFAULT_AI_HUB_FALLBACK_MZAI.map(x => ({ ...x }));
}

window.__mzAiHubSelectedCfgId = window.__mzAiHubSelectedCfgId || "gemini";

function renderDaftarAiHubConfigMZAI() {
  const wrap = document.getElementById("pkAiHubConfigGrid");
  if (!wrap) return;
  const list = ambilDaftarAiHubMZAI();
  const selId = list.some(a => a.id === window.__mzAiHubSelectedCfgId) ? window.__mzAiHubSelectedCfgId : (list[0]?.id || "gemini");
  window.__mzAiHubSelectedCfgId = selId;
  const cur = list.find(a => a.id === selId) || list[0];
  const loggedList = list.filter(a => a.loggedIn);

  const opts = list.map(a => {
    const mark = a.loggedIn ? "✓ " : "○ ";
    return `<option value="${a.id}" ${a.id === selId ? "selected" : ""}>${mark}${a.icon || "✦"} ${a.name}</option>`;
  }).join("");

  wrap.innerHTML = `
    <div class="pk-aihub-single-row">
      <select id="pkAiHubCfgSelect" class="pk-jrv-select" onchange="pilihAppAiHubConfigMZAI(this.value)">${opts}</select>
      <span class="pk-jrv-auto-badge ${cur.loggedIn ? "is-ok" : ""}">${cur.loggedIn ? "✓ LOGIN" : "AUTO"}</span>
      <button type="button" class="pk-aihub-open-btn" onclick="bukaLinkAiHubDariForm()">Buka &amp; Login ↗</button>
    </div>
    <div class="pk-aihub-single-fields">
      <label class="mzki-option" style="margin:0;">
        <input type="checkbox" id="aihubCfgActive" ${cur.active !== false ? "checked" : ""}>
        <span>Tampilkan di tombol AI Hub</span>
      </label>
      <div class="mzai-model-field">
        <label for="aihubCfgUrl">Link Web AI</label>
        <input type="url" id="aihubCfgUrl" value="${String(cur.url || "").replace(/"/g, "&quot;")}" placeholder="https://...">
      </div>
      <div class="mzai-model-field">
        <label for="aihubCfgNote">Catatan Akun (email/username, opsional)</label>
        <input type="text" id="aihubCfgNote" value="${String(cur.note || "").replace(/"/g, "&quot;")}" placeholder="Contoh: akun@gmail.com">
      </div>
    </div>
    <p class="mzai-section-desc" style="margin:10px 0 0;font-size:11.5px;">
      Tanda login tersimpan: <strong>${loggedList.length}/${list.length} aplikasi</strong>${loggedList.length ? " (" + loggedList.map(a => a.name).join(", ") + ")" : ""}.
    </p>
  `;
}

function simpanDraftAiHubSaatIniMZAI() {
  const list = ambilDaftarAiHubMZAI();
  const cur = list.find(a => a.id === window.__mzAiHubSelectedCfgId);
  if (!cur) return list;
  const activeEl = document.getElementById("aihubCfgActive");
  const urlEl = document.getElementById("aihubCfgUrl");
  const noteEl = document.getElementById("aihubCfgNote");
  if (activeEl) cur.active = !!activeEl.checked;
  if (urlEl) cur.url = urlEl.value.trim();
  if (noteEl) cur.note = noteEl.value.trim();
  return list;
}

function pilihAppAiHubConfigMZAI(id) {
  const list = simpanDraftAiHubSaatIniMZAI();
  if (typeof window.pkAiHubSaveApps === "function") window.pkAiHubSaveApps(list);
  else try { localStorage.setItem("mzai_aihub_apps_v1", JSON.stringify(list)); } catch (e) {}
  window.__mzAiHubSelectedCfgId = id;
  renderDaftarAiHubConfigMZAI();
}

function toggleLoginAppAiHubConfigMZAI() {
  const list = simpanDraftAiHubSaatIniMZAI();
  const cur = list.find(a => a.id === window.__mzAiHubSelectedCfgId);
  if (!cur) return;
  cur.loggedIn = !cur.loggedIn;
  if (typeof window.pkAiHubSaveApps === "function") window.pkAiHubSaveApps(list);
  else try { localStorage.setItem("mzai_aihub_apps_v1", JSON.stringify(list)); } catch (e) {}
  renderDaftarAiHubConfigMZAI();
}

function bukaLinkAiHubDariForm() {
  const url = (document.getElementById("aihubCfgUrl")?.value || "").trim();
  const id = window.__mzAiHubSelectedCfgId || "gemini";
  if (!url) return;
  if (typeof window.pkAiHubLaunchApp === "function") {
    window.pkAiHubLaunchApp(id, url);
  } else if (typeof window.pkAiHubOpen === "function") {
    window.pkAiHubOpen(url, id);
  }
}

function simpanDaftarAiHubMZAI() {
  const list = simpanDraftAiHubSaatIniMZAI();
  if (typeof window.pkAiHubSaveApps === "function") window.pkAiHubSaveApps(list);
  else try { localStorage.setItem("mzai_aihub_apps_v1", JSON.stringify(list)); } catch (e) {}
  renderDaftarAiHubConfigMZAI();
}

function resetDaftarAiHubMZAI() {
  const defs = typeof window.pkAiHubDefaultApps === "function"
    ? window.pkAiHubDefaultApps()
    : DEFAULT_AI_HUB_FALLBACK_MZAI.map(x => ({ ...x, loggedIn: false }));
  if (typeof window.pkAiHubSaveApps === "function") window.pkAiHubSaveApps(defs);
  else try { localStorage.setItem("mzai_aihub_apps_v1", JSON.stringify(defs)); } catch (e) {}
  window.__mzAiHubSelectedCfgId = "gemini";
  renderDaftarAiHubConfigMZAI();
  const st = document.getElementById("statusPengaturanAI");
  if (st) st.textContent = "Daftar 24 Web AI Chat dikembalikan ke bawaan.";
}

window.pilihAppAiHubConfigMZAI = pilihAppAiHubConfigMZAI;
window.toggleLoginAppAiHubConfigMZAI = toggleLoginAppAiHubConfigMZAI;
window.renderDaftarAiHubConfigMZAI = renderDaftarAiHubConfigMZAI;
window.bukaLinkAiHubDariForm = bukaLinkAiHubDariForm;
window.simpanDaftarAiHubMZAI = simpanDaftarAiHubMZAI;
window.resetDaftarAiHubMZAI = resetDaftarAiHubMZAI;
