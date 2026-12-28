/* =====================================================================
   SANTRI AI — ASISTEN AI HUB (adopsi Jarvis Launcher v4.0)
   - Header: ASISTEN AI + tombol ⤢ FULL
   - 3 Tab sejajar: GOOGLE | APLIKASI AI | MESIN AI
   - Tab Aplikasi AI: 1 dropdown pilihan (dengan tanda ✓ jika sudah login)
     + tombol ✓ LOGIN / LOGIN? + mini toolbar (<, ⟳, SPLIT, TAB BARU ↗)
   - Terhubung otomatis ke window.AndroidLauncher bila berjalan di APK Jarvis.
   ===================================================================== */
(function () {
  "use strict";

  const DEFAULT_AI_APPS = [
    { id: "gemini",      name: "Gemini App",   url: "https://gemini.google.com/app", icon: "✦", active: true, loggedIn: false, note: "" },
    { id: "chatgpt",     name: "ChatGPT",      url: "https://chatgpt.com",           icon: "◈", active: true, loggedIn: false, note: "" },
    { id: "claude",      name: "Claude",       url: "https://claude.ai",             icon: "✺", active: true, loggedIn: false, note: "" },
    { id: "deepseek",    name: "DeepSeek",     url: "https://chat.deepseek.com",     icon: "◆", active: true, loggedIn: false, note: "" },
    { id: "perplexity",  name: "Perplexity",   url: "https://www.perplexity.ai",     icon: "⌖", active: true, loggedIn: false, note: "" },
    { id: "grok",        name: "Grok",         url: "https://grok.com",              icon: "⚡", active: true, loggedIn: false, note: "" },
    { id: "copilot",     name: "Copilot",      url: "https://copilot.microsoft.com", icon: "◎", active: true, loggedIn: false, note: "" },
    { id: "metaai",      name: "Meta AI",      url: "https://www.meta.ai",           icon: "◐", active: true, loggedIn: false, note: "" },
    { id: "qwen",        name: "Qwen",         url: "https://chat.qwen.ai",          icon: "◇", active: true, loggedIn: false, note: "" },
    { id: "kimi",        name: "Kimi",         url: "https://kimi.ai",               icon: "☽", active: true, loggedIn: false, note: "" },
    { id: "zai",         name: "ChatGLM",      url: "https://chat.z.ai",             icon: "⬡", active: true, loggedIn: false, note: "" },
    { id: "mistral",     name: "Le Chat",      url: "https://chat.mistral.ai",       icon: "▲", active: true, loggedIn: false, note: "" },
    { id: "notebooklm",  name: "NotebookLM",   url: "https://notebooklm.google.com", icon: "▤", active: true, loggedIn: false, note: "" },
    { id: "aistudio",    name: "AI Studio",    url: "https://aistudio.google.com",   icon: "⌘", active: true, loggedIn: false, note: "" },
    { id: "poe",         name: "Poe",          url: "https://poe.com",               icon: "⬢", active: true, loggedIn: false, note: "" },
    { id: "you",         name: "You.com",      url: "https://you.com",               icon: "◉", active: true, loggedIn: false, note: "" },
    { id: "pi",          name: "Pi AI",        url: "https://pi.ai",                 icon: "π", active: true, loggedIn: false, note: "" },
    { id: "huggingchat", name: "HuggingChat",  url: "https://huggingface.co/chat",   icon: "☻", active: true, loggedIn: false, note: "" },
    { id: "duckai",      name: "Duck.ai",      url: "https://duck.ai",               icon: "◒", active: true, loggedIn: false, note: "" },
    { id: "groq",        name: "Groq Chat",    url: "https://groq.com",              icon: "»", active: true, loggedIn: false, note: "" },
    { id: "cohere",      name: "Cohere Coral", url: "https://coral.cohere.com",      icon: "◌", active: true, loggedIn: false, note: "" },
    { id: "phind",       name: "Phind",        url: "https://www.phind.com",         icon: "⌕", active: true, loggedIn: false, note: "" },
    { id: "character",   name: "Character.AI", url: "https://character.ai",          icon: "☺", active: true, loggedIn: false, note: "" },
    { id: "venice",      name: "Venice AI",    url: "https://venice.ai/chat",        icon: "❖", active: true, loggedIn: false, note: "" }
  ];

  const STORAGE_KEY_APPS = "mzai_aihub_apps_v1";
  let hubMode = "app"; // "google" | "app" | "engine"
  let selectedAppId = "gemini";
  let selectedEngineId = "gemini";
  let isFull = false;

  function cloneDefaults() {
    return DEFAULT_AI_APPS.map(item => ({ ...item }));
  }

  function loadAiHubApps() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_APPS) || "null");
      if (Array.isArray(saved) && saved.length > 0) {
        return saved.map((s, idx) => ({
          id: s.id || ("ai_" + idx),
          name: String(s.name || ("AI " + (idx + 1))),
          url: String(s.url || ""),
          icon: String(s.icon || "✦"),
          active: s.active !== false,
          loggedIn: !!s.loggedIn,
          note: String(s.note || "")
        }));
      }
    } catch (e) {}
    return cloneDefaults();
  }

  function saveAiHubApps(list) {
    try { localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(list)); } catch (e) {}
    renderHubContent();
  }

  function getActiveEngines() {
    const slot5Map = {
      cloudflare: "Cloudflare AI",
      deepseek: "DeepSeek",
      mistral: "Mistral AI",
      together: "Together AI",
      fireworks: "Fireworks AI",
      perplexity: "Perplexity AI",
      xai: "xAI (Grok)",
      huggingface: "Hugging Face"
    };
    let slot5 = "cloudflare";
    try { slot5 = localStorage.getItem("mzai_slot5_provider_v1") || "cloudflare"; } catch (e) {}
    return [
      { id: "gemini",       label: "Gemini AI" },
      { id: "openrouter",   label: "OpenRouter" },
      { id: "cohere",       label: "Cohere" },
      { id: "groq",         label: "Groq" },
      { id: "cloudflare",   label: slot5Map[slot5] || "Cloudflare AI" },
      { id: "pollinations", label: "Pollinations AI" }
    ];
  }

  function openExternal(url) {
    if (!url) return;
    try {
      if (window.AndroidLauncher) {
        if (typeof window.AndroidLauncher.openFloatingBrowser === "function") {
          window.AndroidLauncher.openFloatingBrowser(url);
          return;
        }
        if (typeof window.AndroidLauncher.openUrl === "function") {
          window.AndroidLauncher.openUrl(url);
          return;
        }
      }
    } catch (e) {}
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function renderHubContent() {
    const tabs = document.querySelectorAll(".pk-jrv-tab");
    tabs.forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-jrv-tab") === hubMode);
    });

    const selectWrap = document.getElementById("pkJrvSelectWrap");
    const shell = document.getElementById("pkJrvShell");
    if (!selectWrap || !shell) return;

    const apps = loadAiHubApps().filter(a => a.active !== false);
    const currentApp = apps.find(a => a.id === selectedAppId) || apps[0] || DEFAULT_AI_APPS[0];
    if (currentApp) selectedAppId = currentApp.id;

    if (hubMode === "google") {
      selectWrap.innerHTML = `
        <input type="text" id="pkJrvGoogleInput" class="pk-jrv-select" placeholder="Cari Google atau tempel URL...">
        <button type="button" class="pk-jrv-login-btn" onclick="pkAiHubGoogleGo()">GO</button>
      `;
      shell.innerHTML = `
        <div class="pk-jrv-toolbar">
          <span class="pk-jrv-badge">🌐 GOOGLE</span>
          <div class="pk-jrv-tools">
            <button type="button" class="pk-jrv-tool" title="Kembali" onclick="pkAiHubOpen('https://www.google.com')">&lt;</button>
            <button type="button" class="pk-jrv-tool" title="Muat Ulang" onclick="pkAiHubGoogleGo()">⟳</button>
            <button type="button" class="pk-jrv-tool pk-jrv-tool-txt" onclick="pkAiHubToggleFull()">SPLIT</button>
            <button type="button" class="pk-jrv-tool pk-jrv-tool-txt" onclick="pkAiHubOpen('https://www.google.com')">TAB BARU ↗</button>
          </div>
        </div>
        <div class="pk-jrv-body">
          <div class="pk-jrv-placeholder">
            <strong>Browser Google</strong>
            <p>${window.AndroidLauncher ? "Terhubung langsung ke WebView Browser Native Jarvis." : "Ketik kata kunci pencarian atau URL di kolom atas lalu tekan <b>GO</b> untuk membuka di tab baru."}</p>
            <div class="pk-jrv-quick">
              <button type="button" onclick="pkAiHubOpen('https://www.google.com')">Google</button>
              <button type="button" onclick="pkAiHubOpen('https://scholar.google.com')">Scholar</button>
              <button type="button" onclick="pkAiHubOpen('https://translate.google.com')">Translate</button>
              <button type="button" onclick="pkAiHubOpen('https://www.youtube.com')">YouTube</button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (hubMode === "app") {
      const opts = apps.map(a => {
        const mark = a.loggedIn ? "✓ " : "○ ";
        return `<option value="${a.id}" ${a.id === selectedAppId ? "selected" : ""}>${mark}${a.icon} ${a.name}</option>`;
      }).join("");
      const loginCls = currentApp.loggedIn ? "pk-jrv-login-btn is-logged" : "pk-jrv-login-btn";
      const loginTxt = currentApp.loggedIn ? "✓ LOGIN" : "LOGIN?";
      selectWrap.innerHTML = `
        <select id="pkJrvAppSelect" class="pk-jrv-select" onchange="pkAiHubPickApp(this.value)">${opts}</select>
        <button type="button" class="${loginCls}" title="Tandai status login tersimpan" onclick="pkAiHubToggleAppLogin('${currentApp.id}')">${loginTxt}</button>
      `;
      shell.innerHTML = `
        <div class="pk-jrv-toolbar">
          <span class="pk-jrv-badge">${currentApp.icon} ${currentApp.name.toUpperCase()}</span>
          <div class="pk-jrv-tools">
            <button type="button" class="pk-jrv-tool" title="Kembali" onclick="pkAiHubOpen('${currentApp.url}')">&lt;</button>
            <button type="button" class="pk-jrv-tool" title="Muat Ulang" onclick="pkAiHubOpen('${currentApp.url}')">⟳</button>
            <button type="button" class="pk-jrv-tool pk-jrv-tool-txt" onclick="pkAiHubToggleFull()">SPLIT</button>
            <button type="button" class="pk-jrv-tool pk-jrv-tool-txt" onclick="pkAiHubOpen('${currentApp.url}')">TAB BARU ↗</button>
          </div>
        </div>
        <div class="pk-jrv-body">
          <div class="pk-jrv-placeholder">
            <strong>${currentApp.name}</strong>
            <p>${currentApp.loggedIn
              ? "Status: <b>✓ Sudah Login</b>" + (currentApp.note ? " (" + currentApp.note + ")" : "")
              : "Status: <b>○ Belum ditandai login</b>. Buka tautan untuk masuk; sesi tersimpan otomatis di browser/WebView Jarvis."}</p>
            <div class="pk-jrv-quick">
              <button type="button" class="pk-jrv-primary" onclick="pkAiHubOpen('${currentApp.url}')">Buka ${currentApp.name} ↗</button>
              <button type="button" onclick="pkAiHubToggleAppLogin('${currentApp.id}')">${currentApp.loggedIn ? "Ubah Belum Login" : "Tandai Sudah Login"}</button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    // hubMode === "engine"
    const engines = getActiveEngines();
    const engOpts = engines.map(e =>
      `<option value="${e.id}" ${e.id === selectedEngineId ? "selected" : ""}>⚡ ${e.label}</option>`
    ).join("");
    let userKeys = {};
    try { userKeys = JSON.parse(localStorage.getItem("mzai_user_api_keys_v1") || "{}"); } catch (e) {}
    const hasKey = !!userKeys[selectedEngineId];
    selectWrap.innerHTML = `
      <select id="pkJrvEngineSelect" class="pk-jrv-select" onchange="pkAiHubPickEngine(this.value)">${engOpts}</select>
      <span class="pk-jrv-login-btn ${hasKey ? "is-logged" : ""}">${hasKey ? "KEY OK" : "DEFAULT"}</span>
    `;
    shell.innerHTML = `
      <div class="pk-jrv-toolbar">
        <span class="pk-jrv-badge">⚡ ${engines.find(e => e.id === selectedEngineId)?.label.toUpperCase() || "MESIN AI"}</span>
        <div class="pk-jrv-tools">
          <button type="button" class="pk-jrv-tool pk-jrv-tool-txt" onclick="openPage('pengaturan');setTimeout(()=>bukaPengaturan('ai'),60);">ATUR ⚙</button>
        </div>
      </div>
      <div class="pk-jrv-body">
        <div class="pk-jrv-placeholder">
          <strong>Mesin AI Terhubung</strong>
          <p>${hasKey
            ? "Menggunakan <b>API Key pribadi</b> yang tersimpan di tab Profil sebagai cadangan kuota."
            : "Menggunakan kuota bawaan Santri AI. Anda bisa menambahkan API Key pribadi di <b>Pengaturan → Profil</b>."}</p>
          <div class="pk-jrv-quick">
            <button type="button" class="pk-jrv-primary" onclick="pkAiHubToggle(false);openPage('bahtsul');">Buka Bahtsul Masail</button>
            <button type="button" onclick="pkAiHubToggle(false);openPage('penelitian');">Asisten Riset</button>
          </div>
        </div>
      </div>
    `;
  }

  function mount() {
    if (document.getElementById("pkAiHubFab")) return;

    const fab = document.createElement("button");
    fab.type = "button";
    fab.id = "pkAiHubFab";
    fab.className = "pk-aihub-fab";
    fab.title = "Asisten AI (Google / Aplikasi AI / Mesin AI)";
    fab.innerHTML = "✦ <span>AI Hub</span>";
    fab.onclick = () => togglePanel();

    const panel = document.createElement("div");
    panel.id = "pkAiHubPanel";
    panel.className = "pk-aihub-panel pk-jrv-panel";
    panel.hidden = true;
    panel.innerHTML = `
      <div class="pk-jrv-head">
        <strong>ASISTEN AI</strong>
        <div class="pk-jrv-head-actions">
          <button type="button" class="pk-jrv-full-btn" id="pkJrvFullBtn" onclick="pkAiHubToggleFull()">⤢ FULL</button>
          <button type="button" class="pk-aihub-close" onclick="pkAiHubToggle(false)">×</button>
        </div>
      </div>
      <div class="pk-jrv-tabs">
        <button type="button" class="pk-jrv-tab" data-jrv-tab="google" onclick="pkAiHubSetMode('google')">GOOGLE</button>
        <button type="button" class="pk-jrv-tab active" data-jrv-tab="app" onclick="pkAiHubSetMode('app')">APLIKASI AI</button>
        <button type="button" class="pk-jrv-tab" data-jrv-tab="engine" onclick="pkAiHubSetMode('engine')">MESIN AI</button>
      </div>
      <div id="pkJrvSelectWrap" class="pk-jrv-select-wrap"></div>
      <div id="pkJrvShell" class="pk-jrv-shell"></div>
    `;

    document.body.appendChild(fab);
    document.body.appendChild(panel);
    renderHubContent();
  }

  function togglePanel(force) {
    const panel = document.getElementById("pkAiHubPanel");
    if (!panel) return;
    const show = typeof force === "boolean" ? force : panel.hidden;
    panel.hidden = !show;
    if (show) renderHubContent();
  }

  window.pkAiHubDefaultApps = cloneDefaults;
  window.pkAiHubLoadApps = loadAiHubApps;
  window.pkAiHubSaveApps = saveAiHubApps;
  window.pkAiHubRefresh = renderHubContent;
  window.pkAiHubToggle = togglePanel;
  window.pkAiHubOpen = openExternal;
  window.pkAiHubSetMode = function (mode) {
    hubMode = mode;
    renderHubContent();
  };
  window.pkAiHubPickApp = function (id) {
    selectedAppId = id;
    renderHubContent();
  };
  window.pkAiHubPickEngine = function (id) {
    selectedEngineId = id;
    renderHubContent();
  };
  window.pkAiHubToggleFull = function () {
    isFull = !isFull;
    const panel = document.getElementById("pkAiHubPanel");
    const btn = document.getElementById("pkJrvFullBtn");
    if (panel) panel.classList.toggle("is-full", isFull);
    if (btn) btn.textContent = isFull ? "⤡ KECIL" : "⤢ FULL";
  };
  window.pkAiHubToggleAppLogin = function (id) {
    const list = loadAiHubApps();
    const target = list.find(a => a.id === id);
    if (!target) return;
    target.loggedIn = !target.loggedIn;
    saveAiHubApps(list);
    if (typeof window.renderDaftarAiHubConfigMZAI === "function") {
      window.renderDaftarAiHubConfigMZAI();
    }
  };
  window.pkAiHubGoogleGo = function () {
    const inp = document.getElementById("pkJrvGoogleInput");
    const q = inp ? inp.value.trim() : "";
    if (!q) { openExternal("https://www.google.com"); return; }
    if (/^https?:\/\//i.test(q)) { openExternal(q); return; }
    try { navigator.clipboard && navigator.clipboard.writeText(q); } catch (e) {}
    openExternal("https://www.google.com/search?q=" + encodeURIComponent(q));
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
