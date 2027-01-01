/* =========================================================
   MODUL 02: PENCARIAN IBARAT (STUDIO RISET & DISKUSI DUAL-AI) — v68
   - Kotak pencarian langsung sebagai kotak utama tanpa pembungkus
   - Seluruh tampilan kotak full screen / edge-to-edge
   - Satu kotak daftar keilmuan: Fan (2 kolom) & Manhaj/Madzhab (2 kolom)
     dengan label singkat, rapi, bernomor, bebas bug tanda petik (')
   - Pemilih AGEN AI (Ahmad, Rojih, Dhiya', Zain, Umar, Ali) dari
     mzai_pendamping — ganti agen di tengah diskusi akan melanjutkan
     riwayat chat sesuai karakter/gaya agen baru
   - Referensi lengkap tiap ibarat (Nama Kitab, Pengarang/Muallif,
     Penerbit/Tahun Terbit, Jilid, Halaman/Bab)
   - Tombol Simpulkan & Simpan PDF berada di paling bawah halaman,
     merangkum SELURUH riwayat hasil AI (hasil pencarian ibarat,
     analisis bahasa/syarah, dan seluruh kolom diskusi)
========================================================= */
(function () {
  const KUNCI_KEILMUAN = "mzai_preferensi_keilmuan_v1";
  const KUNCI_DISKUSI = "mzai_ibarah_diskusi_v1";
  const KUNCI_RIWAYAT_IBARAT = "mzai_ibarah_riwayat_ai_v1";
  const KUNCI_PENDAMPING = "mzai_pendamping";
  const KUNCI_ENGINE = "mz_active_engine_v1";

  const DEFAULT_BIDANG = [
    "Fikih dan perbandingan empat mazhab",
    "Ushul Fikih dan Qawaid Fiqhiyyah",
    "Al-Qur'an dan Tafsir",
    "Hadis dan Ilmu Hadis",
    "Akidah dan Ilmu Kalam",
    "Tasawuf dan Akhlak",
    "Nahwu, Sharaf, dan Balaghah",
    "Tarikh dan Sirah"
  ];
  const DEFAULT_MAZHAB = [
    "Mazhab Syafi'i",
    "Mazhab Hanafi",
    "Mazhab Maliki",
    "Mazhab Hanbali",
    "Asy'ariyah",
    "Maturidiyah",
    "Pendekatan komparatif"
  ];
  const ENGINE_LIST = [
    { id: "gemini", label: "Gemini" },
    { id: "groq", label: "Groq" },
    { id: "openrouter", label: "OpenRouter" }
  ];

  // Selaras dengan daftarAgen di pengaturan.js
  const AGENT_LIST = [
    {
      id: "ahmad",
      nama: "AHMAD",
      pendek: "Ahmad",
      gelar: "Sang Moderator",
      karakter: "Asisten utama seluruh aplikasi. Hangat, bijaksana, ramah, komunikatif, dan mampu memimpin diskusi secara adil."
    },
    {
      id: "rojih",
      nama: "ROJIH",
      pendek: "Rojih",
      gelar: "Kiai Ahli Fikih",
      karakter: "Menguasai fikih empat mazhab, ushul fikih, qawaid fiqhiyyah, serta fatwa klasik dan kontemporer dengan gaya lugas dan terstruktur."
    },
    {
      id: "dhiya",
      nama: "DHIYA'",
      pendek: "Dhiya'",
      gelar: "Kiai Peneliti Turats",
      karakter: "Teliti menelaah teks kitab, ibarah, nahwu, sharaf, syarah, hasyiyah, serta perbedaan edisi cetakan dengan bahasa ilmiah padat."
    },
    {
      id: "zain",
      nama: "ZAIN",
      pendek: "Zain",
      gelar: "Kiai Analis Dalil",
      karakter: "Fokus menganalisis Al-Qur'an, hadis, tafsir, sanad, matan, nasikh-mansukh, dan kekuatan istidlal secara tajam."
    },
    {
      id: "umar",
      nama: "UMAR",
      pendek: "Umar",
      gelar: "Kiai Ahli Nalar",
      karakter: "Menguasai mantiq, filsafat, ilmu kalam, nahwu, sharaf, balaghah, dan munazharah dengan alur logis sistematis."
    },
    {
      id: "ali",
      nama: "ALI",
      pendek: "Ali",
      gelar: "Kiai Ahli Tarjih",
      karakter: "Mengintegrasikan berbagai disiplin keilmuan sebagai pentarjih dan mushohih yang tegas menimbang pendapat terkuat."
    }
  ];

  // Label ringkas agar checklist 2 kolom rapi dan tidak memanjang
  const SHORT_LABELS = {
    "Fikih dan perbandingan empat mazhab": "Fikih & 4 Mazhab",
    "Ushul Fikih dan Qawaid Fiqhiyyah": "Ushul & Qawaid",
    "Al-Qur'an dan Tafsir": "Al-Qur'an & Tafsir",
    "Hadis dan Ilmu Hadis": "Hadis & Ulum",
    "Akidah dan Ilmu Kalam": "Akidah & Kalam",
    "Tasawuf dan Akhlak": "Tasawuf & Akhlak",
    "Nahwu, Sharaf, dan Balaghah": "Nahwu & Balaghah",
    "Tarikh dan Sirah": "Tarikh & Sirah",
    "Mazhab Syafi'i": "Syafi'i",
    "Mazhab Hanafi": "Hanafi",
    "Mazhab Maliki": "Maliki",
    "Mazhab Hanbali": "Hanbali",
    "Asy'ariyah": "Asy'ariyah",
    "Maturidiyah": "Maturidiyah",
    "Pendekatan komparatif": "Komparatif"
  };

  let activeBidang = [];
  let activeMazhab = [];
  let selectedAppId = "gemini";
  if (typeof window.__mzIbBrowserHidden !== "boolean") window.__mzIbBrowserHidden = true;
  let lastQuery = "";
  let dbResults = [];
  let aiIbarahText = "";
  let aiConclusionText = "";
  let analysisCache = {};
  let extRafId = 0;

  function shortLabel(val) {
    const s = String(val || "").trim();
    if (SHORT_LABELS[s]) return SHORT_LABELS[s];
    if (s.length <= 22) return s;
    return s.replace(/^Mazhab\s+/i, "").slice(0, 20).trim() + "…";
  }

  function getActiveEngine() {
    try {
      const v = String(localStorage.getItem(KUNCI_ENGINE) || "gemini").toLowerCase().trim();
      if (ENGINE_LIST.some(function (e) { return e.id === v; })) return v;
    } catch (e) {}
    return "gemini";
  }
  function setActiveEngine(id) {
    const clean = ENGINE_LIST.some(function (e) { return e.id === id; }) ? id : "gemini";
    try { localStorage.setItem(KUNCI_ENGINE, clean); } catch (e) {}
    document.querySelectorAll(".mz-global-engine-select").forEach(function (sel) {
      if (sel.value !== clean) sel.value = clean;
    });
    return clean;
  }
  window.mzGetActiveEngine = getActiveEngine;
  window.mzSetActiveEngine = setActiveEngine;

  function getActiveAgentId() {
    try {
      const saved = JSON.parse(localStorage.getItem(KUNCI_PENDAMPING) || "{}");
      const id = String(saved.ibarah || "").toLowerCase().trim();
      if (AGENT_LIST.some(function (a) { return a.id === id; })) return id;
    } catch (e) {}
    return "dhiya";
  }

  function getActiveAgent() {
    const id = getActiveAgentId();
    return AGENT_LIST.find(function (a) { return a.id === id; }) || AGENT_LIST[2];
  }

  function getActiveAgentLabel() {
    const a = getActiveAgent();
    return a.nama + " (" + a.gelar + ")";
  }

  function setActiveAgent(id) {
    const found = AGENT_LIST.find(function (a) { return a.id === String(id || "").toLowerCase(); }) || AGENT_LIST[2];
    try {
      const cur = JSON.parse(localStorage.getItem(KUNCI_PENDAMPING) || "{}");
      cur.ibarah = found.id;
      localStorage.setItem(KUNCI_PENDAMPING, JSON.stringify(cur));
    } catch (e) {}
    document.querySelectorAll(".mz-ibarah-agent-select").forEach(function (sel) {
      if (sel.value !== found.id) sel.value = found.id;
    });
    const badge = document.getElementById("mzIbarahAgentBadge");
    if (badge) badge.textContent = found.nama + " · " + found.gelar;
    const status = document.getElementById("statusIbarat");
    if (status && document.body.classList.contains("in-ibarah")) {
      status.textContent = "Agen aktif diganti ke " + found.nama + " (" + found.gelar + "). Diskusi akan dilanjutkan sesuai karakternya.";
    }
    return found;
  }
  window.mzIbarahSetAgent = setActiveAgent;

  function loadKeilmuan() {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(KUNCI_KEILMUAN) || "null"); } catch (e) {}
    const bidang = (saved && Array.isArray(saved.bidang) && saved.bidang.length) ? saved.bidang : DEFAULT_BIDANG.slice();
    const mazhab = (saved && Array.isArray(saved.mazhab) && saved.mazhab.length) ? saved.mazhab : DEFAULT_MAZHAB.slice();
    return { bidang, mazhab };
  }

  function loadDiskusi() {
    try { return JSON.parse(localStorage.getItem(KUNCI_DISKUSI) || "[]"); } catch (e) { return []; }
  }
  function saveDiskusi(list) {
    try { localStorage.setItem(KUNCI_DISKUSI, JSON.stringify((list || []).slice(-100))); } catch (e) {}
  }

  function loadRiwayatIbarat() {
    try { return JSON.parse(localStorage.getItem(KUNCI_RIWAYAT_IBARAT) || "[]"); } catch (e) { return []; }
  }
  function saveRiwayatIbarat(list) {
    try { localStorage.setItem(KUNCI_RIWAYAT_IBARAT, JSON.stringify((list || []).slice(-25))); } catch (e) {}
  }

  function getExtApps() {
    if (typeof window.pkAiHubLoadApps === "function") {
      try {
        const list = window.pkAiHubLoadApps().filter(function (a) { return a.active !== false; });
        if (list.length) return list;
      } catch (e) {}
    }
    return [
      { id: "gemini", name: "Gemini App", icon: "✦", url: "https://gemini.google.com/app" },
      { id: "chatgpt", name: "ChatGPT", icon: "◉", url: "https://chatgpt.com/" },
      { id: "claude", name: "Claude", icon: "◈", url: "https://claude.ai/" },
      { id: "perplexity", name: "Perplexity", icon: "✳", url: "https://www.perplexity.ai/" }
    ];
  }

  function getMzToken() {
    const cfg = window.MZ_CONFIG || {};
    try { return ("").trim(); }
    catch (e) { return String("").trim(); }
  }

  // Render bersih: dukung tabel Markdown, hapus seluruh simbol pagar (#) & bintang (*) mentah
  function cleanInline(str) {
    let s = escapeHTML(String(str || ""));
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/__([^_]+)__/g, "<strong>$1</strong>");
    s = s.replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
    s = s.replace(/\*+/g, "");
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    return s;
  }

  function renderCleanAiHtml(rawText) {
    const lines = String(rawText || "").replace(/\r\n/g, "\n").split("\n");
    const out = [];
    let i = 0;

    const isTableSep = function (line) {
      return /^\|?[\s:\-]+\|[\s:\-\|]+\|?$/.test(line.trim());
    };
    const parseRow = function (line) {
      return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(function (c) { return c.trim(); });
    };

    while (i < lines.length) {
      const line = lines[i];
      const trim = line.trim();
      if (!trim) { i++; continue; }

      if (trim.includes("|") && i + 1 < lines.length && isTableSep(lines[i + 1])) {
        const headers = parseRow(trim);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim().includes("|")) {
          rows.push(parseRow(lines[i]));
          i++;
        }
        out.push(
          `<div class="mz-ai-table-wrap"><table class="mz-ai-table"><thead><tr>` +
          headers.map(function (h) { return `<th>${cleanInline(h)}</th>`; }).join("") +
          `</tr></thead><tbody>` +
          rows.map(function (r) {
            return `<tr>` + headers.map(function (_, ci) { return `<td>${cleanInline(r[ci] || "")}</td>`; }).join("") + `</tr>`;
          }).join("") +
          `</tbody></table></div>`
        );
        continue;
      }

      if (/^#{1,6}\s+/.test(trim)) {
        out.push(`<h4 class="mz-ai-h">${cleanInline(trim.replace(/^#{1,6}\s+/, ""))}</h4>`);
        i++;
        continue;
      }

      if (/^([-*_]){3,}$/.test(trim)) { i++; continue; }

      if (/^[-•]\s+/.test(trim)) {
        const items = [];
        while (i < lines.length && /^[-•]\s+/.test(lines[i].trim())) {
          items.push(`<li>${cleanInline(lines[i].trim().replace(/^[-•]\s+/, ""))}</li>`);
          i++;
        }
        out.push(`<ul class="mz-ai-list">${items.join("")}</ul>`);
        continue;
      }

      if (/^\d+\.\s+/.test(trim)) {
        const items = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
          items.push(`<li>${cleanInline(lines[i].trim().replace(/^\d+\.\s+/, ""))}</li>`);
          i++;
        }
        out.push(`<ol class="mz-ai-list">${items.join("")}</ol>`);
        continue;
      }

      if (/^>\s*/.test(trim)) {
        out.push(`<blockquote class="mz-ai-quote">${cleanInline(trim.replace(/^>\s*/, ""))}</blockquote>`);
        i++;
        continue;
      }

      const cleanedLine = trim.replace(/^#+\s*/, "");
      out.push(`<p>${cleanInline(cleanedLine)}</p>`);
      i++;
    }
    return out.join("");
  }
  window.mzCleanRenderAiOutput = renderCleanAiHtml;

  async function callWorkerAI(promptText, riwayatArr, sharedRefs) {
    const cfg = window.MZ_CONFIG || {};
    const workerUrl = cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev";
    const token = getMzToken();
    const eng = getActiveEngine();
    const payload = {
      action: "diskusiLanjutanIlmiah",
      args: [{
        pertanyaanAwal: "",
        jawabanAwal: "",
        referensi: Array.isArray(sharedRefs) ? sharedRefs : [],
        riwayat: Array.isArray(riwayatArr) ? riwayatArr : [],
        pertanyaanDiskusi: promptText,
        aiConfig: {
          style: "ringkas",
          modelUtama: eng
        }
      }]
    };
    if (token) payload.token = token;
    const res = await fetch(workerUrl, {
      method: "POST",
      redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    const raw = await res.text();
    let data = null;
    try { data = JSON.parse(raw); } catch (e) {}
    if (!res.ok) throw new Error("HTTP " + res.status + (data?.error ? (": " + data.error) : ""));
    if (data && data.ok === false) throw new Error(data.error || "Permintaan AI gagal.");
    const r = (data && "result" in data) ? data.result : data;
    const txt = r && (typeof r === "string" ? r : (r.jawaban || r.hasil || r.text || r.response));
    if (!txt) throw new Error("Respons AI kosong.");
    return { text: String(txt).trim(), provider: (r && r.provider) || eng };
  }

  function hideExtWebView() {
    try { window.AndroidLauncher?.hideEmbeddedAi?.(); } catch (e) {}
  }

  function syncExtWebView() {
    if (window.__mzIbBrowserHidden) { hideExtWebView(); return; }
    const slot = document.getElementById("mzIbarahExtSlot");
    if (!slot || !document.body.contains(slot)) return;
    if (!(window.AndroidLauncher && typeof window.AndroidLauncher.showEmbeddedAiForKey === "function")) return;
    const apps = getExtApps();
    const cur = apps.find(function (a) { return a.id === selectedAppId; }) || apps[0];
    if (!cur) return;
    const r = slot.getBoundingClientRect();
    if (r.width < 40 || r.height < 60 || r.bottom < 0 || r.top > window.innerHeight) {
      hideExtWebView();
      return;
    }
    try {
      window.AndroidLauncher.showEmbeddedAiForKey(
        "ibarah_" + cur.id,
        cur.url,
        r.left, r.top, r.width, r.height,
        window.innerWidth || 1024,
        window.innerHeight || 768
      );
    } catch (e) {}
  }

  function scheduleExtSync() {
    if (extRafId) return;
    extRafId = requestAnimationFrame(function () {
      extRafId = 0;
      syncExtWebView();
    });
  }

  // Checklist bernomor 2 kolom rapi dengan label singkat (aman terhadap apostrof)
  function renderFilterChips() {
    const pref = loadKeilmuan();
    const bWrap = document.getElementById("mzIbarahBidangList");
    const mWrap = document.getElementById("mzIbarahMazhabList");
    if (bWrap) {
      bWrap.innerHTML = pref.bidang.map(function (v, idx) {
        const on = activeBidang.includes(v);
        return `<label class="mz-ib-check-item ${on ? "is-on" : ""}" title="${escapeHTML(v)}">
          <span class="mz-ib-num">${idx + 1}.</span>
          <input type="checkbox" ${on ? "checked" : ""} data-group="bidang" data-idx="${idx}" onchange="mzIbarahToggleByIndex('bidang', ${idx}, this.checked)">
          <span class="mz-ib-check-txt">${escapeHTML(shortLabel(v))}</span>
        </label>`;
      }).join("");
    }
    if (mWrap) {
      mWrap.innerHTML = pref.mazhab.map(function (v, idx) {
        const on = activeMazhab.includes(v);
        return `<label class="mz-ib-check-item ${on ? "is-on" : ""}" title="${escapeHTML(v)}">
          <span class="mz-ib-num">${idx + 1}.</span>
          <input type="checkbox" ${on ? "checked" : ""} data-group="mazhab" data-idx="${idx}" onchange="mzIbarahToggleByIndex('mazhab', ${idx}, this.checked)">
          <span class="mz-ib-check-txt">${escapeHTML(shortLabel(v))}</span>
        </label>`;
      }).join("");
    }
  }

  function renderDiskusiThread() {
    const listEl = document.getElementById("mzIbarahChatList");
    if (!listEl) return;
    const msgs = loadDiskusi();
    const agent = getActiveAgent();
    if (!msgs.length) {
      listEl.innerHTML = `<div class="mz-ib-chat-empty">Berikan komentar, kritik, atau pertanyaan lanjutan bersama <strong>${escapeHTML(agent.nama)}</strong> (${escapeHTML(agent.gelar)}). Ganti nama agen di kanan atas kapan saja untuk melanjutkan diskusi sesuai karakter agen baru.</div>`;
      return;
    }
    listEl.innerHTML = msgs.map(function (m, i) {
      const isUser = m.role === "user";
      return `
        <div class="mz-ib-msg ${isUser ? "is-user" : "is-ai"}">
          <div class="mz-ib-msg-meta">
            <strong>${isUser ? "Anda" : escapeHTML(m.agent || getActiveAgentLabel())}</strong>
            <span>${escapeHTML(m.time || "")}</span>
            <button type="button" class="mz-ib-mini-btn" onclick="mzIbarahCopyMsg(${i})" title="Salin">Salin</button>
          </div>
          <div class="mz-ib-msg-body">${isUser ? escapeHTML(m.text).replace(/\n/g, "<br>") : renderCleanAiHtml(m.text)}</div>
        </div>
      `;
    }).join("");
    listEl.scrollTop = listEl.scrollHeight;
  }

  function renderExtSlot() {
    if (window.__mzIbBrowserHidden) {
      hideExtWebView();
      const sHidden = document.getElementById("mzIbarahExtSlot");
      if (sHidden) {
        sHidden.innerHTML = '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:28px 16px;text-align:center;color:#6d1539;background:#fdf7f9;border:1.5px dashed #d6b2bf;border-radius:12px;height:100%;min-height:180px;">' +
          '<div style="font-size:22px;">🙈</div>' +
          '<div style="font-size:12.5px;font-weight:700;">Browser AI sedang disembunyikan</div>' +
          '<button type="button" onclick="mzIbarahToggleExtBrowser()" style="padding:8px 14px;border-radius:9px;border:1px solid #8a1f4b;background:#8a1f4b;color:#fff;font-size:12px;font-weight:700;cursor:pointer;">👁 Tampilkan Browser</button>' +
          '</div>';
      }
      return;
    }
    const slot = document.getElementById("mzIbarahExtSlot");
    if (!slot) return;
    const apps = getExtApps();
    const cur = apps.find(function (a) { return a.id === selectedAppId; }) || apps[0];
    const hasNative = !!(window.AndroidLauncher && typeof window.AndroidLauncher.showEmbeddedAiForKey === "function");
    if (hasNative) {
      slot.innerHTML = `<div class="mz-ib-ext-placeholder">Memuat <strong>${escapeHTML(cur.name)}</strong> di permukaan kolom ini...</div>`;
      setTimeout(syncExtWebView, 80);
    } else {
      slot.innerHTML = `<iframe class="mz-ib-ext-frame" src="${escapeHTML(cur.url)}" title="${escapeHTML(cur.name)}" sandbox="allow-scripts allow-same-origin allow-forms allow-popups"></iframe>`;
    }
  }

  function formatRefLengkap(item) {
    const parts = [];
    if (item.judul) parts.push("Kitab: " + item.judul);
    if (item.pengarang) parts.push("Pengarang: " + item.pengarang);
    if (item.penerbit) parts.push("Terbit: " + item.penerbit + (item.tahun ? " (" + item.tahun + ")" : ""));
    else if (item.tahun) parts.push("Tahun: " + item.tahun);
    if (item.jilid) parts.push("Jilid: " + item.jilid);
    if (item.halaman) parts.push("Hal: " + item.halaman);
    if (item.kategori) parts.push("Fan: " + item.kategori);
    return parts.join(" · ") || "Referensi Maktabah Zuhry";
  }

  function buildIbaratResultCard(htmlBody, titleText, metaText, keyId, canOpenBook, bookIndex) {
    return `
      <div class="mz-ib-card">
        <div class="mz-ib-card-head">
          <div>
            <strong class="mz-ib-card-title">${escapeHTML(titleText)}</strong>
            <div class="mz-ib-card-meta">${escapeHTML(metaText)}</div>
          </div>
          ${canOpenBook ? `<button type="button" class="mz-ib-btn-open" onclick="bukaHasilIbarat(${bookIndex})">📖 Buka Teks Asli</button>` : ""}
        </div>
        <div class="mz-ib-card-body">${htmlBody}</div>

        <div class="mz-ib-analisis-box" id="mzIbAn_${keyId}"></div>
      </div>
    `;
  }

  function buildAgentOptions(curId) {
    return AGENT_LIST.map(function (a) {
      return `<option value="${a.id}" ${a.id === curId ? "selected" : ""}>${a.pendek} · ${a.gelar.replace(/^Kiai\s+/i, "")}</option>`;
    }).join("");
  }

  window.MZAI_MODULES = window.MZAI_MODULES || {};
  window.MZAI_MODULES.ibarah = function (content) {
    document.body.classList.add("in-ibarah");
    const pref = loadKeilmuan();
    activeBidang = pref.bidang.slice();
    activeMazhab = pref.mazhab.slice();
    const curAgent = getActiveAgent();
    const apps = getExtApps();
    if (!apps.some(function (a) { return a.id === selectedAppId; }) && apps[0]) {
      selectedAppId = apps[0].id;
    }

    content.innerHTML = `
      <div class="mz-ibarah-shell">
        <header class="mz-ib-topbar">
          <button type="button" class="mz-ib-back-btn" onclick="mzIbarahKembali()">← Kembali</button>
          <h2 class="mz-ib-title">PENCARIAN IBARAT</h2>
          <button type="button" class="mz-ib-cfg-btn" onclick="mzIbarahBukaPengaturan()" title="Atur Fan & Madzhab">⚙ Keilmuan</button>
        </header>

        <!-- Satu kotak daftar keilmuan: Fan (2 kolom) & Manhaj/Madzhab (2 kolom) -->
        <section class="mz-ib-filter-box">
          <div class="mz-ib-filter-col">
            <div class="mz-ib-filter-head">01 · FAN KEILMUAN</div>
            <div class="mz-ib-check-grid2" id="mzIbarahBidangList"></div>
          </div>
          <div class="mz-ib-filter-col">
            <div class="mz-ib-filter-head">02 · MANHAJ &amp; MADZHAB</div>
            <div class="mz-ib-check-grid2" id="mzIbarahMazhabList"></div>
          </div>
        </section>

        <!-- Kotak pencarian utama langsung tanpa pembungkus -->
        <div class="mz-ib-search-bar mz-ib-search-main">
          <span class="mz-ib-search-ico" aria-hidden="true">🔎</span>
          <input id="kataIbarat" type="text" dir="auto"
            placeholder="Tanya langsung (Indonesia / Jawa / Arab), contoh: hukum bunga bank..."
            onkeydown="if(event.key==='Enter'){jalankanPencarianIbarat();}">
          <select class="mz-ib-ext-select mz-ibarah-agent-select" title="Pilih Agen AI" onchange="mzIbarahSetAgent(this.value)">
            ${buildAgentOptions(curAgent.id)}
          </select>
          <button type="button" class="mz-ib-search-btn" onclick="jalankanPencarianIbarat()">Cari Ibarat</button>
        </div>
        <div id="statusIbarat" class="mz-ib-status">Siap mencari langsung ke inti bersama ${escapeHTML(curAgent.nama)} (${escapeHTML(curAgent.gelar)}).</div>

        <section id="hasilIbarat" class="mz-ib-results"></section>

        <section class="mz-ib-dual-grid">
          <div class="mz-ib-col">
            <div class="mz-ib-col-head">
              <div>
                <strong>DISKUSI AGEN AI</strong>
                <small id="mzIbarahAgentBadge">${escapeHTML(curAgent.nama)} · ${escapeHTML(curAgent.gelar)}</small>
              </div>
              <div class="mz-ib-col-tools">
                <select class="mz-ib-ext-select mz-ibarah-agent-select" title="Ganti Agen AI" onchange="mzIbarahSetAgent(this.value)">
                  ${buildAgentOptions(curAgent.id)}
                </select>
                <button type="button" class="mz-ib-mini-btn" onclick="mzIbarahClearDiskusi()">Hapus</button>
              </div>
            </div>
            <div id="mzIbarahChatList" class="mz-ib-chat-list"></div>
            <div class="mz-ib-composer">
              <textarea id="mzIbarahChatInput" rows="2" placeholder="Tulis komentar, kritik, atau lanjutkan diskusi..." onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();mzIbarahKirimDiskusi();}"></textarea>
              <button type="button" class="mz-ib-send-btn" id="mzIbarahSendBtn" onclick="mzIbarahKirimDiskusi()">Kirim</button>
            </div>
          </div>

          <div class="mz-ib-col">
            <div class="mz-ib-col-head">
              <div>
                <strong>APLIKASI AI EKSTERNAL</strong>
                <small>Rujukan eksternal tertempel langsung</small>
              </div>
              <div class="mz-ib-col-tools">
                <select id="mzIbarahExtAppSelect" class="mz-ib-ext-select" onchange="mzIbarahPickExtApp(this.value)">
                  ${apps.map(function (a) {
                    return `<option value="${escapeHTML(a.id)}" ${a.id === selectedAppId ? "selected" : ""}>${escapeHTML(a.name)}</option>`;
                  }).join("")}
                </select>
                <button type="button" class="mz-ib-mini-btn" id="mzIbarahBtnToggleExt" onclick="mzIbarahToggleExtBrowser(this)" title="Sembunyikan/Tampilkan Browser AI">${window.__mzIbBrowserHidden ? "👁 Tampilkan Browser" : "🙈 Sembunyikan"}</button>
                <button type="button" class="mz-ib-mini-btn" onclick="mzIbarahCopyPromptExt()" title="Salin pertanyaan">Salin</button>
              </div>
            </div>
            <div id="mzIbarahExtSlot" class="mz-ib-ext-slot"></div>
          </div>
        </section>

        <section id="mzIbarahConclusionWrap" class="mz-ib-conclusion-wrap" style="display:none;">
          <div class="mz-ib-conclusion-head">
            <strong>✦ KESIMPULAN AKHIR SELURUH RIWAYAT PENCARIAN &amp; DISKUSI</strong>
          </div>
          <div id="mzIbarahConclusionBody" class="mz-ib-conclusion-body"></div>
        </section>

        <!-- Tombol Simpulkan, Simpan Arsip & Simpan PDF di paling bawah halaman -->
        <footer class="mz-ib-bottom-bar">
          <button type="button" class="mz-ib-bottom-btn" onclick="mzIbarahSimpulkan()">✦ Simpulkan Riwayat</button>
          <button type="button" class="mz-ib-bottom-btn" onclick="mzIbarahSimpanArsip()">🗂 Simpan ke Arsip</button>
          <button type="button" class="mz-ib-bottom-btn is-accent" onclick="mzIbarahExportPdf()">📄 Simpan PDF Lengkap</button>
        </footer>
      </div>
    `;

    renderFilterChips();
    renderDiskusiThread();
    renderExtSlot();
    window.addEventListener("resize", scheduleExtSync);
    window.addEventListener("scroll", scheduleExtSync, true);
  };

  window.mzIbarahKembali = function () {
    hideExtWebView();
    document.body.classList.remove("in-ibarah");
    if (typeof goHome === "function") goHome();
    else if (typeof openPage === "function") openPage("home");
  };

  window.mzIbarahBukaPengaturan = function () {
    hideExtWebView();
    document.body.classList.remove("in-ibarah");
    if (typeof openPage === "function") {
      openPage("pengaturan");
      setTimeout(function () { if (typeof bukaPengaturan === "function") bukaPengaturan("keilmuan"); }, 60);
    }
  };

  window.mzIbarahToggleByIndex = function (group, idx, checked) {
    const pref = loadKeilmuan();
    const srcArr = group === "bidang" ? pref.bidang : pref.mazhab;
    const val = srcArr[Number(idx)];
    if (!val) return;
    const target = group === "bidang" ? activeBidang : activeMazhab;
    const pos = target.indexOf(val);
    if (checked && pos === -1) target.push(val);
    if (!checked && pos !== -1) target.splice(pos, 1);
    renderFilterChips();
  };

  window.mzIbarahPickExtApp = function (id) {
    selectedAppId = id;
    window.__mzIbBrowserHidden = false;
    const tb = document.getElementById("mzIbarahBtnToggleExt");
    if (tb) tb.textContent = "🙈 Sembunyikan";
    renderExtSlot();
  };

  window.mzIbarahToggleExtBrowser = function (btnEl) {
    window.__mzIbBrowserHidden = !window.__mzIbBrowserHidden;
    const hidden = Boolean(window.__mzIbBrowserHidden);
    const btn = btnEl || document.getElementById("mzIbarahBtnToggleExt");
    const slot = document.getElementById("mzIbarahExtSlot");
    if (hidden) {
      hideExtWebView();
      if (btn) btn.textContent = "👁 Tampilkan Browser";
      if (slot) {
        slot.innerHTML = '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:28px 16px;text-align:center;color:#6d1539;background:#fdf7f9;border:1.5px dashed #d6b2bf;border-radius:12px;height:100%;min-height:180px;">' +
          '<div style="font-size:22px;">🙈</div>' +
          '<div style="font-size:12.5px;font-weight:700;">Browser AI sedang disembunyikan</div>' +
          '<div style="font-size:11.5px;opacity:.8;">Tekan tombol di bawah jika ingin membuka kembali jendela aplikasi AI.</div>' +
          '<button type="button" onclick="mzIbarahToggleExtBrowser()" style="padding:8px 14px;border-radius:9px;border:1px solid #8a1f4b;background:#8a1f4b;color:#fff;font-size:12px;font-weight:700;cursor:pointer;">👁 Tampilkan Browser</button>' +
          '</div>';
      }
      if (typeof mzShowToast === "function") mzShowToast("Browser AI disembunyikan.");
    } else {
      if (btn) btn.textContent = "🙈 Sembunyikan";
      if (typeof renderExtSlot === "function") renderExtSlot();
      scheduleExtSync();
      if (typeof mzShowToast === "function") mzShowToast("Browser AI ditampilkan.");
    }
  };

  window.mzIbarahCopyPromptExt = function () {
    const q = lastQuery || (document.getElementById("kataIbarat")?.value || "").trim();
    const txt = q
      ? ("Carikan ibarat kitab turats lengkap dengan referensi (nama kitab, pengarang, penerbit/tahun terbit, jilid, dan halaman) untuk: " + q + "\nFan: " + activeBidang.join(", ") + "\nMadzhab/Manhaj: " + activeMazhab.join(", "))
      : "";
    if (!txt) return;
    try { navigator.clipboard && navigator.clipboard.writeText(txt); } catch (e) {}
    if (typeof mzShowToast === "function") mzShowToast("Pertanyaan disalin.");
  };

  window.jalankanPencarianIbarat = async function () {
    const input = document.getElementById("kataIbarat");
    const status = document.getElementById("statusIbarat");
    const hasil = document.getElementById("hasilIbarat");
    const kata = (input ? input.value : "").trim();
    if (!kata) {
      if (status) status.textContent = "Tulis pertanyaan atau kata kunci terlebih dahulu.";
      return;
    }
    const agent = getActiveAgent();
    lastQuery = kata;
    analysisCache = {};
    aiIbarahText = "";
    dbResults = [];
    if (status) status.textContent = "⏳ " + agent.nama + " sedang mencari ibarat & referensi lengkap...";
    if (hasil) hasil.innerHTML = "";

    let daftarKitabStr = "";
    let kitabMap = {};
    try {
      if (window.google && google.script && google.script.run) {
        const dbPromise = new Promise(function (resolve) {
          google.script.run
            .withSuccessHandler(function (d) { resolve(Array.isArray(d) ? d : []); })
            .withFailureHandler(function () { resolve([]); })
            .cariIbaratSemuaDokumen(kata);
        });
        const katPromise = new Promise(function (resolve) {
          google.script.run
            .withSuccessHandler(function (k) { resolve(Array.isArray(k) ? k : []); })
            .withFailureHandler(function () { resolve([]); })
            .getKoleksiKitab();
        });
        const [dbData, katData] = await Promise.all([dbPromise, katPromise]);
        (katData || []).forEach(function (k) {
          if (k && k.ID_KITAB) kitabMap[String(k.ID_KITAB)] = k;
        });
        let metaOv = {};
        try { metaOv = JSON.parse(localStorage.getItem("mzai_book_meta_v1") || "{}"); } catch (e) {}
        dbResults = (dbData || []).map(function (it) {
          const k = kitabMap[String(it.idKitab)] || {};
          const ov = metaOv["id:" + String(it.idKitab)] || metaOv[String(it.idKitab)] || metaOv["title:" + String(it.judul || "").toLowerCase().trim()] || {};
          return Object.assign({}, it, {
            judul: ov.JUDUL_KITAB || it.judul || k.JUDUL_KITAB || "",
            pengarang: ov.PENGARANG || it.pengarang || k.PENGARANG || k.MUALLIF || "",
            penerbit: ov.PENERBIT || it.penerbit || k.PENERBIT || k.PUBLISHER || "",
            tahun: ov.TAHUN_TERBIT || it.tahun || k.TAHUN_TERBIT || k.TAHUN || "",
            jilid: ov.JUMLAH_JILID || it.jilid || k.JUMLAH_JILID || "",
            halaman: it.halaman || it.page || ""
          });
        });
        window.hasilIbaratGlobal = dbResults;
        if (katData && katData.length) {
          daftarKitabStr = katData.slice(0, 20).map(function (k) {
            const extra = [k.PENGARANG, k.PENERBIT, k.TAHUN_TERBIT || k.TAHUN].filter(Boolean).join(", ");
            return "- " + (k.JUDUL_KITAB || "") + (extra ? " (" + extra + ")" : "");
          }).join("\n");
        }
      }
    } catch (e) {}

    let htmlCards = "";
    dbResults.forEach(function (item, idx) {
      const cuplikanHtml = `<div class="mz-ib-arabic" dir="rtl">${escapeHTML(item.cuplikan || "")}</div>`;
      const meta = formatRefLengkap(item);
      htmlCards += buildIbaratResultCard(cuplikanHtml, (idx + 1) + ". " + (item.judul || "Tanpa Judul"), meta, "db_" + idx, Boolean(item.idKitab), idx);
    });
    // === CARI INTERNAL DULU: D1 FTS5 (Maktabah + Arsip + Artikel) + fallback Arsip lokal ===
    let d1Kitab = [], d1Arsip = [], d1Artikel = [];
    const internalRefs = [];
    const internalLines = [];
    let internalCardsHtml = "";
    let expanded = { all: [kata], arTerms: [], idTerms: [] };
    try {
      if (status) status.textContent = "⏳ Menerjemahkan istilah ke Arab & mencari di Maktabah, Arsip & Artikel...";
      // === LAPIS 1 & 2: Ekspansi kata kunci lintas bahasa (Indonesia <-> Arab) ===
      if (typeof window.mzExpandCrossLingualQueries === "function") {
        expanded = await window.mzExpandCrossLingualQueries(kata, async function (expPrompt) {
          const outExp = await callWorkerAI(expPrompt, [], []);
          return outExp && outExp.text ? outExp.text : "";
        });
      }
      const queryList = (expanded.all && expanded.all.length) ? expanded.all : [kata];

      if (window.mzD1Hub && typeof window.mzD1Hub.search === "function") {
        const d1Batch = await Promise.all(
          queryList.map(function (qStr) {
            return window.mzD1Hub.search(qStr, ["kitab", "arsip", "artikel"], 4).catch(function () { return null; });
          })
        );
        const seenKitab = new Set();
        const seenArsip = new Set();
        const seenArtikel = new Set();
        d1Batch.forEach(function (d1Res) {
          if (!d1Res || !d1Res.ok) return;
          (Array.isArray(d1Res.kitab) ? d1Res.kitab : []).forEach(function (k) {
            const key = String(k.kitabId || k.kitab || k.judul || "") + "|" + String(k.halaman || "");
            if (seenKitab.has(key)) return;
            seenKitab.add(key);
            d1Kitab.push(k);
          });
          (Array.isArray(d1Res.arsip) ? d1Res.arsip : []).forEach(function (ar) {
            const key = String(ar.id || ar.judul || "");
            if (seenArsip.has(key)) return;
            seenArsip.add(key);
            d1Arsip.push(ar);
          });
          (Array.isArray(d1Res.artikel) ? d1Res.artikel : []).forEach(function (a) {
            const key = String(a.id || a.judul || "");
            if (seenArtikel.has(key)) return;
            seenArtikel.add(key);
            d1Artikel.push(a);
          });
        });
        d1Kitab = d1Kitab.slice(0, 3);
        d1Arsip = d1Arsip.slice(0, 6);
        d1Artikel = d1Artikel.slice(0, 6);
      }

      // === LAPIS 3: Fallback pencarian lokal halaman Baca Kitab (belum tersinkron D1) ===
      if (typeof window.mzSearchLocalKitabPages === "function") {
        const locKitab = window.mzSearchLocalKitabPages(expanded, 6);
        const existingKitabKeys = new Set(d1Kitab.map(function (k) {
          return String(k.kitabId || k.kitab || k.judul || "") + "|" + String(k.halaman || "");
        }));
        locKitab.forEach(function (lk) {
          const key = String(lk.kitabId || lk.kitab || lk.judul || "") + "|" + String(lk.halaman || "");
          if (!existingKitabKeys.has(key)) {
            existingKitabKeys.add(key);
            d1Kitab.push(lk);
          }
        });
      }

      // Fallback arsip lokal bila D1 arsip belum ada hasil
      if (!d1Arsip.length && window.MZArsipAPI && typeof window.MZArsipAPI.search === "function") {
        const locAr = await window.MZArsipAPI.search(kata).catch(function () { return []; });
        if (Array.isArray(locAr) && locAr.length) d1Arsip = locAr;
      }
      const escI = function (s) { return String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); };
      let rowsHtml = "";
      d1Arsip.forEach(function (ar) {
        const lbl = "[Arsip] " + (ar.judul || "Arsip Musyawarah") + (ar.kategori ? " (" + ar.kategori + ")" : "");
        const snip = String(ar.snippet || ar.ringkasan || ar.jawaban || ar.isiTeks || "").replace(/\s+/g, " ").trim().slice(0, 280);
        internalRefs.push({ sumber: lbl, isi: snip, tipe: "arsip", id: ar.id || "" });
        internalLines.push(lbl + ": " + snip);
        const btn = (ar.id && window.MZArsipAPI && typeof window.MZArsipAPI.openById === "function")
          ? '<button type="button" onclick="window.MZArsipAPI.openById(' + escI(JSON.stringify(String(ar.id))) + ')" style="border:1px solid rgba(150,120,220,0.5);background:rgba(150,120,220,0.18);color:inherit;border-radius:6px;padding:3px 8px;font-size:11px;cursor:pointer;white-space:nowrap;">🗂 Buka Arsip</button>'
          : "";
        rowsHtml += '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;padding:8px 0;border-top:1px solid rgba(128,128,128,0.18);">' +
          '<div style="min-width:0;flex:1;"><strong style="font-size:12.5px;">' + escI(lbl) + '</strong><div style="font-size:12px;opacity:.88;margin-top:2px;line-height:1.45;">' + escI(snip) + '</div></div>' + btn + '</div>';
      });
      const hlTermsForView = (expanded && Array.isArray(expanded.arTerms) && expanded.arTerms.length) ? expanded.arTerms : [kata];
      d1Kitab.forEach(function (k) {
        const tagLokal = k._local ? " · Lokal" : "";
        const halLabel = k.halaman ? "Hal. " + k.halaman : "Hal. 1";
        const lbl = "[Maktabah] " + (k.kitab || k.judul || "Kitab") + " (" + halLabel + ")" + tagLokal;
        const snipPlain = mzStripHtmlPlain(k.text || k.teks || k.snippet || "").slice(0, 480);
        const snipHighlighted = mzHighlightArabicHtml(snipPlain, hlTermsForView);
        internalRefs.push({ sumber: lbl, isi: snipPlain, tipe: "kitab", kitabId: k.kitabId || "", halaman: k.halaman || "1" });
        internalLines.push(lbl + ": " + snipPlain);
        const btn = '<button type="button" onclick="window.mzBukaKitabDariSumber(' +
          escI(JSON.stringify(String(k.kitabId || ""))) + ',' +
          escI(JSON.stringify(String(k.halaman || "1"))) + ',' +
          escI(JSON.stringify(String(k.kitab || k.judul || ""))) + ',' +
          escI(JSON.stringify(hlTermsForView.slice(0, 6))) +
          ')" style="border:1px solid #8a1f4b;background:#8a1f4b;color:#fff;border-radius:8px;padding:5px 10px;font-size:11.5px;font-weight:700;cursor:pointer;white-space:nowrap;">📖 Buka ' + escI(halLabel) + '</button>';
        rowsHtml += '<div style="padding:10px 0;border-top:1px solid rgba(128,128,128,0.2);">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">' +
          '<strong style="font-size:12.5px;">' + escI(lbl) + '</strong>' + btn + '</div>' +
          '<div dir="rtl" style="font-family:Amiri,serif;font-size:19px;line-height:2.05;text-align:right;background:rgba(255,250,240,0.75);color:#24140c;border-right:4px solid #c9a148;border-radius:8px;padding:8px 12px;">' + snipHighlighted + '</div>' +
          '</div>';
      });
      d1Artikel.forEach(function (a) {
        const lbl = "[Artikel] " + (a.judul || "Artikel Jurnal") + (a.penulis ? " — " + a.penulis : "");
        const snip = String(a.snippet || a.abstrak || "").replace(/\s+/g, " ").trim().slice(0, 240);
        internalRefs.push({ sumber: lbl, isi: snip, tipe: "artikel", id: a.id || "" });
        internalLines.push(lbl + ": " + snip);
        rowsHtml += '<div style="padding:8px 0;border-top:1px solid rgba(128,128,128,0.18);"><strong style="font-size:12.5px;">' + escI(lbl) + '</strong><div style="font-size:12px;opacity:.88;margin-top:2px;line-height:1.45;">' + escI(snip) + '</div></div>';
      });
      const arBadge = (expanded.arTerms && expanded.arTerms.length)
        ? '<div style="font-size:11px;opacity:.82;margin-bottom:4px;">🔎 Kata kunci Arab: <span dir="rtl">' + escI(expanded.arTerms.slice(0, 5).join(" · ")) + '</span></div>'
        : "";
      if (rowsHtml) {
        internalCardsHtml = '<div style="margin:10px 0;padding:12px 14px;border-radius:12px;border:1px solid rgba(212,175,55,0.4);background:rgba(212,175,55,0.08);">' +
          '<div style="font-size:12.5px;font-weight:800;margin-bottom:2px;">📚 Ibarat Internal Yang Sesuai (' + internalRefs.length + ') — ' +
          d1Arsip.length + ' Arsip · ' + d1Kitab.length + ' Kitab · ' + d1Artikel.length + ' Artikel</div>' + arBadge + rowsHtml + '</div>';
      }
    } catch (_) {}

    if (hasil) {
      hasil.innerHTML = '<div style="margin:12px 0;padding:16px 18px;border-radius:12px;border:1px solid rgba(212,175,55,0.4);background:rgba(212,175,55,0.08);font-size:13px;line-height:1.6;">' +
        '⏳ <strong>Memuat jawaban AI berdasarkan teks kitab di Baca Kitab...</strong><br>' +
        '<span style="opacity:.82;font-size:12px;">' + (internalRefs.length ? internalRefs.length + ' kandidat sumber internal ditemukan, sedang disaring agar hanya menampilkan ibarat yang relevan.' : 'Menyiapkan penjelasan & rujukan...') + '</span></div>';
    }

    const fanList = activeBidang.length ? activeBidang.join(", ") : "Semua Fan";
    const mzList = activeMazhab.length ? activeMazhab.join(", ") : "Semua Madzhab";
    const prompt = `ATURAN: Jawab langsung ke inti (to the point), singkat, padat, tanpa kata pembuka/penutup bertele-tele, tanpa simbol # atau *. Gunakan tabel Markdown jika membandingkan pendapat/madzhab.
Identitas Agen: ${agent.nama} — ${agent.gelar}.
Karakter Anda: ${agent.karakter}
Pertanyaan: "${kata}"
Fan aktif: ${fanList}
Madzhab/Manhaj aktif: ${mzList}
${internalLines.length ? "DATA & IBARAT INTERNAL MAKTABAH/ARSIP/PENELITIAN (WAJIB DIJELASKAN PERTAMA SEBELUM REFERENSI LAIN):\n" + internalLines.join("\n") + "\n\nINSTRUKSI WAJIB PRIORITAS INTERNAL:\n- Jawab pertanyaan pengguna secara langsung, tegas, dan tuntas terlebih dahulu dalam bahasa Indonesia. Setelah itu, pilih HANYA ibarat internal yang benar-benar relevan (abaikan potongan yang tidak sesuai konteks) dan jelaskan rujukan kitab serta nomor halamannya.\n- Kutip bagian ibarat Arab aslinya yang relevan.\n- Baru setelah penjelasan ibarat internal selesai, tambahkan keterangan pelengkap atau perbandingan madzhab bila perlu.\n\n" : ""}${daftarKitabStr ? "Koleksi kitab Maktabah:\n" + daftarKitabStr + "\n" : ""}
Format wajib untuk setiap ibarat:
1. Ibarat Arab asli yang relevan.
2. Referensi LENGKAP: Nama Kitab, Pengarang/Muallif, Penerbit/Kota & Tahun Terbit (bila diketahui), Jilid (bila ada), serta Bab/Halaman (bila ada). Jangan mengarang data yang tidak pasti — tulis "perlu cek cetakan" jika tahun/halaman tidak tersedia.
3. Kesimpulan singkat 1-3 kalimat (gunakan tabel bila lintas madzhab).`;

    try {
      const out = await callWorkerAI(prompt, [], internalRefs);
      aiIbarahText = out.text;

      // Simpan ke riwayat pencarian ibarat AI agar Simpulkan & PDF mencakup seluruh riwayat
      const riw = loadRiwayatIbarat();
      riw.push({
        time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
        query: kata,
        agent: agent.nama + " (" + agent.gelar + ")",
        fan: fanList,
        madzhab: mzList,
        text: out.text
      });
      saveRiwayatIbarat(riw);

      const aiCard = buildIbaratResultCard(
        `<div class="mz-ib-md">${renderCleanAiHtml(out.text)}</div>`,
        "Hasil Ibarat AI — " + agent.nama + " (" + agent.gelar + ")",
        "Fan: " + fanList + " · Madzhab: " + mzList,
        "ai_main",
        false,
        -1
      );
      // Filter ibarat internal agar HANYA menampilkan halaman yang benar-benar disebut AI (mis. Hal. 111)
      let filteredInternalHtml = internalCardsHtml;
      try {
        const aiTextStr = String(out.text || "");
        const citedPages = [];
        const pRx = /(?:hal\.?|halaman|ص)\s*[:\-]?\s*(\d{1,4})/gi;
        let pm;
        while ((pm = pRx.exec(aiTextStr)) !== null) {
          if (citedPages.indexOf(pm[1]) === -1) citedPages.push(pm[1]);
        }
        if (d1Kitab.length > 0) {
          const picked = citedPages.length
            ? d1Kitab.filter(function (k) { return citedPages.indexOf(String(k.halaman || "")) !== -1; })
            : [d1Kitab[0]];
          const finalKitab = picked.length ? picked : [d1Kitab[0]];
          const escF = function (s) { return String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); };
          const hlTermsF = (expanded && Array.isArray(expanded.arTerms) && expanded.arTerms.length) ? expanded.arTerms : [kata];
          const fRows = finalKitab.map(function (k) {
            const halL = k.halaman ? "Hal. " + k.halaman : "Hal. 1";
            const lbl = "[Maktabah] " + (k.kitab || k.judul || "Kitab") + " (" + halL + ")" + (k._local ? " · Lokal" : "");
            const snipP = mzStripHtmlPlain(k.text || k.teks || k.snippet || "").slice(0, 480);
            const snipH = mzHighlightArabicHtml(snipP, hlTermsF);
            const btn = '<button type="button" onclick="window.mzBukaKitabDariSumber(' +
              escF(JSON.stringify(String(k.kitabId || ""))) + ',' +
              escF(JSON.stringify(String(k.halaman || "1"))) + ',' +
              escF(JSON.stringify(String(k.kitab || k.judul || ""))) + ',' +
              escF(JSON.stringify(hlTermsF.slice(0, 6))) +
              ')" style="border:1px solid #8a1f4b;background:#8a1f4b;color:#fff;border-radius:8px;padding:5px 10px;font-size:11.5px;font-weight:700;cursor:pointer;white-space:nowrap;">📖 Buka ' + escF(halL) + '</button>';
            return '<div style="padding:10px 0;border-top:1px solid rgba(128,128,128,0.2);">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">' +
              '<strong style="font-size:12.5px;">' + escF(lbl) + '</strong>' + btn + '</div>' +
              '<div dir="rtl" style="font-family:Amiri,serif;font-size:19px;line-height:2.05;text-align:right;background:rgba(255,250,240,0.75);color:#24140c;border-right:4px solid #c9a148;border-radius:8px;padding:8px 12px;">' + snipH + '</div></div>';
          }).join("");
          filteredInternalHtml = '<div style="margin:10px 0;padding:12px 14px;border-radius:12px;border:1px solid rgba(212,175,55,0.4);background:rgba(212,175,55,0.08);">' +
            '<div style="font-size:12.5px;font-weight:800;margin-bottom:4px;">📚 Ibarat Internal Rujukan AI (' + finalKitab.length + ' halaman)</div>' + fRows + '</div>';
        }
      } catch (_) {}
      if (hasil) hasil.innerHTML = aiCard + filteredInternalHtml + htmlCards;
      // Simpan hasil pencarian agar tidak hilang saat kembali
      window.__mzLastIbarahState = { query: kata, html: hasil.innerHTML, status: (status ? status.textContent : ''), refs: internalRefs };
      if (status) {
        const arInfo = (typeof expanded !== "undefined" && expanded && expanded.arTerms && expanded.arTerms.length) ? " · Arab: " + expanded.arTerms.slice(0, 3).join(", ") : "";
        status.textContent = "Selesai (v233) · Internal (" + d1Arsip.length + " arsip, " + d1Kitab.length + " kitab, " + d1Artikel.length + " artikel)" + arInfo + " + ibarat oleh " + agent.nama + ".";
      }
    } catch (err) {
      if (status) status.textContent = "Gagal: " + err.message;
    }
    scheduleExtSync();
  };

  window.mzIbarahAnalisis = async function (keyId, jenis) {
    const box = document.getElementById("mzIbAn_" + keyId);
    if (!box) return;
    let teksTarget = "";
    if (keyId === "ai_main") teksTarget = aiIbarahText;
    else if (keyId.startsWith("db_")) {
      const idx = Number(keyId.slice(3));
      teksTarget = dbResults[idx] ? (dbResults[idx].cuplikan || "") : "";
    }
    if (!teksTarget) return;
    const agent = getActiveAgent();
    const labels = {
      terjemah: "Terjemahan",
      nahwu: "Nahwu & Shorof",
      kamus: "Kamus / Mu'jam",
      syarah: "Penjelasan / Syarah"
    };
    const prompts = {
      terjemah: "Peran: " + agent.nama + " (" + agent.gelar + "). Terjemahkan langsung ke inti dalam Bahasa Indonesia tanpa basa-basi & tanpa simbol # atau *:\n\n" + teksTarget,
      nahwu: "Peran: " + agent.nama + " (" + agent.gelar + "). Buat tabel ringkas Nahwu & Shorof (kolom: Kata | Kedudukan/I'rab | Shighat/Akar) tanpa basa-basi & tanpa simbol # atau *:\n\n" + teksTarget,
      kamus: "Peran: " + agent.nama + " (" + agent.gelar + "). Buat tabel ringkas Mu'jam (kolom: Kosakata | Akar Kata | Arti) tanpa basa-basi & tanpa simbol # atau *:\n\n" + teksTarget,
      syarah: "Peran: " + agent.nama + " (" + agent.gelar + "). Jelaskan maksud & qayyid hukum ibarat berikut secara padat, langsung ke inti, tanpa basa-basi & tanpa simbol # atau *:\n\n" + teksTarget
    };
    box.style.display = "block";
    box.innerHTML = `<div class="mz-ib-loading">⏳ ${escapeHTML(agent.nama)} memproses ${labels[jenis]}...</div>`;
    try {
      const out = await callWorkerAI(prompts[jenis] || prompts.terjemah, []);
      analysisCache[keyId + "_" + jenis] = {
        label: labels[jenis] + " (" + agent.nama + ")",
        text: out.text
      };
      box.innerHTML = `<div class="mz-ib-an-head"><strong>${labels[jenis]}</strong> · ${escapeHTML(agent.nama)}</div><div class="mz-ib-md">${renderCleanAiHtml(out.text)}</div>`;
    } catch (err) {
      box.innerHTML = `<div class="mz-ib-err">Gagal memproses: ${escapeHTML(err.message)}</div>`;
    }
    scheduleExtSync();
  };

  window.mzIbarahKirimDiskusi = async function () {
    const inp = document.getElementById("mzIbarahChatInput");
    const btn = document.getElementById("mzIbarahSendBtn");
    const teks = (inp ? inp.value : "").trim();
    if (!teks) return;
    const msgs = loadDiskusi();
    const nowStr = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
    msgs.push({ role: "user", text: teks, time: nowStr });
    saveDiskusi(msgs);
    if (inp) inp.value = "";
    renderDiskusiThread();
    if (btn) { btn.disabled = true; btn.textContent = "…"; }

    const agent = getActiveAgent();
    const agentLabel = agent.nama + " (" + agent.gelar + ")";
    const riwayat = [];
    for (let i = Math.max(0, msgs.length - 12); i < msgs.length - 1; i += 2) {
      if (msgs[i] && msgs[i + 1]) {
        riwayat.push({ pertanyaan: msgs[i].text, jawaban: (msgs[i + 1].agent ? "[" + msgs[i + 1].agent + "] " : "") + msgs[i + 1].text });
      }
    }
    const prompt = `ATURAN: Jawab to the point, singkat, padat, tanpa basa-basi, tanpa simbol # atau *. Gunakan tabel jika membandingkan poin.
Identitas Anda SEKARANG: ${agentLabel}.
Karakter & Gaya Bicara Anda: ${agent.karakter}
Lanjutkan diskusi berdasarkan seluruh riwayat chat sebelumnya (meski sebelumnya dijawab agen lain), namun sampaikan sudut pandang sesuai karakter ${agent.nama}.
Pertanyaan awal: "${lastQuery || "-"}"
Fan: ${activeBidang.join(", ") || "Semua"} | Madzhab: ${activeMazhab.join(", ") || "Semua"}
${aiIbarahText ? "Konteks hasil ibarat AI:\n" + aiIbarahText.slice(0, 1400) + "\n" : ""}
Tanggapan/kritik pengguna: "${teks}"`;
    try {
      const out = await callWorkerAI(prompt, riwayat);
      const latest = loadDiskusi();
      latest.push({
        role: "ai",
        agent: agentLabel,
        text: out.text,
        time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
      });
      saveDiskusi(latest);
    } catch (err) {
      const latest = loadDiskusi();
      latest.push({ role: "ai", agent: agentLabel, text: "Gagal mendapatkan tanggapan AI: " + err.message, time: nowStr });
      saveDiskusi(latest);
    }
    if (btn) { btn.disabled = false; btn.textContent = "Kirim"; }
    renderDiskusiThread();
  };

  window.mzIbarahCopyMsg = function (idx) {
    const msgs = loadDiskusi();
    if (!msgs[idx]) return;
    try { navigator.clipboard && navigator.clipboard.writeText(msgs[idx].text); } catch (e) {}
    if (typeof mzShowToast === "function") mzShowToast("Pesan disalin.");
  };

  window.mzIbarahClearDiskusi = function () {
    if (!confirm("Hapus riwayat diskusi Agen AI di halaman ini?")) return;
    saveDiskusi([]);
    renderDiskusiThread();
  };

  window.mzIbarahSimpulkan = async function () {
    const wrap = document.getElementById("mzIbarahConclusionWrap");
    const body = document.getElementById("mzIbarahConclusionBody");
    if (!wrap || !body) return;
    const agent = getActiveAgent();
    wrap.style.display = "block";
    body.innerHTML = `<div class="mz-ib-loading">⏳ ${escapeHTML(agent.nama)} menyusun kesimpulan seluruh riwayat hasil AI &amp; diskusi...</div>`;

    const riwIbarat = loadRiwayatIbarat();
    const riwStr = riwIbarat.length
      ? riwIbarat.map(function (r, idx) {
          return "[" + (idx + 1) + "] (" + r.agent + " · " + r.query + ")\n" + r.text;
        }).join("\n\n")
      : aiIbarahText;
    const analisisStr = Object.keys(analysisCache).map(function (k) {
      return analysisCache[k].label + ": " + analysisCache[k].text;
    }).join("\n\n");
    const msgs = loadDiskusi();
    const transkrip = msgs.map(function (m) {
      return (m.role === "user" ? "Pengguna" : (m.agent || "Agen AI")) + ": " + m.text;
    }).join("\n\n");

    const prompt = `ATURAN: Padat, to the point, tanpa basa-basi, tanpa simbol # atau *. Gunakan tabel ringkas bila perlu.
Identitas Anda: ${agent.nama} (${agent.gelar}). Karakter: ${agent.karakter}
Buat KESIMPULAN AKHIR yang merangkum SELURUH riwayat hasil Pencarian Ibarat, analisis bahasa/syarah, dan kolom diskusi berikut:
1. Pertanyaan & Cakupan Fan/Madzhab
2. Ringkasan Ibarat & Referensi Lengkap
3. Inti Diskusi Lintas Agen
4. Keputusan / Tarjih Akhir

Pertanyaan terbaru: ${lastQuery || "-"}
Fan: ${activeBidang.join(", ") || "Semua"} | Madzhab: ${activeMazhab.join(", ") || "Semua"}
Riwayat Hasil Ibarat AI:\n${(riwStr || "-").slice(0, 3200)}
${analisisStr ? "Analisis Tambahan:\n" + analisisStr.slice(0, 1500) + "\n" : ""}
Riwayat Diskusi:\n${(transkrip || "-").slice(0, 3200)}`;
    try {
      const out = await callWorkerAI(prompt, []);
      aiConclusionText = out.text;
      body.innerHTML = `<div class="mz-ib-md">${renderCleanAiHtml(out.text)}</div>`;
      wrap.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } catch (err) {
      body.innerHTML = `<div class="mz-ib-err">Gagal menyusun kesimpulan: ${escapeHTML(err.message)}</div>`;
    }
    scheduleExtSync();
  };


  window.mzIbarahSimpanArsip = function () {
    const msgs = loadDiskusi();
    const riwIbarat = loadRiwayatIbarat();
    if (!aiIbarahText && !riwIbarat.length && !msgs.length) {
      if (typeof mzShowToast === "function") mzShowToast("Belum ada hasil pencarian atau diskusi untuk diarsipkan.");
      else alert("Belum ada hasil pencarian atau diskusi untuk diarsipkan.");
      return;
    }
    const riwHtml = riwIbarat.length
      ? riwIbarat.map(function (r, idx) {
          return `<div class="turn"><h3>[${idx + 1}] ${escapeHTML(r.query || "-")} (${escapeHTML(r.agent || "")})</h3><div>${renderCleanAiHtml(r.text || "")}</div></div>`;
        }).join("")
      : (aiIbarahText ? `<div class="turn"><h3>Hasil Ibarat AI</h3><div>${renderCleanAiHtml(aiIbarahText)}</div></div>` : "");
    const anHtml = Object.keys(analysisCache).map(function (k) {
      return `<div class="turn"><h3>${escapeHTML(analysisCache[k].label)}</h3><div>${renderCleanAiHtml(analysisCache[k].text)}</div></div>`;
    }).join("");
    const diskHtml = msgs.map(function (m) {
      return `<div class="turn"><h3>${m.role === "user" ? "Pengguna" : escapeHTML(m.agent || "Agen AI")} (${escapeHTML(m.time || "")})</h3><div>${m.role === "user" ? escapeHTML(m.text).replace(/\n/g, "<br>") : renderCleanAiHtml(m.text)}</div></div>`;
    }).join("");
    const concHtml = aiConclusionText ? `<div class="turn"><h3>Kesimpulan Akhir</h3><div>${renderCleanAiHtml(aiConclusionText)}</div></div>` : "";
    const judul = (lastQuery || (riwIbarat[riwIbarat.length - 1]?.query) || "Diskusi Pencarian Ibarat").slice(0, 90);
    let list = [];
    try { list = JSON.parse(localStorage.getItem("mzai_arsip_lokal_v1") || "[]"); } catch (e) {}
    list.unshift({
      id: "arsip_ib_" + Date.now(),
      judul: judul,
      kategori: "Diskusi Keilmuan",
      sumber: "Pencarian Ibarat & Diskusi",
      tanggal: new Date().toLocaleString("id-ID"),
      iso: new Date().toISOString(),
      masalah: judul,
      isiTeks: [aiIbarahText, msgs.map(function (m) { return (m.role === "user" ? "Pengguna: " : (m.agent || "AI") + ": ") + m.text; }).join("\n"), aiConclusionText].filter(Boolean).join("\n\n"),
      isiHtml: riwHtml + anHtml + diskHtml + concHtml
    });
    try { localStorage.setItem("mzai_arsip_lokal_v1", JSON.stringify(list.slice(0, 120))); } catch (e) {}
    const st = document.getElementById("statusIbarat");
    if (st) st.textContent = "✓ Tersimpan di Arsip Musyawarah (Menu 4 → Diskusi Keilmuan).";
    if (typeof mzShowToast === "function") mzShowToast("Hasil & diskusi tersimpan di Arsip!");
  };

  window.mzIbarahExportPdf = function () {
    const msgs = loadDiskusi();
    const riwIbarat = loadRiwayatIbarat();
    const w = window.open("", "_blank");
    if (!w) {
      alert("Izinkan jendela cetak untuk menyimpan PDF.");
      return;
    }
    const dbHtml = dbResults.map(function (it, idx) {
      return `<div style="margin:8px 0;padding:10px;border:1px solid #d4c4a2;border-radius:8px;background:#faf4e8;">
        <strong>${idx + 1}. ${escapeHTML(it.judul || "Tanpa Judul")}</strong><br>
        <small style="color:#625440;">${escapeHTML(formatRefLengkap(it))}</small>
        <div dir="rtl" style="font-family:Amiri,serif;font-size:18px;line-height:2;margin-top:6px;">${escapeHTML(it.cuplikan || "")}</div>
      </div>`;
    }).join("");
    const riwAiHtml = riwIbarat.length
      ? riwIbarat.map(function (r, idx) {
          return `<div style="margin:10px 0;padding:10px;border:1px solid #d4c4a2;border-radius:8px;">
            <strong>[${idx + 1}] ${escapeHTML(r.query || "-")}</strong> · <small>${escapeHTML(r.agent || "")} (${escapeHTML(r.time || "")})</small>
            <div style="margin-top:6px;">${renderCleanAiHtml(r.text || "")}</div>
          </div>`;
        }).join("")
      : (aiIbarahText ? renderCleanAiHtml(aiIbarahText) : "<p>Belum ada hasil AI.</p>");
    const analisisHtml = Object.keys(analysisCache).map(function (k) {
      const a = analysisCache[k];
      return `<section style="margin-top:14px;"><h3>${escapeHTML(a.label)}</h3><div>${renderCleanAiHtml(a.text)}</div></section>`;
    }).join("");
    const diskusiHtml = msgs.map(function (m) {
      return `<div style="margin:10px 0;padding:10px;border:1px solid #d4c4a2;border-radius:8px;background:${m.role === "user" ? "#f9f3e6" : "#fff"};">
        <strong>${m.role === "user" ? "Pengguna" : escapeHTML(m.agent || "Agen AI")}</strong> <small>(${escapeHTML(m.time || "")})</small>
        <div style="margin-top:6px;">${m.role === "user" ? escapeHTML(m.text).replace(/\n/g, "<br>") : renderCleanAiHtml(m.text)}</div>
      </div>`;
    }).join("");
    const docHtml = `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>Riwayat Lengkap Pencarian Ibarat — Santri AI</title>
      <style>
        body{font-family:Georgia,'Times New Roman',serif;color:#241e15;background:#fff;padding:26px 32px;line-height:1.65;}
        h1{color:#5a3d1c;border-bottom:2px solid #b5924f;padding-bottom:8px;margin-top:0;}
        h2{color:#6f4e25;margin-top:20px;font-size:17px;border-bottom:1px solid #e0d0ad;padding-bottom:4px;}
        .meta{font-size:13px;color:#625440;background:#faf4e8;padding:10px 14px;border-radius:8px;border:1px solid #dfd0ae;}
        table{width:100%;border-collapse:collapse;margin:10px 0;font-size:13px;}
        th,td{border:1px solid #cdb88d;padding:7px 9px;text-align:left;vertical-align:top;}
        th{background:#f3e7ce;color:#4f3516;}
        @media print { .no-print{display:none;} }
      </style></head><body>
      <button class="no-print" onclick="window.print()" style="float:right;padding:8px 16px;background:#6f4e25;color:#fff;border:none;border-radius:6px;cursor:pointer;">Cetak / Simpan PDF</button>
      <h1>RIWAYAT LENGKAP PENCARIAN IBARAT — MAKTABAH ZUHRY</h1>
      <div class="meta">
        <strong>Pertanyaan Terakhir:</strong> ${escapeHTML(lastQuery || "-")}<br>
        <strong>Fan:</strong> ${escapeHTML(activeBidang.join(", ") || "Semua")}<br>
        <strong>Madzhab/Manhaj:</strong> ${escapeHTML(activeMazhab.join(", ") || "Semua")}<br>
        <strong>Agen Aktif:</strong> ${escapeHTML(getActiveAgentLabel())}<br>
        <strong>Tanggal:</strong> ${escapeHTML(new Date().toLocaleString("id-ID"))}
      </div>
      ${dbHtml ? `<h2>1. Dokumen Maktabah Zuhry</h2>${dbHtml}` : ""}
      <h2>${dbHtml ? "2" : "1"}. Riwayat Hasil Pencarian Ibarat AI</h2>
      <div>${riwAiHtml}</div>
      ${analisisHtml ? `<h2>${dbHtml ? "3" : "2"}. Analisis Bahasa &amp; Syarah</h2>${analisisHtml}` : ""}
      <h2>${dbHtml ? (analisisHtml ? "4" : "3") : (analisisHtml ? "3" : "2")}. Seluruh Riwayat Diskusi Agen AI</h2>
      <div>${diskusiHtml || "<p>Belum ada catatan diskusi.</p>"}</div>
      <h2>Kesimpulan Akhir</h2>
      <div>${aiConclusionText ? renderCleanAiHtml(aiConclusionText) : "<p>Kesimpulan belum dibuat.</p>"}</div>
      <script>setTimeout(function(){ window.print(); }, 400);</script>
      </body></html>`;
    w.document.open();
    w.document.write(docHtml);
    w.document.close();
  };

  window.bukaHasilIbarat = function (index) {
    const hasil = window.hasilIbaratGlobal || [];
    const item = hasil[index];
    if (!item || !item.idKitab) { alert("Data kitab tidak ditemukan."); return; }
    hideExtWebView();
    document.body.classList.remove("in-ibarah");
    const nomorJilid = Number(item.jilid) || 1;
    openPage("maktabah");
    google.script.run
      .withSuccessHandler(function (semuaKitab) {
        const kitab = (semuaKitab || []).find(function (k) { return String(k.ID_KITAB) === String(item.idKitab); });
        if (!kitab) return;
        window.kitabTerpilih = kitab;
        window.jilidKitabAktif = nomorJilid;
        window.koleksiSedangDitampilkan = [kitab];
        if (typeof window.pilihKitab === "function") window.pilihKitab(0);
        if (typeof window.bukaFiturKitab === "function") window.bukaFiturKitab("baca");
      })
      .getKoleksiKitab();
  };
})();


/* ===== PENCARIAN TERPADU LINTAS 3 PILAR (D1 FTS5: Kitab + Artikel + Arsip) ===== */
(function () {
  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getWorkerBase() {
    var cfg = window.MZ_CONFIG || {};
    return String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").replace(/\/+$/, "");
  }

  window.mzBukaKitabDariSumber = async function (kitabId, halaman, judulKitab, hlTerms) {
    try {
      // Simpan penuh state & posisi scroll Berburu Ibarat agar tidak hilang saat kembali
      const hasilElSave = document.getElementById("hasilIbarat");
      const inpSave = document.getElementById("inputIbarat") || document.getElementById("cariIbarat");
      const stSave = document.getElementById("statusIbarat");
      if (hasilElSave && hasilElSave.innerHTML.trim()) {
        window.__mzLastIbarahState = {
          query: inpSave ? inpSave.value : "",
          html: hasilElSave.innerHTML,
          status: stSave ? stSave.textContent : "",
          scrollY: window.scrollY || 0
        };
      }
      if (typeof hideExtWebView === "function") hideExtWebView();
      // Pasang tombol mengambang "← Kembali ke Berburu Ibarat"
      try {
        document.getElementById("mzFloatBackToIbarah")?.remove();
        const backPill = document.createElement("button");
        backPill.id = "mzFloatBackToIbarah";
        backPill.type = "button";
        backPill.textContent = "← Kembali ke Berburu Ibarat";
        backPill.style.cssText = "position:fixed;bottom:18px;left:50%;transform:translateX(-50%);z-index:99997;padding:10px 18px;border-radius:999px;border:1.5px solid #d4af37;background:#6d1539;color:#fff;font-size:12.5px;font-weight:800;box-shadow:0 10px 26px rgba(0,0,0,0.4);cursor:pointer;";
        backPill.onclick = function () {
          backPill.remove();
          if (typeof window.openPage === "function") window.openPage("ibarah");
          setTimeout(function () {
            if (typeof window.mzRestoreLastIbarahIfEmpty === "function") window.mzRestoreLastIbarahIfEmpty();
            if (window.__mzLastIbarahState && window.__mzLastIbarahState.scrollY) {
              window.scrollTo({ top: window.__mzLastIbarahState.scrollY, behavior: "instant" });
            }
          }, 120);
        };
        document.body.appendChild(backPill);
      } catch (_) {}
      document.body.classList.remove("in-ibarah");
      if (typeof window.openPage === "function") window.openPage("maktabah");
      var list = Array.isArray(window.dataKoleksiKitab) ? window.dataKoleksiKitab.slice() : [];
      var targetId = String(kitabId || "").toLowerCase().trim();
      var targetJudul = String(judulKitab || "").toLowerCase().trim();
      var kitab = list.find(function (k) {
        var kid = String(k.ID_KITAB || k.id || "").toLowerCase().trim();
        var kj = String(k.JUDUL_KITAB || k.judul || "").toLowerCase().trim();
        return (targetId && kid === targetId) || (targetJudul && kj === targetJudul);
      });
      if (!kitab && typeof window.mzHfLoadIndeksKitab === "function") {
        var hfList = await window.mzHfLoadIndeksKitab(false);
        kitab = (hfList || []).find(function (k) {
          var kid = String(k.ID_KITAB || k.id || "").toLowerCase().trim();
          var kj = String(k.JUDUL_KITAB || k.judul || "").toLowerCase().trim();
          return (targetId && kid === targetId) || (targetJudul && kj === targetJudul);
        });
      }
      if (!kitab) {
        if (typeof mzShowToast === "function") mzShowToast("Kitab tidak ditemukan di katalog lokal.");
        return;
      }
      window.kitabTerpilih = kitab;
      window.koleksiSedangDitampilkan = [kitab];
      if (typeof window.pilihKitab === "function") window.pilihKitab(0);
      if (typeof window.bukaFiturKitab === "function") window.bukaFiturKitab("baca");
      var targetPageNum = Number(halaman || 1) || 1;
      setTimeout(function () {
        var didDirect = false;
        if (Array.isArray(window.daftarHalamanAktif) && window.daftarHalamanAktif.length) {
          var pIdx = window.daftarHalamanAktif.findIndex(function (n) { return Number(n) === targetPageNum; });
          if (pIdx >= 0) {
            window.indexHalamanAktif = pIdx;
            if (typeof window.renderHalamanKitab === "function") window.renderHalamanKitab();
            didDirect = true;
          }
        }
        if (!didDirect) {
          var inpHal = document.getElementById("inputHalamanKitab") || document.getElementById("mzReaderPageInput");
          if (inpHal) {
            inpHal.value = String(targetPageNum);
            inpHal.dispatchEvent(new Event("change", { bubbles: true }));
          }
        }
        // Sorot / blok teks Arab terkait di halaman Baca Kitab lalu auto-scroll
        if (Array.isArray(hlTerms) && hlTerms.length) {
          setTimeout(function () {
            var isiEl = document.getElementById("isiHalamanArab");
            if (!isiEl) return;
            var markClass = "[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]*";
            var walker = document.createTreeWalker(isiEl, NodeFilter.SHOW_TEXT, null);
            var nodes = [];
            var cur;
            while ((cur = walker.nextNode())) {
              if (cur.nodeValue && cur.nodeValue.trim().length >= 2) nodes.push(cur);
            }
            var firstMark = null;
            var terms = hlTerms.map(function (t) { return String(t || "").trim(); }).filter(Boolean);
            var words = [];
            terms.forEach(function (t) {
              t.split(/\s+/).forEach(function (w) {
                var cleanW = w.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, "").trim();
                if (cleanW.length >= 2 && words.indexOf(cleanW) === -1) words.push(cleanW);
              });
            });
            words.sort(function (a, b) { return b.length - a.length; });
            var patterns = words.slice(0, 6).map(function (w) {
              return w.split("").map(function (ch) {
                if (/[إأآٱا]/.test(ch)) return "[إأآٱا]";
                if (/[ىئ]/.test(ch)) return "[ىيئ]";
                if (ch === "ه" || ch === "ة") return "[هة]";
                return ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
              }).join(markClass) + markClass;
            });
            if (!patterns.length) return;
            var bigRx = new RegExp("(" + patterns.join("|") + ")", "gi");
            nodes.forEach(function (tn) {
              if (!bigRx.test(tn.nodeValue)) return;
              bigRx.lastIndex = 0;
              var span = document.createElement("span");
              var html = tn.nodeValue.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
                .replace(bigRx, '<mark class="mz-ib-jump-hl" style="background:rgba(255,213,79,0.72);color:#2b1100;padding:0 3px;border-radius:4px;">$1</mark>');
              span.innerHTML = html;
              if (!firstMark) firstMark = span.querySelector("mark.mz-ib-jump-hl");
              tn.parentNode && tn.parentNode.replaceChild(span, tn);
            });
            if (firstMark && firstMark.scrollIntoView) {
              firstMark.scrollIntoView({ behavior: "smooth", block: "center" });
            }
          }, 380);
        }
        if (typeof mzShowToast === "function") mzShowToast("Membuka " + (kitab.JUDUL_KITAB || kitab.judul || targetId) + " Hal. " + targetPageNum);
      }, 240);
    } catch (e) {
      if (typeof mzShowToast === "function") mzShowToast("Gagal membuka kitab: " + (e.message || e));
    }
  };

  window.mzBukaArsipDariSumber = function (arsipId) {
    if (!arsipId) return;
    if (window.MZArsipAPI && typeof window.MZArsipAPI.openById === "function") {
      window.MZArsipAPI.openById(arsipId);
      return;
    }
    if (typeof window.openPage === "function") window.openPage("arsip");
  };

  window.mzIbarahUnifiedSearch = async function (rawQuery, opts) {
    var q = String(rawQuery || "").trim();
    var options = opts || {};
    var statusEl = document.getElementById("statusIbarat");
    var hasilEl = document.getElementById("hasilIbarat");
    if (!q) {
      if (statusEl) statusEl.textContent = "Masukkan kata kunci untuk mencari di Kitab, Artikel, dan Arsip.";
      return { ok: false, total: 0 };
    }
    if (statusEl) statusEl.textContent = "⚡ Mencari cepat lintas 3 pilar (D1 FTS5)...";
    try {
      var r = await fetch(getWorkerBase() + "/api/d1/unified-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: q,
          limit: Number(options.limit) || 10,
          sources: Array.isArray(options.sources) ? options.sources : ["kitab", "artikel", "arsip"]
        })
      });
      var d = await r.json().catch(function () { return {}; });
      if (!r.ok || !d.ok) {
        if (statusEl) statusEl.textContent = "Pencarian D1 gagal: " + (d.error || ("HTTP " + r.status));
        return d;
      }
      if (statusEl) {
        statusEl.textContent = "Ditemukan " + (d.total || 0) + " hasil lintas 3 pilar (" +
          ((d.kitab && d.kitab.length) || 0) + " kitab, " +
          ((d.artikel && d.artikel.length) || 0) + " artikel, " +
          ((d.arsip && d.arsip.length) || 0) + " arsip).";
      }
      if (hasilEl && options.render !== false) {
        var boxId = "mzIbUnifiedPanel";
        var box = document.getElementById(boxId);
        if (!box) {
          box = document.createElement("div");
          box.id = boxId;
          box.style.cssText = "margin-bottom:14px;display:flex;flex-direction:column;gap:8px;";
          hasilEl.parentNode.insertBefore(box, hasilEl);
        }
        var html = "";
        (d.kitab || []).forEach(function (k) {
          html += '<div style="padding:10px 12px;border-radius:10px;border:1px solid rgba(200,160,80,0.35);background:rgba(20,30,24,0.65);">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">' +
            '<div style="font-size:11px;opacity:0.85;">📚 KITAB · ' + escHtml(k.kitab) + ' (Hal. ' + escHtml(k.halaman) + ')</div>' +
            '<button type="button" onclick="window.mzBukaKitabDariSumber(' + escHtml(JSON.stringify(String(k.kitabId || ""))) + ',' + escHtml(JSON.stringify(String(k.halaman || ""))) + ',' + escHtml(JSON.stringify(String(k.kitab || ""))) + ')" style="border:1px solid rgba(200,160,80,0.5);background:rgba(200,160,80,0.18);color:inherit;border-radius:6px;padding:3px 8px;font-size:11px;cursor:pointer;">📖 Buka Hal. ' + escHtml(k.halaman || "1") + '</button>' +
            '</div>' +
            '<div style="font-size:14px;line-height:1.65;direction:rtl;text-align:right;">' + escHtml(String(k.text || "").slice(0, 320)) + '</div>' +
            '</div>';
        });
        (d.artikel || []).forEach(function (a) {
          var artBtn = a.url
            ? '<a href="' + escHtml(a.url) + '" target="_blank" rel="noopener" style="border:1px solid rgba(80,170,220,0.5);background:rgba(80,170,220,0.18);color:inherit;border-radius:6px;padding:3px 8px;font-size:11px;text-decoration:none;">↗ Buka Artikel</a>'
            : '<button type="button" onclick="window.openPage && window.openPage(\'penelitian\')" style="border:1px solid rgba(80,170,220,0.5);background:rgba(80,170,220,0.18);color:inherit;border-radius:6px;padding:3px 8px;font-size:11px;cursor:pointer;">📄 Ke Penelitian</button>';
          html += '<div style="padding:10px 12px;border-radius:10px;border:1px solid rgba(80,170,220,0.35);background:rgba(16,28,38,0.65);">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">' +
            '<div style="font-size:11px;opacity:0.85;">📄 ARTIKEL · ' + escHtml(a.judul) + (a.tahun ? ' (' + escHtml(a.tahun) + ')' : '') + '</div>' + artBtn +
            '</div>' +
            '<div style="font-size:12.5px;opacity:0.9;line-height:1.5;">' + escHtml(String(a.abstrak || "").slice(0, 260)) + '</div>' +
            '</div>';
        });
        (d.arsip || []).forEach(function (ar) {
          html += '<div style="padding:10px 12px;border-radius:10px;border:1px solid rgba(150,120,220,0.35);background:rgba(26,20,38,0.65);">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;">' +
            '<div style="font-size:11px;opacity:0.85;">🗂 ARSIP · ' + escHtml(ar.judul) + ' (' + escHtml(ar.kategori || "") + ')</div>' +
            '<button type="button" onclick="window.mzBukaArsipDariSumber(' + escHtml(JSON.stringify(String(ar.id || ""))) + ')" style="border:1px solid rgba(150,120,220,0.5);background:rgba(150,120,220,0.18);color:inherit;border-radius:6px;padding:3px 8px;font-size:11px;cursor:pointer;">🗂 Buka Arsip Asli</button>' +
            '</div>' +
            '<div style="font-size:12.5px;opacity:0.9;line-height:1.5;">' + escHtml(String(ar.snippet || ar.ringkasan || "").slice(0, 260)) + '</div>' +
            '</div>';
        });
        box.innerHTML = html || '<div style="font-size:12.5px;opacity:0.75;padding:6px 2px;">Belum ada hasil cocok di indeks D1 untuk kata kunci ini.</div>';
      }
      return d;
    } catch (e) {
      if (statusEl) statusEl.textContent = "Error pencarian D1: " + (e.message || e);
      return { ok: false, error: e.message || String(e) };
    }
  };
})();


/* ===== CROSS-LINGUAL SEARCH EXPANSION (Indonesia <-> Arab) & LOCAL KITAB FALLBACK (v224) ===== */
(function () {
  const MZ_ID_STOPWORDS = new Set([
    "sebutkan", "jelaskan", "apa", "apakah", "bagaimana", "siapa", "kapan", "dimana", "mana",
    "yang", "dan", "atau", "dengan", "dari", "di", "ke", "pada", "untuk", "dalam", "adalah",
    "tentang", "menurut", "hukum", "hukumnya", "ibarat", "kitab", "maktabah", "arsip", "penelitian",
    "cari", "carikan", "minta", "tolong", "coba", "saya", "aku", "kami", "nya", "itu", "ini", "tersebut",
    "ada", "bisa", "tidak", "bukan", "juga", "serta", "sesuai", "data", "mohon", "kasih", "tunjukkan"
  ]);

  // Kamus instan pesantren (0 ms) untuk istilah fiqih/ibadah/nahwu yang paling sering dicari
  const MZ_FIQH_DICT_ID_AR = {
    "wudlu": ["الوضوء", "وضوء"],
    "wudhu": ["الوضوء", "وضوء"],
    "wudu": ["الوضوء", "وضوء"],
    "sunnah": ["سنن", "سنة", "مسنونات"],
    "sunnahnya": ["سنن", "سنة", "مسنونات"],
    "sunah": ["سنن", "سنة", "مسنونات"],
    "sunahnya": ["سنن", "سنة", "مسنونات"],
    "rukun": ["اركان", "فروض", "فرض"],
    "rukunnya": ["اركان", "فروض", "فرض"],
    "fardhu": ["فروض", "فرض"],
    "fardlu": ["فروض", "فرض"],
    "fardu": ["فروض", "فرض"],
    "wajib": ["واجب", "فرض", "فروض"],
    "syarat": ["شروط", "شرط"],
    "syaratnya": ["شروط", "شرط"],
    "sah": ["صحة", "يصح", "شروط"],
    "batal": ["نواقض", "مبطلات", "ينقض", "يبطل"],
    "membatalkan": ["نواقض", "مبطلات", "ينقض", "يبطل"],
    "pembatal": ["نواقض", "مبطلات", "ينقض", "يبطل"],
    "sebab": ["اسباب", "سبب"],
    "penyebab": ["اسباب", "سبب"],
    "makruh": ["مكروه", "مكروهات", "كراهة"],
    "haram": ["حرام", "يحرم", "محرمات"],
    "halal": ["حلال", "يجوز", "مباح"],
    "sholat": ["الصلاة", "صلاة"],
    "shalat": ["الصلاة", "صلاة"],
    "salat": ["الصلاة", "صلاة"],
    "thaharah": ["الطهارة", "طهارة"],
    "taharah": ["الطهارة", "طهارة"],
    "toharoh": ["الطهارة", "طهارة"],
    "bersuci": ["الطهارة", "التطهير"],
    "najis": ["النجاسة", "نجاسة", "نجس"],
    "najisnya": ["النجاسة", "نجاسة"],
    "air": ["الماء", "المياه"],
    "mandi": ["الغسل", "غسل"],
    "junub": ["الجنابة", "جنب"],
    "tayamum": ["التيمم", "تيمم"],
    "tayammum": ["التيمم", "تيمم"],
    "puasa": ["الصوم", "الصيام", "صوم"],
    "shaum": ["الصوم", "الصيام"],
    "zakat": ["الزكاة", "زكاة"],
    "haji": ["الحج", "حج"],
    "umrah": ["العمرة", "عمرة"],
    "nikah": ["النكاح", "نكاح"],
    "kawin": ["النكاح"],
    "talak": ["الطلاق", "طلاق"],
    "thalaq": ["الطلاق", "طلاق"],
    "jual": ["البيع", "بيع"],
    "beli": ["البيع", "الشراء"],
    "riba": ["الربا", "ربا"],
    "hutang": ["الدين", "القرض"],
    "utang": ["الدين", "القرض"],
    "gadai": ["الرهن"],
    "sewa": ["الاجارة"],
    "waris": ["الفرائض", "الميراث", "الارث"],
    "niat": ["النية", "نية"],
    "doa": ["الدعاء", "دعاء"],
    "dzikir": ["الذكر", "اذكار"],
    "istinja": ["الاستنجاء", "استنجاء"],
    "siwak": ["السواك", "سواك"],
    "haid": ["الحيض", "حيض"],
    "nifas": ["النفاس", "نفاس"],
    "imam": ["الامام", "امامة"],
    "makmum": ["الماموم", "المقتدي"],
    "jamaah": ["الجماعة", "جماعة"],
    "jumat": ["الجمعة", "جمعة"],
    "jenazah": ["الجنازة", "الجنائز", "الميت"],
    "kurban": ["الاضحية", "اضحية"],
    "qurban": ["الاضحية", "اضحية"],
    "aqiqah": ["العقيقة", "عقيقة"],
    "akikah": ["العقيقة", "عقيقة"],
    "adzan": ["الاذان", "اذان"],
    "iqamah": ["الاقامة", "اقامة"],
    "kiblat": ["القبلة", "قبلة"],
    "aurat": ["العورة", "عورة"],
    "khutbah": ["الخطبة", "خطبة"],
    "sumpah": ["اليمين", "الايمان"],
    "nadzar": ["النذر", "نذر"],
    "waqaf": ["الوقف", "وقف"],
    "wakaf": ["الوقف", "وقف"],
    "sedekah": ["الصدقة", "صدقة"],
    "hibah": ["الهبة", "هبة"],
    "nahwu": ["النحو", "اعراب"],
    "shorof": ["الصرف", "تصريف"],
    "sharaf": ["الصرف", "تصريف"],
    "mubtada": ["المبتدا", "مبتدا"],
    "khobar": ["الخبر", "خبر"],
    "fail": ["الفاعل", "فاعل"],
    "isim": ["الاسم", "اسم"],
    "fiil": ["الفعل", "فعل"]
  };

  function mzNormalizeArabSearch(str) {
    return String(str || "")
      .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, "") // hapus harakat/tashkeel
      .replace(/\u0640/g, "") // hapus tatweel
      .replace(/[أإآٱ]/g, "ا")
      .replace(/[ىئ]/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ة/g, "ه")
      .replace(/[\(\)\[\]\{\}۞﴿﴾«»"'.,;:!?؟،؛]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  function mzStripHtmlToText(html) {
    return String(html || "")
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<\/(p|div|li|h[1-6])>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/&quot;/gi, '"')
      .replace(/\s+/g, " ")
      .trim();
  }

  function mzHasArabic(str) {
    return /[\u0600-\u06FF]/.test(String(str || ""));
  }

  function mzHasLatin(str) {
    return /[A-Za-z]/.test(String(str || ""));
  }

  function mzExtractIdKeywords(raw) {
    const cleaned = String(raw || "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
    return cleaned.split(" ").filter(function (w) {
      return w.length >= 2 && !MZ_ID_STOPWORDS.has(w);
    });
  }

  function mzLookupDictArabic(raw) {
    const words = mzExtractIdKeywords(raw);
    const hits = [];
    const primary = [];
    words.forEach(function (w) {
      const bare = w.replace(/(nya|lah|kah|pun)$/i, "");
      const arr = MZ_FIQH_DICT_ID_AR[w] || MZ_FIQH_DICT_ID_AR[bare];
      if (arr && arr.length) {
        primary.push(arr[0]);
        arr.forEach(function (t) {
          if (hits.indexOf(t) === -1) hits.push(t);
        });
      }
    });
    // Bentuk frasa kombinasi 2 kata Arab jika >= 2 istilah terdeteksi (mis. "سنن الوضوء")
    const phrases = [];
    if (primary.length >= 2) {
      const p1 = primary[0].replace(/^ال/, "");
      const p2 = primary[1];
      phrases.push(p1 + " " + p2);
      phrases.push(primary[0] + " " + p2);
    }
    return { idWords: words, arTerms: hits, arPhrases: phrases };
  }

  window.mzNormalizeArabSearch = mzNormalizeArabSearch;

  window.mzExpandCrossLingualQueries = async function (rawQuery, aiExpandFn) {
    const raw = String(rawQuery || "").trim();
    if (!raw) return { all: [], arTerms: [], idTerms: [] };

    const dict = mzLookupDictArabic(raw);
    const arTerms = [];
    const idTerms = [];
    const addAr = function (s) {
      const v = String(s || "").trim();
      if (!v || v.length < 2) return;
      if (arTerms.indexOf(v) === -1) arTerms.push(v);
    };
    const addId = function (s) {
      const v = String(s || "").trim();
      if (!v || v.length < 2) return;
      if (idTerms.indexOf(v) === -1) idTerms.push(v);
    };

    if (mzHasArabic(raw)) {
      addAr(raw);
      addAr(mzNormalizeArabSearch(raw));
    }
    if (mzHasLatin(raw)) {
      addId(raw);
      if (dict.idWords.length >= 2) addId(dict.idWords.slice(0, 3).join(" "));
    }

    dict.arPhrases.forEach(addAr);
    dict.arTerms.forEach(addAr);

    // Lapis 1: AI ringan untuk mengekstrak kata kunci Arab turats jika pertanyaan berbahasa Indonesia
    if (mzHasLatin(raw) && typeof aiExpandFn === "function") {
      try {
        const prompt =
          'Ubah pertanyaan bahasa Indonesia ini menjadi daftar kata kunci pencarian singkat untuk kitab kuning/turats berbahasa Arab (tanpa harakat).\n' +
          'Balas HANYA array JSON berisi 4 sampai 6 string frasa Arab pendek (contoh: ["سنن الوضوء","سنة الوضوء","الوضوء","التسمية","المضمضة"]). Tanpa penjelasan, tanpa markdown.\n' +
          'Pertanyaan: "' + raw + '"';
        const timeoutPromise = new Promise(function (_, reject) {
          setTimeout(function () { reject(new Error("expand_timeout")); }, 7500);
        });
        const aiText = await Promise.race([aiExpandFn(prompt), timeoutPromise]);
        const s = String(aiText || "");
        const m = s.match(/\[[\s\S]*?\]/);
        if (m) {
          const parsed = JSON.parse(m[0]);
          if (Array.isArray(parsed)) {
            parsed.forEach(function (item) {
              const t = String(item || "").trim();
              if (t && mzHasArabic(t)) {
                addAr(t);
                const norm = mzNormalizeArabSearch(t);
                if (norm && norm !== t) addAr(norm);
              }
            });
          }
        }
      } catch (_) {}
    }

    // Gabungkan kata kunci terbaik (maksimal 5 query ke D1 agar cepat & ringan)
    const all = [];
    const pushUnique = function (s) {
      const v = String(s || "").trim();
      if (!v) return;
      if (all.indexOf(v) === -1) all.push(v);
    };
    pushUnique(raw);
    arTerms.slice(0, 4).forEach(pushUnique);
    if (dict.idWords.length && all.length < 6) pushUnique(dict.idWords.slice(0, 3).join(" "));

    return {
      all: all.slice(0, 6),
      arTerms: arTerms.slice(0, 10),
      idTerms: idTerms.slice(0, 6)
    };
  };

  window.mzSearchLocalKitabPages = function (expandedObj, limit) {
    const maxOut = Number(limit || 6);
    const termsRaw = [];
    if (Array.isArray(expandedObj)) {
      expandedObj.forEach(function (t) { if (t) termsRaw.push(String(t)); });
    } else if (expandedObj && typeof expandedObj === "object") {
      (expandedObj.arTerms || []).forEach(function (t) { if (t) termsRaw.push(String(t)); });
      (expandedObj.all || []).forEach(function (t) { if (t) termsRaw.push(String(t)); });
      (expandedObj.idTerms || []).forEach(function (t) { if (t) termsRaw.push(String(t)); });
    }
    const normTerms = [];
    termsRaw.forEach(function (t) {
      const n = mzNormalizeArabSearch(t);
      if (n && n.length >= 2 && normTerms.indexOf(n) === -1) normTerms.push(n);
      // Pecah juga frasa Arab 2-3 kata menjadi token tunggal untuk penilaian relevansi
      if (mzHasArabic(n) && n.includes(" ")) {
        n.split(" ").forEach(function (part) {
          const p = part.replace(/^ال/, "");
          if (part.length >= 3 && normTerms.indexOf(part) === -1) normTerms.push(part);
          if (p.length >= 3 && normTerms.indexOf(p) === -1) normTerms.push(p);
        });
      }
    });
    if (!normTerms.length) return [];

    // Peta metadata judul kitab lokal
    const metaMap = {};
    try {
      const sources = [];
      if (Array.isArray(window.dataKoleksiKitab)) sources.push.apply(sources, window.dataKoleksiKitab);
      try {
        const customBooks = JSON.parse(localStorage.getItem("mzai_custom_books_v1") || "[]");
        if (Array.isArray(customBooks)) sources.push.apply(sources, customBooks);
      } catch (_) {}
      sources.forEach(function (b) {
        if (!b) return;
        const id = String(b.ID_KITAB || b.id || "").trim();
        if (id) metaMap[id] = b;
      });
    } catch (_) {}

    const results = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key) continue;
        let kitabId = "";
        if (key.indexOf("mz_custom_pages_v1_") === 0) {
          kitabId = key.slice("mz_custom_pages_v1_".length);
        } else if (key.indexOf("mzai_custom_pages_") === 0) {
          kitabId = key.slice("mzai_custom_pages_".length);
        } else {
          continue;
        }
        let parsed = null;
        try { parsed = JSON.parse(localStorage.getItem(key) || "null"); } catch (_) {}
        if (!parsed || !parsed.contents || typeof parsed.contents !== "object") continue;

        const bookMeta = metaMap[kitabId] || {};
        const judulKitab = String(bookMeta.JUDUL_KITAB || bookMeta.judul || kitabId || "Kitab Lokal");
        const pages = Array.isArray(parsed.pages) && parsed.pages.length
          ? parsed.pages
          : Object.keys(parsed.contents).map(Number).filter(Boolean);

        pages.forEach(function (pg) {
          const html = parsed.contents[String(pg)] || parsed.contents[pg] || "";
          if (!html) return;
          const plain = mzStripHtmlToText(html);
          if (!plain) return;
          const normPlain = mzNormalizeArabSearch(plain);
          if (!normPlain) return;

          let score = 0;
          let firstHitPos = -1;
          normTerms.forEach(function (term) {
            const idx = normPlain.indexOf(term);
            if (idx !== -1) {
              // Beri bobot lebih tinggi pada frasa lengkap
              score += term.includes(" ") ? 5 : 2;
              if (firstHitPos === -1 || idx < firstHitPos) firstHitPos = idx;
            }
          });
          if (score > 0) {
            // Ambil potongan teks asli (berharakat) di sekitar posisi kecocokan
            const ratio = normPlain.length ? Math.max(0, firstHitPos / normPlain.length) : 0;
            const estPos = Math.max(0, Math.floor(ratio * plain.length) - 70);
            const snippet = plain.slice(estPos, estPos + 300).trim();
            results.push({
              kitabId: kitabId,
              kitab: judulKitab,
              judul: judulKitab,
              halaman: String(pg),
              text: snippet,
              teks: snippet,
              snippet: snippet,
              _score: score,
              _local: true
            });
          }
        });
      }
    } catch (_) {}

    results.sort(function (a, b) {
      if (b._score !== a._score) return b._score - a._score;
      return Number(a.halaman || 0) - Number(b.halaman || 0);
    });
    return results.slice(0, maxOut);
  };
})();

/* ===== SHARED CROSS-MENU D1 FTS5 HUB (Maktabah · Artikel · Arsip · Ibarah · Bahtsul) ===== */

function mzStripHtmlPlain(s) {
  return String(s == null ? "" : s)
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<\/(p|div|li|h[1-6])>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/\s+/g, " ")
    .trim();
}
function mzHighlightArabicHtml(rawText, terms) {
  const esc = function (x) { return String(x == null ? "" : x).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); };
  const clean = mzStripHtmlPlain(rawText).slice(0, 480);
  const tList = [];
  (Array.isArray(terms) ? terms : []).forEach(function (t) {
    const s = String(t || "").trim();
    if (!s || s.length < 2) return;
    s.split(/\s+/).forEach(function (part) {
      const p = part.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, "").trim();
      if (p.length >= 2 && tList.indexOf(p) === -1) tList.push(p);
    });
  });
  if (!tList.length) return esc(clean);
  // Bentuk regex Arab toleran harakat di antara setiap huruf
  const markClass = "[\\u0610-\\u061A\\u064B-\\u065F\\u0670\\u06D6-\\u06ED\\u0640]*";
  const escaped = esc(clean);
  let out = escaped;
  tList.sort(function (a, b) { return b.length - a.length; }).slice(0, 8).forEach(function (w) {
    const safeChars = w.split("").map(function (ch) {
      if (/[إأآٱا]/.test(ch)) return "[إأآٱا]";
      if (/[ىئ]/.test(ch)) return "[ىيئ]";
      if (ch === "ه" || ch === "ة") return "[هة]";
      return ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    });
    const pat = safeChars.join(markClass) + markClass;
    try {
      const rx = new RegExp("(" + pat + ")", "gi");
      out = out.replace(rx, '<mark style="background:rgba(255,213,79,0.62);color:#2b1100;padding:0 3px;border-radius:4px;font-weight:700;">$1</mark>');
    } catch (_) {}
  });
  return out;
}
window.mzHighlightArabicHtml = mzHighlightArabicHtml;

window.mzD1Hub = {
  base: function () {
    const cfg = window.MZ_CONFIG || {};
    return String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").replace(/\/+$/, "");
  },
  search: async function (query, sources, limit) {
    const q = String(query || "").trim();
    if (!q) return { ok: true, kitab: [], artikel: [], arsip: [] };
    const src = Array.isArray(sources) && sources.length ? sources : ["kitab", "artikel", "arsip"];
    const r = await fetch(this.base() + "/api/d1/unified-search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: q, sources: src, limit: Number(limit || 10) })
    });
    return r.json().catch(function () { return { ok: false, kitab: [], artikel: [], arsip: [] }; });
  },
  katalog: async function (query, kategori, limit) {
    const u = this.base() + "/api/d1/katalog?q=" + encodeURIComponent(String(query || "").trim()) +
      (kategori ? "&kategori=" + encodeURIComponent(String(kategori)) : "") +
      "&limit=" + Number(limit || 30);
    const r = await fetch(u);
    return r.json().catch(function () { return { ok: false, items: [] }; });
  },
  status: async function () {
    const r = await fetch(this.base() + "/api/d1/status");
    return r.json().catch(function () { return { ok: false }; });
  }
};


/* Sticky Diskusi Agen & Aplikasi AI Eksternal dengan scroll mandiri (v230) */
(function () {
  if (document.getElementById("mzIbStickyStyleV230")) return;
  const st = document.createElement("style");
  st.id = "mzIbStickyStyleV230";
  st.textContent = `
    body.in-ibarah .mz-ib-side,
    body.in-ibarah #panelDiskusiIbarah,
    body.in-ibarah .mz-ib-right,
    body.in-ibarah .mz-ib-dock {
      position: sticky !important;
      top: 12px !important;
      max-height: calc(100vh - 28px) !important;
      overflow-y: auto !important;
      -webkit-overflow-scrolling: touch;
      align-self: flex-start !important;
    }
    body.in-ibarah #panelDiskusiIbarah .mz-ib-chat-body,
    body.in-ibarah .mz-ib-side .mz-ib-chat-body {
      max-height: calc(100vh - 190px);
      overflow-y: auto;
    }
  `;
  document.head.appendChild(st);
})();


// Pulihkan hasil pencarian Ibarah terakhir saat kembali ke halaman Ibarah (v230)
window.mzRestoreLastIbarahIfEmpty = function () {
  const st = window.__mzLastIbarahState;
  if (!st) return;
  const hasilEl = document.getElementById("hasilIbarat");
  const inp = document.getElementById("inputIbarat") || document.getElementById("cariIbarat");
  const statusEl = document.getElementById("statusIbarat");
  if (hasilEl && !hasilEl.innerHTML.trim() && st.html) hasilEl.innerHTML = st.html;
  if (inp && !inp.value.trim() && st.query) inp.value = st.query;
  if (statusEl && st.status) statusEl.textContent = st.status;
};
