/* =====================================================================
   SANTRI AI — ASISTEN AI & FLOATING BROWSER HUB (v33)
   Terintegrasi penuh dengan API native Jarvis Launcher v4.0:
   - window.AndroidLauncher.getAiLoginStatus() / triggerAiLoginSync()
   - window.AndroidLauncher.showEmbeddedAiForKey(key, url, l, t, w, h, vw, vh)
   - window.AndroidLauncher.hideEmbeddedAi() / reloadEmbeddedAi() / embeddedAiGoBack()
   - window.AndroidLauncher.openOwnBrowser(url) / openInAppBrowser(url)
   Mode PWA/Web (tanpa APK): menggunakan iframe in-app (Google Search igu=1)
   di dalam kolom browser mengambang tinggi vertikal.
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
  let googleUrl = "https://www.google.com/webhp?igu=1";
  let isFull = false;
  let ddOpen = false;

  function hasNativeEmbedded() {
    return !!(window.AndroidLauncher && typeof window.AndroidLauncher.showEmbeddedAiForKey === "function");
  }

  function hideNativeEmbedded() {
    try {
      if (window.AndroidLauncher && typeof window.AndroidLauncher.hideEmbeddedAi === "function") {
        window.AndroidLauncher.hideEmbeddedAi();
      }
    } catch (e) {}
  }

  function cloneDefaults() {
    return DEFAULT_AI_APPS.map(item => ({ ...item }));
  }

  function syncNativeLoginStatus(list) {
    try {
      if (window.AndroidLauncher && typeof window.AndroidLauncher.getAiLoginStatus === "function") {
        const raw = window.AndroidLauncher.getAiLoginStatus();
        const statusMap = typeof raw === "string" ? JSON.parse(raw || "{}") : (raw || {});
        if (statusMap && typeof statusMap === "object") {
          list.forEach(app => {
            if (statusMap[app.id] === true) app.loggedIn = true;
          });
        }
      }
    } catch (e) {}
    return list;
  }

  function loadAiHubApps() {
    let list;
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_APPS) || "null");
      if (Array.isArray(saved) && saved.length > 0) {
        list = saved.map((s, idx) => ({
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
    if (!list) list = cloneDefaults();
    return syncNativeLoginStatus(list);
  }

  function saveAiHubApps(list) {
    try { localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(list)); } catch (e) {}
    renderHubContent();
  }

  function autoMarkLoggedIn(id) {
    if (!id) return;
    const list = loadAiHubApps();
    const target = list.find(a => a.id === id);
    if (target && !target.loggedIn) {
      target.loggedIn = true;
      try { localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(list)); } catch (e) {}
      if (typeof window.renderDaftarAiHubConfigMZAI === "function") {
        window.renderDaftarAiHubConfigMZAI();
      }
    }
  }

  function getActiveEngines() {
    const slot5Map = {
      cloudflare: "Cloudflare AI", deepseek: "DeepSeek", mistral: "Mistral AI",
      together: "Together AI", fireworks: "Fireworks AI", perplexity: "Perplexity AI",
      xai: "xAI (Grok)", huggingface: "Hugging Face"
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

  function openInAppBrowser(url, aiKey) {
    if (!url) return;
    if (aiKey) autoMarkLoggedIn(aiKey);
    try {
      if (window.AndroidLauncher) {
        if (typeof window.AndroidLauncher.openOwnBrowser === "function") {
          window.AndroidLauncher.openOwnBrowser(url);
          return;
        }
        if (typeof window.AndroidLauncher.openInAppBrowser === "function") {
          window.AndroidLauncher.openInAppBrowser(url);
          return;
        }
      }
    } catch (e) {}
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function syncNativeRect(key, url) {
    const bodyEl = document.getElementById("pkJrvBody");
    const panel = document.getElementById("pkAiHubPanel");
    if (!bodyEl || !panel || panel.hidden || !hasNativeEmbedded()) return;
    const r = bodyEl.getBoundingClientRect();
    if (r.width < 20 || r.height < 20) return;
    try {
      window.AndroidLauncher.showEmbeddedAiForKey(
        String(key || "google"),
        String(url || ""),
        r.left, r.top, r.width, r.height,
        window.innerWidth || 1024,
        window.innerHeight || 768
      );
    } catch (e) {}
  }

  function buildCustomDropdown(triggerIcon, triggerLabel, badgeText, badgeOk, items, onPickFn) {
    const menuItems = items.map(it => {
      const activeCls = it.selected ? "is-selected" : "";
      const mark = it.loggedIn ? `<span class="pk-dd-ok">✓</span>` : `<span class="pk-dd-dot">•</span>`;
      return `<button type="button" class="pk-dd-item ${activeCls}" onclick="${onPickFn}('${it.id}')">
        <span class="pk-dd-item-left">${mark}<span class="pk-dd-ico">${it.icon}</span><span>${it.label}</span></span>
        ${it.loggedIn ? `<span class="pk-dd-tag">Login</span>` : ""}
      </button>`;
    }).join("");
    return `
      <div class="pk-dd-wrap">
        <button type="button" class="pk-dd-trigger" onclick="pkAiHubToggleDropdown()">
          <span class="pk-dd-trig-left">
            ${badgeOk ? `<span class="pk-dd-ok">✓</span>` : ""}
            <span class="pk-dd-ico">${triggerIcon}</span>
            <span class="pk-dd-trig-lbl">${triggerLabel}</span>
          </span>
          <span class="pk-dd-chev">${ddOpen ? "▲" : "▾"}</span>
        </button>
        <div class="pk-dd-menu" ${ddOpen ? "" : "hidden"}>${menuItems}</div>
      </div>
      ${badgeText ? `<span class="pk-jrv-auto-badge ${badgeOk ? "is-ok" : ""}">${badgeText}</span>` : ""}
    `;
  }

  function renderHubContent() {
    document.querySelectorAll(".pk-jrv-tab").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-jrv-tab") === hubMode);
    });

    const selectWrap = document.getElementById("pkJrvSelectWrap");
    const shell = document.getElementById("pkJrvShell");
    if (!selectWrap || !shell) return;

    const apps = loadAiHubApps().filter(a => a.active !== false);
    const currentApp = apps.find(a => a.id === selectedAppId) || apps[0] || DEFAULT_AI_APPS[0];
    if (currentApp) selectedAppId = currentApp.id;

    if (hubMode === "google") {
      ddOpen = false;
      selectWrap.innerHTML = `
        <input type="text" id="pkJrvGoogleInput" class="pk-jrv-input" placeholder="Cari di Google atau tempel URL..." onkeydown="if(event.key==='Enter'){pkAiHubGoogleGo();}">
        <button type="button" class="pk-jrv-go-btn" onclick="pkAiHubGoogleGo()">GO</button>
      `;
      const nativeActive = hasNativeEmbedded();
      shell.innerHTML = `
        <div class="pk-jrv-toolbar">
          <span class="pk-jrv-badge">🌐 GOOGLE BROWSER</span>
          <div class="pk-jrv-tools">
            <button type="button" class="pk-jrv-tool" title="Kembali" onclick="pkAiHubNav('back')">&lt;</button>
            <button type="button" class="pk-jrv-tool" title="Muat Ulang" onclick="pkAiHubNav('reload')">⟳</button>
            <button type="button" class="pk-jrv-tool pk-jrv-tool-txt" onclick="pkAiHubToggleFull()">${isFull ? "KECIL" : "SPLIT"}</button>
            <button type="button" class="pk-jrv-tool pk-jrv-tool-txt" onclick="pkAiHubOpen('${googleUrl}', '')">TAB BARU ↗</button>
          </div>
        </div>
        <div class="pk-jrv-body" id="pkJrvBody">
          ${nativeActive
            ? `<div class="pk-jrv-placeholder"><p>Memuat Browser Mengambang Jarvis...</p></div>`
            : `<iframe id="pkJrvFrame" class="pk-jrv-frame" src="${googleUrl}" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerpolicy="no-referrer-when-downgrade" title="Google Browser"></iframe>`
          }
        </div>
      `;
      if (nativeActive) setTimeout(() => syncNativeRect("google", googleUrl), 40);
      return;
    }

    if (hubMode === "app") {
      const ddItems = apps.map(a => ({
        id: a.id, icon: a.icon || "✦", label: a.name, loggedIn: !!a.loggedIn, selected: a.id === selectedAppId
      }));
      const badgeTxt = currentApp.loggedIn ? "✓ LOGIN" : "AUTO";
      selectWrap.innerHTML = buildCustomDropdown(
        currentApp.icon || "✦",
        currentApp.name,
        badgeTxt,
        !!currentApp.loggedIn,
        ddItems,
        "pkAiHubPickApp"
      );

      const nativeActive = hasNativeEmbedded();
      shell.innerHTML = `
        <div class="pk-jrv-toolbar">
          <span class="pk-jrv-badge">${currentApp.icon || "✦"} ${currentApp.name.toUpperCase()}</span>
          <div class="pk-jrv-tools">
            <button type="button" class="pk-jrv-tool" title="Kembali" onclick="pkAiHubNav('back')">&lt;</button>
            <button type="button" class="pk-jrv-tool" title="Muat Ulang" onclick="pkAiHubNav('reload')">⟳</button>
            <button type="button" class="pk-jrv-tool pk-jrv-tool-txt" onclick="pkAiHubToggleFull()">${isFull ? "KECIL" : "SPLIT"}</button>
            <button type="button" class="pk-jrv-tool pk-jrv-tool-txt" onclick="pkAiHubOpen('${currentApp.url}', '${currentApp.id}')">LOGIN ↗</button>
          </div>
        </div>
        <div class="pk-jrv-body" id="pkJrvBody">
          ${nativeActive
            ? `<div class="pk-jrv-placeholder"><p>Membuka <b>${currentApp.name}</b> di Browser Mengambang Jarvis...</p></div>`
            : `<div class="pk-jrv-iframe-wrap">
                 <iframe id="pkJrvFrame" class="pk-jrv-frame" src="${currentApp.url}" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" title="${currentApp.name}"></iframe>
                 <div class="pk-jrv-overlay-bar">
                   <span>Mode web/PWA membatasi embed situs AI (X-Frame-Options). Untuk chat langsung di dalam kotak seperti Jarvis, bungkus Santri AI ke <b>APK Android</b> dengan <code>MainActivity.java</code> Jarvis.</span>
                   <button type="button" onclick="pkAiHubOpen('${currentApp.url}', '${currentApp.id}')">Buka &amp; Login ↗</button>
                 </div>
               </div>`
          }
        </div>
      `;
      if (nativeActive) {
        autoMarkLoggedIn(currentApp.id);
        if (ddOpen) hideNativeEmbedded();
        else setTimeout(() => syncNativeRect(currentApp.id, currentApp.url), 40);
      }
      return;
    }

    // hubMode === "engine"
    hideNativeEmbedded();
    const engines = getActiveEngines();
    let userKeys = {};
    try { userKeys = JSON.parse(localStorage.getItem("mzai_user_api_keys_v1") || "{}"); } catch (e) {}
    const curEng = engines.find(e => e.id === selectedEngineId) || engines[0];
    const hasKey = !!userKeys[curEng.id];
    const engItems = engines.map(e => ({
      id: e.id, icon: "⚡", label: e.label, loggedIn: !!userKeys[e.id], selected: e.id === curEng.id
    }));
    selectWrap.innerHTML = buildCustomDropdown(
      "⚡", curEng.label, hasKey ? "KEY OK" : "DEFAULT", hasKey, engItems, "pkAiHubPickEngine"
    );
    shell.innerHTML = `
      <div class="pk-jrv-toolbar">
        <span class="pk-jrv-badge">⚡ ${curEng.label.toUpperCase()}</span>
        <div class="pk-jrv-tools">
          <button type="button" class="pk-jrv-tool pk-jrv-tool-txt" onclick="pkAiHubToggle(false);openPage('pengaturan');setTimeout(()=>bukaPengaturan('ai'),60);">ATUR ⚙</button>
        </div>
      </div>
      <div class="pk-jrv-body" id="pkJrvBody">
        <div class="pk-jrv-placeholder">
          <strong>Mesin AI Terhubung</strong>
          <p>${hasKey
            ? "Menggunakan <b>API Key pribadi</b> dari tab Profil sebagai cadangan kuota."
            : "Menggunakan kuota bawaan Santri AI. Tambahkan API Key pribadi di <b>Pengaturan → Profil</b> bila kuota habis."}</p>
          <div class="pk-jrv-quick">
            <button type="button" class="pk-jrv-primary" onclick="pkAiHubToggle(false);openPage('bahtsul');">Bahtsul Masail</button>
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
    fab.title = "Asisten AI & Browser Mengambang";
    fab.innerHTML = "✦ <span>AI Hub</span>";
    fab.onclick = () => togglePanel();

    const panel = document.createElement("div");
    panel.id = "pkAiHubPanel";
    panel.className = "pk-aihub-panel pk-jrv-panel";
    panel.hidden = true;
    panel.innerHTML = `
      <div class="pk-jrv-head">
        <strong>ASISTEN AI <small style="font-size:9px;font-weight:700;opacity:0.8;letter-spacing:0.04em;">${hasNativeEmbedded() ? "· APK NATIVE" : "· WEB/PWA"}</small></strong>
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
    ddOpen = false;
    if (show) {
      try { window.AndroidLauncher?.triggerAiLoginSync?.(); } catch (e) {}
      renderHubContent();
    } else {
      hideNativeEmbedded();
    }
  }

  window.pkAiHubDefaultApps = cloneDefaults;
  window.pkAiHubLoadApps = loadAiHubApps;
  window.pkAiHubSaveApps = saveAiHubApps;
  window.pkAiHubRefresh = renderHubContent;
  window.pkAiHubToggle = togglePanel;
  window.pkAiHubOpen = openInAppBrowser;
  window.pkAiHubLaunchApp = function (id, url) {
    if (id) selectedAppId = id;
    if (url) {
      const list = loadAiHubApps();
      const target = list.find(a => a.id === selectedAppId);
      if (target) {
        target.url = url;
        try { localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(list)); } catch (e) {}
      }
    }
    hubMode = "app";
    ddOpen = false;
    const panel = document.getElementById("pkAiHubPanel");
    if (panel) panel.hidden = false;
    try { window.AndroidLauncher?.triggerAiLoginSync?.(); } catch (e) {}
    renderHubContent();
  };
  window.pkAiHubSetMode = function (mode) {
    hubMode = mode;
    ddOpen = false;
    renderHubContent();
  };
  window.pkAiHubToggleDropdown = function () {
    ddOpen = !ddOpen;
    if (ddOpen) hideNativeEmbedded();
    renderHubContent();
  };
  window.pkAiHubPickApp = function (id) {
    selectedAppId = id;
    ddOpen = false;
    renderHubContent();
  };
  window.pkAiHubPickEngine = function (id) {
    selectedEngineId = id;
    ddOpen = false;
    renderHubContent();
  };
  window.pkAiHubToggleFull = function () {
    isFull = !isFull;
    const panel = document.getElementById("pkAiHubPanel");
    const btn = document.getElementById("pkJrvFullBtn");
    if (panel) panel.classList.toggle("is-full", isFull);
    if (btn) btn.textContent = isFull ? "⤡ KECIL" : "⤢ FULL";
    if (hasNativeEmbedded() && hubMode !== "engine") {
      const apps = loadAiHubApps();
      const cur = apps.find(a => a.id === selectedAppId);
      setTimeout(() => syncNativeRect(hubMode === "google" ? "google" : selectedAppId, hubMode === "google" ? googleUrl : (cur?.url || "")), 60);
    }
  };
  window.pkAiHubNav = function (action) {
    try {
      if (window.AndroidLauncher) {
        if (action === "back" && typeof window.AndroidLauncher.embeddedAiGoBack === "function") {
          window.AndroidLauncher.embeddedAiGoBack();
          return;
        }
        if (action === "reload" && typeof window.AndroidLauncher.reloadEmbeddedAi === "function") {
          window.AndroidLauncher.reloadEmbeddedAi();
          return;
        }
      }
    } catch (e) {}
    const fr = document.getElementById("pkJrvFrame");
    if (fr && action === "reload") fr.src = fr.src;
  };
  window.pkAiHubGoogleGo = function () {
    const inp = document.getElementById("pkJrvGoogleInput");
    const q = inp ? inp.value.trim() : "";
    if (!q) {
      googleUrl = "https://www.google.com/webhp?igu=1";
    } else if (/^https?:\/\//i.test(q)) {
      googleUrl = q;
    } else {
      googleUrl = "https://www.google.com/search?igu=1&q=" + encodeURIComponent(q);
    }
    const fr = document.getElementById("pkJrvFrame");
    if (fr) fr.src = googleUrl;
    else if (hasNativeEmbedded()) syncNativeRect("google", googleUrl);
    else openInAppBrowser(googleUrl, "");
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
