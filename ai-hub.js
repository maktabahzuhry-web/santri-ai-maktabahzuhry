/* =====================================================================
   SANTRI AI — JARVIS AI WEB & GOOGLE BROWSER HUB (ai-hub.js)
   Diadopsi dari Jarvis Launcher APK:
   - Jika berjalan di dalam APK Jarvis (window.AndroidLauncher tersedia),
     tautan dibuka lewat browser mengambang native.
   - Jika berjalan sebagai PWA/web biasa, membuka panel melayang AI Hub
     dengan pencarian Google, peluncur aplikasi AI web, & salin prompt.
   ===================================================================== */
(function () {
  "use strict";

  const AI_APPS = [
    { name: "Gemini",     url: "https://gemini.google.com/app",    icon: "✦" },
    { name: "ChatGPT",    url: "https://chatgpt.com",              icon: "◈" },
    { name: "Claude",     url: "https://claude.ai",                icon: "✺" },
    { name: "NotebookLM", url: "https://notebooklm.google.com",    icon: "▤" },
    { name: "Grok",       url: "https://grok.com",                 icon: "⚡" },
    { name: "Copilot",    url: "https://copilot.microsoft.com",    icon: "◎" },
    { name: "Poe",        url: "https://poe.com",                  icon: "⬢" },
    { name: "AI Studio",  url: "https://aistudio.google.com",      icon: "⌘" }
  ];

  function openExternal(url) {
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

  function renderLinks() {
    const grid = document.getElementById("pkAiHubGrid");
    if (!grid) return;
    const custom = loadCustomLinks();
    const all = AI_APPS.concat(custom.map((c, idx) => ({ name: c.name, url: c.url, icon: "↗", idx })));
    grid.innerHTML = all.map(app => {
      const del = typeof app.idx === "number"
        ? `<span class="pk-aihub-del" title="Hapus" onclick="event.stopPropagation();pkAiHubRemoveCustom(${app.idx})">×</span>`
        : "";
      return `<button type="button" class="pk-aihub-item" onclick="pkAiHubOpen('${app.url.replace(/'/g, "\\'")}')">
        <span class="pk-aihub-ico">${app.icon}</span>
        <span class="pk-aihub-lbl">${app.name}</span>${del}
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
          <small>${window.AndroidLauncher ? "Terhubung ke Browser Native Jarvis" : "Mode Web/PWA · Terhubung ke Aplikasi AI"}</small>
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
