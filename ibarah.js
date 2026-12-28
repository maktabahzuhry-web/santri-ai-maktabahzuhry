/* =========================================================
   MODUL 02: PENCARIAN IBARAT (STUDIO RISET & DISKUSI DUAL-AI) — v66
   - Header 1 baris ringkas bersama tombol ← Kembali
   - Filter Fan & Madzhab/Manhaj otomatis dari Pengaturan Keilmuan
   - Pencarian multibahasa (Indonesia / Jawa / Arab) hybrid DB Maktabah + AI
   - Tombol analisis per ibarat: Terjemah, Nahwu & Shorof, Kamus/Mu'jam, Syarah
   - Diskusi tanpa batas 2 kolom simetris:
     (1) Mesin AI (sesuai agen aktif di Pengaturan Mesin AI)
     (2) Aplikasi AI eksternal (WebView native tertempel di permukaan kolom)
   - Kesimpulan otomatis + Simpan PDF lengkap
========================================================= */
(function () {
  const KUNCI_KEILMUAN = "mzai_preferensi_keilmuan_v1";
  const KUNCI_DISKUSI = "mzai_ibarah_diskusi_v1";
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

  let activeBidang = [];
  let activeMazhab = [];
  let selectedAppId = "gemini";
  let lastQuery = "";
  let dbResults = [];
  let aiIbarahText = "";
  let aiConclusionText = "";
  let analysisCache = {};
  let extRafId = 0;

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
    try { localStorage.setItem(KUNCI_DISKUSI, JSON.stringify((list || []).slice(-60))); } catch (e) {}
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

  async function callWorkerAI(promptText, riwayatArr) {
    const cfg = window.MZ_CONFIG || {};
    const workerUrl = cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev";
    const token = getMzToken();
    const payload = {
      action: "diskusiLanjutanIlmiah",
      args: [{
        pertanyaanAwal: promptText,
        jawabanAwal: "",
        referensi: [],
        riwayat: Array.isArray(riwayatArr) ? riwayatArr : [],
        pertanyaanDiskusi: promptText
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
    return String(txt).trim();
  }

  function mdHtml(text) {
    if (typeof renderMarkdown === "function") return renderMarkdown(String(text || ""));
    return escapeHTML(String(text || "")).replace(/\n/g, "<br>");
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

  function renderFilterChips() {
    const pref = loadKeilmuan();
    const bWrap = document.getElementById("mzIbarahBidangChips");
    const mWrap = document.getElementById("mzIbarahMazhabChips");
    if (bWrap) {
      bWrap.innerHTML = pref.bidang.map(function(v) {
        const on = activeBidang.includes(v);
        return `<button type="button" class="mz-ib-chip ${on ? "is-active" : ""}" onclick="mzIbarahToggleChip('bidang', '${escapeHTML(v).replace(/'/g, "&#39;")}')">${on ? "✓ " : ""}${escapeHTML(v)}</button>`;
      }).join("");
    }
    if (mWrap) {
      mWrap.innerHTML = pref.mazhab.map(function(v) {
        const on = activeMazhab.includes(v);
        return `<button type="button" class="mz-ib-chip is-mazhab ${on ? "is-active" : ""}" onclick="mzIbarahToggleChip('mazhab', '${escapeHTML(v).replace(/'/g, "&#39;")}')">${on ? "✓ " : ""}${escapeHTML(v)}</button>`;
      }).join("");
    }
  }

  function renderDiskusiThread() {
    const listEl = document.getElementById("mzIbarahChatList");
    if (!listEl) return;
    const msgs = loadDiskusi();
    const agent = getActiveAgentInfo();
    if (!msgs.length) {
      listEl.innerHTML = `<div class="mz-ib-chat-empty">Berikan komentar, kritik, atau pertanyaan lanjutan terkait ibarat di atas bersama <strong>${escapeHTML(agent)}</strong>. Diskusi bisa berlanjut tanpa batas hingga tuntas.</div>`;
      return;
    }
    listEl.innerHTML = msgs.map(function(m, i) {
      const isUser = m.role === "user";
      return `
        <div class="mz-ib-msg ${isUser ? "is-user" : "is-ai"}">
          <div class="mz-ib-msg-meta">
            <strong>${isUser ? "Anda" : escapeHTML(m.agent || agent)}</strong>
            <span>${escapeHTML(m.time || "")}</span>
            <button type="button" class="mz-ib-mini-btn" onclick="mzIbarahCopyMsg(${i})" title="Salin">Salin</button>
          </div>
          <div class="mz-ib-msg-body">${isUser ? escapeHTML(m.text).replace(/\n/g, "<br>") : mdHtml(m.text)}</div>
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
          <button type="button" class="mz-ib-act-btn" onclick="mzIbarahAnalisis('${keyId}', 'terjemah')">🌐 Terjemah</button>
          <button type="button" class="mz-ib-act-btn" onclick="mzIbarahAnalisis('${keyId}', 'nahwu')">📐 Nahwu &amp; Shorof</button>
          <button type="button" class="mz-ib-act-btn" onclick="mzIbarahAnalisis('${keyId}', 'kamus')">📚 Kamus / Mu'jam</button>
          <button type="button" class="mz-ib-act-btn" onclick="mzIbarahAnalisis('${keyId}', 'syarah')">💡 Penjelasan / Syarah</button>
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
    const apps = getExtApps();
    if (!apps.some(function(a) { return a.id === selectedAppId; }) && apps[0]) {
      selectedAppId = apps[0].id;
    }

    content.innerHTML = `
      <div class="mz-ibarah-shell">
        <!-- (1) Header satu baris ringkas bersama tombol ← Kembali -->
        <header class="mz-ib-topbar">
          <button type="button" class="mz-ib-back-btn" onclick="mzIbarahKembali()">← Kembali</button>
          <h2 class="mz-ib-title">PENCARIAN IBARAT</h2>
          <button type="button" class="mz-ib-cfg-btn" onclick="mzIbarahBukaPengaturan()" title="Atur Fan & Madzhab">⚙ Keilmuan</button>
        </header>

        <!-- (2) Daftar Fan & Madzhab/Manhaj yang diaktifkan di Pengaturan Keilmuan -->
        <section class="mz-ib-filters">
          <div class="mz-ib-filter-row">
            <span class="mz-ib-filter-label">FAN</span>
            <div class="mz-ib-chip-wrap" id="mzIbarahBidangChips"></div>
          </div>
          <div class="mz-ib-filter-row">
            <span class="mz-ib-filter-label">MADZHAB</span>
            <div class="mz-ib-chip-wrap" id="mzIbarahMazhabChips"></div>
          </div>
        </section>

        <!-- (3) Kotak pencarian multibahasa (Indonesia / Jawa / Arab) -->
        <section class="mz-ib-search-card">
          <div class="mz-ib-search-bar">
            <span class="mz-ib-search-ico" aria-hidden="true">🔎</span>
            <input id="kataIbarat" type="text" dir="auto"
              placeholder="Tanya dalam Bahasa Indonesia, Jawa, atau Arab (contoh: carikan ibarat hukum bunga bank)..."
              onkeydown="if(event.key==='Enter'){jalankanPencarianIbarat();}">
            <button type="button" class="mz-ib-search-btn" onclick="jalankanPencarianIbarat()">Cari Ibarat</button>
          </div>
          <div id="statusIbarat" class="mz-ib-status">Siap menelusuri koleksi Maktabah Zuhry &amp; rujukan lintas madzhab.</div>
        </section>

        <!-- (4) Hasil Ibarat (Database Maktabah + AI) -->
        <section id="hasilIbarat" class="mz-ib-results"></section>

        <!-- (5) Kesimpulan & Simpan PDF -->
        <section id="mzIbarahConclusionWrap" class="mz-ib-conclusion-wrap" style="display:none;">
          <div class="mz-ib-conclusion-head">
            <strong>✦ KESIMPULAN AKHIR PENCARIAN IBARAT</strong>
            <div class="mz-ib-conclusion-btns">
              <button type="button" class="mz-ib-act-btn" onclick="mzIbarahSimpulkan()">✦ Perbarui Kesimpulan</button>
              <button type="button" class="mz-ib-act-btn is-accent" onclick="mzIbarahExportPdf()">📄 Simpan PDF</button>
            </div>
          </div>
          <div id="mzIbarahConclusionBody" class="mz-ib-conclusion-body"></div>
        </section>

        <!-- (6) Dua kolom diskusi simetris: Mesin AI (kiri) & Aplikasi AI eksternal (kanan) -->
        <section class="mz-ib-dual-grid">
          <div class="mz-ib-col">
            <div class="mz-ib-col-head">
              <div>
                <strong>✦ DISKUSI MESIN AI</strong>
                <small id="mzIbarahAgentBadge">${escapeHTML(agentName)}</small>
              </div>
              <div class="mz-ib-col-tools">
                <button type="button" class="mz-ib-mini-btn" onclick="mzIbarahSimpulkan()">Simpulkan</button>
                <button type="button" class="mz-ib-mini-btn" onclick="mzIbarahExportPdf()">PDF</button>
                <button type="button" class="mz-ib-mini-btn" onclick="mzIbarahClearDiskusi()">Hapus</button>
              </div>
            </div>
            <div id="mzIbarahChatList" class="mz-ib-chat-list"></div>
            <div class="mz-ib-composer">
              <textarea id="mzIbarahChatInput" rows="2" placeholder="Tulis komentar, kritik, atau pertanyaan lanjutan..." onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();mzIbarahKirimDiskusi();}"></textarea>
              <button type="button" class="mz-ib-send-btn" id="mzIbarahSendBtn" onclick="mzIbarahKirimDiskusi()">Kirim</button>
            </div>
          </div>

          <div class="mz-ib-col">
            <div class="mz-ib-col-head">
              <div>
                <strong>🌐 APLIKASI AI EKSTERNAL</strong>
                <small>Rujukan eksternal tertempel langsung</small>
              </div>
              <div class="mz-ib-col-tools">
                <select id="mzIbarahExtAppSelect" class="mz-ib-ext-select" onchange="mzIbarahPickExtApp(this.value)">
                  ${apps.map(function(a) {
                    return `<option value="${escapeHTML(a.id)}" ${a.id === selectedAppId ? "selected" : ""}>${escapeHTML((a.icon || "✦") + " " + a.name)}</option>`;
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

    // Jaga agar WebView native Aplikasi AI selalu menempel di permukaan kolom kanan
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

  window.mzIbarahToggleChip = function(group, val) {
    if (group === "bidang") {
      const i = activeBidang.indexOf(val);
      if (i === -1) activeBidang.push(val);
      else if (activeBidang.length > 1) activeBidang.splice(i, 1);
    } else {
      const i = activeMazhab.indexOf(val);
      if (i === -1) activeMazhab.push(val);
      else if (activeMazhab.length > 1) activeMazhab.splice(i, 1);
    }
    renderFilterChips();
  };

  window.mzIbarahPickExtApp = function(id) {
    selectedAppId = id;
    renderExtSlot();
  };

  window.mzIbarahCopyPromptExt = function() {
    const q = lastQuery || (document.getElementById("kataIbarat")?.value || "").trim();
    const txt = q
      ? ("Carikan referensi eksternal & ibarat kitab turats untuk: " + q + "\nFan: " + activeBidang.join(", ") + "\nMadzhab/Manhaj: " + activeMazhab.join(", "))
      : "";
    if (!txt) return;
    try { navigator.clipboard && navigator.clipboard.writeText(txt); } catch (e) {}
    if (typeof mzShowToast === "function") mzShowToast("Pertanyaan disalin untuk ditempel di Aplikasi AI.");
  };

  window.jalankanPencarianIbarat = async function() {
    const input = document.getElementById("kataIbarat");
    const status = document.getElementById("statusIbarat");
    const hasil = document.getElementById("hasilIbarat");
    const kata = (input ? input.value : "").trim();
    if (!kata) {
      if (status) status.textContent = "Tulis pertanyaan atau kata kunci dalam Bahasa Indonesia, Jawa, atau Arab.";
      return;
    }
    lastQuery = kata;
    analysisCache = {};
    aiIbarahText = "";
    dbResults = [];
    if (status) status.textContent = "⏳ Menelusuri database Maktabah Zuhry & menganalisis lintas madzhab...";
    if (hasil) hasil.innerHTML = "";

    // 1. Cek database Maktabah Zuhry (jika tersedia online)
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

    // 2. Render hasil langsung dari database Maktabah jika ditemukan
    let htmlCards = "";
    dbResults.forEach(function(item, idx) {
      const cuplikanHtml = `<div class="mz-ib-arabic" dir="rtl">${escapeHTML(item.cuplikan || "")}</div>`;
      const meta = "Pengarang: " + (item.pengarang || "-") + " · Kategori: " + (item.kategori || "-") + " · Jilid: " + (item.jilid || "-");
      htmlCards += buildIbaratResultCard(cuplikanHtml, (idx + 1) + ". " + (item.judul || "Tanpa Judul"), meta, "db_" + idx, Boolean(item.idKitab), idx);
    });
    if (hasil && htmlCards) hasil.innerHTML = htmlCards;

    // 3. Panggil Mesin AI (mendukung pertanyaan Indonesia / Jawa / Arab)
    const agent = getActiveAgentInfo();
    const prompt = `Anda adalah ${agent} dalam sistem Pencarian Ibarat Maktabah Zuhry.
Pengguna bertanya (bisa berbahasa Indonesia, Jawa, atau Arab): "${kata}"
Fan keilmuan aktif: ${activeBidang.join(", ")}
Madzhab / Manhaj aktif: ${activeMazhab.join(", ")}
${daftarKitabStr ? "Daftar kitab yang tersedia di koleksi Maktabah Zuhry:\n" + daftarKitabStr + "\n" : ""}
Tugas Anda:
1. Carikan dan sajikan **ibarat Arab asli** yang relevan dari kitab turats (utamakan yang selaras dengan madzhab/manhaj aktif & koleksi Maktabah Zuhry jika cocok).
2. Untuk setiap ibarat, cantumkan **Sumber Referensi Lengkap**: Nama Kitab, Pengarang (Muallif), Juz/Bab/Halaman (jika diketahui dengan yakin; jangan mengarang nomor halaman jika ragu, tulis "periksa bab terkait").
3. Berikan ringkasan jawaban singkat & jelas dalam Bahasa Indonesia (jika pengguna bertanya dalam Bahasa Jawa, boleh sesekali menyertakan nuansa halus yang mudah dipahami).`;

    try {
      const jwb = await callWorkerAI(prompt, []);
      aiIbarahText = jwb;
      const aiCard = buildIbaratResultCard(
        `<div class="mz-ib-md">${mdHtml(jwb)}</div>`,
        "Hasil Penelusuran Ibarat AI (" + agent + ")",
        "Fan: " + activeBidang.length + " dipilih · Madzhab: " + activeMazhab.join(", "),
        "ai_main",
        false,
        -1
      );
      if (hasil) hasil.innerHTML = aiCard + htmlCards;
      if (status) {
        status.textContent = "Selesai · Ditemukan " + dbResults.length + " dokumen langsung Maktabah + penelusuran ibarat AI.";
      }
    } catch (err) {
      if (status) {
        status.textContent = dbResults.length
          ? ("Ditemukan " + dbResults.length + " dokumen Maktabah. (AI: " + err.message + ")")
          : ("Gagal menghubungi AI: " + err.message);
      }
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
      nahwu: "Analisis Nahwu & Shorof",
      kamus: "Kamus / Mu'jam",
      syarah: "Penjelasan / Syarah"
    };
    const prompts = {
      terjemah: "Terjemahkan ibarat Arab berikut ke Bahasa Indonesia yang akurat dan mengalir:\n\n" + teksTarget.slice(0, 2600),
      nahwu: "Berikan analisis Nahwu (i'rab pokok) dan Shorof (shighat, wazan, akar kata) untuk ibarat Arab berikut:\n\n" + teksTarget.slice(0, 2600),
      kamus: "Jelaskan kosakata penting (Mu'jam / Kamus: akar kata, makna lughawi & isthilahi) dari ibarat berikut:\n\n" + teksTarget.slice(0, 2600),
      syarah: "Berikan penjelasan / syarah maksud, qayyid, dan konteks hukum dari ibarat berikut:\n\n" + teksTarget.slice(0, 2600)
    };
    box.style.display = "block";
    box.innerHTML = `<div class="mz-ib-loading">⏳ Memproses ${labels[jenis]}...</div>`;
    try {
      const res = await callWorkerAI(prompts[jenis] || prompts.terjemah, []);
      analysisCache[keyId + "_" + jenis] = { label: labels[jenis], text: res };
      box.innerHTML = `<div class="mz-ib-an-head"><strong>✦ ${labels[jenis]}</strong></div><div class="mz-ib-md">${mdHtml(res)}</div>`;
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
    for (let i = Math.max(0, msgs.length - 8); i < msgs.length - 1; i += 2) {
      if (msgs[i] && msgs[i + 1]) {
        riwayat.push({ pertanyaan: msgs[i].text, jawaban: msgs[i + 1].text });
      }
    }
    const prompt = `Anda adalah ${agent} dalam diskusi ilmiah Pencarian Ibarat Maktabah Zuhry.
Pertanyaan awal: "${lastQuery || "(belum ada)"}"
Fan aktif: ${activeBidang.join(", ")} | Madzhab/Manhaj: ${activeMazhab.join(", ")}
${aiIbarahText ? "Ringkasan ibarat yang sedang dikaji:\n" + aiIbarahText.slice(0, 1200) + "\n" : ""}
Komentar / kritik terbaru pengguna: "${teks}"
Tanggapi secara ilmiah, jujur, terbuka terhadap koreksi, dan sertakan ibarat / rujukan kitab jika diperlukan.`;
    try {
      const reply = await callWorkerAI(prompt, riwayat);
      const latest = loadDiskusi();
      latest.push({ role: "ai", agent: agent, text: reply, time: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) });
      saveDiskusi(latest);
    } catch (err) {
      const latest = loadDiskusi();
      latest.push({ role: "ai", agent: agent, text: "Gagal mendapatkan tanggapan AI: " + err.message, time: nowStr });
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
    body.innerHTML = `<div class="mz-ib-loading">⏳ Menyusun kesimpulan akhir...</div>`;
    const msgs = loadDiskusi();
    const transkrip = msgs.map(function(m) {
      return (m.role === "user" ? "Pengguna" : (m.agent || "AI")) + ": " + m.text;
    }).join("\n\n");
    const prompt = `Buat KESIMPULAN AKHIR yang rapi, ilmiah, dan siap cetak PDF dari hasil Pencarian Ibarat & Diskusi berikut.
Format:
1. Permasalahan / Pertanyaan
2. Fan & Madzhab Acuan
3. Ibarat Utama & Referensi Lengkap
4. Poin Kritik & Diskusi
5. Kesimpulan Akhir (tarjih / keputusan jelas)

Pertanyaan: ${lastQuery || "-"}
Fan: ${activeBidang.join(", ")}
Madzhab: ${activeMazhab.join(", ")}
Hasil Ibarat AI: ${aiIbarahText.slice(0, 1800)}
Transkrip Diskusi:\n${transkrip.slice(0, 2400)}`;
    try {
      const res = await callWorkerAI(prompt, []);
      aiConclusionText = res;
      body.innerHTML = `<div class="mz-ib-md">${mdHtml(res)}</div>`;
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
      alert("Izinkan popup / jendela cetak untuk menyimpan hasil sebagai PDF.");
      return;
    }
    const analisisHtml = Object.keys(analysisCache).map(function(k) {
      const a = analysisCache[k];
      return `<section style="margin-top:16px;"><h3>${escapeHTML(a.label)}</h3><div>${mdHtml(a.text)}</div></section>`;
    }).join("");
    const diskusiHtml = msgs.map(function(m) {
      return `<div style="margin:10px 0;padding:10px;border:1px solid #d4c4a2;border-radius:8px;background:${m.role === "user" ? "#f9f3e6" : "#fff"};"><strong>${m.role === "user" ? "Pengguna" : escapeHTML(m.agent || "AI")}</strong> <small>(${escapeHTML(m.time || "")})</small><div style="margin-top:6px;">${m.role === "user" ? escapeHTML(m.text).replace(/\n/g, "<br>") : mdHtml(m.text)}</div></div>`;
    }).join("");
    const docHtml = `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>Hasil Pencarian Ibarat — Santri AI</title>
      <style>
        body{font-family:Georgia,'Times New Roman',serif;color:#241e15;background:#fff;padding:28px 34px;line-height:1.7;}
        h1{color:#5a3d1c;border-bottom:2px solid #b5924f;padding-bottom:8px;margin-top:0;}
        h2{color:#6f4e25;margin-top:22px;font-size:17px;border-bottom:1px solid #e0d0ad;padding-bottom:4px;}
        .meta{font-size:13px;color:#625440;background:#faf4e8;padding:10px 14px;border-radius:8px;border:1px solid #dfd0ae;}
        [dir="rtl"]{font-family:'Amiri','Traditional Arabic',serif;font-size:20px;line-height:2.1;}
        @media print { .no-print{display:none;} }
      </style></head><body>
      <button class="no-print" onclick="window.print()" style="float:right;padding:8px 16px;background:#6f4e25;color:#fff;border:none;border-radius:6px;cursor:pointer;">Cetak / Simpan PDF</button>
      <h1>HASIL PENCARIAN IBARAT — MAKTABAH ZUHRY</h1>
      <div class="meta">
        <strong>Pertanyaan:</strong> ${escapeHTML(lastQuery || "-")}<br>
        <strong>Fan Keilmuan:</strong> ${escapeHTML(activeBidang.join(", "))}<br>
        <strong>Madzhab / Manhaj:</strong> ${escapeHTML(activeMazhab.join(", "))}<br>
        <strong>Tanggal Cetak:</strong> ${escapeHTML(new Date().toLocaleString("id-ID"))}
      </div>
      <h2>1. Ibarat &amp; Referensi</h2>
      <div>${aiIbarahText ? mdHtml(aiIbarahText) : "<p>Belum ada hasil AI.</p>"}</div>
      ${analisisHtml ? `<h2>2. Analisis Bahasa &amp; Syarah</h2>${analisisHtml}` : ""}
      <h2>3. Transkrip Diskusi &amp; Kritik</h2>
      <div>${diskusiHtml || "<p>Belum ada catatan diskusi.</p>"}</div>
      <h2>4. Kesimpulan Akhir</h2>
      <div>${aiConclusionText ? mdHtml(aiConclusionText) : "<p>Kesimpulan belum dibuat.</p>"}</div>
      <script>setTimeout(function(){ window.print(); }, 400);</script>
      </body></html>`;
    w.document.open();
    w.document.write(docHtml);
    w.document.close();
  };

  window.bukaHasilIbarat = function(index) {
    const hasil = window.hasilIbaratGlobal || [];
    const item = hasil[index];
    if (!item || !item.idKitab) {
      alert("Data kitab tidak ditemukan.");
      return;
    }
    hideExtWebView();
    document.body.classList.remove("in-ibarah");
    const nomorJilid = Number(item.jilid) || 1;
    openPage("maktabah");
    google.script.run
      .withSuccessHandler(function(semuaKitab) {
        const kitab = (semuaKitab || []).find(function(k) {
          return String(k.ID_KITAB) === String(item.idKitab);
        });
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
