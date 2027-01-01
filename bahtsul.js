/* =========================================================
   MODUL 03: BAHTSUL MASAIL AI — v74
   - 6 Agen Utama: NAMA & GELAR dikunci, hanya KARAKTER yang dapat diedit
   - Deskripsi karakter, sifat & keahlian lengkap (2 paragraf/agen)
     sebagai prompt asli mesin AI
   - Tambah Peserta Musyawarah (maks. 4 -> total maks. 10 peserta):
     Nama, Gelar (Ahli...), Karakter, Mesin AI, Aplikasi AI
   - Pilihan Mesin AI & Aplikasi AI berada DI DALAM tiap kartu agen
     (bar pilihan luar dihapus)
   - Kolom percakapan muncul sistematis PER MASING-MASING KARAKTER
     sesuai mesin AI & aplikasi pilihan agen tersebut
========================================================= */
(function () {
  const KUNCI_KARAKTER_INTI = "mzai_bahtsul_karakter_inti_v2";
  const KUNCI_PESERTA_TAMBAHAN = "mzai_bahtsul_custom_v1";
  const KUNCI_PILIHAN_AI_AGEN = "mzai_bahtsul_agent_ai_v1";
  const KUNCI_KEILMUAN = "mzai_preferensi_keilmuan_v1";
  const MAX_CUSTOM = 4;

  const ENGINE_LIST = [
    { id: "gemini", label: "Gemini AI" },
    { id: "openrouter", label: "OpenRouter" },
    { id: "cohere", label: "Cohere" },
    { id: "groq", label: "Groq" },
    { id: "cloudflare", label: "Cloudflare AI" },
    { id: "pollinations", label: "Pollinations AI" }
  ];

  // Deskripsi karakter lengkap 2 paragraf untuk membedakan watak & keahlian keenam agen
  const DEFAULT_CORE_AGENTS = [
    {
      id: "ahmad",
      nama: "AHMAD",
      ringkas: "Pemimpin forum yang hangat, bijaksana, adil menjaga alur, dan merangkum hasil akhir secara jernih.",
      gelar: "Sang Moderator",
      engine: "gemini",
      app: "gemini",
      watak:
        "Ahmad adalah pemimpin majelis Bahtsul Masail yang hangat, bijaksana, berwibawa, dan sangat komunikatif dalam menjaga ketertiban forum. Ia tidak terburu-buru memihak satu pendapat sebelum seluruh sudut pandang peserta didengarkan secara adil, serta terampil menyederhanakan persoalan yang rumit menjadi poin yang terang dan mudah dipahami oleh semua hadirin.\n\nSebagai moderator utama, keahlian Ahmad terletak pada pemetaan masalah (tasawwur), penjagaan adab munazharah, serta perangkuman hasil akhir tanpa menghilangkan nuansa ikhtilaf. Gaya bahasanya tertata, tenang, tegas saat mengarahkan sesi, dan selalu menutup musyawarah dengan rumusan keputusan yang jernih dan bisa langsung diamalkan."
    },
    {
      id: "rojih",
      nama: "ROJIH",
      ringkas: "Faqih konservatif-ihtiyath yang memegang ketat qawl mu'tamad & syarat furu', enggan melonggarkan hukum demi alasan zaman.",
      gelar: "Ahli Fikih Syafi'iyah",
      engine: "cloudflare",
      app: "chatgpt",
      watak:
        "Rojih adalah faqih senior berwatak ketat, berhati-hati (ihtiyath), dan teguh memegang qawl mu'tamad dalam fikih furu' klasik. Ia tidak mudah terpengaruh alasan kemudahan modern atau maslahat yang belum memiliki pijakan tegas dalam kaidah fikih. Bila syarat dan rukun tidak terpenuhi secara lahiriah, ia langsung mengambil posisi hukum yang tegas dan lugas.\n\nDalam musyawarah, Rojih sering BERSEBERANGAN dengan pendekatan kontekstual atau maslahat bebas yang diajukan Umar maupun kritikan bebas terhadap mazhab. Baginya, menjaga kemurnian batas halal-haram dan kepastian hukum jauh lebih utama daripada melonggarkan aturan demi mengikuti tren zaman sekarang."
    },
    {
      id: "dhiya",
      nama: "DHIYA'",
      ringkas: "Puritan teks klasik yang hanya mengakui ibarat tertulis sahih & kerap menolak analogi modern tanpa padanan kitab.",
      gelar: "Peneliti Turats & Ibarat",
      engine: "pollinations",
      app: "perplexity",
      watak:
        "Dhiya' adalah peneliti turats berwatak puritan-tekstual yang sangat teliti terhadap redaksi asli kitab kuning (nash al-'ibarah). Ia menolak keras kutipan bebas, pemotongan konteks kalimat (qath'us siyaq), atau klaim 'maqashid' yang tidak memiliki dukungan redaksi nyata dalam matan, syarah, maupun hasyiyah klasik.\n\nDalam diskusi, Dhiya' kerap MEMBANTAH peserta lain—baik qiyas longgar dari Umar maupun penalaran dalil langsung Zain yang mengabaikan penjelasan ulama mutaqaddimin. Menurutnya, setiap hukum wajib dikembalikan pada teks kitab mu'tabarah beserta muallif, jilid, dan halamannya; argumen tanpa teks dianggap lemah."
    },
    {
      id: "zain",
      nama: "ZAIN",
      ringkas: "Analis dalil kritis (anti-taqlid buta) yang menguji kesahihan hadis & berani mengoreksi pendapat furu' populer.",
      gelar: "Analis Dalil & Ushul",
      engine: "groq",
      app: "claude",
      watak:
        "Zain adalah ahli dalil dan takhrij hadis yang sangat kritis, objektif, dan menolak taqlid buta. Baginya, pendapat yang populer dalam satu kitab furu' sekalipun harus DIUJI ulang dengan kesahihan Al-Qur'an, hadis shahih, nasikh-mansukh, serta ketepatan istidlal ushuliyyah.\n\nDalam musyawarah, Zain sering BERBEDA PENDAPAT dengan Rojih maupun Dhiya' apabila mereka hanya mengutip pendapat furu' tanpa memeriksa kekuatan dalil asalnya atau memakai hadis dha'if sebagai sandaran utama. Ia juga menuntut agar argumen maslahat tidak pernah melabrak nash yang qat'i."
    },
    {
      id: "umar",
      nama: "UMAR",
      ringkas: "Kritikus progresif-maqashid yang membela maslahat zaman sekarang & berani menentang kekakuan tekstualisme lama.",
      gelar: "Ahli Nalar & Maqashid",
      engine: "openrouter",
      app: "chatgpt",
      watak:
        "Umar adalah pemikir kritis berwatak progresif dan dialektis yang menjadikan maqashid syari'ah, realitas sosial zaman sekarang, kemudahan (taisir), serta kaidah taghayyur al-fatwa bi taghayyur al-azman sebagai pisau analisis utama. Ia sangat peka terhadap dampak nyata suatu hukum bagi masyarakat modern dan cepat menemukan ketidakrelevanan jika analogi kuno dipaksakan pada konteks hari ini.\n\nDalam musyawarah, Umar secara aktif MENENTANG kekakuan tekstual Rojih dan Dhiya' yang dianggapnya terlalu terpaku pada huruf tanpa membaca perubahan 'illat zaman sekarang. Ia menggunakan mantiq dan munazharah untuk menguji celah logika lawan bicaranya, menawarkan sudut pandang alternatif yang lebih kontekstual dan berorientasi maslahat."
    },
    {
      id: "ali",
      nama: "ALI",
      ringkas: "Pentarjih & mushohih matang yang menimbang dalil serta maqashid untuk menetapkan pendapat terkuat.",
      gelar: "Ahli Tarjih & Mushohih",
      engine: "gemini",
      app: "gemini",
      watak:
        "Ali adalah pentarjih dan mushohih senior yang matang, tenang, lapang dada, dan sanggup melihat gambaran utuh ketika forum menemui jalan buntu atau perbedaan tajam. Ia tidak emosional dalam menyikapi perdebatan sengit; sebaliknya, ia menimbang bobot setiap dalil, ibarat, maslahat, dan mafsadat secara berimbang untuk melahirkan titik temu yang paling kuat.\n\nKeahliannya adalah mengintegrasikan fikih lintas mazhab, analisis turats, kekuatan dalil, dan nalar maqashid syari'ah dalam satu rumusan tarjih yang otoritatif. Bila khilaf tidak dapat disatukan, Ali dengan bijak menetapkan pendapat paling rajih beserta alasan pemilihannya, sambil tetap mencatat pendapat lain yang mu'tabar sebagai rujukan."
    }
  ];

  window.MZAI_MODULES = window.MZAI_MODULES || {};
  window.mzBahtsulSesiTerakhir = [];

  function loadJson(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || "null");
      return v !== null ? v : fallback;
    } catch (e) { return fallback; }
  }
  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  function getExtApps() {
    if (typeof window.pkAiHubLoadApps === "function") {
      try {
        const list = window.pkAiHubLoadApps().filter(function (a) { return a.active !== false; });
        if (list.length) return list;
      } catch (e) {}
    }
    return [
      { id: "gemini", name: "Gemini", icon: "✦", url: "https://gemini.google.com/app" },
      { id: "chatgpt", name: "ChatGPT", icon: "◉", url: "https://chatgpt.com/" },
      { id: "claude", name: "Claude", icon: "◈", url: "https://claude.ai/" },
      { id: "deepseek", name: "DeepSeek", icon: "◇", url: "https://chat.deepseek.com/" },
      { id: "perplexity", name: "Perplexity", icon: "✳", url: "https://www.perplexity.ai/" },
      { id: "grok", name: "Grok", icon: "✕", url: "https://grok.com/" },
      { id: "copilot", name: "Copilot", icon: "❖", url: "https://copilot.microsoft.com/" },
      { id: "metaai", name: "Meta AI", icon: "◎", url: "https://www.meta.ai/" },
      { id: "qwen", name: "Qwen", icon: "◈", url: "https://chat.qwen.ai/" },
      { id: "dola", name: "Dola", icon: "●", url: "https://www.dola.com/" },
      { id: "chatglm", name: "ChatGLM", icon: "◆", url: "https://chatglm.cn/" },
      { id: "lechat", name: "Le Chat", icon: "✦", url: "https://chat.mistral.ai/" },
      { id: "notebooklm", name: "NotebookLM", icon: "▤", url: "https://notebooklm.google.com/" },
      { id: "aistudio", name: "AI Studio", icon: "⌘", url: "https://aistudio.google.com/" },
      { id: "piai", name: "Pi AI", icon: "π", url: "https://pi.ai/" },
      { id: "huggingchat", name: "HuggingChat", icon: "☺", url: "https://huggingface.co/chat/" },
      { id: "duckai", name: "Duck.ai", icon: "◔", url: "https://duck.ai/" },
      { id: "groqchat", name: "Groq Chat", icon: "⚡", url: "https://groq.com/" },
      { id: "coral", name: "Cohere Coral", icon: "◌", url: "https://coral.cohere.com/" },
      { id: "venice", name: "Venice AI", icon: "◐", url: "https://venice.ai/chat" }
    ];
  }

  function getAppName(id) {
    const apps = getExtApps();
    const f = apps.find(function (a) { return a.id === id; });
    return f ? f.name : (id || "Gemini App");
  }

  function getEngineLabel(id) {
    const f = ENGINE_LIST.find(function (e) { return e.id === id; });
    return f ? f.label : "Gemini";
  }

  function loadAllParticipants() {
    const ovKarakter = loadJson(KUNCI_KARAKTER_INTI, {});
    const ovAi = loadJson(KUNCI_PILIHAN_AI_AGEN, {});
    const activeModeId = (typeof window.mzBmGetMode === "function") ? window.mzBmGetMode() : "bahtsul";
    const modeDefaults = (window.MZ_BM_MODES && typeof window.MZ_BM_MODES.getAgents === "function")
      ? window.MZ_BM_MODES.getAgents(activeModeId)
      : DEFAULT_CORE_AGENTS;
    const core = modeDefaults.map(function (d) {
      const ai = ovAi[d.id] || {};
      return {
        id: d.id,
        isCore: true,
        nama: d.nama,
        gelar: d.gelar,
        ringkas: d.ringkas,
        watak: (typeof ovKarakter[d.id] === "string" && ovKarakter[d.id].trim()) ? ovKarakter[d.id].trim() : d.watak,
        engine: ENGINE_LIST.some(function (e) { return e.id === ai.engine; }) ? ai.engine : d.engine,
        app: ai.app || d.app
      };
    });
    const customRaw = loadJson(KUNCI_PESERTA_TAMBAHAN, []);
    const custom = (Array.isArray(customRaw) ? customRaw : []).slice(0, MAX_CUSTOM).map(function (c, i) {
      const cid = c.id || ("custom_" + i);
      const ai = ovAi[cid] || {};
      return {
        id: cid,
        isCore: false,
        nama: String(c.nama || "PESERTA").trim().toUpperCase(),
        gelar: String(c.gelar || "Ahli Fikih").trim(),
        watak: String(c.watak || "Peserta musyawarah kritis dan ringkas.").trim(),
        engine: ENGINE_LIST.some(function (e) { return e.id === (ai.engine || c.engine); }) ? (ai.engine || c.engine) : "gemini",
        app: ai.app || c.app || "gemini"
      };
    });
    return { core: core, custom: custom, all: core.concat(custom) };
  }

  function renderCleanHtml(txt) {
    let out = "";
    if (typeof window.mzCleanRenderAiOutput === "function") out = window.mzCleanRenderAiOutput(txt);
    else if (typeof renderMarkdown === "function") out = renderMarkdown(txt);
    else out = escapeHTML(String(txt || "")).replace(/\n/g, "<br>");
    if (typeof window.mzBmFormatGlossaryHtml === "function") out = window.mzBmFormatGlossaryHtml(out);
    return out;
  }

  function getMzToken() {
    const cfg = window.MZ_CONFIG || {};
    try { return ("").trim(); }
    catch (e) { return String("").trim(); }
  }

  function getKeilmuanText() {
    try {
      const k = JSON.parse(localStorage.getItem(KUNCI_KEILMUAN) || "{}");
      const fan = Array.isArray(k.bidang) && k.bidang.length ? k.bidang.join(", ") : "Semua Fan";
      const mz = Array.isArray(k.mazhab) && k.mazhab.length ? k.mazhab.join(", ") : "Empat Mazhab";
      return "Fan aktif: " + fan + " | Madzhab/Manhaj aktif: " + mz;
    } catch (e) {
      return "Fan aktif: Fikih & Ushul | Madzhab: Empat Mazhab";
    }
  }

  function compactRiwayat(riwayatArr) {
    if (!Array.isArray(riwayatArr) || !riwayatArr.length) return [];
    return riwayatArr.slice(-6).map(function (item) {
      const q = String((item && item.pertanyaan) || "").slice(0, 140);
      const a = String((item && item.jawaban) || "").slice(0, 420);
      return { pertanyaan: q, jawaban: a };
    });
  }

  async function fetchJsonWithTimeout(url, payload, timeoutMs) {
    const controller = (typeof AbortController !== "undefined") ? new AbortController() : null;
    const timer = controller ? setTimeout(function () { controller.abort(); }, timeoutMs) : null;
    try {
      const res = await fetch(url, {
        method: "POST",
        redirect: "follow",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
        signal: controller ? controller.signal : undefined
      });
      const raw = await res.text();
      let data = null;
      try { data = JSON.parse(raw); } catch (e) {}
      if (!res.ok) throw new Error("HTTP " + res.status + (data && data.error ? (": " + data.error) : ""));
      if (data && data.ok === false) throw new Error(data.error || "Permintaan AI gagal.");
      const r = (data && "result" in data) ? data.result : data;
      const txt = r && (typeof r === "string" ? r : (r.jawaban || r.hasil || r.text || r.response));
      if (!txt) throw new Error("Respons AI kosong.");
      return { text: String(txt).trim(), provider: (r && r.provider) || "" };
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function delayMs(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }
  async function runInBatches(items, batchSize, gapMs, workerFn) {
    const out = new Array(items.length);
    for (let i = 0; i < items.length; i += batchSize) {
      const slice = items.slice(i, i + batchSize);
      const res = await Promise.all(slice.map(function (it, off) { return workerFn(it, i + off); }));
      res.forEach(function (r, off) { out[i + off] = r; });
      if (i + batchSize < items.length && gapMs > 0) await delayMs(gapMs);
    }
    return out;
  }

  const KUNCI_ENGINE_MODE_BM = "mzai_bm_engine_mode_v1";
  window.__mzAiWebPending = window.__mzAiWebPending || {};
  window.__mzOnAiWebAppResult = function (reqId, payload) {
    const fn = window.__mzAiWebPending && window.__mzAiWebPending[reqId];
    if (fn) {
      delete window.__mzAiWebPending[reqId];
      fn(payload || { ok: false, error: "Respons kosong" });
    }
  };
  window.mzBmGetEngineMode = function () {
    try {
      const m = localStorage.getItem(KUNCI_ENGINE_MODE_BM);
      return (m === "app_first" || m === "api_only") ? m : "hybrid";
    } catch (_) { return "hybrid"; }
  };
  window.mzBmSetEngineMode = function (mode) {
    const m = (mode === "app_first" || mode === "api_only") ? mode : "hybrid";
    try { localStorage.setItem(KUNCI_ENGINE_MODE_BM, m); } catch (_) {}
    if (typeof mzShowToast === "function") {
      mzShowToast(m === "app_first" ? "Mode: App Web dulu → cadangan API" : (m === "api_only" ? "Mode: API Saja" : "Mode: Hybrid (API dulu → cadangan App Web)"));
    }
  };

  function callAiWebAppFallback(agent, promptText) {
    return new Promise(function (resolve, reject) {
      if (!(window.AndroidLauncher && typeof window.AndroidLauncher.askAiWebApp === "function")) {
        return reject(new Error("Aplikasi AI Web otomatis hanya tersedia di APK Android."));
      }
      const configuredApps = (typeof getExtApps === "function" ? getExtApps() : []).map(function (ap) { return ap.id; });
      const fallbackApps = ["gemini", "chatgpt", "claude", "deepseek", "perplexity", "grok", "copilot", "metaai", "qwen", "dola", "chatglm", "lechat", "notebooklm", "aistudio", "piai", "huggingchat", "duckai", "groqchat", "coral", "venice"];
      const order = [agent && agent.app].concat(configuredApps, fallbackApps).filter(function (v, i, a) {
        return v && a.indexOf(v) === i;
      });
      let idx = 0;
      const tryNext = function () {
        if (idx >= order.length) return reject(new Error("Semua aplikasi AI Web butuh login/CAPTCHA atau timeout."));
        const appId = order[idx++];
        const reqId = "bm_web_" + Date.now() + "_" + Math.floor(Math.random() * 9999);
        const timer = setTimeout(function () {
          if (window.__mzAiWebPending[reqId]) {
            delete window.__mzAiWebPending[reqId];
            tryNext();
          }
        }, 22000);
        window.__mzAiWebPending[reqId] = function (res) {
          clearTimeout(timer);
          if (res && res.ok && String(res.text || "").trim()) {
            if (typeof mzShowToast === "function") mzShowToast("🌐 Dijawab via App Web: " + appId);
            resolve({ text: String(res.text).trim(), provider: "app:" + appId });
          } else {
            tryNext();
          }
        };
        try {
          window.AndroidLauncher.askAiWebApp(appId, promptText, reqId);
        } catch (e) {
          clearTimeout(timer);
          delete window.__mzAiWebPending[reqId];
          tryNext();
        }
      };
      tryNext();
    });
  }

  async function callWorkerForAgent(agent, promptText, riwayatArr, sharedRefs) {
    const engineMode = (typeof window.mzBmGetEngineMode === "function") ? window.mzBmGetEngineMode() : "hybrid";
    if (engineMode === "app_first" && window.AndroidLauncher && typeof window.AndroidLauncher.askAiWebApp === "function") {
      try {
        return await callAiWebAppFallback(agent, promptText);
      } catch (_wfErr) {
        if (typeof mzShowToast === "function") mzShowToast("🔄 App Web gagal, beralih ke mesin API...");
      }
    }
    const cfg = window.MZ_CONFIG || {};
    const workerUrl = String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").trim();
    const gasUrl = String(cfg.GAS_WEBAPP_URL || "").trim();
    const token = getMzToken();
    const primaryEng = agent.engine || "gemini";
    if (engineMode !== "app_first" && window.MZ_BYOK && typeof window.MZ_BYOK.hasAnyKey === "function" && window.MZ_BYOK.hasAnyKey()) {
      try {
        const byokRes = await window.MZ_BYOK.callChat(primaryEng, promptText, { timeoutMs: 32000 });
        if (byokRes && byokRes.text) {
          const stElByok = document.getElementById("statusBahtsulBar");
          if (stElByok) {
            const pLbl = byokRes.provider === "byok:local" ? "🖥️ Lokal AI" : ("🔑 BYOK " + String(byokRes.provider || "").replace(/^byok:/i, "").toUpperCase());
            stElByok.textContent = pLbl + " menjawab untuk " + (agent.nama || "AI") + "...";
          }
          return { text: byokRes.text, provider: byokRes.provider || "byok" };
        }
      } catch (_byokErr) {
        if (typeof mzShowToast === "function") mzShowToast("🔄 Key pribadi/Lokal AI gagal, beralih ke server...");
      }
    }
    window.__mzDeadEngines = window.__mzDeadEngines || {};
    const candidates = [primaryEng, "gemini", "groq", "cloudflare", "pollinations", "cohere", "openrouter"].filter(function (v, i, arr) {
      return v && arr.indexOf(v) === i && !window.__mzDeadEngines[v];
    });
    if (!candidates.length) candidates.push("gemini", "groq", "cloudflare", "pollinations", "cohere");
    const compactHist = compactRiwayat(riwayatArr);
    let lastErr = null;

    for (let i = 0; i < candidates.length; i++) {
      const eng = candidates[i];
      const payload = {
        action: "diskusiLanjutanIlmiah",
        args: [{
          pertanyaanAwal: "",
          jawabanAwal: "",
          referensi: Array.isArray(sharedRefs) ? sharedRefs : [],
          riwayat: compactHist,
          pertanyaanDiskusi: promptText,
          aiConfig: {
            style: (agent && agent._styleOverride) ? agent._styleOverride : "ringkas",
            modelUtama: eng
          }
        }]
      };
      if (token) payload.token = token;
      try {
        const res = await fetchJsonWithTimeout(workerUrl, payload, 35000);
        const usedProv = res.provider || eng;
        if (i > 0 || (usedProv && usedProv !== primaryEng)) {
          if (typeof mzShowToast === "function") mzShowToast("🔄 Mesin AI dialihkan: " + primaryEng + " → " + usedProv);
          const stEl = document.getElementById("statusBahtsulBar");
          if (stEl) stEl.textContent = "🔄 " + (agent.nama || "AI") + " beralih mesin: " + primaryEng + " → " + usedProv;
        }
        return { text: res.text, provider: usedProv };
      } catch (err) {
        lastErr = err;
        if (err && /HTTP\s*(401|402|403)|User not found|Unauthorized|invalid_api_key|API key not valid|insufficient|credit/i.test(String(err.message || ""))) {
          window.__mzDeadEngines[eng] = true;
        }
        const msg = String((err && err.message) || err || "");
        if (/AbortError|abort|timeout/i.test(msg)) {
          lastErr = new Error("Waktu tunggu habis (timeout) ke server AI (" + eng + ").");
        }
        // Jika kena HTTP 429 rate-limit, jeda sebentar lalu coba ulang ke Worker (JANGAN fallback ke GAS lama yang memicu 'token tidak valid')
        if (/429|terlalu banyak/i.test(msg)) {
          const mSec = msg.match(/(\d+)\s*detik/i);
          const waitMs = Math.min(8000, Math.max(2500, (mSec ? Number(mSec[1]) : 4) * 1000));
          await delayMs(waitMs);
          try {
            const retryRes = await fetchJsonWithTimeout(workerUrl, payload, 40000);
            return { text: retryRes.text, provider: retryRes.provider || eng };
          } catch (e2) {
            lastErr = e2;
          }
        }
        if (i < candidates.length - 1) await delayMs(900);
      }
    }

    const baseMsg = String((lastErr && lastErr.message) || "Failed to fetch");
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      throw new Error("Tidak ada koneksi internet. Periksa Wi-Fi/data seluler lalu coba lagi.");
    }
    if (/failed to fetch|networkerror|load failed/i.test(baseMsg)) {
      throw new Error("Koneksi ke server AI terputus (Failed to fetch). Pastikan internet aktif, lalu coba tekan Mulai Musyawarah lagi.");
    }
    // Cadangan darurat gratis otomatis (Pollinations tanpa key) bila semua server API habis/error
    if (!window.__mzDeadEngines["pollinations_direct"]) {
      try {
        const pollCtrl = (typeof AbortController !== "undefined") ? new AbortController() : null;
        const pollTimer = pollCtrl ? setTimeout(function () { pollCtrl.abort(); }, 22000) : null;
        const pr = await fetch("https://text.pollinations.ai/openai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: "openai",
            messages: [{ role: "user", content: promptText }]
          }),
          signal: pollCtrl ? pollCtrl.signal : undefined
        });
        if (pollTimer) clearTimeout(pollTimer);
        if (pr.ok) {
          const pd = await pr.json().catch(function () { return {}; });
          const pTxt = (pd && pd.choices && pd.choices[0] && pd.choices[0].message && pd.choices[0].message.content) || "";
          if (pTxt) {
            if (typeof mzShowToast === "function") mzShowToast("🔄 Mesin utama gagal, otomatis beralih ke Pollinations gratis");
            return { text: String(pTxt).trim(), provider: "pollinations" };
          }
        } else if (pr.status === 401 || pr.status === 403) {
          window.__mzDeadEngines["pollinations_direct"] = true;
        }
      } catch (_pErr) {}
    }
    if (engineMode !== "api_only" && window.AndroidLauncher && typeof window.AndroidLauncher.askAiWebApp === "function") {
      if (typeof mzShowToast === "function") mzShowToast("🔄 Semua API penuh/gagal — beralih ke Aplikasi AI Web...");
      const stEl = document.getElementById("statusBahtsulBar");
      if (stEl) stEl.textContent = "🌐 Beralih ke Aplikasi AI Web (" + ((agent && agent.app) || "gemini") + ") karena kuota API penuh...";
      try {
        return await callAiWebAppFallback(agent, promptText);
      } catch (webErr) {
        throw new Error(baseMsg + " | App Web: " + (webErr.message || "gagal"));
      }
    }
    throw new Error(baseMsg);
  }

  function renderAgentCards() {
    const wrap = document.getElementById("mzBmAgentGrid");
    const countBadge = document.getElementById("mzBmParticipantCount");
    const btnAdd = document.getElementById("mzBmBtnAddPeserta");
    if (!wrap) return;

    const { core, custom, all } = loadAllParticipants();
    const curModeCards = (typeof window.mzBmGetMode === "function") ? window.mzBmGetMode() : "bahtsul";
    const visibleList = curModeCards === "versus"
      ? all.filter(function (x) { return x.id !== "hakim"; })
      : all;
    const apps = getExtApps();
    if (countBadge) countBadge.textContent = curModeCards === "versus"
      ? "6 PESERTA (3 vs 3) + HAKIM (NETRAL)"
      : (visibleList.length + " / 10 PESERTA");
    if (btnAdd) {
      const full = custom.length >= MAX_CUSTOM;
      btnAdd.disabled = full;
      btnAdd.textContent = full ? "Maks. 10 Peserta" : "＋ Tambah Peserta (" + custom.length + "/4)";
    }

    const vsPicks = (window.MZ_BM_MODES && window.MZ_BM_MODES.getVersusPicks) ? window.MZ_BM_MODES.getVersusPicks() : { bahtsul: [], ilmiah: [] };
    const bPoolAll = (window.MZ_BM_MODES && window.MZ_BM_MODES.getBahtsulPool) ? window.MZ_BM_MODES.getBahtsulPool() : [];
    const iPoolAll = (window.MZ_BM_MODES && window.MZ_BM_MODES.getIlmiahPool) ? window.MZ_BM_MODES.getIlmiahPool() : [];
    wrap.innerHTML = visibleList.map(function (a, idx) {
      let vsSwapHtml = "";
      if (curModeCards === "versus" && (a.kubu === "bahtsul" || a.kubu === "ilmiah")) {
        const isB = a.kubu === "bahtsul";
        const pool = isB ? bPoolAll : iPoolAll;
        const rawId = String(a.id || "").replace(/^[bi]_/, "");
        const slotIdx = isB ? idx : Math.max(0, idx - 3);
        vsSwapHtml = '<label style="grid-column:1/-1;margin-bottom:4px;">' +
          '<span>Ganti Peserta ' + (isB ? 'Kubu Bahtsul' : 'Kubu Diskusi') + ' (Slot ' + (slotIdx + 1) + ')</span>' +
          '<select onchange="mzBmSwapVersusSlot(\'' + (isB ? 'bahtsul' : 'ilmiah') + '\',' + slotIdx + ',this.value)">' +
          pool.map(function (p) {
            return '<option value="' + escapeHTML(p.id) + '" ' + (p.id === rawId ? 'selected' : '') + '>' + escapeHTML(p.nama + ' — ' + p.gelar) + '</option>';
          }).join("") +
          '</select></label>';
      }
      const ringkasTxt = a.ringkas || (String(a.watak || "").split(/(?<=[.!?])\s+/)[0] || "").slice(0, 125);
      const numStr = (idx + 1 < 10 ? "0" : "") + (idx + 1);
      return `
        <article class="mz-bm-agent-card ${a.isCore ? "" : "is-custom"}">
          <div class="mz-bm-agent-top">
            <span class="mz-bm-agent-num">${numStr}</span>
            <strong class="mz-bm-agent-name">${escapeHTML(a.nama)}</strong>
            ${a.isCore ? "" : `<button type="button" class="mz-bm-del-btn" title="Hapus peserta" onclick="mzBmHapusPeserta('${escapeHTML(a.id)}')">✕</button>`}
          </div>
          <div class="mz-bm-agent-role">${escapeHTML(a.gelar)}${a.isCore ? "" : " · Tambahan"}</div>
          <p class="mz-bm-agent-desc">${escapeHTML(ringkasTxt)}</p>
          <div class="mz-bm-card-foot">
            <button type="button" class="mz-bm-btn-xs" onclick="mzBmToggleEditSatu('${escapeHTML(a.id)}')">✎ Edit Karakter</button>
          </div>
          <div class="mz-bm-inline-ed" id="mzBmInlineEd_${escapeHTML(a.id)}" style="display:none;">
            <div class="mz-bm-card-ai-pick">
              ${vsSwapHtml}
              <label>
                <span>Mesin AI</span>
                <select id="mzBmInlineEng_${escapeHTML(a.id)}" onchange="mzBmSetAgentAI('${escapeHTML(a.id)}', 'engine', this.value)">
                  ${ENGINE_LIST.map(function (e) {
                    return `<option value="${e.id}" ${e.id === a.engine ? "selected" : ""}>${e.label}</option>`;
                  }).join("")}
                </select>
              </label>
              <label>
                <span>Aplikasi AI</span>
                <select id="mzBmInlineApp_${escapeHTML(a.id)}" onchange="mzBmSetAgentAI('${escapeHTML(a.id)}', 'app', this.value)">
                  ${apps.map(function (ap) {
                    return `<option value="${escapeHTML(ap.id)}" ${ap.id === a.app ? "selected" : ""}>${escapeHTML(ap.name)}</option>`;
                  }).join("")}
                </select>
              </label>
            </div>
            <textarea id="mzBmInlineTa_${escapeHTML(a.id)}" rows="6" placeholder="Deskripsi karakter lengkap (2 paragraf)...">${escapeHTML(a.watak)}</textarea>
            <div class="mz-bm-inline-ed-acts">
              <button type="button" class="mz-bm-btn-xs is-accent" onclick="mzBmSimpanSatu('${escapeHTML(a.id)}')">Simpan</button>
              <button type="button" class="mz-bm-btn-xs" onclick="mzBmToggleEditSatu('${escapeHTML(a.id)}')">Batal</button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }


  function makeShortBubble(txt) {
    const clean = String(txt || "").replace(/[#*|>`]+/g, " ").replace(/\s+/g, " ").trim();
    if (clean.length <= 130) return clean;
    return clean.slice(0, 127).trim() + "…";
  }

  let sailWaitResolver = null;
  window.mzBmSubmitSail = function () {
    const inp = document.getElementById("mzBmSailNote");
    const msg = document.getElementById("mzBmSailPromptMsg");
    const val = (inp ? inp.value : "").trim();
    if (!val) {
      if (msg) { msg.style.display = "block"; msg.textContent = "Tulis dulu konfirmasi Sail sebelum menekan Kirim."; }
      return;
    }
    if (msg) msg.style.display = "none";
    if (sailWaitResolver) {
      const fn = sailWaitResolver;
      sailWaitResolver = null;
      fn({ mode: "user", text: val });
    } else if (typeof mzShowToast === "function") {
      mzShowToast("Catatan Sail siap dipakai saat musyawarah berlangsung.");
    }
  };
  window.mzBmSkipSailAuto = function () {
    const msg = document.getElementById("mzBmSailPromptMsg");
    if (msg) msg.style.display = "none";
    if (sailWaitResolver) {
      const fn = sailWaitResolver;
      sailWaitResolver = null;
      fn({ mode: "auto", text: "" });
    }
  };

  function extractIntiTag(txt) {
    const m = String(txt || "").match(/\[\s*INTI\s*:\s*([^\]]+)\]/i);
    return m ? m[1].trim() : "";
  }

  function stripStanceTag(txt) {
    return String(txt || "")
      .replace(/\[\s*STANCE\s*:\s*(PRO|KONTRA|NETRAL)\s*\]/gi, "")
      .replace(/\[\s*REPLY_TO\s*:\s*[^\]]+\]/gi, "")
      .replace(/\[\s*INTI\s*:\s*[^\]]+\]/gi, "")
      .trim();
  }

  function detectReplyTarget(speakerAgent, rawText, allPembahas) {
    const s = String(rawText || "");
    const m = s.match(/\[\s*REPLY_TO\s*:\s*([^\]]+)\]/i);
    const pool = (allPembahas || []).filter(function (a) { return a && speakerAgent && a.id !== speakerAgent.id; });
    if (m) {
      const wanted = m[1].trim().toLowerCase();
      const found = pool.find(function (a) {
        return a.nama.toLowerCase() === wanted || a.nama.toLowerCase().indexOf(wanted) !== -1 || wanted.indexOf(a.nama.toLowerCase()) !== -1;
      });
      if (found) return found;
    }
    const low = stripStanceTag(s).toLowerCase();
    for (let i = 0; i < pool.length; i++) {
      const nm = pool[i].nama.replace(/['’`]/g, "").toLowerCase();
      const nmRaw = pool[i].nama.toLowerCase();
      if (nmRaw && low.indexOf(nmRaw) !== -1) return pool[i];
      if (nm && nm.length >= 3 && low.replace(/['’`]/g, "").indexOf(nm) !== -1) return pool[i];
    }
    return null;
  }

  function detectStance(agent, rawText) {
    if (!agent || agent.id === "ahmad" || agent.id === "ali" || agent.id === "sail") return "NETRAL";
    const s = String(rawText || "");
    const m = s.match(/\[\s*STANCE\s*:\s*(PRO|KONTRA|NETRAL)\s*\]/i);
    if (m) return m[1].toUpperCase();
    const low = s.toLowerCase();
    const kontraScore = (low.match(/\b(haram|dilarang|tidak boleh|batal|tidak sah|menolak|bantah|keliru|lemah|dha'if|ketat|hati-hati|makruh)\b/g) || []).length;
    const proScore = (low.match(/\b(boleh|halal|mubah|sah|sunnah|wajib|mendukung|maslahat|keringanan|rukhsah|taisir|diperbolehkan)\b/g) || []).length;
    if (kontraScore > proScore) return "KONTRA";
    if (proScore > kontraScore) return "PRO";
    return "NETRAL";
  }

  function renderStage3D(activeId, bubbleText) {
    const floor = document.getElementById("mzBmStageFloor");
    if (!floor) return;
    const { core, custom } = loadAllParticipants();
    const mod = core[0];     // AHMAD (Moderator) — di depan Ahli Tarjih
    const tarjih = core[5];  // ALI (Ahli Tarjih) — di meja pimpinan belakang
    const rojih = core[1];
    const dhiya = core[2];
    const zain = core[3];
    const umar = core[4];

    const seatAt = function (id, num, nama, gelar, leftPct, topPct, extraCls) {
      const isAct = activeId && activeId === id;
      const cleanBubble = stripStanceTag(bubbleText || "");
      const bubbleAlign = leftPct < 28 ? "is-b-left" : (leftPct > 72 ? "is-b-right" : "");
      const bubble = (isAct && cleanBubble)
        ? `<div class="mz-bm-hall-bubble ${bubbleAlign}"><strong>${escapeHTML(nama)}:</strong> ${escapeHTML(makeShortBubble(cleanBubble))}</div>`
        : "";
      return `<div class="mz-bm-pin ${extraCls || ""} ${isAct ? "is-speaking" : ""}" style="left:${leftPct}%;top:${topPct}%;" data-seat="${escapeHTML(id)}">
        ${bubble}
        <div class="mz-bm-pin-tag">
          <span class="mz-bm-pin-num">${escapeHTML(num)}</span>
          <strong>${escapeHTML(nama)}</strong>
          <small>${escapeHTML(gelar)}</small>
        </div>
      </div>`;
    };

    const stMode = (typeof window.mzBmGetMode === "function") ? window.mzBmGetMode() : "bahtsul";
    let html = "";
    if (stMode === "versus") {
      // Arena Debat 2 Kubu (versus-arena.jpg): 3 Kiri (Bahtsul), Hakim Tengah (Podium), 3 Kanan (Diskusi)
      const bSide = core.slice(1, 4);
      const iSide = core.slice(4, 7);
      const bCoords = [[25, 72], [33, 72], [41, 72]];
      const iCoords = [[59, 72], [67, 72], [75, 72]];
      html += seatAt(mod.id, "M", mod.nama, "Mod. Netral", 50, 68, "is-mod");
      html += seatAt("sail", "S", "SAIL", "Penanya", 50, 86, "is-sail");
      bSide.forEach(function (ag, i) {
        html += seatAt(ag.id, String(i + 1), ag.nama, "Bahtsul", bCoords[i][0], bCoords[i][1], "");
      });
      iSide.forEach(function (ag, i) {
        html += seatAt(ag.id, String(i + 4), ag.nama, "Diskusi", iCoords[i][0], iCoords[i][1], "");
      });
    } else if (stMode === "ilmiah") {
      // Auditorium Kampus (campus-auditorium.jpg): Moderator di podium kiri, 5 Panelis sejajar di meja panjang kanan
      const panels = core.slice(1, 6);
      const pCoords = [[54, 59], [61, 59], [68, 59], [75, 59], [82, 59]];
      const extraIl = [[22, 86], [38, 86], [62, 86], [78, 86]];
      html += seatAt(mod.id, "M", mod.nama, "Moderator", 47, 63, "is-mod");
      html += seatAt("sail", "S", "PENANYA", "Audiens", 34, 72, "is-sail");
      panels.forEach(function (ag, i) {
        html += seatAt(ag.id, String(i + 1), ag.nama, ag.gelar.replace(/^Ahli\s+/i, "").slice(0, 14), pCoords[i][0], pCoords[i][1], "");
      });
      custom.slice(0, 4).forEach(function (c, i) {
        html += seatAt(c.id, String(6 + i), c.nama, c.gelar, extraIl[i][0], extraIl[i][1], "is-custom-seat");
      });
    } else {
      // Aula Klasik Bahtsul Masail (bahtsul-hall-3d.jpg)
      const extraCoords = [[14, 88], [34, 88], [66, 88], [86, 88]];
      html += seatAt(tarjih.id, "1", tarjih.nama, "Ahli Tarjih", 50, 50, "is-tarjih");
      html += seatAt(mod.id, "2", mod.nama, "Moderator", 50, 61, "is-mod");
      html += seatAt("sail", "S", "SAIL", "Penanya", 71, 61, "is-sail");
      html += seatAt(rojih.id, "3", rojih.nama, "Ahli Fikih", 20, 74, "");
      html += seatAt(dhiya.id, "4", dhiya.nama, "Turats", 38, 74, "");
      html += seatAt(zain.id, "5", zain.nama, "Analis Dalil", 62, 74, "");
      html += seatAt(umar.id, "6", umar.nama, "Kritik & Nalar", 80, 74, "");
      custom.slice(0, 4).forEach(function (c, i) {
        const [lx, ty] = extraCoords[i];
        html += seatAt(c.id, String(7 + i), c.nama, c.gelar, lx, ty, "is-custom-seat");
      });
    }
    floor.innerHTML = html;
  }
  window.mzBmRenderStage3D = renderStage3D;

  function buatKartuPercakapan(sesiNum, judulSesi, agent, htmlBody, isFinal, usedProvider) {
    const el = document.createElement("article");
    el.className = "mz-bm-session-card" + (isFinal ? " is-final" : "");
    const rawProv = String(usedProvider || "").trim();
    const isWebApp = /^app:/i.test(rawProv);
    const isByok = /^byok:/i.test(rawProv);
    const isLocalAi = /^byok:local$/i.test(rawProv);
    const webAppId = isWebApp ? rawProv.replace(/^app:/i, "") : "";
    const byokProv = isByok ? rawProv.replace(/^byok:/i, "").toUpperCase() : "";
    const activeBadgeHtml = isWebApp
      ? `<span class="mz-bm-tag" style="background:#0f766e;color:#fff;font-weight:800;box-shadow:0 0 8px rgba(15,118,110,0.45);">🌐 ${escapeHTML(getAppName(webAppId).toUpperCase())} AKTIF</span>`
      : (isLocalAi
        ? `<span class="mz-bm-tag" style="background:#1d4ed8;color:#fff;font-weight:800;box-shadow:0 0 8px rgba(29,78,216,0.4);">🖥️ LOKAL AI AKTIF</span>`
        : (isByok
          ? `<span class="mz-bm-tag" style="background:#8a1f4b;color:#fff;font-weight:800;box-shadow:0 0 8px rgba(138,31,75,0.4);">🔑 ${escapeHTML(byokProv)} BYOK</span>`
          : (rawProv
            ? `<span class="mz-bm-tag" style="background:#7c2d12;color:#fef3c7;font-weight:800;">⚡ ${escapeHTML(getEngineLabel(rawProv).toUpperCase())} AKTIF</span>`
            : (agent ? `<span class="mz-bm-tag">⚡ ${escapeHTML(getEngineLabel(agent.engine).toUpperCase())}</span><span class="mz-bm-tag is-soft">${escapeHTML(getAppName(agent.app))}</span>` : ""))));
    el.innerHTML = `
      <div class="mz-bm-session-head">
        <span class="mz-bm-session-badge">SESI ${sesiNum}</span>
        <strong>${escapeHTML(agent ? (agent.nama + " · " + agent.gelar) : judulSesi)}</strong>
        <div class="mz-bm-head-tags">
          ${activeBadgeHtml}
        </div>
      </div>
      <div class="mz-bm-session-sub">${escapeHTML(judulSesi)}</div>
      <div class="mz-bm-session-body">${htmlBody}</div>
    `;
    return el;
  }

  window.MZAI_MODULES.bahtsul = function (content) {
    document.body.classList.add("in-bahtsul");
    const apps = getExtApps();

    content.innerHTML = `
      <div class="mz-bm-shell">
        <header class="mz-bm-topbar">
          <button type="button" class="mz-bm-back-btn" onclick="mzBmKembali()">← Kembali</button>
          <div class="mz-bm-title-wrap">
            <h1 class="mz-bm-title">BAHTSUL MASAIL AI</h1>
          </div>
          <button type="button" class="mz-bm-cfg-btn" onclick="mzBmBukaPengaturan()" title="Atur Fan & Madzhab">⚙ Keilmuan</button>
        </header>

        <!-- Dewan Enam Agen + Maks 4 Peserta Tambahan (total maks 10) -->
        <section class="mz-bm-section">
          <div class="mz-bm-sec-head">
            <div class="mz-bm-sec-title-row">
              <strong>DEWAN MUSYAWARAH</strong>
              <span id="mzBmParticipantCount" class="mz-bm-count-pill">6 / 10 PESERTA</span>
            </div>
            <div class="mz-bm-sec-tools">
              <select id="mzBmEngineModeSel" class="mz-bm-btn-sm" title="Mode kerja sama mesin AI" onchange="mzBmSetEngineMode(this.value)" style="cursor:pointer;">
                <option value="hybrid">⚡ Hybrid: API → App Web</option>
                <option value="app_first">🌐 App Web → API</option>
                <option value="api_only">🔌 API Saja</option>
              </select>
              <button type="button" class="mz-bm-btn-sm is-accent" id="mzBmBtnAddPeserta" onclick="mzBmToggleFormTambah()">＋ Tambah Peserta (0/4)</button>
              <button type="button" class="mz-bm-btn-sm" onclick="mzBmResetKarakterAgen()">↺ Default</button>
            </div>
          </div>

          <!-- Form Tambah Peserta Baru -->
          <div id="mzBmAddForm" class="mz-bm-add-form" style="display:none;">
            <div class="mz-bm-add-title">Tambah Peserta Musyawarah Baru (Maksimal 4 Peserta Tambahan)</div>
            <div class="mz-bm-add-grid">
              <label><span>Nama Peserta</span><input type="text" id="mzBmNewNama" placeholder="Contoh: HASAN"></label>
              <label><span>Gelar (Ahli...)</span><input type="text" id="mzBmNewGelar" placeholder="Contoh: Ahli Muamalah"></label>
              <label><span>Mesin AI</span>
                <select id="mzBmNewEngine">
                  ${ENGINE_LIST.map(function (e) { return `<option value="${e.id}">${e.label}</option>`; }).join("")}
                </select>
              </label>
              <label><span>Aplikasi AI</span>
                <select id="mzBmNewApp">
                  ${apps.map(function (ap) { return `<option value="${escapeHTML(ap.id)}">${escapeHTML(ap.name)}</option>`; }).join("")}
                </select>
              </label>
            </div>
            <label class="mz-bm-add-full">
              <span>Karakter, Sifat &amp; Keahlian (bisa 1–2 paragraf)</span>
              <textarea id="mzBmNewWatak" rows="4" placeholder="Jelaskan karakter, gaya berpendapat, dan bidang keahlian peserta..."></textarea>
            </label>
            <div class="mz-bm-ed-actions">
              <button type="button" class="mz-bm-btn-sm is-accent" onclick="mzBmSimpanPesertaBaru()">✓ Tambahkan ke Forum</button>
              <button type="button" class="mz-bm-btn-sm" onclick="mzBmToggleFormTambah()">Batal</button>
            </div>
          </div>

          <div id="mzBmAgentGrid" class="mz-bm-agent-grid"></div>
        </section>

        <!-- Kolom Pertanyaan & Sail (Penanya) -->
        <section class="mz-bm-question-box">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;padding-bottom:8px;border-bottom:1px solid var(--pk-border,rgba(128,128,128,0.2));">
            <div style="display:flex;gap:6px;flex-wrap:wrap;" role="group" aria-label="Pilih Mode Sidang">
              <button type="button" id="mzBmModeBahtsul" class="mz-bm-btn-sm is-accent" aria-pressed="true" onclick="mzBmSetMode('bahtsul')">⚖️ Mode Bahtsul Masail</button>
              <button type="button" id="mzBmModeIlmiah" class="mz-bm-btn-sm" aria-pressed="false" onclick="mzBmSetMode('ilmiah')">🎓 Mode Diskusi Ilmiah</button>
              <button type="button" id="mzBmModeVersus" class="mz-bm-btn-sm" aria-pressed="false" onclick="mzBmSetMode('versus')">⚔️ Bahtsul vs Ilmiah</button>
            </div>
            <small id="mzBmModeHint" style="font-size:11.5px;opacity:.82;">Referensi otomatis: Kitab Maktabah + Arsip Hasil Bahtsul.</small>
          </div>
          <div id="mzBmVersusPickerWrap" style="display:none;"></div>
          <div class="mz-bm-q-grid">
            <div class="mz-bm-q-col">
              <label for="masalah">MASALAH YANG AKAN DIMUSYAWARAHKAN</label>
              <textarea id="masalah" rows="3" placeholder="Tuliskan persoalan fikih atau pertanyaan yang akan dimusyawarahkan..."></textarea>
            </div>
            <div class="mz-bm-q-col">
              <label for="mzBmSailNote">KOLOM SAIL (PENANYA — KONFIRMASI DUDUK MASALAH)</label>
              <textarea id="mzBmSailNote" rows="2" placeholder="Jawab klarifikasi peserta di sini agar pembahasan tidak melebar..."></textarea>
              <div class="mz-bm-sail-acts">
                <button type="button" id="mzBmBtnKirimSail" class="mz-bm-btn-sm is-accent" onclick="mzBmSubmitSail()">📨 Kirim Konfirmasi Sail</button>
                <button type="button" id="mzBmBtnAutoSail" class="mz-bm-btn-sm" onclick="mzBmSkipSailAuto()">↻ Biar Sail AI Jawab</button>
              </div>
              <div id="mzBmSailPromptMsg" class="mz-bm-sail-msg" style="display:none;"></div>
            </div>
          </div>
          <button id="btnMulaiMusyawarah" type="button" class="mz-bm-start-btn" onclick="startDiscussion()">
            ✦ MULAI MUSYAWARAH MAJELIS (6 SESI + SAIL)
          </button>
        </section>

        <!-- Panggung 3D Nyata Aula Bahtsul Masail + Avatar & Gelembung Dialog Komik -->
        <section class="mz-bm-stage-wrap" aria-label="Aula 3D Majelis Bahtsul Masail">
          <div class="mz-bm-stage-title" id="mzBmStageTitle">✦ AULA 3D MAJLIS BAHTSUL MASAIL</div>
          <div class="mz-bm-hall-viewport">
            <img src="./bahtsul-hall-3d.jpg" alt="Panggung Diskusi" class="mz-bm-hall-bg" id="mzBmStageBgImg">
            <div class="mz-bm-hall-overlay" id="mzBmStageFloor"></div>
          </div>
          <div class="mz-bm-stage-hint" id="mzBmStageHint">Ahli Tarjih di meja pimpinan belakang · Moderator di depannya · Sail di kanan · Peserta yang bicara menyala dengan gelembung dialog komik.</div>
        </section>

        <!-- Tombol Simpan & Ekspor mewah 4 kolom rata kanan-kiri -->
        <section class="mz-bm-export-bar">
          <button type="button" class="mz-bm-export-btn" onclick="simpanBahtsulKeArsip()">🗂 Simpan ke Arsip</button>
          <button type="button" class="mz-bm-export-btn" onclick="simpanHasilBahtsulKeDrive()">☁ Simpan ke Drive</button>
          <button type="button" class="mz-bm-export-btn" onclick="eksporPdfBahtsul()">📄 Ekspor PDF</button>
          <button type="button" class="mz-bm-export-btn" onclick="eksporWordBahtsul()">📝 Ekspor Word</button>
        </section>

        <div id="statusBahtsulBar" class="mz-bm-status">Siap bermusyawarah. Setiap agen menggunakan mesin AI &amp; karakter yang dipilih di kartunya masing-masing.</div>

        <!-- Transkrip Musyawarah 3 Kolom Bersekat Lurus per Sesi (PRO | NETRAL | KONTRA) -->
        <section id="discussionResult" class="mz-bm-results-banded">
          <div class="mz-bm-band-master-head">
            <div class="is-pro">PRO / BOLEH / LONGGAR</div>
            <div class="is-center">NETRAL (MODERATOR · TARJIH · SAIL)</div>
            <div class="is-kontra">KONTRA / KETAT / KRITIS</div>
          </div>
          <div id="mzBmSessionBands" class="mz-bm-session-bands"></div>
        </section>
      </div>
    `;

    renderAgentCards();
    if (typeof window.mzBmSetMode === "function") window.mzBmSetMode(window.mzBmGetMode());
    renderStage3D(null, '');
    const emSel = document.getElementById("mzBmEngineModeSel"); if (emSel && window.mzBmGetEngineMode) emSel.value = window.mzBmGetEngineMode();
  };

  window.mzBmKembali = function () {
    document.body.classList.remove("in-bahtsul");
    if (typeof goHome === "function") goHome();
    else if (typeof openPage === "function") openPage("home");
  };

  window.mzBmBukaPengaturan = function () {
    document.body.classList.remove("in-bahtsul");
    if (typeof openPage === "function") {
      openPage("pengaturan");
      setTimeout(function () { if (typeof bukaPengaturan === "function") bukaPengaturan("keilmuan"); }, 60);
    }
  };

  window.mzBmSetAgentAI = function (agentId, field, value) {
    const map = loadJson(KUNCI_PILIHAN_AI_AGEN, {});
    map[agentId] = map[agentId] || {};
    map[agentId][field] = value;
    saveJson(KUNCI_PILIHAN_AI_AGEN, map);
    if (typeof mzShowToast === "function") {
      mzShowToast(field === "engine" ? ("Mesin AI agen diatur ke " + getEngineLabel(value)) : ("Aplikasi AI agen diatur ke " + getAppName(value)));
    }
  };

  window.mzBmToggleEditSatu = function (agentId) {
    const box = document.getElementById("mzBmInlineEd_" + agentId);
    if (!box) return;
    box.style.display = (box.style.display === "none" || !box.style.display) ? "block" : "none";
  };

  window.mzBmSimpanSatu = function (agentId) {
    const ta = document.getElementById("mzBmInlineTa_" + agentId);
    const engSel = document.getElementById("mzBmInlineEng_" + agentId);
    const appSel = document.getElementById("mzBmInlineApp_" + agentId);
    const val = (ta ? ta.value : "").trim();
    if (!val) { alert("Karakter tidak boleh kosong."); return; }
    if (engSel || appSel) {
      const aiMap = loadJson(KUNCI_PILIHAN_AI_AGEN, {});
      aiMap[agentId] = aiMap[agentId] || {};
      if (engSel) aiMap[agentId].engine = engSel.value;
      if (appSel) aiMap[agentId].app = appSel.value;
      saveJson(KUNCI_PILIHAN_AI_AGEN, aiMap);
    }
    const isCore = DEFAULT_CORE_AGENTS.some(function (d) { return d.id === agentId; });
    if (isCore) {
      const ov = loadJson(KUNCI_KARAKTER_INTI, {});
      ov[agentId] = val;
      saveJson(KUNCI_KARAKTER_INTI, ov);
    } else {
      const list = loadJson(KUNCI_PESERTA_TAMBAHAN, []);
      const idx = list.findIndex(function (c) { return c.id === agentId; });
      if (idx !== -1) {
        list[idx].watak = val;
        saveJson(KUNCI_PESERTA_TAMBAHAN, list);
      }
    }
    renderAgentCards();
    if (typeof mzShowToast === "function") mzShowToast("Karakter agen berhasil diperbarui.");
  };

  window.mzBmToggleFormTambah = function () {
    const form = document.getElementById("mzBmAddForm");
    if (!form) return;
    const { custom } = loadAllParticipants();
    if (form.style.display === "none" || !form.style.display) {
      if (custom.length >= MAX_CUSTOM) {
        alert("Maksimal 4 peserta tambahan (total 10 peserta).");
        return;
      }
      form.style.display = "block";
    } else {
      form.style.display = "none";
    }
  };

  window.mzBmSimpanPesertaBaru = function () {
    const nama = (document.getElementById("mzBmNewNama")?.value || "").trim().toUpperCase();
    const gelar = (document.getElementById("mzBmNewGelar")?.value || "").trim();
    const watak = (document.getElementById("mzBmNewWatak")?.value || "").trim();
    const engine = document.getElementById("mzBmNewEngine")?.value || "gemini";
    const app = document.getElementById("mzBmNewApp")?.value || "gemini";

    if (!nama || !gelar || !watak) {
      alert("Lengkapi Nama, Gelar, dan Karakter peserta terlebih dahulu.");
      return;
    }
    const list = loadJson(KUNCI_PESERTA_TAMBAHAN, []);
    if (list.length >= MAX_CUSTOM) {
      alert("Maksimal 4 peserta tambahan.");
      return;
    }
    const id = "custom_" + Date.now();
    list.push({ id: id, nama: nama, gelar: gelar, watak: watak, engine: engine, app: app });
    saveJson(KUNCI_PESERTA_TAMBAHAN, list);
    const aiMap = loadJson(KUNCI_PILIHAN_AI_AGEN, {});
    aiMap[id] = { engine: engine, app: app };
    saveJson(KUNCI_PILIHAN_AI_AGEN, aiMap);

    ["mzBmNewNama", "mzBmNewGelar", "mzBmNewWatak"].forEach(function (fid) {
      const el = document.getElementById(fid);
      if (el) el.value = "";
    });
    const form = document.getElementById("mzBmAddForm");
    if (form) form.style.display = "none";
    renderAgentCards();
    renderStage3D(null, '');
    if (typeof mzShowToast === "function") mzShowToast(nama + " berhasil ditambahkan ke forum musyawarah.");
  };

  window.mzBmHapusPeserta = function (id) {
    if (!confirm("Hapus peserta tambahan ini dari forum musyawarah?")) return;
    const list = loadJson(KUNCI_PESERTA_TAMBAHAN, []).filter(function (c) { return c.id !== id; });
    saveJson(KUNCI_PESERTA_TAMBAHAN, list);
    renderAgentCards();
    renderStage3D(null, '');
  };

  window.mzBmResetKarakterAgen = function () {
    if (!confirm("Kembalikan karakter 6 agen utama ke deskripsi 2 paragraf default?")) return;
    try {
      localStorage.removeItem(KUNCI_KARAKTER_INTI);
      localStorage.removeItem(KUNCI_PILIHAN_AI_AGEN);
    } catch (e) {}
    renderAgentCards();
    if (typeof mzShowToast === "function") mzShowToast("Karakter 6 agen dikembalikan ke default.");
  };

  const KUNCI_MODE_BM = "mzai_bm_mode_v1";
  window.mzBmGetMode = function () {
    try {
      const m = localStorage.getItem(KUNCI_MODE_BM);
      return (m === "ilmiah" || m === "versus") ? m : "bahtsul";
    } catch (_) {
      return "bahtsul";
    }
  };
  window.mzBmSetMode = function (mode) {
    const m = (mode === "ilmiah" || mode === "versus") ? mode : "bahtsul";
    try { localStorage.setItem(KUNCI_MODE_BM, m); } catch (_) {}
    const meta = (window.MZ_BM_MODES && window.MZ_BM_MODES.getMeta) ? window.MZ_BM_MODES.getMeta(m) : null;
    const btnBm = document.getElementById("mzBmModeBahtsul");
    const btnIl = document.getElementById("mzBmModeIlmiah");
    const btnVs = document.getElementById("mzBmModeVersus");
    const hint = document.getElementById("mzBmModeHint");
    const ta = document.getElementById("masalah");
    const startBtn = document.getElementById("btnMulaiMusyawarah");
    const stTitle = document.getElementById("mzBmStageTitle");
    const stBg = document.getElementById("mzBmStageBgImg");
    const stHint = document.getElementById("mzBmStageHint");
    if (btnBm) { btnBm.classList.toggle("is-accent", m === "bahtsul"); btnBm.setAttribute("aria-pressed", m === "bahtsul" ? "true" : "false"); }
    if (btnIl) { btnIl.classList.toggle("is-accent", m === "ilmiah"); btnIl.setAttribute("aria-pressed", m === "ilmiah" ? "true" : "false"); }
    if (btnVs) { btnVs.classList.toggle("is-accent", m === "versus"); btnVs.setAttribute("aria-pressed", m === "versus" ? "true" : "false"); }
    if (meta) {
      if (hint) hint.textContent = meta.hint;
      if (ta) ta.placeholder = meta.placeholder;
      if (startBtn) startBtn.textContent = meta.startLabel;
      if (stTitle) stTitle.textContent = meta.stageTitle;
      if (stBg) stBg.src = meta.stageBg;
      if (stHint) stHint.textContent = meta.stageHint;
    }
    const vsWrap = document.getElementById("mzBmVersusPickerWrap");
    if (vsWrap) vsWrap.style.display = "none";
    try { if (typeof renderAgentCards === "function") renderAgentCards(); } catch (_) {}
    try { if (typeof renderStage3D === "function") renderStage3D(null, ""); } catch (_) {}
  };
  window.mzBmRefreshParticipantsUI = function () {
    try { if (typeof renderAgentCards === "function") renderAgentCards(); } catch (_) {}
    try { if (typeof renderStage3D === "function") renderStage3D(null, ""); } catch (_) {}
  };

  async function fetchSharedD1RefsForBahtsul(masalahText, mode) {
    const q = String(masalahText || "").trim();
    const activeMode = (mode === "ilmiah" || mode === "versus") ? mode : "bahtsul";
    const targetSources = activeMode === "versus"
      ? ["kitab", "artikel", "arsip"]
      : (activeMode === "ilmiah" ? ["artikel", "arsip"] : ["kitab", "arsip"]);
    if (!q) return { mode: activeMode, kitab: [], artikel: [], arsip: [], refs: [], text: "" };
    try {
      let d = null;
      if (window.mzD1Hub && typeof window.mzD1Hub.search === "function") {
        d = await window.mzD1Hub.search(q, targetSources, 5);
      } else {
        const cfg = window.MZ_CONFIG || {};
        const base = String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").replace(/\/+$/, "");
        const r = await fetch(base + "/api/d1/unified-search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: q, sources: targetSources, limit: 5 })
        });
        d = await r.json().catch(function () { return null; });
      }
      if (!d || !d.ok) return { kitab: [], artikel: [], arsip: [], refs: [], text: "" };
      const kitab = Array.isArray(d.kitab) ? d.kitab : [];
      const artikel = Array.isArray(d.artikel) ? d.artikel : [];
      const arsip = Array.isArray(d.arsip) ? d.arsip : [];
      const refs = [];
      const lines = [];
      kitab.forEach(function (k) {
        const lbl = "[Maktabah] " + (k.kitab || k.judul || "Kitab") + (k.halaman ? " (Hal. " + k.halaman + ")" : "");
        const snip = String(k.teks || k.snippet || "").replace(/\s+/g, " ").trim().slice(0, 260);
        refs.push({ sumber: lbl, isi: snip, tipe: "kitab", kitabId: k.kitabId || "", halaman: k.halaman || "" });
        lines.push(lbl + ": " + snip);
      });
      artikel.forEach(function (a) {
        const lbl = "[Artikel] " + (a.judul || "Artikel Jurnal") + (a.penulis ? " — " + a.penulis : "");
        const snip = String(a.snippet || a.abstrak || "").replace(/\s+/g, " ").trim().slice(0, 220);
        refs.push({ sumber: lbl, isi: snip, tipe: "artikel", id: a.id || "" });
        lines.push(lbl + ": " + snip);
      });
      arsip.forEach(function (ar) {
        const lbl = "[Arsip] " + (ar.judul || "Arsip Musyawarah") + (ar.kategori ? " (" + ar.kategori + ")" : "");
        const snip = String(ar.snippet || ar.ringkasan || "").replace(/\s+/g, " ").trim().slice(0, 220);
        refs.push({ sumber: lbl, isi: snip, tipe: "arsip", id: ar.id || "" });
        lines.push(lbl + ": " + snip);
      });
      return { mode: activeMode, kitab: kitab, artikel: artikel, arsip: arsip, refs: refs, text: lines.join("\n") };
    } catch (_) {
      return { kitab: [], artikel: [], arsip: [], refs: [], text: "" };
    }
  }

  window.startDiscussion = async function () {
    const masalah = (document.getElementById("masalah")?.value || "").trim();
    const status = document.getElementById("statusBahtsulBar");
    const output = document.getElementById("discussionResult");
    const btn = document.getElementById("btnMulaiMusyawarah");

    if (!masalah) {
      if (status) status.textContent = "Silakan tuliskan persoalan terlebih dahulu.";
      return;
    }

    // === CEK ARSIP DULU (HEMAT KUOTA AI) — PENGUMUMAN MODERATOR ===
    if (!window._mzBmSkipArsipCheck && window.MZArsipAPI && typeof window.MZArsipAPI.search === "function") {
      if (status) status.textContent = "Moderator sedang memeriksa Arsip Musyawarah untuk menghemat kuota...";
      try {
        const matches = await window.MZArsipAPI.search(masalah);
        if (matches && matches.length && output) {
          const escM = (s) => String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
          const cards = matches.map(m => `
            <div class="mz-bm-arsip-item">
              <div style="min-width:0;flex:1;">
                <strong>${escM(m.judul || "Arsip Musyawarah")}</strong>
                <div style="font-size:11.5px;opacity:.8;margin-top:2px;">Kecocokan: <b>${m.score || 0}%</b> · ${escM(m.kategori || "")} · ${escM(m.tanggal || "")}</div>
                <div style="font-size:12px;opacity:.88;margin-top:4px;line-height:1.45;">${escM((m.ringkasan || m.isiTeks || "").slice(0, 180))}...</div>
              </div>
              <button type="button" class="mz-bm-arsip-open" onclick="window.MZArsipAPI.openById('${escM(m.id)}')">🔗 Buka Arsip</button>
            </div>
          `).join("");
          output.innerHTML = `
            <div class="mz-bm-arsip-card">
              <div class="mz-bm-arsip-head">📢 <strong>Pengumuman Moderator: Jawaban Sudah Ada di Arsip!</strong></div>
              <p style="font-size:13px;line-height:1.55;margin:6px 0 10px;">
                Sebelum memanggil seluruh agen AI (agar hemat kuota), saya menemukan <b>${matches.length} arsip</b> yang relevan dengan persoalan ini. Silakan buka tautan arsip di bawah ini:
              </p>
              ${cards}
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
                <button type="button" class="mz-bm-arsip-btn-ok" onclick="document.getElementById('statusBahtsulBar').textContent='Bahtsul Masail dihentikan — sail sudah puas dengan arsip (kuota AI hemat 100%).';">✅ Saya Puas (Hentikan — Hemat Kuota)</button>
                <button type="button" class="mz-bm-arsip-btn-go" onclick="window._mzBmSkipArsipCheck=true;window.startDiscussion();">🔄 Kurang Puas (Lanjutkan Bahtsul Masail)</button>
              </div>
            </div>
          `;
          if (status) status.textContent = "Menunggu konfirmasi sail: puas dengan arsip atau lanjutkan diskusi AI.";
          return;
        }
      } catch (_) {}
    }
    window._mzBmSkipArsipCheck = false;

    const { core, custom } = loadAllParticipants();
    const curModeId = (typeof window.mzBmGetMode === "function") ? window.mzBmGetMode() : "bahtsul";
    const curModeMeta = (window.MZ_BM_MODES && window.MZ_BM_MODES.getMeta) ? window.MZ_BM_MODES.getMeta(curModeId) : null;
    const hasTarjih = curModeMeta ? Boolean(curModeMeta.hasTarjih) : (curModeId === "bahtsul");
    const mod = core[0];
    const tarjih = hasTarjih ? core[5] : null;
    const pembahas = (curModeId === "versus")
      ? core.slice(1, 7) // Tepat 3 Kubu Bahtsul + 3 Kubu Diskusi (Total 7 dengan Moderator Netral!)
      : (hasTarjih ? core.slice(1, 5).concat(custom) : core.slice(1).concat(custom));
    const keilmuanInfo = getKeilmuanText() + "\n" + (curModeMeta ? curModeMeta.rules : "Mode Aktif: BAHTSUL MASAIL.");

    // === TARIK REFERENSI D1 SESUAI MODE (SEKALI UNTUK SELURUH AGEN AI — HEMAT KUOTA 8x) ===
    const activeMode = typeof window.mzBmGetMode === "function" ? window.mzBmGetMode() : "bahtsul";
    const modeLabel = activeMode === "versus" ? "Mode Bahtsul vs Diskusi Ilmiah (Kitab + Artikel + Arsip)" : (activeMode === "ilmiah" ? "Mode Diskusi Ilmiah (Artikel Jurnal & Arsip)" : "Mode Bahtsul Masail (Kitab & Arsip)");
    if (status) status.textContent = "⏳ Menarik referensi D1 · " + modeLabel + "...";
    const bmD1 = await fetchSharedD1RefsForBahtsul(masalah, activeMode);
    const sharedRefs = bmD1.refs || [];
    const bmD1Block = bmD1.text
      ? "\n\nREFERENSI RESMI " + modeLabel.toUpperCase() + " (D1 FTS5):\n" + bmD1.text + "\n"
      : "";

    const baseRules = `ATURAN WAJIB:
- Jawab SINGKAT, PADAT, TO THE POINT, langsung inti tanpa pembuka/penutup bertele-tele.
- DILARANG sekadar sepakat/berbasa-basi dengan peserta lain. Dalam persoalan fikih hampir selalu ada KHILAF — WAJIB tampilkan sudut pandang tegas & berani berbeda sesuai karakter Anda!
- DILARANG menggunakan simbol mentah pagar (#) atau bintang (*). Gunakan tabel Markdown hanya bila diperlukan.
- REFERENSI & IBARAT: Jika teks ibarat relevan tersedia di referensi internal Maktabah, prioritaskan itu. Jika TIDAK ada atau belum memadai, BOLEH mengutip ibarat dari kitab mu'tabarah luar (mis. Fathul Mu'in, I'anatut Thalibin, Al-Majmu', Hasyiyah al-Bajuri, Nihayatuz Zain, Bughyatul Mustarsyidin, dll.) lengkap dengan teks Arab dan referensinya (nama kitab, pengarang, jilid/bab/halaman bila yakin; tulis 'perlu cek cetakan' bila belum pasti).
- JANGAN memaksakan mengutip kitab tertentu (mis. Fathul Qorib) bila memang tidak relevan/tidak tersedia untuk masalah ini. Jika ada teks ibarat, sertakan langsung di dalam uraian/kolom debat Anda (bukan dipaksa terpisah di luar debat).
${keilmuanInfo}${bmD1Block}`;

    const buildAgentPrompt = function (agent, sesiLabel, instruksi) {
      return `${baseRules}

IDENTITAS ANDA: ${agent.nama} — ${agent.gelar}
KARAKTER & KEAHLIAN ANDA (IKUTI SEPENUHNYA):
${agent.watak}

MASALAH: "${masalah}"
SESI: ${sesiLabel}
TUGAS: ${instruksi}`;
    };

    if (btn) { btn.disabled = true; btn.textContent = "⏳ SEDANG BERMUSYAWARAH..."; }
    const bandsWrap = document.getElementById("mzBmSessionBands");
    if (bandsWrap) bandsWrap.innerHTML = "";
    window.mzBahtsulSesiTerakhir = [];

    // Kunci posisi (PRO / KONTRA / NETRAL) per peserta agar TIDAK lompat kolom!
    const sessionStanceLock = { ahmad: "NETRAL", ali: "NETRAL", sail: "NETRAL" };
    let currentBandCols = null;

    const addDivider = function (label) {
      if (!bandsWrap) return;
      const band = document.createElement("div");
      band.className = "mz-bm-session-band";
      const head = document.createElement("div");
      head.className = "mz-bm-band-head";
      head.textContent = label;
      const grid = document.createElement("div");
      grid.className = "mz-bm-band-grid";
      const colL = document.createElement("div");
      colL.className = "mz-bm-band-col is-pro";
      colL.setAttribute("data-col-label", "PRO / LONGGAR");
      const colC = document.createElement("div");
      colC.className = "mz-bm-band-col is-center";
      colC.setAttribute("data-col-label", "NETRAL");
      const colR = document.createElement("div");
      colR.className = "mz-bm-band-col is-kontra";
      colR.setAttribute("data-col-label", "KONTRA / KETAT");
      grid.appendChild(colL);
      grid.appendChild(colC);
      grid.appendChild(colR);
      band.appendChild(head);
      band.appendChild(grid);
      bandsWrap.appendChild(band);
      currentBandCols = { PRO: colL, NETRAL: colC, KONTRA: colR };
    };

    const stanceRank = function (st) {
      if (st === "PRO") return 0;
      if (st === "KONTRA") return 2;
      return 1;
    };

    const resolveLockedStance = function (sesiNum, agent, rawText) {
      if (!agent || agent.id === "ahmad" || agent.id === "ali" || agent.id === "sail") return "NETRAL";
      // Sesi 2 adalah klarifikasi netral sebelum penentuan hukum
      if (sesiNum <= 2) return "NETRAL";
      // Sesi 3 mengunci sikap peserta untuk seluruh sesi berikutnya
      if (sesiNum === 3 && !sessionStanceLock[agent.id]) {
        sessionStanceLock[agent.id] = detectStance(agent, rawText);
      }
      if (!sessionStanceLock[agent.id]) {
        sessionStanceLock[agent.id] = detectStance(agent, rawText);
      }
      return sessionStanceLock[agent.id];
    };

    const riwayat = [];
    const pushLog = function (sesiNum, judul, agent, rawIsi, isFinal, opts) {
      const isi = stripStanceTag(rawIsi);
      const stance = resolveLockedStance(sesiNum, agent, rawIsi);
      const card = buatKartuPercakapan(
        sesiNum,
        judul + (stance !== "NETRAL" ? (" · " + stance) : ""),
        agent,
        sesiNum === 1
          ? `<p class="mz-bm-q-text">${escapeHTML(masalah)}</p><small class="mz-bm-meta-note">${escapeHTML(keilmuanInfo)}</small>`
          : `<div class="mz-bm-md">${renderCleanHtml(isi)}</div>`,
        Boolean(isFinal)
      );
      if (stance === "PRO") card.classList.add("is-stance-pro");
      else if (stance === "KONTRA") card.classList.add("is-stance-kontra");

      // Alur panah kritik/sanggahan & beda warna/bentuk jika KHILAF ILLAT (hukum sama, alasan berbeda)
      if (sesiNum === 5 && agent && agent.id !== "ahmad" && agent.id !== "ali" && agent.id !== "sail") {
        const target = detectReplyTarget(agent, rawIsi, pembahas);
        const intiText = extractIntiTag(rawIsi);
        if (target) {
          const tStance = sessionStanceLock[target.id] || "NETRAL";
          const isSameIllat = (stance !== "NETRAL" && stance === tStance);
          const fromR = stanceRank(stance);
          const toR = stanceRank(tStance);
          const arrowSym = isSameIllat ? "⚡" : (fromR < toR ? "⟶" : (fromR > toR ? "⟵" : "↕"));
          const verb = (opts && opts.putaran === 2) ? "membantah balik" : "mengkritisi";
          const flow = document.createElement("div");
          if (isSameIllat) {
            card.classList.add("is-khilaf-illat");
            flow.className = "mz-bm-reply-flow is-illat-banner";
            flow.innerHTML = `<span class="mz-bm-illat-badge">⚡ KHILAF 'ILLAT</span> <span class="mz-bm-flow-from">${escapeHTML(agent.nama)}</span> ${verb} <b>${escapeHTML(target.nama)}</b>${intiText ? ` <span class="mz-bm-flow-inti">bahwa ${escapeHTML(intiText)}</span>` : ` <span class="mz-bm-flow-inti">(hukum sama, alasan berbeda)</span>`}`;
          } else {
            flow.className = "mz-bm-reply-flow " + (fromR < toR ? "to-right" : (fromR > toR ? "to-left" : "same-col"));
            flow.innerHTML = `<span class="mz-bm-flow-from">${escapeHTML(agent.nama)}</span> <span class="mz-bm-flow-arrow">${arrowSym}</span> <span class="mz-bm-flow-verb">${verb}</span> <b>${escapeHTML(target.nama)}</b> <span class="mz-bm-flow-st">(${escapeHTML(tStance)})</span>${intiText ? ` <span class="mz-bm-flow-inti">· bahwa ${escapeHTML(intiText)}</span>` : ""}`;
          }
          card.insertBefore(flow, card.firstChild);
        }
      }

      const targetCol = currentBandCols ? (currentBandCols[stance] || currentBandCols.NETRAL) : bandsWrap;
      if (targetCol) targetCol.appendChild(card);
      renderStage3D(agent ? agent.id : null, isi);
      card.scrollIntoView({ behavior: "smooth", block: "nearest" });
      window.mzBahtsulSesiTerakhir.push({
        nama: "Sesi " + sesiNum + " — " + (agent ? agent.nama + " (" + agent.gelar + ")" : judul) + (stance !== "NETRAL" ? " [" + stance + "]" : ""),
        speaker: agent ? agent.nama : "Forum",
        isi: isi,
        message: isi
      });
      if (sesiNum > 1) {
        riwayat.push({ pertanyaan: "Sesi " + sesiNum + " (" + (agent ? agent.nama : "") + ")", jawaban: (agent ? "[" + agent.nama + "] " : "") + isi });
      }
      // Auto-save progres tiap giliran ke localStorage agar aman saat layar mati / tab ditutup
      try {
        localStorage.setItem("mzai_bahtsul_last_session_v1", JSON.stringify({
          masalah: masalah,
          turns: window.mzBahtsulSesiTerakhir,
          keputusanAkhir: window.mzBahtsulKeputusanAkhir || "",
          updatedAt: new Date().toISOString()
        }));
      } catch (_) {}
    };

    // SESI 1: Moderator membuka majelis & Sail mengajukan masalah
    addDivider("SESI 1 · PEMBUKAAN");
    const sailAgent = { id: "sail", nama: "SAIL", gelar: "Penanya", engine: mod.engine, app: mod.app };
    pushLog(1, "Pembukaan Majelis & Masalah", mod, "Persoalan: " + masalah + "\n" + keilmuanInfo, false);
    if (sharedRefs.length && output) {
      const escR = function (s) { return String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); };
      const refHtml = sharedRefs.map(function (rf) {
        let btn = "";
        if (rf.tipe === "kitab" && rf.kitabId && typeof window.mzBukaKitabDariSumber === "function") {
          btn = '<button type="button" class="mz-bm-arsip-open" onclick="window.mzBukaKitabDariSumber(' + escR(JSON.stringify(String(rf.kitabId))) + ',' + escR(JSON.stringify(String(rf.halaman || ""))) + ',' + escR(JSON.stringify(String(rf.sumber))) + ')">📖 Buka Kitab</button>';
        } else if (rf.tipe === "arsip" && rf.id && window.MZArsipAPI && typeof window.MZArsipAPI.openById === "function") {
          btn = '<button type="button" class="mz-bm-arsip-open" onclick="window.MZArsipAPI.openById(' + escR(JSON.stringify(String(rf.id))) + ')">🗂 Buka Arsip</button>';
        }
        return '<div class="mz-bm-arsip-item"><div style="min-width:0;flex:1;"><strong>' + escR(rf.sumber) + '</strong><div style="font-size:11.5px;opacity:.85;margin-top:3px;line-height:1.45;">' + escR(rf.isi) + '</div></div>' + btn + '</div>';
      }).join("");
      const box = document.createElement("div");
      box.className = "mz-bm-arsip-card";
      box.style.margin = "10px 0";
      box.innerHTML = '<div class="mz-bm-arsip-head">⚡ <strong>' + escR(modeLabel) + ' · ' + sharedRefs.length + ' sumber D1</strong> · Dibagikan ke semua agen AI</div>' + refHtml;
      output.appendChild(box);
    }

    // Aktifkan Screen WakeLock agar layar tidak mati selama musyawarah berlangsung
    let bmWakeLock = null;
    const acquireBmWakeLock = async function () {
      try {
        if ("wakeLock" in navigator && navigator.wakeLock && navigator.wakeLock.request) {
          bmWakeLock = await navigator.wakeLock.request("screen");
        }
      } catch (_) {}
    };
    const releaseBmWakeLock = async function () {
      try {
        if (bmWakeLock) { await bmWakeLock.release(); bmWakeLock = null; }
      } catch (_) {}
    };
    const onBmVis = function () {
      if (document.visibilityState === "visible" && btn && btn.disabled) acquireBmWakeLock();
    };
    document.addEventListener("visibilitychange", onBmVis);
    await acquireBmWakeLock();

    try {
      // SESI 2: Disesuaikan dengan mode (Bahtsul: Klarifikasi | Ilmiah: Presentasi Ringkas | Versus: Presentasi Kubu Diskusi & Pendirian Kubu Bahtsul)
      const s2Title = curModeId === "ilmiah" ? "SESI 2 · PRESENTASI RINGKAS" : (curModeId === "versus" ? "SESI 2 · PRESENTASI & PENDIRIAN 2 KUBU" : "SESI 2 · KLARIFIKASI & SAIL");
      addDivider(s2Title);
      const s2Intro = curModeId === "ilmiah"
        ? "Sesi presentasi ringkas dibuka. Setiap panelis silakan memaparkan sudut pandang singkat untuk memetakan dan memunculkan persoalan kritis dari topik ini!"
        : (curModeId === "versus"
          ? "Debat 2 kubu dimulai (1 Moderator Netral + 3 Kubu Bahtsul vs 3 Kubu Diskusi). Kubu Diskusi silakan presentasi ringkas untuk memunculkan persoalan kritis; Kubu Bahtsul silakan sampaikan jawaban/pendirian awal!"
          : "Sesi 2 dibuka. Silakan para peserta ajukan pertanyaan klarifikasi singkat kepada Sail jika ada hal yang kurang jelas.");
      pushLog(2, "Moderator Membuka Sesi 2", mod, s2Intro, false);
      if (status) status.textContent = "⏳ " + s2Title + " · " + pembahas.length + " peserta...";
      const s2Out = await runInBatches(pembahas, 2, 1300, function (ag) {
        const pTask = curModeId === "ilmiah"
          ? "Berikan PRESENTASI RINGKAS (2–3 kalimat) dari sudut pandang keahlian Anda dan akhiri dengan 1 pertanyaan kritis/persoalan baru yang layak dibedah forum!"
          : (curModeId === "versus"
            ? (ag.kubu === "ilmiah"
              ? "[KUBU DISKUSI] Berikan presentasi ringkas (2–3 kalimat) dari sisi akademik/sains/filsafat dan MUNCULKAN 1 persoalan kritis untuk dijawab Kubu Bahtsul!"
              : "[KUBU BAHTSUL] Berikan pendirian awal singkat (2–3 kalimat) untuk MENJAWAB persoalan dari kacamata fikih & kaidah syariat!")
            : "Ajukan 1 pertanyaan klarifikasi singkat kepada SAIL jika ada unsur soal yang belum jelas. Jika sudah jelas, tulis: Sudah jelas.");
        const p = buildAgentPrompt(ag, s2Title, pTask);
        return callWorkerForAgent(ag, p, riwayat, sharedRefs).catch(function (e) {
          return { text: "Sudah jelas. (Fallback: " + (e.message || "timeout") + ")", provider: "" };
        }).then(function (res) {
          const lbl = curModeId === "ilmiah" ? "Presentasi Ringkas" : (curModeId === "versus" ? (ag.kubu === "ilmiah" ? "Presentasi Kubu Diskusi" : "Pendirian Kubu Bahtsul") : "Pertanyaan Klarifikasi");
          pushLog(2, lbl, ag, (res && res.text) || "Sudah jelas.", false, { provider: res && res.provider });
          return res;
        });
      });

      const sailExisting = (document.getElementById("mzBmSailNote")?.value || "").trim();
      let sailAnswerText = sailExisting;
      if (!sailAnswerText) {
        if (status) status.textContent = "⏸ Menunggu konfirmasi SAIL — tulis jawaban lalu klik 'Kirim Konfirmasi Sail', atau klik 'Biar Sail AI Jawab'.";
        const pMsg = document.getElementById("mzBmSailPromptMsg");
        if (pMsg) {
          pMsg.style.display = "block";
          pMsg.textContent = "Peserta meminta klarifikasi. Ketik penjelasan duduk masalah lalu tekan Kirim Konfirmasi Sail (atau Biar Sail AI Jawab).";
        }
        const sailChoice = await new Promise(function (resolve) { sailWaitResolver = resolve; });
        if (sailChoice.mode === "user") {
          sailAnswerText = sailChoice.text;
        } else {
          if (status) status.textContent = "⏳ SAIL AI menegaskan duduk permasalahan...";
          const pSail = `${baseRules}
IDENTITAS: SAIL (Penanya asli).
MASALAH: "${masalah}"
TUGAS: Jawab klarifikasi peserta sebelumnya dalam 2–3 kalimat tegas agar pembahasan tetap fokus dan tidak melebar.`;
          const outSail = await callWorkerForAgent(sailAgent, pSail, riwayat, sharedRefs);
          sailAnswerText = outSail.text;
        }
      }
      pushLog(2, "Konfirmasi Sail (Penanya)", sailAgent, sailAnswerText, false);
      pushLog(2, "Moderator Menutup Sesi 2", mod, "Klarifikasi Sail diterima. Duduk masalah sudah jelas — Sesi 2 ditutup, kita lanjut ke Sesi 3.", false);

      // SESI 3: Disesuaikan dengan mode
      const s3Title = curModeId === "ilmiah" ? "SESI 3 · PERTANYAAN KRITIS" : (curModeId === "versus" ? "SESI 3 · TANYA-JAWAB SILANG 2 KUBU" : "SESI 3 · JAWABAN RINGKAS");
      addDivider(s3Title);
      const s3Intro = curModeId === "ilmiah"
        ? "Masuk sesi tanya-jawab kritis. Ajukan pertanyaan paling tajam yang menggali celah asumsi, data, atau dampak sosial dari presentasi sebelumnya!"
        : (curModeId === "versus"
          ? "Sesi tanya-jawab silang dibuka. Kubu Diskusi menguji dalil/penerapan Kubu Bahtsul; Kubu Bahtsul menguji batas metodologi/etika Kubu Diskusi!"
          : "Sesi 3 dibuka. Silakan sampaikan jawaban hukum ringkas (Wajib/Haram/Sunnah/Makruh/Mubah/Tafshil) beserta 1 kalimat alasan.");
      pushLog(3, "Moderator Membuka Sesi 3", mod, s3Intro, false);
      if (status) status.textContent = "⏳ " + s3Title + " · " + pembahas.length + " peserta...";
      const s3Out = await runInBatches(pembahas, 2, 1300, function (ag) {
        const pTask = curModeId === "ilmiah"
          ? "Awali dengan [STANCE:PRO], [STANCE:KONTRA], atau [STANCE:NETRAL] sesuai kecenderungan posisi Anda. Lalu ajukan 1 pertanyaan kritis tajam terhadap presentasi tadi dan nyatakan hipotesis singkat Anda."
          : (curModeId === "versus"
            ? (ag.kubu === "ilmiah"
              ? "Awali dengan [STANCE:KONTRA] atau [STANCE:NETRAL]. Sebagai KUBU DISKUSI, lontarkan 1 pertanyaan tajam menguji relevansi atau dampak nyata jawaban Kubu Bahtsul!"
              : "Awali dengan [STANCE:PRO] atau [STANCE:NETRAL]. Sebagai KUBU BAHTSUL, lontarkan 1 pertanyaan balik menguji batas etika/normatif atau konsistensi logika Kubu Diskusi!")
            : "Awali jawaban dengan tag tepat [STANCE:PRO] (jika cenderung boleh/mendukung/meringankan), [STANCE:KONTRA] (jika cenderung haram/melarang/ketat/menolak), atau [STANCE:NETRAL] (jika tafshil berimbang). Lalu tulis hukum ringkas + 1 kalimat alasan tajam sesuai karakter Anda.");
        const p = buildAgentPrompt(ag, s3Title, pTask);
        return callWorkerForAgent(ag, p, riwayat, sharedRefs).catch(function (e) {
          return { text: "[STANCE:NETRAL] Perlu pendalaman argumen. (" + (e.message || "timeout") + ")", provider: "" };
        }).then(function (res) {
          const lbl = curModeId === "ilmiah" ? "Pertanyaan Kritis" : (curModeId === "versus" ? "Tanya-Jawab Silang" : "Jawaban Ringkas");
          pushLog(3, lbl, ag, (res && res.text) || "[STANCE:NETRAL] Perlu pendalaman.", false, { provider: res && res.provider });
          return res;
        });
      });
      pushLog(3, "Moderator Menutup Sesi 3", mod, "Jawaban ringkas semua peserta tercatat. Sesi 3 ditutup, lanjut ke Sesi 4 (Referensi Ibarat).", false);

      // SESI 4: Referensi sesuai mode (Ilmiah: Artikel/Buku — TANPA istilah "ibarat"!)
      const s4Div = curModeId === "ilmiah" ? "SESI 4 · REFERENSI JURNAL, BUKU & TEORI" : (curModeId === "versus" ? "SESI 4 · REFERENSI KEDUA KUBU" : "SESI 4 · REFERENSI IBARAT");
      addDivider(s4Div);
      const s4Intro = curModeId === "ilmiah"
        ? "Sesi referensi dibuka. Lampirkan 1 referensi utama (artikel jurnal ilmiah, buku akademik, atau data riset internal) lengkap dengan penulis, tahun, dan temuan utamanya!"
        : (curModeId === "versus"
          ? "Sesi referensi dua kubu dibuka. Kubu Bahtsul melampirkan ibarat kitab; Kubu Diskusi melampirkan referensi artikel jurnal, buku akademik, atau temuan riset!"
          : "Sesi 4 dibuka. Lampirkan 1 ibarat Arab asli dengan referensi lengkap (judul kitab, pengarang, penerbit/tahun jika ada, jilid, halaman).");
      pushLog(4, "Moderator Membuka Sesi 4", mod, s4Intro, false);
      if (status) status.textContent = "⏳ " + s4Div + " · " + pembahas.length + " peserta...";
      const s4Out = await runInBatches(pembahas, 2, 900, function (ag) {
        const useAcademicRef = (curModeId === "ilmiah") || (curModeId === "versus" && ag.kubu === "ilmiah");
        const pTask = useAcademicRef
          ? "POSISI TETAP ANDA: " + (sessionStanceLock[ag.id] || "NETRAL") + ". JANGAN gunakan kata 'ibarat'! Lampirkan 1 REFERENSI ILMIAH (buku akademik, artikel jurnal, atau temuan naskah internal Penelitian) lengkap dengan nama penulis, judul, tahun/penerbit (tulis 'perlu cek edisi' bila ragu), dan jelaskan bagaimana referensi ini mematahkan argumen lawan."
          : "POSISI TETAP ANDA: " + (sessionStanceLock[ag.id] || "NETRAL") + " (WAJIB konsisten, jangan pindah kubu!). Jika tersedia di referensi internal gunakan itu; jika tidak ada, BOLEH gunakan kitab mu'tabarah luar yang benar-benar relevan (JANGAN memaksakan Fathul Qorib bila tidak sesuai). Sertakan teks ibarat Arab beserta Nama Kitab, Pengarang/Muallif, Penerbit/Tahun (bila diketahui), Jilid, dan Bab/Halaman. Tulis 'perlu cek cetakan' bila ragu.";
        const p = buildAgentPrompt(ag, useAcademicRef ? "Sesi 4 — Referensi Jurnal & Buku" : "Sesi 4 — Referensi Ibarat Lengkap", pTask);
        return callWorkerForAgent(ag, p, riwayat, sharedRefs).catch(function (e) {
          return { text: "Referensi belum termuat (" + (e.message || "timeout") + ").", provider: "" };
        }).then(function (res) {
          pushLog(4, useAcademicRef ? "Referensi Jurnal & Buku" : "Referensi Ibarat Lengkap", ag, (res && res.text) || "-", false, { provider: res && res.provider });
          return res;
        });
      });
      pushLog(4, "Moderator Menutup Sesi 4", mod, "Referensi ibarat sudah terkumpul. Sesi 4 ditutup — kita masuk ke sesi terpanjang: Sesi 5 (Diskusi & Kritik).", false);

      // SESI 5: Sesi PALING PANJANG (3 Putaran Penuh Saling Menyerang Argumen Asli — Anti-Halusinasi & Anti-Pengulangan!)
      addDivider("SESI 5 · DISKUSI & KRITIK (PUTARAN 1)");
      pushLog(5, "Moderator Membuka Sesi 5", mod, "Sesi 5 dibuka (3 putaran). Wajib baca ucapan asli lawan sebelum membantah — dilarang mengarang tuduhan kutipan dan dilarang mengulang argumen lama!", false);
      const lastSpeechByAgent = {};
      pembahas.forEach(function (ag, idx) {
        const s4Txt = (s4Out && s4Out[idx] && s4Out[idx].text) ? String(s4Out[idx].text) : "";
        const s3Txt = (typeof s3Out !== "undefined" && s3Out && s3Out[idx] && s3Out[idx].text) ? String(s3Out[idx].text) : "";
        lastSpeechByAgent[ag.id] = (s4Txt || s3Txt).replace(/\s+/g, " ").trim().slice(0, 380);
      });
      for (let r = 1; r <= 3; r++) {
        if (r === 2) addDivider("SESI 5 · BANTAHAN BALIK (PUTARAN 2)");
        if (r === 3) addDivider("SESI 5 · PENEGASAN AKHIR (PUTARAN 3)");
        if (status) status.textContent = "⏳ Sesi 5 Putaran " + r + "/3 · " + pembahas.length + " peserta beradu argumen serentak...";
        const labelR = r === 1 ? "Kritik & Sanggahan (Put. 1)" : (r === 2 ? "Bantahan Balik (Put. 2)" : "Penegasan Akhir (Put. 3)");
        const instruksiR = r === 1
          ? "SERANG 1 celah logika, asumsi tersembunyi, atau kelemahan bukti dari KUTIPAN ASLI lawan di atas! Sebut nama lawan dan poin persis yang Anda serang (2–3 kalimat tajam)."
          : (r === 2
            ? "BALAS serangan putaran 1 secara langsung! Jika ada lawan yang salah kutip atau menuduh Anda menyebut hadits/kitab/teori yang TIDAK pernah Anda tulis, TEGUR langsung ('Mana ada saya mengutip itu?'). Lalu serang balik argumen mereka (2–3 kalimat)."
            : "BAWA DISKUSI MAJU dengan pukulan penutup: jawab keberatan terkuat lawan, simpulkan mengapa posisi Anda paling masuk akal, dan JANGAN mengulang kalimat pembuka putaran sebelumnya (2–3 kalimat padat).");
        const s5Out = await runInBatches(pembahas, 2, 1300, function (ag) {
          const lockedS = sessionStanceLock[ag.id] || "NETRAL";
          const myPrev = lastSpeechByAgent[ag.id] || "(belum ada)";
          const lawanQuotes = pembahas.filter(function (x) { return x.id !== ag.id; }).map(function (x) {
            const kTag = (curModeId === "versus" && x.kubu) ? (" [" + x.kubu.toUpperCase() + "]") : "";
            return "- " + x.nama + kTag + " (" + (sessionStanceLock[x.id] || "NETRAL") + "): \"" + (lastSpeechByAgent[x.id] || "-") + "\"";
          }).join("\n");
          const p = buildAgentPrompt(ag, "Sesi 5 — Diskusi & Kritik Putaran " + r,
            "POSISI TETAP ANDA: " + lockedS + " (WAJIB konsisten, jangan pindah kubu!).\n" +
            "UCAPAN ANDA SEBELUMNYA: \"" + myPrev + "\"\n" +
            "KUTIPAN ASLI LAWAN SAAT INI (BACA TELITI, JANGAN MENGARANG!):\n" + lawanQuotes + "\n\n" +
            "ATURAN ANTI-HALUSINASI & ANTI-PENGULANGAN:\n" +
            "1. DILARANG KERAS menuduh lawan mengutip hadits, ayat, kitab, atau teori yang TIDAK tertulis dalam KUTIPAN ASLI LAWAN di atas!\n" +
            "2. DILARANG mengulang argumen lama Anda dengan struktur kalimat berbeda — WAJIB merespons poin spesifik lawan dan memajukan perdebatan.\n" +
            "3. Awali jawaban dengan tag [REPLY_TO:NAMA_PESERTA][INTI:ringkasan inti serangan 3-7 kata tanpa tanda kurung] lalu " + instruksiR);
          return callWorkerForAgent(ag, p, riwayat, sharedRefs).catch(function (e) {
            return { text: "Saya tetap mempertahankan posisi " + lockedS + ". (" + (e.message || "timeout") + ")", provider: "" };
          }).then(function (res) {
            const txt = (res && res.text) || "-";
            pushLog(5, labelR, ag, txt, false, { putaran: r, provider: res && res.provider });
            lastSpeechByAgent[ag.id] = String(txt).replace(/\[REPLY_TO:[^\]]*\]\[INTI:[^\]]*\]/gi, "").replace(/\s+/g, " ").trim().slice(0, 380);
            return res;
          });
        });
      }
      pushLog(5, "Moderator Menutup Sesi 5", mod, "Tiga putaran adu dalil, kritik, dan bantahan selesai. Sesi 5 ditutup — silakan Ahli Tarjih merumuskan hasil.", false);

      // SESI 6: Dengan Ahli Tarjih hanya di mode 'bahtsul'. Mode 'ilmiah' & 'versus' TANPA Ahli Tarjih!
      if (hasTarjih && tarjih) {
        addDivider("SESI 6 · TARJIH & PENUTUP");
        if (status) status.textContent = "⏳ Sesi 6 (Tarjih) · " + tarjih.nama + "...";
        const tarjihDeep = Object.assign({}, tarjih, { _styleOverride: "mendalam" });
        const pTarjih = buildAgentPrompt(tarjihDeep, "Sesi 6 — Rumusan Ahli Tarjih",
          "Tulis rumusan tarjih yang BIJAK, MENDALAM, dan LENGKAP (minimal 3–4 paragraf atau poin jelas, jangan cuma 2 kalimat!):\n" +
          "1. Duduk masalah & titik perselisihan utama antara kubu Pro dan Kontra.\n" +
          "2. Pemetaan kekuatan dalil, kaidah fikih, dan ibarat kitab dari kedua belah pihak secara adil.\n" +
          "3. Pendapat yang paling rajih (unggul) beserta alasan & qayyidnya.\n" +
          "4. Catatan khilaf mu'tabar dan sikap kebijaksanaan hukum dalam penerapannya.");
        const outTarjih = await callWorkerForAgent(tarjihDeep, pTarjih, riwayat, sharedRefs);
        pushLog(6, "Rumusan Ahli Tarjih", tarjih, outTarjih.text, true, { provider: outTarjih && outTarjih.provider });
      } else {
        addDivider(curModeId === "versus" ? "SESI 6 · SINTESIS NETRAL 2 KUBU" : "SESI 6 · REFLEKSI & PERTANYAAN LANJUTAN");
      }

      if (status) status.textContent = "⏳ Sesi 6 (Penutup Moderator) · " + mod.nama + "...";
      const modDeep = Object.assign({}, mod, { _styleOverride: "mendalam" });
      const pModTask = curModeId === "ilmiah"
        ? "Tutup diskusi ilmiah kampus secara netral dan mendalam (TANPA memvonis seperti ahli tarjih!). Pisahkan dua bagian:\n" +
          "KEPUTUSAN AKHIR: rangkum benang merah argumen paling kuat, poin sepakat, serta 2–3 pertanyaan kritis terbuka yang masih layak diteliti lebih lanjut.\n" +
          "REFERENSI UTAMA: rangkum kembali buku akademik, artikel jurnal, dan temuan riset yang benar-benar muncul dalam diskusi (tanpa memakai kata ibarat)."
        : (curModeId === "versus"
          ? "Anda adalah MODERATOR NETRAL (bukan Kubu Bahtsul, bukan Kubu Diskusi, dan bukan Ahli Tarjih). Tutup debat 3 vs 3 secara jernih & adil. Pisahkan dua bagian:\n" +
            "KEPUTUSAN AKHIR: petakan (a) jawaban hukum utama yang ditawarkan Kubu Bahtsul, (b) persoalan kritis baru yang dimunculkan Kubu Diskusi, (c) titik temu kedua kubu, dan (d) titik beda prinsipil yang tetap terbuka.\n" +
            "REFERENSI & IBARAT KITAB: rangkum kembali ibarat kitab dari Kubu Bahtsul dan rujukan jurnal/buku dari Kubu Diskusi yang benar-benar muncul di Sesi 4."
          : "Tutup forum Bahtsul Masail secara alami, tegas, dan enak dibaca (TANPA daftar bernomor kaku 1..9). Pisahkan dengan jelas dua sub-bagian:\n" +
            "KEPUTUSAN AKHIR: sampaikan hukum/jawaban akhir tegas berdasarkan rumusan Ahli Tarjih.\n" +
            "REFERENSI & IBARAT KITAB: rangkum kembali teks ibarat Arab dan referensi lengkap yang benar-benar muncul di Sesi 4 (boleh dari kitab internal maupun kitab mu'tabarah luar; tulis 'perlu cek cetakan' bila halaman belum pasti). Jangan memaksakan kutipan kitab tertentu (mis. Fathul Qorib) bila memang tidak ada teks yang sesuai.");
      const pMod = buildAgentPrompt(modDeep, curModeId === "ilmiah" ? "Sesi 6 — Refleksi Moderator" : (curModeId === "versus" ? "Sesi 6 — Sintesis Netral Moderator" : "Sesi 6 — Keputusan Akhir & Referensi (Moderator)"), pModTask);
      const outMod = await callWorkerForAgent(modDeep, pMod, riwayat, sharedRefs);
      pushLog(6, curModeId === "ilmiah" ? "Refleksi & Pertanyaan Terbuka (Moderator)" : (curModeId === "versus" ? "Sintesis Netral 2 Kubu (Moderator)" : "Keputusan Akhir & Referensi (Moderator)"), mod, outMod.text, true, { provider: outMod && outMod.provider });
      window.mzBahtsulKeputusanAkhir = stripStanceTag(outMod.text);

      if (status) status.textContent = "✓ Musyawarah selesai (" + window.mzBahtsulSesiTerakhir.length + " giliran tercatat). Tersimpan otomatis — siap ekspor PDF / Word / Arsip.";
    } catch (err) {
      if (status) status.textContent = "Terhenti: " + err.message + " (Progres sementara sudah tersimpan otomatis — bisa langsung diekspor PDF / Word.)";
    } finally {
      document.removeEventListener("visibilitychange", onBmVis);
      await releaseBmWakeLock();
    }

    if (btn) { btn.disabled = false; btn.textContent = "✦ MULAI MUSYAWARAH ULANG (6 SESI)"; }
  };


  function ambilRingkasanKeputusanDanRef() {
    const turns = window.mzBahtsulSesiTerakhir || [];
    const finalMod = turns.slice().reverse().find(function (t) {
      return /Keputusan Akhir|Penutup Moderator/i.test(String(t.nama || ""));
    });
    const tarjihTurn = turns.slice().reverse().find(function (t) {
      return /Rumusan Ahli Tarjih/i.test(String(t.nama || ""));
    });
    const modText = (window.mzBahtsulKeputusanAkhir || (finalMod && (finalMod.isi || finalMod.message)) || "").trim();
    const tarjihText = (tarjihTurn && (tarjihTurn.isi || tarjihTurn.message) || "").trim();
    return {
      modText: modText,
      tarjihText: tarjihText,
      hasFinal: Boolean(modText || tarjihText),
      fallbackTurn: turns.length ? turns[turns.length - 1] : null
    };
  }

  function bangunHtmlKeputusanSaja() {
    const masalah = (document.getElementById("masalah")?.value || "Musyawarah Bahtsul Masail").trim();
    const data = ambilRingkasanKeputusanDanRef();
    let html = '<div class="turn"><h3>PERSOALAN</h3><div>' + escapeHTML(masalah) + '</div></div>';
    if (data.modText) {
      html += '<div class="turn"><h3>KEPUTUSAN AKHIR &amp; REFERENSI (MODERATOR)</h3><div>' + renderCleanHtml(data.modText) + '</div></div>';
    }
    if (data.tarjihText) {
      html += '<div class="turn"><h3>RUMUSAN AHLI TARJIH</h3><div>' + renderCleanHtml(data.tarjihText) + '</div></div>';
    }
    if (!data.hasFinal && data.fallbackTurn) {
      html += '<div class="turn"><h3>' + escapeHTML(data.fallbackTurn.nama || "Hasil") + '</h3><div>' + renderCleanHtml(data.fallbackTurn.isi || data.fallbackTurn.message || "") + '</div></div>';
    }
    return html;
  }

  function bangunTeksKeputusanSaja() {
    const masalah = (document.getElementById("masalah")?.value || "Musyawarah Bahtsul Masail").trim();
    const data = ambilRingkasanKeputusanDanRef();
    const parts = [
      "BAHTSUL MASAIL AI — MAKTABAH ZUHRY",
      "PERSOALAN: " + masalah,
      "WAKTU: " + new Date().toLocaleString("id-ID"),
      "========================================"
    ];
    if (data.modText) parts.push("\n[KEPUTUSAN AKHIR & REFERENSI — MODERATOR]\n" + data.modText);
    if (data.tarjihText) parts.push("\n[RUMUSAN AHLI TARJIH]\n" + data.tarjihText);
    if (!data.hasFinal && data.fallbackTurn) {
      parts.push("\n[" + (data.fallbackTurn.nama || "HASIL") + "]\n" + (data.fallbackTurn.isi || data.fallbackTurn.message || ""));
    }
    return parts.join("\n");
  }

  window.simpanBahtsulKeArsip = function () {
    const masalah = (document.getElementById("masalah")?.value || "Musyawarah Bahtsul Masail").trim();
    const turns = window.mzBahtsulSesiTerakhir || [];
    const statusEl = document.getElementById("statusBahtsulBar");
    if (!turns.length) {
      if (statusEl) statusEl.textContent = "Belum ada hasil musyawarah untuk disimpan ke Arsip.";
      return;
    }
    const rawFinal = String((ambilRingkasanKeputusanDanRef().modText || ""));
    const pickField = function (num, fallback) {
      const rx = new RegExp("(?:^|\\n)\\s*" + num + "\\.\\s*[^:]+:\\s*([\\s\\S]*?)(?=\\n\\s*(?:[1-9]\\.|\\*\\*[1-9]\\.)|$)", "i");
      const m = rawFinal.match(rx);
      return (m && m[1] ? m[1].replace(/\*\*/g, "").trim() : "") || fallback;
    };
    const fJudul = pickField(1, masalah.slice(0, 100));
    const arsipMode = (typeof window.mzBmGetMode === "function") ? window.mzBmGetMode() : "bahtsul";
    const fKat = arsipMode === "versus"
      ? "Bahtsul vs Diskusi Ilmiah"
      : (arsipMode === "ilmiah" ? "Diskusi Ilmiah" : "Musyawarah Antar AI");
    const fBidang = pickField(3, arsipMode === "ilmiah" ? "Kajian Ilmiah" : (arsipMode === "versus" ? "Lintas Paradigma" : "Fikih"));
    const fBab = pickField(4, "-");
    const fSumber = arsipMode === "versus"
      ? "Debat 2 Kubu AI"
      : (arsipMode === "ilmiah" ? "Diskusi Ilmiah AI" : "Bahtsul Masail AI");
    const fTag = pickField(6, fBab !== "-" ? fBab + ", " + fBidang : fBidang);
    const fDesk = pickField(7, masalah);
    // Pisahkan secara akurat bagian KEPUTUSAN vs REFERENSI & IBARAT KITAB
    let cleanJawab = rawFinal;
    let cleanIbarat = "";
    const splitRx = /(?:REFERENSI\s*(?:&|DAN)?\s*IBARAT(?:\s*KITAB)?|IBARAT\s*(?:&|DAN)?\s*REFERENSI)\s*[:\n]/i;
    const sp = rawFinal.split(splitRx);
    if (sp.length >= 2) {
      cleanJawab = sp[0].replace(/KEPUTUSAN\s*AKHIR\s*[:\n]*/i, "").trim();
      cleanIbarat = sp.slice(1).join("\n").trim();
    }
    // Kumpulkan juga seluruh ibarat kitab asli dari Sesi 4 agar kolom referensi arsip selalu lengkap!
    const s4Turns = (window.mzBahtsulSesiTerakhir || []).filter(function (t) {
      return /Sesi\s*4/i.test(String(t.nama || "")) && !/Membuka|Menutup/i.test(String(t.nama || ""));
    });
    const s4Refs = s4Turns.map(function (t) {
      return "[" + (t.speaker || "Peserta") + "]\n" + String(t.isi || t.message || "").trim();
    }).join("\n\n");
    const combinedIbarat = [cleanIbarat, s4Refs].filter(Boolean).join("\n\n--- Referensi Sesi 4 ---\n").trim();
    const fJawab = pickField(8, cleanJawab || rawFinal);
    const fIbarat = pickField(9, combinedIbarat);

    const list = loadJson("mzai_arsip_lokal_v1", []);
    const item = {
      id: "arsip_bm_" + Date.now(),
      judul: fJudul.slice(0, 120),
      kategori: fKat,
      bidang: fBidang,
      bab: fBab,
      folderPath: fKat,
      sumber: fSumber,
      tag: fTag,
      topik: masalah,
      pertanyaan: turns.filter(function (t) { return /Sesi\s*3|Pertanyaan|Tanya/i.test(String(t.nama || "")) && !/Membuka|Menutup/i.test(String(t.nama || "")); }).map(function (t) { return "[" + (t.speaker || "Peserta") + "] " + String(t.isi || t.message || "").trim(); }).join("\n\n"),
      jawabanPeserta: turns.filter(function (t) { return /Sesi\s*2|Presentasi|Jawaban Ringkas/i.test(String(t.nama || "")) && !/Membuka|Menutup/i.test(String(t.nama || "")); }).map(function (t) { return "[" + (t.speaker || "Peserta") + "] " + String(t.isi || t.message || "").trim(); }).join("\n\n"),
      kritik: turns.filter(function (t) { return /Sesi\s*5|Kritik|Bantahan/i.test(String(t.nama || "")) && !/Membuka|Menutup/i.test(String(t.nama || "")); }).map(function (t) { return "[" + (t.speaker || "Peserta") + "] " + String(t.isi || t.message || "").trim(); }).join("\n\n"),
      teoriReferensi: turns.filter(function (t) { return /Sesi\s*4|Referensi|Teori/i.test(String(t.nama || "")) && !/Membuka|Menutup/i.test(String(t.nama || "")); }).map(function (t) { return "[" + (t.speaker || "Peserta") + "] " + String(t.isi || t.message || "").trim(); }).join("\n\n"),
      deskripsi: fDesk,
      jawaban: fJawab,
      ibarat: fIbarat,
      tanggal: new Date().toLocaleString("id-ID"),
      iso: new Date().toISOString(),
      masalah: fDesk,
      ringkasan: fJawab.slice(0, 320),
      isiTeks: bangunTeksKeputusanSaja(),
      isiHtml: bangunHtmlKeputusanSaja()
    };
    list.unshift(item);
    saveJson("mzai_arsip_lokal_v1", list.slice(0, 120));
    if (statusEl) statusEl.textContent = "✓ Hasil jawaban & referensi tersimpan di Arsip (Menu 4 → Musyawarah Antar AI).";
    if (typeof mzShowToast === "function") mzShowToast("Jawaban & referensi tersimpan di Arsip!");
  };

  function mzBmRestoreLastIfEmpty() {
    if ((window.mzBahtsulSesiTerakhir || []).length) return true;
    try {
      const raw = JSON.parse(localStorage.getItem("mzai_bahtsul_last_session_v1") || "null");
      if (raw && Array.isArray(raw.turns) && raw.turns.length) {
        window.mzBahtsulSesiTerakhir = raw.turns;
        if (raw.keputusanAkhir) window.mzBahtsulKeputusanAkhir = raw.keputusanAkhir;
        const mEl = document.getElementById("masalah");
        if (mEl && !mEl.value.trim() && raw.masalah) mEl.value = raw.masalah;
        return true;
      }
    } catch (_) {}
    return false;
  }

  function mzBmUnduhBlob(blob, filename) {
    try {
      const u = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = u;
      a.download = filename;
      a.rel = "noopener";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { try { a.remove(); URL.revokeObjectURL(u); } catch (_) {} }, 2500);
      return true;
    } catch (_) {
      return false;
    }
  }

  function mzBmTampilModalEkspor(title, htmlPreview, plainText, blob, filename, mimeDesc, ext) {
    try { document.getElementById("mzBmExportFallbackModal")?.remove(); } catch (_) {}
    const modal = document.createElement("div");
    modal.id = "mzBmExportFallbackModal";
    modal.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.68);display:flex;align-items:center;justify-content:center;padding:16px;";
    modal.innerHTML =
      '<div style="width:min(700px,100%);max-height:90vh;display:flex;flex-direction:column;background:#fff;color:#222;border-radius:16px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,0.45);font-family:inherit;">' +
      '<div style="padding:14px 18px;background:#8a1f4b;color:#fff;display:flex;justify-content:space-between;align-items:center;">' +
      '<strong style="font-size:14.5px;">' + escapeHTML(title) + '</strong>' +
      '<button type="button" id="mzBmEfClose" style="border:1px solid rgba(255,255,255,0.65);background:rgba(255,255,255,0.16);color:#fff;font-size:12px;font-weight:700;border-radius:8px;padding:5px 10px;cursor:pointer;">← Kembali</button></div>' +
      '<div id="mzBmEfBody" style="padding:16px 20px;overflow-y:auto;flex:1;line-height:1.75;font-size:13.5px;background:#fffaf7;"></div>' +
      '<div style="padding:12px 16px;border-top:1px solid #e5d8dc;display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;background:#fff;">' +
      '<button type="button" id="mzBmEfCopy" style="padding:8px 14px;border-radius:10px;border:1px solid #8a1f4b;background:#fff;color:#8a1f4b;font-weight:700;cursor:pointer;">📋 Salin Teks</button>' +
      '<button type="button" id="mzBmEfPrint" style="padding:8px 14px;border-radius:10px;border:1px solid #1e5f46;background:#1e5f46;color:#fff;font-weight:700;cursor:pointer;">🖨 Cetak / PDF</button>' +
      '<button type="button" id="mzBmEfSave" style="padding:8px 14px;border-radius:10px;border:none;background:#8a1f4b;color:#fff;font-weight:700;cursor:pointer;">⬇ Unduh ' + escapeHTML(ext.toUpperCase()) + '</button>' +
      '</div></div>';
    document.body.appendChild(modal);
    const bodyEl = modal.querySelector("#mzBmEfBody");
    if (bodyEl) bodyEl.innerHTML = htmlPreview;
    modal.querySelector("#mzBmEfClose").onclick = function () { modal.remove(); };
    modal.onclick = function (ev) { if (ev.target === modal) modal.remove(); };
    modal.querySelector("#mzBmEfCopy").onclick = function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(plainText).then(function () {
          if (typeof mzShowToast === "function") mzShowToast("Teks disalin!");
        }).catch(function () {});
      }
    };
    modal.querySelector("#mzBmEfPrint").onclick = function () {
      const w = window.open("", "_blank");
      if (w) {
        w.document.open();
        w.document.write(
          '<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>' + escapeHTML(title) + '</title>' +
          '<style>body{font-family:Amiri,Georgia,serif;line-height:1.85;padding:24px;color:#111;}[dir="rtl"]{direction:rtl;text-align:right;font-family:Amiri,serif;font-size:16pt;}h2{margin:0 0 6px;}h3{margin:14px 0 4px;color:#6d1539;}.turn{margin-bottom:14px;border-bottom:1px solid #eee;padding-bottom:10px;}</style>' +
          '</head><body><h2>' + escapeHTML(title) + '</h2>' + htmlPreview + '<script>setTimeout(function(){window.print();},400);<\/script></body></html>'
        );
        w.document.close();
      } else {
        try { window.print(); } catch (_) {}
      }
    };
    modal.querySelector("#mzBmEfSave").onclick = async function () {
      if (typeof window.mzTriggerSmartDownload === "function") {
        await window.mzTriggerSmartDownload(blob, filename, mimeDesc);
        return;
      }
      if (typeof window.showSaveFilePicker === "function") {
        try {
          const handle = await window.showSaveFilePicker({
            suggestedName: filename,
            types: [{ description: mimeDesc, accept: { [blob.type.split(";")[0] || "application/octet-stream"]: [ext] } }]
          });
          const wr = await handle.createWritable();
          await wr.write(blob);
          await wr.close();
          if (typeof mzShowToast === "function") mzShowToast("Tersimpan: " + filename);
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }
      mzBmUnduhBlob(blob, filename);
      if (typeof mzShowToast === "function") mzShowToast("Mengunduh " + filename + "...");
    };
  }

  window.simpanHasilBahtsulKeDrive = function () {
    mzBmRestoreLastIfEmpty();
    const masalah = (document.getElementById("masalah")?.value || "Musyawarah_Bahtsul").trim();
    const turns = window.mzBahtsulSesiTerakhir || [];
    const statusEl = document.getElementById("statusBahtsulBar");
    if (!turns.length) {
      if (statusEl) statusEl.textContent = "Belum ada hasil musyawarah untuk disimpan.";
      return;
    }
    // 1) Selalu simpan dulu ke Arsip lokal agar aman offline/tanpa GAS
    try { window.simpanBahtsulKeArsip(); } catch (_) {}

    const keputusanTxt = bangunTeksKeputusanSaja();
    const data = ambilRingkasanKeputusanDanRef();
    const payloadJson = {
      sumber: "Bahtsul_Masail_AI",
      masalah: masalah,
      waktu: new Date().toISOString(),
      keputusanAkhir: data.modText,
      rumusanTarjih: data.tarjihText
    };
    const judul = masalah.slice(0, 60);
    const hasGas = Boolean(window.google && google.script && google.script.run && window.MZEditorTools && window.MZEditorTools.simpanKeDrive);
    if (hasGas) {
      Promise.all([
        window.MZEditorTools.simpanKeDrive("Arsip_Musyawarah", judul, keputusanTxt, statusEl),
        window.MZEditorTools.simpanJsonKeDrive("Arsip_Musyawarah", judul, payloadJson, statusEl)
      ]).then(function (res) {
        if (statusEl) statusEl.textContent = "✓ Jawaban & referensi tersimpan di Google Drive: " + (res[0]?.namaFile || judul);
      }).catch(function () {
        const blob = new Blob(["\uFEFF" + keputusanTxt], { type: "text/plain;charset=utf-8;" });
        const fn = "bahtsul-" + judul.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 32) + ".txt";
        mzBmTampilModalEkspor("☁ Backup Drive / Arsip Lokal", bangunHtmlKeputusanSaja(), keputusanTxt, blob, fn, "Text Document", ".txt");
      });
    } else {
      if (statusEl) statusEl.textContent = "✓ Tersimpan aman di Arsip lokal. Unduh file backup ini untuk diunggah ke Google Drive.";
      const blob = new Blob(["\uFEFF" + keputusanTxt], { type: "text/plain;charset=utf-8;" });
      const fn = "bahtsul-" + judul.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 32) + ".txt";
      mzBmTampilModalEkspor("☁ Backup Drive (Tersimpan di Arsip Lokal)", bangunHtmlKeputusanSaja(), keputusanTxt, blob, fn, "Text Document", ".txt");
    }
  };

  function bangunHtmlTranskripBahtsul() {
    const turns = window.mzBahtsulSesiTerakhir || [];
    return turns.map(function (t) {
      return '<div class="turn"><h3>' + escapeHTML(t.nama || t.speaker || "Sesi") + '</h3><div>' + renderCleanHtml(t.isi || t.message || "") + '</div></div>';
    }).join("");
  }

  function jalankanEksporBahtsul(format, mode) {
    mzBmRestoreLastIfEmpty();
    const masalah = (document.getElementById("masalah")?.value || "Hasil Bahtsul Masail").trim().slice(0, 80);
    const html = (mode === "jawaban") ? bangunHtmlKeputusanSaja() : bangunHtmlTranskripBahtsul();
    const plain = (mode === "jawaban")
      ? bangunTeksKeputusanSaja()
      : (window.mzBahtsulSesiTerakhir || []).map(function (t) { return "[" + (t.nama || "Sesi") + "]\n" + (t.isi || t.message || ""); }).join("\n\n");
    const suffix = (mode === "jawaban") ? " (Jawaban & Referensi)" : " (Dialog Lengkap)";
    const title = "Bahtsul Masail: " + masalah + suffix;
    const slug = masalah.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 36) || "hasil-bahtsul";

    if (format === "pdf") {
      const pdfDocHtml =
        '<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>' + escapeHTML(title) + '</title>' +
        '<style>body{font-family:Amiri,Georgia,serif;line-height:1.85;padding:24px;color:#111;}[dir="rtl"]{direction:rtl;text-align:right;font-family:Amiri,serif;font-size:16pt;}h2{margin:0 0 8px;}h3{margin:14px 0 4px;color:#6d1539;}.turn{margin-bottom:14px;border-bottom:1px solid #eee;padding-bottom:10px;}</style>' +
        '</head><body><h2>' + escapeHTML(title) + '</h2>' + html + '</body></html>';
      const pdfBlob = new Blob(["\uFEFF" + pdfDocHtml], { type: "text/html;charset=utf-8;" });
      mzBmTampilModalEkspor(title + " — Pratinjau PDF", html, plain, pdfBlob, "bahtsul-" + slug + ".html", "HTML Print-to-PDF", ".html");
    } else {
      const docHtml =
        '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">' +
        '<head><meta charset="utf-8"><title>' + escapeHTML(title) + '</title>' +
        '<style>body{font-family:Calibri,Amiri,serif;line-height:1.8;}[dir="rtl"]{font-family:Amiri,serif;direction:rtl;text-align:right;font-size:16pt;}h2{color:#6d1539;}.turn{margin-bottom:12px;border-bottom:1px solid #ddd;padding-bottom:8px;}</style>' +
        '</head><body><h2>' + escapeHTML(title) + '</h2><p style="color:#555;font-size:10pt;">Santri AI — Maktabah Zuhry | ' + new Date().toLocaleString("id-ID") + '</p><hr>' + html + '</body></html>';
      const docBlob = new Blob(["\uFEFF" + docHtml], { type: "application/msword;charset=utf-8;" });
      const docFn = "bahtsul-" + slug + ".doc";
      if (typeof window.mzTriggerSmartDownload === "function") {
        window.mzTriggerSmartDownload(docBlob, docFn, "Microsoft Word Document");
      } else {
        mzBmUnduhBlob(docBlob, docFn);
      }
      mzBmTampilModalEkspor(title + " — Word (.doc)", html, plain, docBlob, docFn, "Microsoft Word Document", ".doc");
    }
  }

  function tampilPilihanEksporBahtsul(format) {
    mzBmRestoreLastIfEmpty();
    if (!(window.mzBahtsulSesiTerakhir || []).length) {
      alert("Belum ada hasil musyawarah untuk diekspor.");
      return;
    }
    const old = document.getElementById("mzBmExportChoiceModal");
    if (old) old.remove();

    const modal = document.createElement("div");
    modal.id = "mzBmExportChoiceModal";
    modal.style.cssText = "position:fixed;inset:0;z-index:99998;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(0,0,0,0.68);backdrop-filter:blur(4px);";

    const box = document.createElement("div");
    box.style.cssText = "width:100%;max-width:360px;background:#16221e;color:#f5f1e6;border:1.5px solid #c9a148;border-radius:16px;padding:18px;box-shadow:0 18px 40px rgba(0,0,0,0.5);text-align:center;";
    box.innerHTML =
      '<div style="font-size:15px;font-weight:800;color:#e8c97a;margin-bottom:6px;">Pilih Isi Ekspor ' + (format === "pdf" ? "PDF" : "Word") + '</div>' +
      '<div style="font-size:12px;opacity:0.86;margin-bottom:14px;line-height:1.45;">Ingin mengekspor hasil jawaban akhir beserta referensinya saja, atau seluruh dialog musyawarah?</div>';

    const btnAns = document.createElement("button");
    btnAns.type = "button";
    btnAns.textContent = "✦ Hanya Jawaban & Referensi";
    btnAns.style.cssText = "display:block;width:100%;padding:11px 14px;margin-bottom:8px;border-radius:10px;border:1px solid #c9a148;background:linear-gradient(135deg,#c9a148,#9c7322);color:#111;font-weight:800;font-size:12.5px;cursor:pointer;";
    btnAns.onclick = function () { modal.remove(); jalankanEksporBahtsul(format, "jawaban"); };

    const btnFull = document.createElement("button");
    btnFull.type = "button";
    btnFull.textContent = "📜 Seluruh Dialog Lengkap (Sesi 1–6)";
    btnFull.style.cssText = "display:block;width:100%;padding:11px 14px;margin-bottom:10px;border-radius:10px;border:1px solid rgba(201,161,72,0.55);background:#22342e;color:#f5f1e6;font-weight:700;font-size:12.5px;cursor:pointer;";
    btnFull.onclick = function () { modal.remove(); jalankanEksporBahtsul(format, "lengkap"); };

    const btnCancel = document.createElement("button");
    btnCancel.type = "button";
    btnCancel.textContent = "Batal";
    btnCancel.style.cssText = "background:transparent;border:0;color:#cbd5d1;font-size:12px;cursor:pointer;padding:6px 12px;";
    btnCancel.onclick = function () { modal.remove(); };

    box.appendChild(btnAns);
    box.appendChild(btnFull);
    box.appendChild(btnCancel);
    modal.appendChild(box);
    modal.addEventListener("click", function (ev) { if (ev.target === modal) modal.remove(); });
    document.body.appendChild(modal);
  }

  window.eksporPdfBahtsul = function () { tampilPilihanEksporBahtsul("pdf"); };
  window.eksporWordBahtsul = function () { tampilPilihanEksporBahtsul("word"); };
})();
