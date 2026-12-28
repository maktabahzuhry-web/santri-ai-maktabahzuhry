/* =====================================================================
   SANTRI AI — ASISTEN AI & FLOATING BROWSER HUB (v37)
   - Header bersih: ASISTEN AI (tanpa label APK NATIVE / WEB/PWA)
   - Mode FULL: Split kanan layar penuh (25% lebar tablet, min 310px)
   - Tab GOOGLE: Login penuh di APK (https://www.google.com + accounts.google.com)
   - Tab APLIKASI AI: 24 Web AI Chat + WebView native Jarvis + deteksi login otomatis
   - Tab MESIN AI: Chat lengkap persisten (tidak hilang saat ditutup) dengan
     Edit / Salin / Hapus pesan, Hapus Chat manual, Upload File, Voice Input (🎙),
     & TTS Baca Balasan (🔊), terhubung langsung ke API Key pribadi di tab Profil.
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
  const STORAGE_KEY_CHATS = "mzai_aihub_chats_v1";

  let hubMode = "app"; // "google" | "app" | "engine"
  let selectedAppId = "gemini";
  let selectedEngineId = "gemini";
  let googleUrl = (function(){ try { return localStorage.getItem("mzai_aihub_google_url") || ""; } catch(e){ return ""; } })();
  let isFull = false;
  let ddOpen = false;
  const lastNativeUrlByMode = {};
  let editingMsgId = null;
  let pendingAttachment = null; // { name, type, textContent }
  let activeRecognition = null;
  let isSending = false;

  function hasNativeEmbedded() {
    return !!(window.AndroidLauncher && typeof window.AndroidLauncher.showEmbeddedAiForKey === "function");
  }

  function defaultGoogleHome() {
    return hasNativeEmbedded() ? "https://www.google.com" : "https://www.google.com/webhp?igu=1";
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
          list.forEach(app => { if (statusMap[app.id] === true) app.loggedIn = true; });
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
      if (typeof window.renderDaftarAiHubConfigMZAI === "function") window.renderDaftarAiHubConfigMZAI();
    }
  }

  function loadChats() {
    try {
      const arr = JSON.parse(localStorage.getItem(STORAGE_KEY_CHATS) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveChats(list) {
    try { localStorage.setItem(STORAGE_KEY_CHATS, JSON.stringify(list)); } catch (e) {}
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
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
      { id: "gemini",       label: "Gemini AI",     keyId: "gemini" },
      { id: "openrouter",   label: "OpenRouter",    keyId: "openrouter" },
      { id: "cohere",       label: "Cohere",        keyId: "cohere" },
      { id: "groq",         label: "Groq",          keyId: "groq" },
      { id: "cloudflare",   label: slot5Map[slot5] || "Cloudflare AI", keyId: slot5 },
      { id: "pollinations", label: "Pollinations AI", keyId: "pollinations" }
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

  let lastNativeKey = "google";
  let lastNativeUrl = "";
  let syncRafId = 0;

  function syncNativeRect(key, url) {
    if (key) lastNativeKey = String(key);
    if (typeof url === "string" && url) lastNativeUrl = url;
    const bodyEl = document.getElementById("pkJrvBody");
    const panel = document.getElementById("pkAiHubPanel");
    if (!bodyEl || !panel || panel.hidden || !hasNativeEmbedded() || ddOpen) return;
    if (hubMode !== "google" && hubMode !== "app") return;
    const r = bodyEl.getBoundingClientRect();
    if (r.width < 20 || r.height < 20) {
      setTimeout(function() {
        const b2 = document.getElementById("pkJrvBody");
        if (b2 && !panel.hidden && (hubMode === "google" || hubMode === "app")) {
          const r2 = b2.getBoundingClientRect();
          if (r2.width >= 20 && r2.height >= 20) {
            try {
              window.AndroidLauncher.showEmbeddedAiForKey(
                String(key || lastNativeKey || "google"),
                String(url || lastNativeUrl || ""),
                r2.left, r2.top, r2.width, r2.height,
                window.innerWidth || 1024,
                window.innerHeight || 768
              );
            } catch (e) {}
          }
        }
      }, 180);
      return;
    }
    try {
      window.AndroidLauncher.showEmbeddedAiForKey(
        String(key || lastNativeKey || "google"),
        String(url || lastNativeUrl || ""),
        r.left, r.top, r.width, r.height,
        window.innerWidth || 1024,
        window.innerHeight || 768
      );
    } catch (e) {}
  }

  function scheduleNativeSync() {
    if (syncRafId) return;
    syncRafId = requestAnimationFrame(function() {
      syncRafId = 0;
      syncNativeRect(lastNativeKey, lastNativeUrl);
    });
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

  function renderChatMessagesHtml() {
    const msgs = loadChats();
    if (!msgs.length) {
      return `<div class="pk-chat-empty">
        <strong>Obrolan Mesin AI</strong>
        <p>Tulis pertanyaan, ibarah, atau lampirkan file &amp; suara. Riwayat obrolan tersimpan otomatis hingga Anda hapus manual.</p>
      </div>`;
    }
    return msgs.map(m => {
      const isUser = m.role === "user";
      const fileTag = m.fileName ? `<div class="pk-chat-file">📎 ${escapeHtml(m.fileName)}</div>` : "";
      return `<div class="pk-chat-msg ${isUser ? "is-user" : "is-ai"}" data-msg-id="${escapeHtml(m.id)}">
        <div class="pk-chat-meta">
          <span>${isUser ? "Anda" : escapeHtml(m.engine || "AI")}</span>
          <div class="pk-chat-acts">
            <button type="button" title="Salin" onclick="pkAiChatCopy('${m.id}')">Salin</button>
            ${!isUser ? `<button type="button" title="Dengarkan" onclick="pkAiChatSpeak('${m.id}')">🔊</button>` : ""}
            <button type="button" title="Edit" onclick="pkAiChatEdit('${m.id}')">Edit</button>
            <button type="button" title="Hapus" onclick="pkAiChatDelete('${m.id}')">Hapus</button>
          </div>
        </div>
        ${fileTag}
        <div class="pk-chat-text">${(!isUser && typeof window.mzCleanRenderAiOutput === "function") ? window.mzCleanRenderAiOutput(m.text) : escapeHtml(m.text).replace(/\n/g, "<br>")}</div>
      </div>`;
    }).join("");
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
    if (!googleUrl) googleUrl = defaultGoogleHome();

    if (hubMode === "google") {
      ddOpen = false;
      selectWrap.innerHTML = `
        <input type="text" id="pkJrvGoogleInput" class="pk-jrv-input" placeholder="Cari di Google atau tempel URL..." onkeydown="if(event.key==='Enter'){pkAiHubGoogleGo();}">
        <button type="button" class="pk-jrv-go-btn" onclick="pkAiHubGoogleGo()">GO</button>
      `;
      const nativeActive = hasNativeEmbedded();
      shell.innerHTML = `
        <div class="pk-jrv-toolbar">
          <span class="pk-jrv-badge">🌐 GOOGLE</span>
          <div class="pk-jrv-tools">
            <button type="button" class="pk-jrv-tool" title="Kembali" onclick="pkAiHubNav('back')">&lt;</button>
            <button type="button" class="pk-jrv-tool" title="Muat Ulang" onclick="pkAiHubNav('reload')">⟳</button>
            <button type="button" class="pk-jrv-tool pk-jrv-tool-txt" onclick="pkAiHubGoogleLogin()">LOGIN</button>
            <button type="button" class="pk-jrv-tool pk-jrv-tool-txt" onclick="pkAiHubToggleFull()">${isFull ? "KECIL" : "FULL"}</button>
          </div>
        </div>
        <div class="pk-jrv-body" id="pkJrvBody">
          ${nativeActive
            ? `<div class="pk-jrv-placeholder"><p>Memuat Browser Google...</p></div>`
            : `<iframe id="pkJrvFrame" class="pk-jrv-frame" src="${googleUrl}" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerpolicy="no-referrer-when-downgrade" title="Google Browser"></iframe>`
          }
        </div>
      `;
      if (nativeActive) { lastNativeUrlByMode.google = googleUrl; setTimeout(() => syncNativeRect("google", googleUrl), 40); }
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
            <button type="button" class="pk-jrv-tool pk-jrv-tool-txt" onclick="pkAiHubToggleFull()">${isFull ? "KECIL" : "FULL"}</button>
            <button type="button" class="pk-jrv-tool pk-jrv-tool-txt" onclick="pkAiHubOpen('${currentApp.url}', '${currentApp.id}')">TAB ↗</button>
          </div>
        </div>
        <div class="pk-jrv-body" id="pkJrvBody">
          ${nativeActive
            ? `<div class="pk-jrv-placeholder"><p>Membuka <b>${currentApp.name}</b>...</p></div>`
            : `<div class="pk-jrv-iframe-wrap">
                 <iframe id="pkJrvFrame" class="pk-jrv-frame" src="${currentApp.url}" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" title="${currentApp.name}"></iframe>
                 <div class="pk-jrv-overlay-bar">
                   <span>Di web biasa situs AI dibatasi; gunakan <b>APK Santri AI</b> untuk chat langsung di kotak ini.</span>
                   <button type="button" onclick="pkAiHubOpen('${currentApp.url}', '${currentApp.id}')">Buka ↗</button>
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

    // hubMode === "engine" — Full Persistent Chat UI
    hideNativeEmbedded();
    const engines = getActiveEngines();
    let userKeys = {};
    try { userKeys = JSON.parse(localStorage.getItem("mzai_user_api_keys_v1") || "{}"); } catch (e) {}
    const curEng = engines.find(e => e.id === selectedEngineId) || engines[0];
    const hasKey = !!(userKeys[curEng.keyId] || userKeys[curEng.id]);
    const engItems = engines.map(e => ({
      id: e.id, icon: "⚡", label: e.label, loggedIn: !!(userKeys[e.keyId] || userKeys[e.id]), selected: e.id === curEng.id
    }));
    selectWrap.innerHTML = buildCustomDropdown(
      "⚡", curEng.label, hasKey ? "KEY OK" : "DEFAULT", hasKey, engItems, "pkAiHubPickEngine"
    );

    const attachBar = pendingAttachment
      ? `<div class="pk-chat-attach-pill">📎 ${escapeHtml(pendingAttachment.name)} <button type="button" onclick="pkAiChatClearAttach()">×</button></div>`
      : "";
    const editBar = editingMsgId
      ? `<div class="pk-chat-attach-pill">✎ Sedang mengedit pesan <button type="button" onclick="pkAiChatCancelEdit()">Batal</button></div>`
      : "";

    shell.innerHTML = `
      <div class="pk-jrv-toolbar">
        <span class="pk-jrv-badge">⚡ ${curEng.label.toUpperCase()}</span>
        <div class="pk-jrv-tools">
          <button type="button" class="pk-jrv-tool pk-jrv-tool-txt" title="Hapus semua obrolan" onclick="pkAiChatClearAll()">HAPUS</button>
          <button type="button" class="pk-jrv-tool pk-jrv-tool-txt" onclick="pkAiHubToggle(false);openPage('pengaturan');setTimeout(()=>bukaPengaturan('ai'),60);">ATUR ⚙</button>
        </div>
      </div>
      <div class="pk-chat-list" id="pkChatList">${renderChatMessagesHtml()}</div>
      ${attachBar}${editBar}
      <div class="pk-chat-composer">
        <input type="file" id="pkChatFileInput" style="display:none;" onchange="pkAiChatOnFile(this)">
        <button type="button" class="pk-chat-icon-btn" title="Lampiran file" onclick="document.getElementById('pkChatFileInput').click()">📎</button>
        <button type="button" class="pk-chat-icon-btn ${activeRecognition ? "is-live" : ""}" id="pkChatMicBtn" title="Audio Chat / Dikte Suara" onclick="pkAiChatToggleVoice()">🎙</button>
        <textarea id="pkChatInput" rows="1" placeholder="Tulis pesan / ibarah..." onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();pkAiChatSend();}"></textarea>
        <button type="button" class="pk-chat-send-btn" id="pkChatSendBtn" onclick="pkAiChatSend()">${isSending ? "…" : (editingMsgId ? "Simpan" : "Kirim")}</button>
      </div>
    `;
    const listEl = document.getElementById("pkChatList");
    if (listEl) listEl.scrollTop = listEl.scrollHeight;
  }

  async function callEngineApi(engineObj, promptText) {
    let userKeys = {};
    try { userKeys = JSON.parse(localStorage.getItem("mzai_user_api_keys_v1") || "{}"); } catch (e) {}
    const apiKey = userKeys[engineObj.keyId] || userKeys[engineObj.id] || "";
    if (!apiKey) {
      // Fallback otomatis ke Cloudflare Worker (mz-brankas) memakai format payload resmi diskusiLanjutanIlmiah
      try {
        const cfg = window.MZ_CONFIG || {};
        const workerBase = cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev";
        const mzToken = (localStorage.getItem("mz_api_token") || cfg.API_TOKEN || "").trim();
        const recent = [];
        try {
          const allChats = loadChats();
          let lastQ = "";
          for (let i = Math.max(0, allChats.length - 8); i < allChats.length; i++) {
            const m = allChats[i];
            if (m.role === "user") lastQ = m.text || "";
            else if (m.role === "assistant" && lastQ) {
              recent.push({ pertanyaan: lastQ, jawaban: m.text || "" });
              lastQ = "";
            }
          }
        } catch (e) {}
        const activeEng = (typeof window.mzGetActiveEngine === "function")
          ? window.mzGetActiveEngine()
          : (engineObj.keyId || engineObj.id || "gemini");
        const directPrompt = "ATURAN: Jawab langsung ke inti (to the point), singkat, padat, tanpa basa-basi, tanpa simbol # atau *. Gunakan tabel jika membandingkan poin.\n\n" + promptText;
        const payloadObj = {
          action: "diskusiLanjutanIlmiah",
          args: [{
            pertanyaanAwal: directPrompt,
            jawabanAwal: "",
            referensi: [],
            riwayat: recent,
            pertanyaanDiskusi: directPrompt,
            aiConfig: { style: "ringkas", modelUtama: activeEng }
          }]
        };
        if (mzToken) payloadObj.token = mzToken;
        const wRes = await fetch(workerBase, {
          method: "POST",
          redirect: "follow",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payloadObj)
        });
        const wRaw = await wRes.text();
        let wData = null;
        try { wData = JSON.parse(wRaw); } catch (e) {}
        if (!wRes.ok) {
          return "Worker mz-brankas HTTP " + wRes.status + (wData?.error ? (": " + wData.error) : "");
        }
        if (wData && wData.ok === false && wData.error) {
          return "Worker mz-brankas: " + wData.error;
        }
        const resObj = (wData && "result" in wData) ? wData.result : wData;
        const jawaban = resObj && (typeof resObj === "string" ? resObj : (resObj.jawaban || resObj.hasil || resObj.response || resObj.text || resObj.pesan));
        if (jawaban && String(jawaban).trim()) {
          const cleanJwb = String(jawaban).trim();
          if (/^gagal mendapatkan respons ai\.?$/i.test(cleanJwb)) {
            return cleanJwb + "\n\nKoneksi ke Worker utama sudah berhasil, tetapi Worker belum mendapat balasan dari provider AI (cek log/secret API key di brankaz-mz atau nama model di Worker santri-ai-maktabahzuhry). Alternatif cepat: isi API Key pribadi di Pengaturan → Profil.";
          }
          return cleanJwb;
        }
        if (wData && wData.error) return "Worker mz-brankas: " + wData.error;
      } catch (wErr) {
        return "Gagal terhubung ke Cloudflare Worker (mz-brankas): " + (wErr?.message || wErr) + ". Anda juga bisa mengisi API Key pribadi di Pengaturan → Profil.";
      }
      return "Cloudflare Worker (mz-brankas) tidak mengembalikan jawaban. Pastikan Worker aktif & secret brankas terpasang, atau isi API Key pribadi di Pengaturan → Profil.";
    }
    try {
      if (engineObj.keyId === "gemini" || engineObj.id === "gemini") {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: promptText }] }] })
        });
        const data = await res.json();
        return data?.candidates?.[0]?.content?.parts?.[0]?.text || data?.error?.message || "Tidak ada respons dari Gemini.";
      }
      if (engineObj.keyId === "groq" || engineObj.id === "groq") {
        const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": "Bearer " + apiKey },
          body: JSON.stringify({ model: "llama-3.3-70b-versatile", messages: [{ role: "user", content: promptText }] })
        });
        const data = await res.json();
        return data?.choices?.[0]?.message?.content || data?.error?.message || "Tidak ada respons dari Groq.";
      }
      if (engineObj.keyId === "openrouter" || engineObj.id === "openrouter") {
        const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": "Bearer " + apiKey },
          body: JSON.stringify({ model: "google/gemini-2.0-flash-001", messages: [{ role: "user", content: promptText }] })
        });
        const data = await res.json();
        return data?.choices?.[0]?.message?.content || data?.error?.message || "Tidak ada respons dari OpenRouter.";
      }
      if (engineObj.keyId === "deepseek") {
        const res = await fetch("https://api.deepseek.com/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": "Bearer " + apiKey },
          body: JSON.stringify({ model: "deepseek-chat", messages: [{ role: "user", content: promptText }] })
        });
        const data = await res.json();
        return data?.choices?.[0]?.message?.content || data?.error?.message || "Tidak ada respons dari DeepSeek.";
      }
      return "Pesan tersimpan. Untuk provider " + engineObj.label + ", silakan gunakan tab APLIKASI AI atau pilih Gemini / Groq / OpenRouter / DeepSeek di tab Profil.";
    } catch (err) {
      return "Gagal terhubung ke " + engineObj.label + ": " + (err?.message || err);
    }
  }

  function mount() {
    if (document.getElementById("pkAiHubFab")) return;

    const fab = document.createElement("button");
    fab.type = "button";
    fab.id = "pkAiHubFab";
    fab.className = "pk-aihub-fab";
    fab.title = "Asisten AI";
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
    (function makeAiHubDraggable(el) {
      const head = el.querySelector(".pk-jrv-head");
      if (!head) return;
      let dragging = false, startX = 0, startY = 0, origLeft = 0, origTop = 0;
      head.style.cursor = "grab";
      head.style.touchAction = "none";
      head.addEventListener("pointerdown", function(e) {
        if (isFull || e.target.closest("button")) return;
        const rect = el.getBoundingClientRect();
        dragging = true;
        startX = e.clientX;
        startY = e.clientY;
        origLeft = rect.left;
        origTop = rect.top;
        el.style.right = "auto";
        el.style.bottom = "auto";
        el.style.left = origLeft + "px";
        el.style.top = origTop + "px";
        head.style.cursor = "grabbing";
        try { head.setPointerCapture(e.pointerId); } catch (_) {}
      });
      head.addEventListener("pointermove", function(e) {
        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const maxL = Math.max(0, window.innerWidth - el.offsetWidth);
        const maxT = Math.max(0, window.innerHeight - el.offsetHeight);
        el.style.left = Math.min(maxL, Math.max(0, origLeft + dx)) + "px";
        el.style.top = Math.min(maxT, Math.max(0, origTop + dy)) + "px";
        scheduleNativeSync();
      });
      const stopDrag = function() {
        dragging = false;
        head.style.cursor = "grab";
        syncNativeRect(lastNativeKey, lastNativeUrl);
      };
      window.addEventListener("resize", scheduleNativeSync);
      head.addEventListener("pointerup", stopDrag);
      head.addEventListener("pointercancel", stopDrag);
    })(panel);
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
      setTimeout(function() { if (typeof window.mzDockAiHubToReaderRail === "function") window.mzDockAiHubToReaderRail(); }, 40);
    } else {
      document.body.classList.remove("aihub-split-full");
      hideNativeEmbedded();
    }
  }

  // Exported Hub API
  window.pkAiHubDefaultApps = cloneDefaults;
  window.pkAiHubLoadApps = loadAiHubApps;
  window.pkAiHubSaveApps = saveAiHubApps;
  window.pkAiHubRefresh = renderHubContent;
  window.pkAiHubSyncNative = function () {
    const p = document.getElementById("pkAiHubPanel");
    if (p) {
      isFull = p.classList.contains("is-full");
      const btn = document.getElementById("pkJrvFullBtn");
      if (btn) btn.textContent = isFull ? "⤡ KECIL" : "⤢ FULL";
      if (!p.hidden) document.body.classList.toggle("aihub-split-full", isFull);
    }
    syncNativeRect(lastNativeKey, lastNativeUrl);
  };
  try {
    if (typeof ResizeObserver === "function") {
      const ro = new ResizeObserver(function () {
        scheduleNativeSync();
      });
      const attachRo = function () {
        const p = document.getElementById("pkAiHubPanel");
        if (p) ro.observe(p);
      };
      attachRo();
      setTimeout(attachRo, 500);
    }
  } catch (e) {}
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
    if (panel) {
      panel.classList.toggle("is-full", isFull);
      if (isFull) {
        panel.style.left = "";
        panel.style.top = "";
        panel.style.right = "";
        panel.style.bottom = "";
      }
    }
    document.body.classList.toggle("aihub-split-full", isFull);
    if (!isFull && typeof window.mzDockAiHubToReaderRail === "function") {
      setTimeout(window.mzDockAiHubToReaderRail, 40);
    }
    if (btn) btn.textContent = isFull ? "⤡ KECIL" : "⤢ FULL";
    if (hasNativeEmbedded() && hubMode !== "engine") {
      const apps = loadAiHubApps();
      const cur = apps.find(a => a.id === selectedAppId);
      setTimeout(() => syncNativeRect(hubMode === "google" ? "google" : selectedAppId, hubMode === "google" ? googleUrl : (cur?.url || "")), 80);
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
  window.pkAiHubGoogleLogin = function () {
    googleUrl = "https://accounts.google.com/ServiceLogin";
    try { localStorage.setItem("mzai_aihub_google_url", googleUrl); } catch(e){}
    if (hasNativeEmbedded()) syncNativeRect("google", googleUrl);
    else openInAppBrowser(googleUrl, "");
  };
  window.pkAiHubGoogleGo = function () {
    const inp = document.getElementById("pkJrvGoogleInput");
    const q = inp ? inp.value.trim() : "";
    if (!q) {
      googleUrl = defaultGoogleHome();
    } else if (/^https?:\/\//i.test(q)) {
      googleUrl = q;
    } else {
      googleUrl = hasNativeEmbedded()
        ? ("https://www.google.com/search?q=" + encodeURIComponent(q))
        : ("https://www.google.com/search?igu=1&q=" + encodeURIComponent(q));
    }
    const fr = document.getElementById("pkJrvFrame");
    try { localStorage.setItem("mzai_aihub_google_url", googleUrl); } catch(e){}
    if (fr) fr.src = googleUrl;
    else if (hasNativeEmbedded()) syncNativeRect("google", googleUrl);
    else openInAppBrowser(googleUrl, "");
  };

  // Persistent Chat CRUD + File + Voice
  window.pkAiChatSend = async function () {
    if (isSending) return;
    const inp = document.getElementById("pkChatInput");
    const text = (inp ? inp.value : "").trim();
    if (!text && !pendingAttachment) return;

    const chats = loadChats();
    if (editingMsgId) {
      const target = chats.find(m => m.id === editingMsgId);
      if (target) target.text = text;
      editingMsgId = null;
      saveChats(chats);
      renderHubContent();
      return;
    }

    const engines = getActiveEngines();
    const curEng = engines.find(e => e.id === selectedEngineId) || engines[0];
    const userMsg = {
      id: "m_" + Date.now() + "_u",
      role: "user",
      text: text || ("(Lampiran: " + pendingAttachment.name + ")"),
      fileName: pendingAttachment ? pendingAttachment.name : ""
    };
    const promptForApi = pendingAttachment && pendingAttachment.textContent
      ? (text + "\n\n[Lampiran " + pendingAttachment.name + "]:\n" + pendingAttachment.textContent.slice(0, 8000))
      : text;

    chats.push(userMsg);
    saveChats(chats);
    pendingAttachment = null;
    isSending = true;
    renderHubContent();

    const replyText = await callEngineApi(curEng, promptForApi);
    const updated = loadChats();
    updated.push({
      id: "m_" + Date.now() + "_a",
      role: "assistant",
      engine: curEng.label,
      text: replyText
    });
    saveChats(updated);
    isSending = false;
    renderHubContent();
  };
  window.pkAiChatCopy = function (id) {
    const m = loadChats().find(x => x.id === id);
    if (!m) return;
    try { navigator.clipboard && navigator.clipboard.writeText(m.text); } catch (e) {}
  };
  let nativeSpeakingId = null;
  window.pkAiChatSpeak = function (id) {
    const m = loadChats().find(x => x.id === id);
    if (!m) return;
    const cleanText = String(m.text || "").replace(/[#*_`~>]/g, "").replace(/\s+/g, " ").trim();
    if (!cleanText) return;
    // Prioritaskan TTS native Android di APK
    if (window.AndroidLauncher && typeof window.AndroidLauncher.speakJarvis === "function") {
      try {
        if (nativeSpeakingId === id && typeof window.AndroidLauncher.stopJarvisSpeak === "function") {
          window.AndroidLauncher.stopJarvisSpeak();
          nativeSpeakingId = null;
          return;
        }
        if (typeof window.AndroidLauncher.stopJarvisSpeak === "function") {
          window.AndroidLauncher.stopJarvisSpeak();
        }
        nativeSpeakingId = id;
        window.AndroidLauncher.speakJarvis(cleanText);
        return;
      } catch (e) {}
    }
    if (!window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(cleanText);
      u.lang = "id-ID";
      window.speechSynthesis.speak(u);
    } catch (e) {}
  };
  window.pkAiChatEdit = function (id) {
    const m = loadChats().find(x => x.id === id);
    if (!m) return;
    editingMsgId = id;
    renderHubContent();
    const inp = document.getElementById("pkChatInput");
    if (inp) { inp.value = m.text; inp.focus(); }
  };
  window.pkAiChatCancelEdit = function () {
    editingMsgId = null;
    renderHubContent();
  };
  window.pkAiChatDelete = function (id) {
    saveChats(loadChats().filter(x => x.id !== id));
    renderHubContent();
  };
  window.pkAiChatClearAll = function () {
    if (typeof confirm === "function" && !confirm("Hapus seluruh riwayat obrolan Mesin AI?")) return;
    saveChats([]);
    renderHubContent();
  };
  window.pkAiChatOnFile = function (input) {
    const file = input && input.files && input.files[0];
    if (!file) return;
    const isText = /^text\/|\.(txt|md|json|csv|html)$/i.test(file.type + " " + file.name);
    if (isText) {
      const reader = new FileReader();
      reader.onload = function (e) {
        pendingAttachment = { name: file.name, type: file.type, textContent: String(e.target.result || "") };
        renderHubContent();
      };
      reader.readAsText(file);
    } else {
      pendingAttachment = { name: file.name, type: file.type, textContent: "" };
      renderHubContent();
    }
  };
  window.pkAiChatClearAttach = function () {
    pendingAttachment = null;
    renderHubContent();
  };
  let nativeVoiceActive = false;
  window.onJarvisVoiceResult = function (txt) {
    nativeVoiceActive = false;
    activeRecognition = null;
    const inp = document.getElementById("pkChatInput");
    if (inp && txt) {
      inp.value = (inp.value ? inp.value + " " : "") + String(txt).trim();
      inp.focus();
    }
    const btn = document.getElementById("pkChatMicBtn");
    if (btn) btn.classList.remove("is-live");
  };
  window.onJarvisVoicePartial = function (txt) {
    const inp = document.getElementById("pkChatInput");
    if (inp && txt) inp.placeholder = "Mendengar: " + String(txt).trim();
  };
  window.onJarvisVoiceState = function (state, msg) {
    const btn = document.getElementById("pkChatMicBtn");
    const inp = document.getElementById("pkChatInput");
    if (state === "listening") {
      nativeVoiceActive = true;
      if (btn) btn.classList.add("is-live");
      if (inp) inp.placeholder = msg || "Silakan bicara...";
    } else if (state === "error" || state === "idle") {
      nativeVoiceActive = false;
      activeRecognition = null;
      if (btn) btn.classList.remove("is-live");
      if (inp) inp.placeholder = (state === "error" && msg) ? msg : "Tulis pesan / ibarah...";
    }
  };

  window.pkAiChatToggleVoice = function () {
    try {
      // Prioritaskan SpeechRecognizer native Android di APK
      if (window.AndroidLauncher && typeof window.AndroidLauncher.startJarvisVoice === "function") {
        if (nativeVoiceActive && typeof window.AndroidLauncher.stopJarvisVoice === "function") {
          window.AndroidLauncher.stopJarvisVoice();
          nativeVoiceActive = false;
          const btn = document.getElementById("pkChatMicBtn");
          if (btn) btn.classList.remove("is-live");
          return;
        }
        nativeVoiceActive = true;
        const btn = document.getElementById("pkChatMicBtn");
        if (btn) btn.classList.add("is-live");
        const inp = document.getElementById("pkChatInput");
        if (inp) inp.placeholder = "Silakan bicara sekarang...";
        window.AndroidLauncher.startJarvisVoice();
        return;
      }
      if (activeRecognition) {
        activeRecognition.stop();
        activeRecognition = null;
        renderHubContent();
        return;
      }
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        if (window.AndroidLauncher && typeof window.AndroidLauncher.triggerEmbeddedAiLiveVoice === "function") {
          window.AndroidLauncher.triggerEmbeddedAiLiveVoice();
        }
        return;
      }
      const rec = new SR();
      rec.lang = "id-ID";
      rec.interimResults = false;
      rec.onresult = function (ev) {
        const txt = ev?.results?.[0]?.[0]?.transcript || "";
        const inp = document.getElementById("pkChatInput");
        if (inp && txt) inp.value = (inp.value ? inp.value + " " : "") + txt;
      };
      rec.onend = function () { activeRecognition = null; renderHubContent(); };
      activeRecognition = rec;
      rec.start();
      renderHubContent();
    } catch (e) {
      activeRecognition = null;
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
