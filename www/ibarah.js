/* =========================================================
   MODUL 02: PENCARIAN IBARAT (STUDIO RISET & DISKUSI DUAL-AI) — v67
   - Header 1 baris ringkas tanpa tombol kembali ganda
   - 2 kolom terpisah presisi rata kanan-kiri: FAN & MADZHAB (checklist bernomor)
   - Fix apostrof ('): Al-Qur'an dan Tafsir & Asy'ariyah bebas dicentang/lepas
   - Render tabel Markdown rapi & hapus seluruh kode mentah (#, *)
   - Jawaban AI ringkas, padat, to-the-point
   - Dropdown ganti Mesin AI (Gemini / Groq / OpenRouter) lintas fitur
     yang langsung melanjutkan riwayat percakapan
========================================================= */
(function () {
  const KUNCI_KEILMUAN = "mzai_preferensi_keilmuan_v1";
  const KUNCI_DISKUSI = "mzai_ibarah_diskusi_v1";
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

  let activeBidang = [];
  let activeMazhab = [];
  let selectedAppId = "gemini";
  let lastQuery = "";
  let dbResults = [];
  let aiIbarahText = "";
  let aiConclusionText = "";
  let analysisCache = {};
  let extRafId = 0;

  function getActiveEngine() {
    try {
      const v = String(localStorage.getItem(KUNCI_ENGINE) || "gemini").toLowerCase().trim();
      if (ENGINE_LIST.some(function(e) { return e.id === v; })) return v;
    } catch (e) {}
    return "gemini";
  }
  function setActiveEngine(id) {
    const clean = ENGINE_LIST.some(function(e) { return e.id === id; }) ? id : "gemini";
    try { localStorage.setItem(KUNCI_ENGINE, clean); } catch (e) {}
    document.querySelectorAll(".mz-global-engine-select").forEach(function(sel) {
      if (sel.value !== clean) sel.value = clean;
    });
    return clean;
  }
  window.mzGetActiveEngine = getActiveEngine;
  window.mzSetActiveEngine = setActiveEngine;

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
    try { localStorage.setItem(KUNCI_DISKUSI, JSON.stringify((list || []).slice(-80))); } catch (e) {}
  }

  function getActiveAgentInfo() {
    let agentName = "DHIYA' (Peneliti Turats)";
    try {
      const sel = JSON.parse(localStorage.getItem("mzai_pendamping_ai_v1") || "{}");
      const map = {
        ahmad: "AHMAD (Moderator)",
        rojih: "ROJIH (Ahli Fikih)",
        dhiya: "DHIYA' (Peneliti Turats)",
        zain: "ZAIN (Analis Dalil)",
        umar: "UMAR (Ahli Nalar)",
        ali: "ALI (Ahli Tarjih)"
      };
      if (sel.penelitian && map[sel.penelitian]) agentName = map[sel.penelitian];
      else if (sel.bahtsul && map[sel.bahtsul]) agentName = map[sel.bahtsul];
    } catch (e) {}
    return agentName;
  }

  function getExtApps() {
    if (typeof window.pkAiHubLoadApps === "function") {
      try {
        const list = window.pkAiHubLoadApps().filter(function(a) { return a.active !== false; });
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
    try { return (localStorage.getItem("mz_api_token") || cfg.API_TOKEN || "").trim(); }
    catch (e) { return String(cfg.API_TOKEN || "").trim(); }
  }

  // Render bersih: dukung tabel Markdown, hapus seluruh simbol pagar (#) & bintang (*) mentah
  function cleanInline(str) {
    let s = escapeHTML(String(str || ""));
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/__([^_]+)__/g, "<strong>$1</strong>");
    s = s.replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
    // Bersihkan sisa simbol # atau * yang tidak terpasangkan
    s = s.replace(/\*+/g, "");
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    return s;
  }

  function renderCleanAiHtml(rawText) {
    const lines = String(rawText || "").replace(/\r\n/g, "\n").split("\n");
    const out = [];
    let i = 0;

    const isTableSep = function(line) {
      return /^\|?[\s:\-]+\|[\s:\-\|]+\|?$/.test(line.trim());
    };
    const parseRow = function(line) {
      return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(function(c) { return c.trim(); });
    };

    while (i < lines.length) {
      const line = lines[i];
      const trim = line.trim();
      if (!trim) { i++; continue; }

      // Tabel Markdown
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
          headers.map(function(h) { return `<th>${cleanInline(h)}</th>`; }).join("") +
          `</tr></thead><tbody>` +
          rows.map(function(r) {
            return `<tr>` + headers.map(function(_, ci) { return `<td>${cleanInline(r[ci] || "")}</td>`; }).join("") + `</tr>`;
          }).join("") +
          `</tbody></table></div>`
        );
        continue;
      }

      // Heading (#, ##, ###) -> <h4> bersih tanpa pagar
      if (/^#{1,6}\s+/.test(trim)) {
        out.push(`<h4 class="mz-ai-h">${cleanInline(trim.replace(/^#{1,6}\s+/, ""))}</h4>`);
        i++;
        continue;
      }

      // Garis horizontal
      if (/^([-*_]){3,}$/.test(trim)) { i++; continue; }

      // Bullet list
      if (/^[-•]\s+/.test(trim)) {
        const items = [];
        while (i < lines.length && /^[-•]\s+/.test(lines[i].trim())) {
          items.push(`<li>${cleanInline(lines[i].trim().replace(/^[-•]\s+/, ""))}</li>`);
          i++;
        }
        out.push(`<ul class="mz-ai-list">${items.join("")}</ul>`);
        continue;
      }

      // Numbered list
      if (/^\d+\.\s+/.test(trim)) {
        const items = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
          items.push(`<li>${cleanInline(lines[i].trim().replace(/^\d+\.\s+/, ""))}</li>`);
          i++;
        }
        out.push(`<ol class="mz-ai-list">${items.join("")}</ol>`);
        continue;
      }

      // Blockquote
      if (/^>\s*/.test(trim)) {
        out.push(`<blockquote class="mz-ai-quote">${cleanInline(trim.replace(/^>\s*/, ""))}</blockquote>`);
        i++;
        continue;
      }

      // Paragraf biasa (buang sisa # di awal kata)
      const cleanedLine = trim.replace(/^#+\s*/, "");
      out.push(`<p>${cleanInline(cleanedLine)}</p>`);
      i++;
    }
    return out.join("");
  }
  window.mzCleanRenderAiOutput = renderCleanAiHtml;

  async function callWorkerAI(promptText, riwayatArr) {
    const cfg = window.MZ_CONFIG || {};
    const workerUrl = cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev";
    const token = getMzToken();
    const eng = getActiveEngine();
    const payload = {
      action: "diskusiLanjutanIlmiah",
      args: [{
        pertanyaanAwal: promptText,
        jawabanAwal: "",
        referensi: [],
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
    const slot = document.getElementById("mzIbarahExtSlot");
    if (!slot || !document.body.contains(slot)) return;
    if (!(window.AndroidLauncher && typeof window.AndroidLauncher.showEmbeddedAiForKey === "function")) return;
    const apps = getExtApps();
    const cur = apps.find(function(a) { return a.id === selectedAppId; }) || apps[0];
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

  // Checklist bernomor rapi tanpa inline string (aman terhadap tanda petik ' pada Al-Qur'an & Asy'ariyah)
  function renderFilterChips() {
    const pref = loadKeilmuan();
    const bWrap = document.getElementById("mzIbarahBidangList");
    const mWrap = document.getElementById("mzIbarahMazhabList");
    if (bWrap) {
      bWrap.innerHTML = pref.bidang.map(function(v, idx) {
        const on = activeBidang.includes(v);
        return `<label class="mz-ib-check-item ${on ? "is-on" : ""}">
          <span class="mz-ib-num">${idx + 1}.</span>
          <input type="checkbox" ${on ? "checked" : ""} data-group="bidang" data-idx="${idx}" onchange="mzIbarahToggleByIndex('bidang', ${idx}, this.checked)">
          <span class="mz-ib-check-txt">${escapeHTML(v)}</span>
        </label>`;
      }).join("");
    }
    if (mWrap) {
      mWrap.innerHTML = pref.mazhab.map(function(v, idx) {
        const on = activeMazhab.includes(v);
        return `<label class="mz-ib-check-item ${on ? "is-on" : ""}">
          <span class="mz-ib-num">${idx + 1}.</span>
          <input type="checkbox" ${on ? "checked" : ""} data-group="mazhab" data-idx="${idx}" onchange="mzIbarahToggleByIndex('mazhab', ${idx}, this.checked)">
          <span class="mz-ib-check-txt">${escapeHTML(v)}</span>
        </label>`;
      }).join("");
    }
  }

  function renderDiskusiThread() {
    const listEl = document.getElementById("mzIbarahChatList");
    if (!listEl) return;
    const msgs = loadDiskusi();
    const agent = getActiveAgentInfo();
    if (!msgs.length) {
      listEl.innerHTML = `<div class="mz-ib-chat-empty">Berikan komentar, kritik, atau pertanyaan lanjutan bersama <strong>${escapeHTML(agent)}</strong>. Anda dapat mengganti mesin AI di kanan atas kapan saja untuk melanjutkan riwayat chat ini.</div>`;
      return;
    }
    listEl.innerHTML = msgs.map(function(m, i) {
      const isUser = m.role === "user";
      const engTag = (!isUser && m.provider) ? ` · ${escapeHTML(String(m.provider).toUpperCase())}` : "";
      return `
        <div class="mz-ib-msg ${isUser ? "is-user" : "is-ai"}">
          <div class="mz-ib-msg-meta">
            <strong>${isUser ? "Anda" : escapeHTML((m.agent || agent) + engTag)}</strong>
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
    const slot = document.getElementById("mzIbarahExtSlot");
    if (!slot) return;
    const apps = getExtApps();
    const cur = apps.find(function(a) { return a.id === selectedAppId; }) || apps[0];
    const hasNative = !!(window.AndroidLauncher && typeof window.AndroidLauncher.showEmbeddedAiForKey === "function");
    if (hasNative) {
      slot.innerHTML = `<div class="mz-ib-ext-placeholder">Memuat <strong>${escapeHTML(cur.name)}</strong> di permukaan kolom ini...</div>`;
      setTimeout(syncExtWebView, 80);
    } else {
      slot.innerHTML = `<iframe class="mz-ib-ext-frame" src="${escapeHTML(cur.url)}" title="${escapeHTML(cur.name)}" sandbox="allow-scripts allow-same-origin allow-forms allow-popups"></iframe>`;
    }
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
        <div class="mz-ib-actions4">
          <button type="button" class="mz-ib-act-btn" onclick="mzIbarahAnalisis('${keyId}', 'terjemah')">Terjemah</button>
          <button type="button" class="mz-ib-act-btn" onclick="mzIbarahAnalisis('${keyId}', 'nahwu')">Nahwu &amp; Shorof</button>
          <button type="button" class="mz-ib-act-btn" onclick="mzIbarahAnalisis('${keyId}', 'kamus')">Kamus / Mu'jam</button>
          <button type="button" class="mz-ib-act-btn" onclick="mzIbarahAnalisis('${keyId}', 'syarah')">Penjelasan / Syarah</button>
        </div>
        <div class="mz-ib-analisis-box" id="mzIbAn_${keyId}"></div>
      </div>
    `;
  }

  window.MZAI_MODULES = window.MZAI_MODULES || {};
  window.MZAI_MODULES.ibarah = function(content) {
    document.body.classList.add("in-ibarah");
    const pref = loadKeilmuan();
    activeBidang = pref.bidang.slice();
    activeMazhab = pref.mazhab.slice();
    const agentName = getActiveAgentInfo();
    const curEng = getActiveEngine();
    const apps = getExtApps();
    if (!apps.some(function(a) { return a.id === selectedAppId; }) && apps[0]) {
      selectedAppId = apps[0].id;
    }

    content.innerHTML = `
      <div class="mz-ibarah-shell">
        <header class="mz-ib-topbar">
          <button type="button" class="mz-ib-back-btn" onclick="mzIbarahKembali()">← Kembali</button>
          <h2 class="mz-ib-title">PENCARIAN IBARAT</h2>
          <button type="button" class="mz-ib-cfg-btn" onclick="mzIbarahBukaPengaturan()" title="Atur Fan & Madzhab">⚙ Keilmuan</button>
        </header>

        <!-- Dua kolom terpisah presisi rata kanan-kiri: Fan & Madzhab -->
        <section class="mz-ib-filter-grid2">
          <div class="mz-ib-filter-panel">
            <div class="mz-ib-filter-head">01 · FAN KEILMUAN</div>
            <div class="mz-ib-check-list" id="mzIbarahBidangList"></div>
          </div>
          <div class="mz-ib-filter-panel">
            <div class="mz-ib-filter-head">02 · MADZHAB &amp; MANHAJ</div>
            <div class="mz-ib-check-list" id="mzIbarahMazhabList"></div>
          </div>
        </section>

        <!-- Kotak pencarian multibahasa -->
        <section class="mz-ib-search-card">
          <div class="mz-ib-search-bar">
            <span class="mz-ib-search-ico" aria-hidden="true">🔎</span>
            <input id="kataIbarat" type="text" dir="auto"
              placeholder="Tanya langsung (Indonesia / Jawa / Arab), contoh: hukum bunga bank..."
              onkeydown="if(event.key==='Enter'){jalankanPencarianIbarat();}">
            <select class="mz-ib-ext-select mz-global-engine-select" title="Pilih Mesin AI" onchange="mzSetActiveEngine(this.value)">
              ${ENGINE_LIST.map(function(e) {
                return `<option value="${e.id}" ${e.id === curEng ? "selected" : ""}>⚡ ${e.label}</option>`;
              }).join("")}
            </select>
            <button type="button" class="mz-ib-search-btn" onclick="jalankanPencarianIbarat()">Cari Ibarat</button>
          </div>
          <div id="statusIbarat" class="mz-ib-status">Siap mencari langsung ke inti (to the point) sesuai Fan &amp; Madzhab yang dicentang.</div>
        </section>

        <section id="hasilIbarat" class="mz-ib-results"></section>

        <section id="mzIbarahConclusionWrap" class="mz-ib-conclusion-wrap" style="display:none;">
          <div class="mz-ib-conclusion-head">
            <strong>✦ KESIMPULAN AKHIR PENCARIAN IBARAT</strong>
            <div class="mz-ib-conclusion-btns">
              <button type="button" class="mz-ib-act-btn" onclick="mzIbarahSimpulkan()">Perbarui Kesimpulan</button>
              <button type="button" class="mz-ib-act-btn is-accent" onclick="mzIbarahExportPdf()">📄 Simpan PDF</button>
            </div>
          </div>
          <div id="mzIbarahConclusionBody" class="mz-ib-conclusion-body"></div>
        </section>

        <section class="mz-ib-dual-grid">
          <div class="mz-ib-col">
            <div class="mz-ib-col-head">
              <div>
                <strong>DISKUSI MESIN AI</strong>
                <small id="mzIbarahAgentBadge">${escapeHTML(agentName)}</small>
              </div>
              <div class="mz-ib-col-tools">
                <select class="mz-ib-ext-select mz-global-engine-select" title="Ganti Mesin AI" onchange="mzSetActiveEngine(this.value)">
                  ${ENGINE_LIST.map(function(e) {
                    return `<option value="${e.id}" ${e.id === curEng ? "selected" : ""}>${e.label}</option>`;
                  }).join("")}
                </select>
                <button type="button" class="mz-ib-mini-btn" onclick="mzIbarahSimpulkan()">Simpulkan</button>
                <button type="button" class="mz-ib-mini-btn" onclick="mzIbarahExportPdf()">PDF</button>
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
                  ${apps.map(function(a) {
                    return `<option value="${escapeHTML(a.id)}" ${a.id === selectedAppId ? "selected" : ""}>${escapeHTML(a.name)}</option>`;
                  }).join("")}
                </select>
                <button type="button" class="mz-ib-mini-btn" onclick="mzIbarahCopyPromptExt()" title="Salin pertanyaan">Salin</button>
              </div>
            </div>
            <div id="mzIbarahExtSlot" class="mz-ib-ext-slot"></div>
          </div>
        </section>
      </div>
    `;

    renderFilterChips();
    renderDiskusiThread();
    renderExtSlot();
    window.addEventListener("resize", scheduleExtSync);
    window.addEventListener("scroll", scheduleExtSync, true);
  };

  window.mzIbarahKembali = function() {
    hideExtWebView();
    document.body.classList.remove("in-ibarah");
    if (typeof goHome === "function") goHome();
    else if (typeof openPage === "function") openPage("home");
  };

  window.mzIbarahBukaPengaturan = function() {
    hideExtWebView();
    document.body.classList.remove("in-ibarah");
    if (typeof openPage === "function") {
      openPage("pengaturan");
      setTimeout(function() { if (typeof bukaPengaturan === "function") bukaPengaturan("keilmuan"); }, 60);
    }
  };

  // Toggle aman tanpa bug tanda petik (Al-Qur'an dan Tafsir, Asy'ariyah, Mazhab Syafi'i)
  window.mzIbarahToggleByIndex = function(group, idx, checked) {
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

  window.mzIbarahPickExtApp = function(id) {
    selectedAppId = id;
    renderExtSlot();
  };

  window.mzIbarahCopyPromptExt = function() {
    const q = lastQuery || (document.getElementById("kataIbarat")?.value || "").trim();
    const txt = q
      ? ("Carikan ibarat kitab turats untuk: " + q + "\nFan: " + activeBidang.join(", ") + "\nMadzhab/Manhaj: " + activeMazhab.join(", "))
      : "";
    if (!txt) return;
    try { navigator.clipboard && navigator.clipboard.writeText(txt); } catch (e) {}
    if (typeof mzShowToast === "function") mzShowToast("Pertanyaan disalin.");
  };

  window.jalankanPencarianIbarat = async function() {
    const input = document.getElementById("kataIbarat");
    const status = document.getElementById("statusIbarat");
    const hasil = document.getElementById("hasilIbarat");
    const kata = (input ? input.value : "").trim();
    if (!kata) {
      if (status) status.textContent = "Tulis pertanyaan atau kata kunci terlebih dahulu.";
      return;
    }
    lastQuery = kata;
    analysisCache = {};
    aiIbarahText = "";
    dbResults = [];
    if (status) status.textContent = "⏳ Mencari ibarat di Maktabah & AI (" + getActiveEngine().toUpperCase() + ")...";
    if (hasil) hasil.innerHTML = "";

    let daftarKitabStr = "";
    try {
      if (window.google && google.script && google.script.run) {
        const dbPromise = new Promise(function(resolve) {
          google.script.run
            .withSuccessHandler(function(d) { resolve(Array.isArray(d) ? d : []); })
            .withFailureHandler(function() { resolve([]); })
            .cariIbaratSemuaDokumen(kata);
        });
        const katPromise = new Promise(function(resolve) {
          google.script.run
            .withSuccessHandler(function(k) { resolve(Array.isArray(k) ? k : []); })
            .withFailureHandler(function() { resolve([]); })
            .getKoleksiKitab();
        });
        const [dbData, katData] = await Promise.all([dbPromise, katPromise]);
        dbResults = dbData || [];
        window.hasilIbaratGlobal = dbResults;
        if (katData && katData.length) {
          daftarKitabStr = katData.slice(0, 20).map(function(k) {
            return "- " + (k.JUDUL_KITAB || "") + (k.PENGARANG ? " (" + k.PENGARANG + ")" : "");
          }).join("\n");
        }
      }
    } catch (e) {}

    let htmlCards = "";
    dbResults.forEach(function(item, idx) {
      const cuplikanHtml = `<div class="mz-ib-arabic" dir="rtl">${escapeHTML(item.cuplikan || "")}</div>`;
      const meta = "Pengarang: " + (item.pengarang || "-") + " · Kategori: " + (item.kategori || "-") + " · Jilid: " + (item.jilid || "-");
      htmlCards += buildIbaratResultCard(cuplikanHtml, (idx + 1) + ". " + (item.judul || "Tanpa Judul"), meta, "db_" + idx, Boolean(item.idKitab), idx);
    });
    if (hasil && htmlCards) hasil.innerHTML = htmlCards;

    const agent = getActiveAgentInfo();
    const fanList = activeBidang.length ? activeBidang.join(", ") : "Semua Fan";
    const mzList = activeMazhab.length ? activeMazhab.join(", ") : "Semua Madzhab";
    const prompt = `ATURAN: Jawab langsung ke inti (to the point), singkat, padat, tanpa kata pembuka/penutup bertele-tele. Jangan gunakan simbol # atau * berlebihan. Gunakan tabel Markdown jika membandingkan pendapat/madzhab.
Peran: ${agent}.
Pertanyaan: "${kata}"
Fan aktif: ${fanList}
Madzhab/Manhaj aktif: ${mzList}
${daftarKitabStr ? "Koleksi kitab Maktabah:\n" + daftarKitabStr + "\n" : ""}
Format wajib:
1. Ibarat Arab asli yang relevan.
2. Referensi (Kitab, Muallif, Bab/Halaman).
3. Kesimpulan singkat 1-3 kalimat (gunakan tabel bila lintas madzhab).`;

    try {
      const out = await callWorkerAI(prompt, []);
      aiIbarahText = out.text;
      const aiCard = buildIbaratResultCard(
        `<div class="mz-ib-md">${renderCleanAiHtml(out.text)}</div>`,
        "Hasil Ibarat AI (" + agent + " · " + String(out.provider || getActiveEngine()).toUpperCase() + ")",
        "Fan: " + fanList + " · Madzhab: " + mzList,
        "ai_main",
        false,
        -1
      );
      if (hasil) hasil.innerHTML = aiCard + htmlCards;
      if (status) {
        status.textContent = "Selesai · " + dbResults.length + " dokumen Maktabah + ibarat AI (" + String(out.provider).toUpperCase() + ").";
      }
    } catch (err) {
      if (status) status.textContent = "Gagal: " + err.message;
    }
    scheduleExtSync();
  };

  window.mzIbarahAnalisis = async function(keyId, jenis) {
    const box = document.getElementById("mzIbAn_" + keyId);
    if (!box) return;
    let teksTarget = "";
    if (keyId === "ai_main") teksTarget = aiIbarahText;
    else if (keyId.startsWith("db_")) {
      const idx = Number(keyId.slice(3));
      teksTarget = dbResults[idx] ? (dbResults[idx].cuplikan || "") : "";
    }
    if (!teksTarget) return;
    const labels = {
      terjemah: "Terjemahan",
      nahwu: "Nahwu & Shorof",
      kamus: "Kamus / Mu'jam",
      syarah: "Penjelasan / Syarah"
    };
    const prompts = {
      terjemah: "Terjemahkan langsung ke inti dalam Bahasa Indonesia tanpa basa-basi & tanpa simbol # atau *:\n\n" + teksTarget,
      nahwu: "Buat tabel ringkas Nahwu & Shorof (kolom: Kata | Kedudukan/I'rab | Shighat/Akar) tanpa basa-basi & tanpa simbol # atau *:\n\n" + teksTarget,
      kamus: "Buat tabel ringkas Mu'jam (kolom: Kosakata | Akar Kata | Arti) tanpa basa-basi & tanpa simbol # atau *:\n\n" + teksTarget,
      syarah: "Jelaskan maksud & qayyid hukum ibarat berikut secara padat, langsung ke inti, tanpa basa-basi & tanpa simbol # atau *:\n\n" + teksTarget
    };
    box.style.display = "block";
    box.innerHTML = `<div class="mz-ib-loading">⏳ Memproses ${labels[jenis]}...</div>`;
    try {
      const out = await callWorkerAI(prompts[jenis] || prompts.terjemah, []);
      analysisCache[keyId + "_" + jenis] = { label: labels[jenis], text: out.text };
      box.innerHTML = `<div class="mz-ib-an-head"><strong>${labels[jenis]}</strong> (${escapeHTML(String(out.provider).toUpperCase())})</div><div class="mz-ib-md">${renderCleanAiHtml(out.text)}</div>`;
    } catch (err) {
      box.innerHTML = `<div class="mz-ib-err">Gagal memproses: ${escapeHTML(err.message)}</div>`;
    }
    scheduleExtSync();
  };

  window.mzIbarahKirimDiskusi = async function() {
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

    const agent = getActiveAgentInfo();
    const riwayat = [];
    for (let i = Math.max(0, msgs.length - 10); i < msgs.length - 1; i += 2) {
      if (msgs[i] && msgs[i + 1]) {
        riwayat.push({ pertanyaan: msgs[i].text, jawaban: msgs[i + 1].text });
      }
    }
    const prompt = `ATURAN: Jawab to the point, singkat, padat, tanpa basa-basi, tanpa simbol # atau *. Gunakan tabel jika membandingkan poin.
Peran: ${agent}.
Pertanyaan awal: "${lastQuery || "-"}"
Fan: ${activeBidang.join(", ") || "Semua"} | Madzhab: ${activeMazhab.join(", ") || "Semua"}
${aiIbarahText ? "Konteks ibarat:\n" + aiIbarahText.slice(0, 1400) + "\n" : ""}
Tanggapan/kritik pengguna: "${teks}"
Lanjutkan diskusi sesuai riwayat percakapan.`;
    try {
      const out = await callWorkerAI(prompt, riwayat);
      const latest = loadDiskusi();
      latest.push({
        role: "ai",
        agent: agent,
        provider: out.provider,
        text: out.text,
        time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
      });
      saveDiskusi(latest);
    } catch (err) {
      const latest = loadDiskusi();
      latest.push({ role: "ai", agent: agent, provider: getActiveEngine(), text: "Gagal mendapatkan tanggapan AI: " + err.message, time: nowStr });
      saveDiskusi(latest);
    }
    if (btn) { btn.disabled = false; btn.textContent = "Kirim"; }
    renderDiskusiThread();
  };

  window.mzIbarahCopyMsg = function(idx) {
    const msgs = loadDiskusi();
    if (!msgs[idx]) return;
    try { navigator.clipboard && navigator.clipboard.writeText(msgs[idx].text); } catch (e) {}
    if (typeof mzShowToast === "function") mzShowToast("Pesan disalin.");
  };

  window.mzIbarahClearDiskusi = function() {
    if (!confirm("Hapus riwayat diskusi Pencarian Ibarat?")) return;
    saveDiskusi([]);
    renderDiskusiThread();
  };

  window.mzIbarahSimpulkan = async function() {
    const wrap = document.getElementById("mzIbarahConclusionWrap");
    const body = document.getElementById("mzIbarahConclusionBody");
    if (!wrap || !body) return;
    wrap.style.display = "block";
    body.innerHTML = `<div class="mz-ib-loading">⏳ Menyusun kesimpulan ringkas...</div>`;
    const msgs = loadDiskusi();
    const transkrip = msgs.map(function(m) {
      return (m.role === "user" ? "Pengguna" : (m.agent || "AI")) + ": " + m.text;
    }).join("\n\n");
    const prompt = `ATURAN: Padat, to the point, tanpa basa-basi, tanpa simbol # atau *. Gunakan tabel ringkas bila perlu.
Buat KESIMPULAN AKHIR dari Pencarian Ibarat berikut:
1. Pertanyaan
2. Ibarat & Referensi
3. Inti Diskusi
4. Keputusan Akhir

Pertanyaan: ${lastQuery || "-"}
Fan: ${activeBidang.join(", ") || "Semua"} | Madzhab: ${activeMazhab.join(", ") || "Semua"}
Ibarat AI: ${aiIbarahText.slice(0, 1800)}
Diskusi:\n${transkrip.slice(0, 2400)}`;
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

  window.mzIbarahExportPdf = function() {
    const msgs = loadDiskusi();
    const w = window.open("", "_blank");
    if (!w) {
      alert("Izinkan jendela cetak untuk menyimpan PDF.");
      return;
    }
    const analisisHtml = Object.keys(analysisCache).map(function(k) {
      const a = analysisCache[k];
      return `<section style="margin-top:16px;"><h3>${escapeHTML(a.label)}</h3><div>${renderCleanAiHtml(a.text)}</div></section>`;
    }).join("");
    const diskusiHtml = msgs.map(function(m) {
      return `<div style="margin:10px 0;padding:10px;border:1px solid #d4c4a2;border-radius:8px;background:${m.role === "user" ? "#f9f3e6" : "#fff"};"><strong>${m.role === "user" ? "Pengguna" : escapeHTML(m.agent || "AI")}</strong> <small>(${escapeHTML(m.time || "")})</small><div style="margin-top:6px;">${m.role === "user" ? escapeHTML(m.text).replace(/\n/g, "<br>") : renderCleanAiHtml(m.text)}</div></div>`;
    }).join("");
    const docHtml = `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>Hasil Pencarian Ibarat — Santri AI</title>
      <style>
        body{font-family:Georgia,'Times New Roman',serif;color:#241e15;background:#fff;padding:28px 34px;line-height:1.65;}
        h1{color:#5a3d1c;border-bottom:2px solid #b5924f;padding-bottom:8px;margin-top:0;}
        h2{color:#6f4e25;margin-top:20px;font-size:17px;border-bottom:1px solid #e0d0ad;padding-bottom:4px;}
        .meta{font-size:13px;color:#625440;background:#faf4e8;padding:10px 14px;border-radius:8px;border:1px solid #dfd0ae;}
        table{width:100%;border-collapse:collapse;margin:10px 0;font-size:13px;}
        th,td{border:1px solid #cdb88d;padding:7px 9px;text-align:left;vertical-align:top;}
        th{background:#f3e7ce;color:#4f3516;}
        @media print { .no-print{display:none;} }
      </style></head><body>
      <button class="no-print" onclick="window.print()" style="float:right;padding:8px 16px;background:#6f4e25;color:#fff;border:none;border-radius:6px;cursor:pointer;">Cetak / Simpan PDF</button>
      <h1>HASIL PENCARIAN IBARAT — MAKTABAH ZUHRY</h1>
      <div class="meta">
        <strong>Pertanyaan:</strong> ${escapeHTML(lastQuery || "-")}<br>
        <strong>Fan:</strong> ${escapeHTML(activeBidang.join(", ") || "Semua")}<br>
        <strong>Madzhab:</strong> ${escapeHTML(activeMazhab.join(", ") || "Semua")}<br>
        <strong>Tanggal:</strong> ${escapeHTML(new Date().toLocaleString("id-ID"))}
      </div>
      <h2>1. Ibarat &amp; Referensi</h2>
      <div>${aiIbarahText ? renderCleanAiHtml(aiIbarahText) : "<p>Belum ada hasil AI.</p>"}</div>
      ${analisisHtml ? `<h2>2. Analisis Bahasa &amp; Syarah</h2>${analisisHtml}` : ""}
      <h2>3. Transkrip Diskusi &amp; Kritik</h2>
      <div>${diskusiHtml || "<p>Belum ada catatan diskusi.</p>"}</div>
      <h2>4. Kesimpulan Akhir</h2>
      <div>${aiConclusionText ? renderCleanAiHtml(aiConclusionText) : "<p>Kesimpulan belum dibuat.</p>"}</div>
      <script>setTimeout(function(){ window.print(); }, 400);</script>
      </body></html>`;
    w.document.open();
    w.document.write(docHtml);
    w.document.close();
  };

  window.bukaHasilIbarat = function(index) {
    const hasil = window.hasilIbaratGlobal || [];
    const item = hasil[index];
    if (!item || !item.idKitab) { alert("Data kitab tidak ditemukan."); return; }
    hideExtWebView();
    document.body.classList.remove("in-ibarah");
    const nomorJilid = Number(item.jilid) || 1;
    openPage("maktabah");
    google.script.run
      .withSuccessHandler(function(semuaKitab) {
        const kitab = (semuaKitab || []).find(function(k) { return String(k.ID_KITAB) === String(item.idKitab); });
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
