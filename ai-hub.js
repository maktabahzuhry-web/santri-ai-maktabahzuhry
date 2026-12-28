/* =====================================================================
   SANTRI AI — JARVIS AI WEB & GOOGLE BROWSER HUB (ai-hub.js)
   - Menyediakan 24 Web AI Chat bawaan yang dapat diatur di:
     Pengaturan → Mesin AI → 05 · Pengaturan Aplikasi AI Hub.
   - Jika berjalan di dalam APK Jarvis (window.AndroidLauncher tersedia),
     tautan dibuka melalui browser mengambang native (sesi login tersimpan di WebView).
   - Jika berjalan sebagai PWA/web biasa, tautan dibuka di tab baru
     (sesi login tersimpan otomatis oleh browser pengguna).
   ===================================================================== */
(function () {
  "use strict";

  const DEFAULT_AI_APPS = [
    { id: "gemini",      name: "Gemini",       url: "https://gemini.google.com/app", icon: "✦", active: true, note: "" },
    { id: "chatgpt",     name: "ChatGPT",      url: "https://chatgpt.com",           icon: "◈", active: true, note: "" },
    { id: "claude",      name: "Claude",       url: "https://claude.ai",             icon: "✺", active: true, note: "" },
    { id: "deepseek",    name: "DeepSeek",     url: "https://chat.deepseek.com",     icon: "◆", active: true, note: "" },
    { id: "perplexity",  name: "Perplexity",   url: "https://www.perplexity.ai",     icon: "⌖", active: true, note: "" },
    { id: "grok",        name: "Grok",         url: "https://grok.com",              icon: "⚡", active: true, note: "" },
    { id: "copilot",     name: "Copilot",      url: "https://copilot.microsoft.com", icon: "◎", active: true, note: "" },
    { id: "metaai",      name: "Meta AI",      url: "https://www.meta.ai",           icon: "◐", active: true, note: "" },
    { id: "qwen",        name: "Qwen",         url: "https://chat.qwen.ai",          icon: "◇", active: true, note: "" },
    { id: "kimi",        name: "Kimi",         url: "https://kimi.ai",               icon: "☽", active: true, note: "" },
    { id: "zai",         name: "ChatGLM",      url: "https://chat.z.ai",             icon: "⬡", active: true, note: "" },
    { id: "mistral",     name: "Le Chat",      url: "https://chat.mistral.ai",       icon: "▲", active: true, note: "" },
    { id: "notebooklm",  name: "NotebookLM",   url: "https://notebooklm.google.com", icon: "▤", active: true, note: "" },
    { id: "aistudio",    name: "AI Studio",    url: "https://aistudio.google.com",   icon: "⌘", active: true, note: "" },
    { id: "poe",         name: "Poe",          url: "https://poe.com",               icon: "⬢", active: true, note: "" },
    { id: "you",         name: "You.com",      url: "https://you.com",               icon: "◉", active: true, note: "" },
    { id: "pi",          name: "Pi AI",        url: "https://pi.ai",                 icon: "π", active: true, note: "" },
    { id: "huggingchat", name: "HuggingChat",  url: "https://huggingface.co/chat",   icon: "☻", active: true, note: "" },
    { id: "duckai",      name: "Duck.ai",      url: "https://duck.ai",               icon: "◒", active: true, note: "" },
    { id: "groq",        name: "Groq Chat",    url: "https://groq.com",              icon: "»", active: true, note: "" },
    { id: "cohere",      name: "Cohere Coral", url: "https://coral.cohere.com",      icon: "◌", active: true, note: "" },
    { id: "phind",       name: "Phind",        url: "https://www.phind.com",         icon: "⌕", active: true, note: "" },
    { id: "character",   name: "Character.AI", url: "https://character.ai",          icon: "☺", active: true, note: "" },
    { id: "venice",      name: "Venice AI",    url: "https://venice.ai/chat",        icon: "❖", active: true, note: "" }
  ];

  const STORAGE_KEY_APPS = "mzai_aihub_apps_v1";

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
          note: String(s.note || "")
        }));
      }
    } catch (e) {}
    return cloneDefaults();
  }

  function saveAiHubApps(list) {
    try {
      localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(list));
    } catch (e) {}
    renderLinks();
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

  function loadCustomLinks() {
    try {
      const list = JSON.parse(localStorage.getItem("mzai_aihub_custom_v1") || "[]");
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function saveCustomLinks(list) {
    try {
      localStorage.setItem("mzai_aihub_custom_v1", JSON.stringify(list));
    } catch (e) {}
  }

  function escapeAttr(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "\\'").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function renderLinks() {
    const grid = document.getElementById("pkAiHubGrid");
    if (!grid) return;
    const configured = loadAiHubApps().filter(a => a.active && a.url);
    const custom = loadCustomLinks().map((c, idx) => ({ name: c.name, url: c.url, icon: "↗", idx, note: "" }));
    const all = configured.concat(custom);
    grid.innerHTML = all.map(app => {
      const del = typeof app.idx === "number"
        ? `<span class="pk-aihub-del" title="Hapus" onclick="event.stopPropagation();pkAiHubRemoveCustom(${app.idx})">×</span>`
        : "";
      const tip = app.note ? `${app.name} (${app.note})` : app.name;
      return `<button type="button" class="pk-aihub-item" title="${escapeAttr(tip)}" onclick="pkAiHubOpen('${escapeAttr(app.url)}')">
        <span class="pk-aihub-ico">${app.icon || "✦"}</span>
        <span class="pk-aihub-lbl">${String(app.name || "").replace(/</g, "&lt;")}</span>${del}
      </button>`;
    }).join("");
  }

  function mount() {
    if (document.getElementById("pkAiHubFab")) return;

    const fab = document.createElement("button");
    fab.type = "button";
    fab.id = "pkAiHubFab";
    fab.className = "pk-aihub-fab";
    fab.title = "Asisten AI Web & Browser Google";
    fab.innerHTML = "✦ <span>AI Hub</span>";
    fab.onclick = togglePanel;

    const panel = document.createElement("div");
    panel.id = "pkAiHubPanel";
    panel.className = "pk-aihub-panel";
    panel.hidden = true;
    panel.innerHTML = `
      <div class="pk-aihub-head">
        <div>
          <strong>✦ Asisten AI Web &amp; Browser</strong>
          <small>${window.AndroidLauncher ? "Terhubung ke Browser Native Jarvis" : "Mode Web/PWA · Sesi login tersimpan di browser"}</small>
        </div>
        <button type="button" class="pk-aihub-close" onclick="pkAiHubToggle(false)">×</button>
      </div>
      <form class="pk-aihub-search" onsubmit="return pkAiHubSearch(event)">
        <input type="text" id="pkAiHubQuery" placeholder="Cari di Google atau siapkan prompt AI...">
        <button type="submit">Cari</button>
      </form>
      <div class="pk-aihub-grid" id="pkAiHubGrid"></div>
      <div class="pk-aihub-add">
        <input type="text" id="pkAiHubCustomName" placeholder="Nama tautan">
        <input type="url" id="pkAiHubCustomUrl" placeholder="https://...">
        <button type="button" onclick="pkAiHubAddCustom()">+</button>
      </div>
    `;

    document.body.appendChild(fab);
    document.body.appendChild(panel);
    renderLinks();
  }

  function togglePanel(force) {
    const panel = document.getElementById("pkAiHubPanel");
    if (!panel) return;
    const show = typeof force === "boolean" ? force : panel.hidden;
    panel.hidden = !show;
  }

  window.pkAiHubDefaultApps = cloneDefaults;
  window.pkAiHubLoadApps = loadAiHubApps;
  window.pkAiHubSaveApps = saveAiHubApps;
  window.pkAiHubRefresh = renderLinks;
  window.pkAiHubToggle = togglePanel;
  window.pkAiHubOpen = openExternal;
  window.pkAiHubSearch = function (ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    const inp = document.getElementById("pkAiHubQuery");
    const q = inp ? inp.value.trim() : "";
    if (!q) {
      openExternal("https://www.google.com");
      return false;
    }
    try { navigator.clipboard && navigator.clipboard.writeText(q); } catch (e) {}
    openExternal("https://www.google.com/search?q=" + encodeURIComponent(q));
    return false;
  };
  window.pkAiHubAddCustom = function () {
    const nameEl = document.getElementById("pkAiHubCustomName");
    const urlEl = document.getElementById("pkAiHubCustomUrl");
    const name = (nameEl?.value || "").trim();
    const url = (urlEl?.value || "").trim();
    if (!name || !/^https?:\/\//i.test(url)) return;
    const list = loadCustomLinks();
    list.push({ name, url });
    saveCustomLinks(list);
    if (nameEl) nameEl.value = "";
    if (urlEl) urlEl.value = "";
    renderLinks();
  };
  window.pkAiHubRemoveCustom = function (idx) {
    const list = loadCustomLinks();
    list.splice(idx, 1);
    saveCustomLinks(list);
    renderLinks();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
