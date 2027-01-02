/* =========================================================
   MODUL BYOK: byok-keys.js (v244 — Auto-Skip 401/402/429 & OpenRouter :free Fallback)
   - Bring Your Own Key (BYOK) lintas provider gratis/berbayar
     Tersimpan HANYA di localStorage perangkat pengguna masing-masing
     (TIDAK dikirim ke D1, Hugging Face, atau Cloudflare Worker pemilik)
   - 12 Provider: Gemini, Groq, OpenRouter, Cohere, Cloudflare Workers AI,
     Pollinations AI (tanpa key), NVIDIA NIM, Z.ai (GLM), Mistral,
     Alibaba Qwen (DashScope) + opsi lanjutan Local AI (opsional)
   - Tombol: Lihat/Sembunyikan, Simpan, Uji Key Langsung, Hapus
========================================================= */
(function () {
  const STORAGE_KEY = "mzai_byok_keys_v1";

  const PROVIDERS = [
    {
      id: "gemini",
      label: "Google Gemini (AI Studio)",
      hint: "Gratis di aistudio.google.com",
      type: "gemini",
      model: "gemini-2.5-flash",
      placeholder: "AIzaSy..."
    },
    {
      id: "groq",
      label: "Groq",
      hint: "Gratis & sangat cepat di console.groq.com",
      type: "openai",
      baseUrl: "https://api.groq.com/openai/v1",
      model: "openai/gpt-oss-20b",
      placeholder: "gsk_..."
    },
    {
      id: "cloudflare",
      label: "Cloudflare Workers AI",
      hint: "10.000 Neurons/hari gratis (isi Account ID + API Token)",
      type: "cloudflare",
      model: "@cf/meta/llama-3.1-8b-instruct",
      placeholder: "Cloudflare API Token...",
      needsAccountId: true
    },
    {
      id: "pollinations",
      label: "Pollinations AI",
      hint: "Gratis langsung tanpa API key (opsional: centang aktif)",
      type: "pollinations",
      model: "openai",
      noKey: true
    },
    {
      id: "openrouter",
      label: "OpenRouter",
      hint: "Banyak model :free di openrouter.ai",
      type: "openai",
      baseUrl: "https://openrouter.ai/api/v1",
      model: "openrouter/free",
      placeholder: "sk-or-v1-..."
    },
    {
      id: "cohere",
      label: "Cohere",
      hint: "Trial key gratis di dashboard.cohere.com",
      type: "cohere",
      model: "command-r-08-2024",
      placeholder: "cohere api key..."
    },
    {
      id: "nvidia",
      label: "NVIDIA NIM",
      hint: "Trial gratis di build.nvidia.com",
      type: "openai",
      baseUrl: "https://integrate.api.nvidia.com/v1",
      model: "meta/llama-3.1-70b-instruct",
      placeholder: "nvapi-..."
    },
    {
      id: "zai",
      label: "Z.ai / Zhipu GLM",
      hint: "Model GLM-4-Flash gratis",
      type: "openai",
      baseUrl: "https://open.bigmodel.cn/api/paas/v4",
      model: "glm-4-flash",
      placeholder: "id.secret..."
    },
    {
      id: "mistral",
      label: "Mistral",
      hint: "Free mode di console.mistral.ai",
      type: "openai",
      baseUrl: "https://api.mistral.ai/v1",
      model: "mistral-small-latest",
      placeholder: "mistral api key..."
    },
    {
      id: "qwen",
      label: "Alibaba Qwen (DashScope)",
      hint: "Kredit gratis 90 hari (Singapura)",
      type: "openai",
      baseUrl: "https://dashscope-intl.aliyuncs.com/compatible-mode/v1",
      model: "qwen-plus",
      placeholder: "sk-..."
    },
    {
      id: "cerebras",
      label: "Cerebras",
      hint: "Gratis & super cepat di cloud.cerebras.ai",
      type: "openai",
      baseUrl: "https://api.cerebras.ai/v1",
      model: "llama3.1-8b",
      placeholder: "csk-..."
    },
    {
      id: "sambanova",
      label: "SambaNova",
      hint: "Tier gratis di cloud.sambanova.ai",
      type: "openai",
      baseUrl: "https://api.sambanova.ai/v1",
      model: "Meta-Llama-3.1-8B-Instruct",
      placeholder: "sambanova api key..."
    }
  ];

  function loadAll() {
    try {
      const obj = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return (obj && typeof obj === "object") ? obj : {};
    } catch (_) {
      return {};
    }
  }

  function saveAll(obj) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(obj || {})); } catch (_) {}
  }

  function getKeys() {
    return loadAll();
  }

  function saveKey(providerId, keyValue, accountId) {
    const all = loadAll();
    if (providerId === "pollinations") {
      if (keyValue === "ON" || keyValue === true) all.pollinations = "ON";
      else delete all.pollinations;
      saveAll(all);
      return;
    }
    const v = String(keyValue || "").trim();
    if (v) all[providerId] = v;
    else delete all[providerId];
    if (providerId === "cloudflare") {
      const acc = String(accountId || "").trim();
      if (acc) all.cloudflare_account = acc;
      else if (accountId !== undefined) delete all.cloudflare_account;
    }
    saveAll(all);
  }

  function saveLocalCfg(baseUrl, modelName, optKey) {
    const all = loadAll();
    const u = String(baseUrl || "").trim().replace(/\/+$/, "");
    if (u) {
      all.local_url = u;
      all.local_model = String(modelName || "qwen2.5:7b").trim() || "qwen2.5:7b";
      all.local_key = String(optKey || "").trim();
    } else {
      delete all.local_url;
      delete all.local_model;
      delete all.local_key;
    }
    saveAll(all);
  }

  function clearKey(providerId) {
    const all = loadAll();
    delete all[providerId];
    if (providerId === "cloudflare") delete all.cloudflare_account;
    saveAll(all);
  }

  function clearAll() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
  }

  function isProviderReady(all, p) {
    if (!p) return false;
    if (p.id === "pollinations") return all.pollinations === "ON";
    if (p.id === "cloudflare") return Boolean(all.cloudflare && String(all.cloudflare).trim() && all.cloudflare_account && String(all.cloudflare_account).trim());
    return Boolean(all[p.id] && String(all[p.id]).trim());
  }

  function hasAnyKey() {
    const all = loadAll();
    if (all.local_url) return true;
    return PROVIDERS.some(function (p) { return isProviderReady(all, p); });
  }

  async function callSingleProvider(providerId, promptText, opts) {
    const all = loadAll();
    const timeoutMs = (opts && opts.timeoutMs) || 30000;
    const controller = (typeof AbortController !== "undefined") ? new AbortController() : null;
    const timer = controller ? setTimeout(function () { controller.abort(); }, timeoutMs) : null;
    try {
      if (providerId === "local") {
        const base = String(all.local_url || "").trim().replace(/\/+$/, "");
        if (!base) throw new Error("URL Local AI belum diisi.");
        const model = String(all.local_model || "qwen2.5:7b").trim();
        const endpoint = /\/chat\/completions$/i.test(base)
          ? base
          : (/\/v1$/i.test(base) ? base + "/chat/completions" : base + "/v1/chat/completions");
        const headers = { "Content-Type": "application/json" };
        if (all.local_key) headers["Authorization"] = "Bearer " + all.local_key;
        const r = await fetch(endpoint, {
          method: "POST",
          headers: headers,
          body: JSON.stringify({
            model: model,
            messages: [{ role: "user", content: promptText }],
            temperature: 0.6
          }),
          signal: controller ? controller.signal : undefined
        });
        const d = await r.json().catch(function () { return {}; });
        if (!r.ok) throw new Error("HTTP " + r.status + (d.error && d.error.message ? ": " + d.error.message : ""));
        const txt = d && d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content;
        if (!txt) throw new Error("Respons Local AI kosong.");
        return { text: String(txt).trim(), provider: "byok:local" };
      }

      const p = PROVIDERS.find(function (x) { return x.id === providerId; });
      if (!p) throw new Error("Provider tidak dikenal: " + providerId);

      if (p.type === "pollinations") {
        const r = await fetch("https://text.pollinations.ai/openai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: p.model || "openai",
            messages: [{ role: "user", content: promptText }]
          }),
          signal: controller ? controller.signal : undefined
        });
        const d = await r.json().catch(function () { return {}; });
        if (!r.ok) throw new Error("HTTP " + r.status + (d.error && d.error.message ? ": " + d.error.message : ""));
        const txt = (d && d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content) || "";
        if (!txt) throw new Error("Respons Pollinations kosong.");
        return { text: String(txt).trim(), provider: "byok:pollinations" };
      }

      const apiKey = String(all[p.id] || "").trim();
      if (!apiKey) throw new Error("API key " + p.label + " kosong.");

      if (p.type === "cloudflare") {
        const accId = String(all.cloudflare_account || "").trim();
        if (!accId) throw new Error("Account ID Cloudflare belum diisi.");
        const url = "https://api.cloudflare.com/client/v4/accounts/" + encodeURIComponent(accId) + "/ai/v1/chat/completions";
        const r = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apiKey
          },
          body: JSON.stringify({
            model: p.model,
            messages: [{ role: "user", content: promptText }]
          }),
          signal: controller ? controller.signal : undefined
        });
        const d = await r.json().catch(function () { return {}; });
        if (!r.ok) {
          const em = (d.errors && d.errors[0] && d.errors[0].message) || (d.error && d.error.message) || "";
          throw new Error("HTTP " + r.status + (em ? ": " + em : ""));
        }
        const txt = (d && d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content) || (d && d.result && d.result.response) || "";
        if (!txt) throw new Error("Respons Cloudflare kosong.");
        return { text: String(txt).trim(), provider: "byok:cloudflare" };
      }

      if (p.type === "gemini") {
        const url = "https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(p.model) + ":generateContent?key=" + encodeURIComponent(apiKey);
        const r = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: promptText }] }]
          }),
          signal: controller ? controller.signal : undefined
        });
        const d = await r.json().catch(function () { return {}; });
        if (!r.ok) throw new Error("HTTP " + r.status + (d.error && d.error.message ? ": " + d.error.message : ""));
        const txt = d && d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts && d.candidates[0].content.parts.map(function (pt) { return pt.text || ""; }).join("");
        if (!txt) throw new Error("Respons Gemini kosong.");
        return { text: String(txt).trim(), provider: "byok:gemini" };
      }

      if (p.type === "cohere") {
        const r = await fetch("https://api.cohere.com/v2/chat", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + apiKey
          },
          body: JSON.stringify({
            model: p.model,
            messages: [{ role: "user", content: promptText }]
          }),
          signal: controller ? controller.signal : undefined
        });
        const d = await r.json().catch(function () { return {}; });
        if (!r.ok) throw new Error("HTTP " + r.status + (d.message ? ": " + d.message : ""));
        const txt = d && d.message && d.message.content && d.message.content[0] && d.message.content[0].text;
        if (!txt) throw new Error("Respons Cohere kosong.");
        return { text: String(txt).trim(), provider: "byok:cohere" };
      }

      // OpenAI-compatible (Groq, OpenRouter, NVIDIA, Z.ai, Mistral, Qwen)
      const headers = {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + apiKey
      };
      const modelsToTry = (p.id === "openrouter")
        ? [p.model, "openrouter/free", "meta-llama/llama-3.3-70b-instruct:free", "qwen/qwen3-next-80b-a3b-instruct:free"].filter(function (v, idx, arr) { return v && arr.indexOf(v) === idx; })
        : [p.model];
      if (p.id === "openrouter") {
        headers["HTTP-Referer"] = location.origin || "https://maktabahzuhry.workers.dev";
        headers["X-Title"] = "Santri AI Maktabah Zuhry";
      }
      let lastModelErr = null;
      for (let mi = 0; mi < modelsToTry.length; mi++) {
        const mdl = modelsToTry[mi];
        const r = await fetch(p.baseUrl + "/chat/completions", {
          method: "POST",
          headers: headers,
          body: JSON.stringify({
            model: mdl,
            messages: [{ role: "user", content: promptText }],
            temperature: 0.65
          }),
          signal: controller ? controller.signal : undefined
        });
        const d = await r.json().catch(function () { return {}; });
        if (!r.ok) {
          const eMsg = "HTTP " + r.status + (d.error && d.error.message ? ": " + d.error.message : "");
          lastModelErr = new Error(eMsg);
          // Jika key tidak valid (401/403) jangan buang waktu coba model lain di provider yang sama
          if (r.status === 401 || r.status === 403 || /user not found|invalid_api_key/i.test(eMsg)) {
            throw lastModelErr;
          }
          continue;
        }
        const txt = d && d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content;
        if (!txt) {
          lastModelErr = new Error("Respons " + p.label + " kosong.");
          continue;
        }
        return { text: String(txt).trim(), provider: "byok:" + p.id };
      }
      throw lastModelErr || new Error("Semua model " + p.label + " gagal.");
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  async function callChat(preferredProvider, promptText, opts) {
    const all = loadAll();
    const candidates = [];
    if (all.local_url) candidates.push("local");
    const prefObj = PROVIDERS.find(function (x) { return x.id === preferredProvider; });
    if (prefObj && isProviderReady(all, prefObj) && candidates.indexOf(prefObj.id) === -1) {
      candidates.push(prefObj.id);
    }
    PROVIDERS.forEach(function (p) {
      if (isProviderReady(all, p) && candidates.indexOf(p.id) === -1) {
        candidates.push(p.id);
      }
    });
    window.__mzDeadByok = window.__mzDeadByok || {};
    const activeCandidates = candidates.filter(function (id) { return !window.__mzDeadByok[id]; });
    const runList = activeCandidates.length ? activeCandidates : candidates;
    if (!runList.length) throw new Error("Belum ada API key pribadi (BYOK) yang diisi.");
    let lastErr = null;
    for (let i = 0; i < runList.length; i++) {
      const cid = runList[i];
      try {
        return await callSingleProvider(cid, promptText, opts);
      } catch (err) {
        lastErr = err;
        const em = String((err && err.message) || err || "");
        if (/HTTP\s*(401|402|403)|user not found|invalid_api_key|insufficient|credit/i.test(em)) {
          window.__mzDeadByok[cid] = true;
        }
      }
    }
    throw lastErr || new Error("Semua API key pribadi gagal.");
  }

  async function testKey(providerId) {
    try {
      const res = await callSingleProvider(providerId, "Jawab singkat 2 kata: OK aktif", { timeoutMs: 18000 });
      return { ok: true, message: "Aktif ✓ (" + String(res.text || "").slice(0, 32) + ")" };
    } catch (err) {
      const msg = String((err && err.message) || err);
      if (/401/.test(msg)) return { ok: false, message: "HTTP 401: Key salah / tidak aktif" };
      if (/403/.test(msg)) return { ok: false, message: "HTTP 403: Akses / model dibatasi" };
      if (/429/.test(msg)) return { ok: false, message: "HTTP 429: Key valid, kuota penuh sementara" };
      if (/failed to fetch|cors|network/i.test(msg)) return { ok: false, message: "Terblokir CORS / jaringan browser. Gunakan lewat server brankaz-mz." };
      return { ok: false, message: msg.slice(0, 95) };
    }
  }

  function escapeAttr(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function renderSettingsCard(container) {
    if (!container) return;
    const all = loadAll();
    const rows = PROVIDERS.map(function (p) {
      if (p.noKey) {
        const isOn = all.pollinations === "ON";
        return `
          <div style="padding:10px 12px;border-radius:10px;border:1px solid var(--pk-border,rgba(128,128,128,0.28));background:rgba(15,118,110,0.06);">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
              <strong style="font-size:12.5px;">${escapeAttr(p.label)}</strong>
              <span style="font-size:11px;font-weight:700;color:${isOn ? "#0f766e" : "#888"};">${isOn ? "● Aktif" : "○ Nonaktif"}</span>
            </div>
            <div style="font-size:11px;opacity:.78;margin-bottom:8px;">${escapeAttr(p.hint)}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              <button type="button" onclick="window.MZ_BYOK._uiTogglePollinations(${isOn ? "false" : "true"})" style="padding:6px 12px;border-radius:8px;border:0;background:${isOn ? "#64748b" : "#0f766e"};color:#fff;font-size:11.5px;font-weight:700;cursor:pointer;">${isOn ? "Nonaktifkan" : "Aktifkan Gratis"}</button>
              <button type="button" onclick="window.MZ_BYOK._uiTest('pollinations')" style="padding:6px 10px;border-radius:8px;border:1px solid #0f766e;background:transparent;color:#0f766e;font-size:11.5px;font-weight:700;cursor:pointer;">Uji</button>
            </div>
            <div id="mzByokSt_pollinations" style="font-size:11px;margin-top:5px;min-height:14px;opacity:.9;"></div>
          </div>
        `;
      }

      const val = all[p.id] || "";
      const hasVal = isProviderReady(all, p);
      const extraAccountInput = p.needsAccountId
        ? `<input type="text" id="mzByokAcc_${p.id}" value="${escapeAttr(all.cloudflare_account || "")}" placeholder="Cloudflare Account ID..." style="width:100%;margin-bottom:6px;padding:7px 10px;border-radius:8px;border:1px solid rgba(128,128,128,0.35);font-size:12px;background:var(--pk-card,#fff);color:inherit;">`
        : "";
      return `
        <div style="padding:10px 12px;border-radius:10px;border:1px solid var(--pk-border,rgba(128,128,128,0.28));background:rgba(128,128,128,0.04);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
            <strong style="font-size:12.5px;">${escapeAttr(p.label)}</strong>
            <span style="font-size:11px;font-weight:700;color:${hasVal ? "#0f766e" : "#888"};">${hasVal ? "● Tersimpan" : "○ Kosong"}</span>
          </div>
          <div style="font-size:11px;opacity:.75;margin-bottom:6px;">${escapeAttr(p.hint)}</div>
          ${extraAccountInput}
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <input type="password" id="mzByokIn_${p.id}" value="${escapeAttr(val)}" placeholder="${escapeAttr(p.placeholder)}" style="flex:1;min-width:150px;padding:7px 10px;border-radius:8px;border:1px solid rgba(128,128,128,0.35);font-size:12px;background:var(--pk-card,#fff);color:inherit;">
            <button type="button" onclick="var i=document.getElementById('mzByokIn_${p.id}');if(i)i.type=i.type==='password'?'text':'password';" style="padding:6px 8px;border-radius:8px;border:1px solid rgba(128,128,128,0.35);background:transparent;color:inherit;cursor:pointer;" title="Lihat/sembunyikan">👁</button>
            <button type="button" onclick="window.MZ_BYOK._uiSave('${p.id}')" style="padding:6px 10px;border-radius:8px;border:0;background:#8a1f4b;color:#fff;font-size:11.5px;font-weight:700;cursor:pointer;">Simpan</button>
            <button type="button" onclick="window.MZ_BYOK._uiTest('${p.id}')" style="padding:6px 10px;border-radius:8px;border:1px solid #0f766e;background:transparent;color:#0f766e;font-size:11.5px;font-weight:700;cursor:pointer;">Uji</button>
            <button type="button" onclick="window.MZ_BYOK._uiClear('${p.id}')" style="padding:6px 8px;border-radius:8px;border:1px solid rgba(200,50,50,0.4);background:transparent;color:#b91c1c;font-size:11.5px;cursor:pointer;">Hapus</button>
          </div>
          <div id="mzByokSt_${p.id}" style="font-size:11px;margin-top:5px;min-height:14px;opacity:.9;"></div>
        </div>
      `;
    }).join("");

    container.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:12px;">
        <div style="padding:12px 14px;border-radius:12px;border:1px solid rgba(15,118,110,0.4);background:rgba(15,118,110,0.08);font-size:12px;line-height:1.5;">
          <strong>🔑 API Key Pribadi (BYOK — Lintas Provider)</strong><br>
          Setiap pengguna dapat memakai API key gratis/berbayar miliknya sendiri tanpa menguras kuota server. Semua key <b>hanya tersimpan di perangkat ini (localStorage)</b> dan tidak dikirim ke database pemilik.
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;">
          ${rows}
        </div>

        <details style="padding:10px 12px;border-radius:12px;border:1px solid rgba(201,161,72,0.45);background:rgba(201,161,72,0.06);">
          <summary style="font-size:12px;font-weight:700;cursor:pointer;">⚙️ Opsi Lanjutan: Local AI / Ollama / LM Studio (Opsional)</summary>
          <div style="font-size:11px;opacity:.8;margin:8px 0;">Tidak wajib — hanya bila Anda suatu saat menjalankan server OpenAI-compatible sendiri.</div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:6px;margin-bottom:8px;">
            <input type="text" id="mzByokLocalUrl" value="${escapeAttr(all.local_url || "")}" placeholder="URL Base (mis. http://...:11434/v1)" style="padding:7px 10px;border-radius:8px;border:1px solid rgba(128,128,128,0.35);font-size:12px;background:var(--pk-card,#fff);color:inherit;">
            <input type="text" id="mzByokLocalModel" value="${escapeAttr(all.local_model || "qwen2.5:7b")}" placeholder="Nama model" style="padding:7px 10px;border-radius:8px;border:1px solid rgba(128,128,128,0.35);font-size:12px;background:var(--pk-card,#fff);color:inherit;">
            <input type="password" id="mzByokLocalKey" value="${escapeAttr(all.local_key || "")}" placeholder="API Key (opsional)" style="padding:7px 10px;border-radius:8px;border:1px solid rgba(128,128,128,0.35);font-size:12px;background:var(--pk-card,#fff);color:inherit;">
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" onclick="window.MZ_BYOK._uiSaveLocal()" style="padding:6px 10px;border-radius:8px;border:0;background:#8a1f4b;color:#fff;font-size:11.5px;font-weight:700;cursor:pointer;">Simpan</button>
            <button type="button" onclick="window.MZ_BYOK._uiTest('local')" style="padding:6px 10px;border-radius:8px;border:1px solid #0f766e;background:transparent;color:#0f766e;font-size:11.5px;font-weight:700;cursor:pointer;">Uji</button>
            <button type="button" onclick="window.MZ_BYOK._uiClearLocal()" style="padding:6px 10px;border-radius:8px;border:1px solid rgba(200,50,50,0.4);background:transparent;color:#b91c1c;font-size:11.5px;cursor:pointer;">Nonaktifkan</button>
          </div>
          <div id="mzByokSt_local" style="font-size:11px;margin-top:5px;min-height:14px;"></div>
        </details>
      </div>
    `;
  }

  window.MZ_BYOK = {
    PROVIDERS: PROVIDERS,
    getKeys: getKeys,
    saveKey: saveKey,
    saveLocalCfg: saveLocalCfg,
    clearKey: clearKey,
    clearAll: clearAll,
    hasAnyKey: hasAnyKey,
    callChat: callChat,
    testKey: testKey,
    renderSettingsCard: renderSettingsCard,
    _uiSave: function (pid) {
      const el = document.getElementById("mzByokIn_" + pid);
      const accEl = document.getElementById("mzByokAcc_" + pid);
      const st = document.getElementById("mzByokSt_" + pid);
      if (window.__mzDeadByok) delete window.__mzDeadByok[pid];
      saveKey(pid, el ? el.value : "", accEl ? accEl.value : undefined);
      if (st) st.textContent = el && el.value.trim() ? "Tersimpan di perangkat ini." : "Key dikosongkan.";
      if (typeof mzShowToast === "function") mzShowToast("Pengaturan API key diperbarui.");
      const mount = document.getElementById("mzByokMount");
      if (mount) renderSettingsCard(mount);
    },
    _uiTogglePollinations: function (turnOn) {
      if (window.__mzDeadByok) delete window.__mzDeadByok["pollinations"];
      saveKey("pollinations", turnOn ? "ON" : "");
      if (typeof mzShowToast === "function") mzShowToast(turnOn ? "Pollinations AI diaktifkan." : "Pollinations AI dinonaktifkan.");
      const mount = document.getElementById("mzByokMount");
      if (mount) renderSettingsCard(mount);
    },
    _uiClear: function (pid) {
      clearKey(pid);
      const mount = document.getElementById("mzByokMount");
      if (mount) renderSettingsCard(mount);
      if (typeof mzShowToast === "function") mzShowToast("Key dihapus dari perangkat.");
    },
    _uiTest: async function (pid) {
      const st = document.getElementById("mzByokSt_" + pid);
      if (pid === "local") {
        window.MZ_BYOK._uiSaveLocal(true);
      } else if (pid !== "pollinations") {
        const el = document.getElementById("mzByokIn_" + pid);
        const accEl = document.getElementById("mzByokAcc_" + pid);
        if (el) saveKey(pid, el.value, accEl ? accEl.value : undefined);
      }
      if (st) {
        st.style.color = "";
        st.textContent = "Menguji koneksi...";
      }
      const res = await testKey(pid);
      if (st) {
        st.style.color = res.ok ? "#0f766e" : "#b91c1c";
        st.textContent = res.message;
      }
    },
    _uiSaveLocal: function (silent) {
      const u = document.getElementById("mzByokLocalUrl")?.value || "";
      const m = document.getElementById("mzByokLocalModel")?.value || "qwen2.5:7b";
      const k = document.getElementById("mzByokLocalKey")?.value || "";
      saveLocalCfg(u, m, k);
      const st = document.getElementById("mzByokSt_local");
      if (!silent && st) st.textContent = u.trim() ? "Local AI disimpan di perangkat ini." : "Local AI dinonaktifkan.";
    },
    _uiClearLocal: function () {
      saveLocalCfg("", "", "");
      const u = document.getElementById("mzByokLocalUrl");
      const k = document.getElementById("mzByokLocalKey");
      const st = document.getElementById("mzByokSt_local");
      if (u) u.value = "";
      if (k) k.value = "";
      if (st) st.textContent = "Local AI dinonaktifkan.";
    }
  };
})();
