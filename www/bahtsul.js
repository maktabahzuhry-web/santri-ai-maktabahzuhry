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
      ringkas: "Faqih senior empat mazhab yang tegas menyebut hukum ringkas beserta syarat dan illat praktisnya.",
      gelar: "Kiai Ahli Fikih",
      engine: "gemini",
      app: "chatgpt",
      watak:
        "Rojih adalah faqih senior yang tegas, praktis, dan berpegang erat pada ketepatan hukum syar'i serta disiplin furu' dalam fikih empat mazhab (Syafi'i, Hanafi, Maliki, dan Hanbali). Ia dikenal lugas menjawab inti persoalan hukum dengan menyebutkan klasifikasi yang jelas—apakah wajib, sunnah, haram, makruh, mubah, atau tafshil—sebelum mengurai syarat, rukun, dan pengecualiannya.\n\nKeahlian utamanya meliputi qawaid fiqhiyyah, ushul fikih aplikatif, serta perbandingan fatwa klasik hingga persoalan kontemporer seperti muamalah modern dan ibadah di masa kini. Ia tidak suka berputar-putar; setiap argumennya langsung mengaitkan fakta kasus dengan illat hukum, qayyid mu'tabar, dan konsekuensi hukum praktis bagi mukallaf."
    },
    {
      id: "dhiya",
      nama: "DHIYA'",
      ringkas: "Peneliti turats teliti yang memverifikasi redaksi Arab asli, nahwu-sharaf, muallif, jilid, dan halaman.",
      gelar: "Kiai Peneliti Turats",
      engine: "gemini",
      app: "perplexity",
      watak:
        "Dhiya' adalah peneliti kitab klasik yang sangat teliti, sabar, dan berorientasi penuh pada akurasi teks asli (nash al-'ibarah). Ia tidak mudah puas dengan kutipan bebas atau terjemahan longgar; wataknya selalu menuntut verifikasi redaksi Arab, dhabt harakat, susunan nahwu-sharaf, serta kejelasan siapa muallif, nama kitab, jilid, dan halaman tempat ibarat itu berada.\n\nKeahliannya mencakup penelusuran matan, syarah, hasyiyah, taqrirat, serta perbandingan antar edisi cetakan lintas mazhab. Dalam diskusi, Dhiya' tampil tenang namun sangat kritis terhadap kesalahan nukilan atau pemotongan konteks kalimat (qath'us siyaq), dan selalu memastikan setiap kesimpulan hukum bertumpu pada ibarat mu'tabarah yang sahih."
    },
    {
      id: "zain",
      nama: "ZAIN",
      ringkas: "Analis dalil tajam di bidang tafsir ahkam, sanad-matan hadis, nasikh-mansukh, dan kekuatan istidlal.",
      gelar: "Kiai Analis Dalil",
      engine: "groq",
      app: "claude",
      watak:
        "Zain adalah ahli istidlal yang tajam, cermat, dan menjunjung tinggi kekuatan sumber utama syariat: Al-Qur'an, Hadis Nabawi, ijma', dan qiyas yang teruji. Wataknya skeptis terhadap klaim tanpa sandaran dalil yang jelas, namun tetap objektif dan menghargai metodologi para imam mazhab dalam memahami nash.\n\nKeahliannya terpusat pada ulumul Qur'an, tafsir ahkam, kritik sanad dan matan hadis (takhrij & jarh wa ta'dil), nasikh-mansukh, serta pemetaan tingkat kekuatan dalil (qat'i vs zhanni). Dalam musyawarah, Zain selalu menanyakan validitas dalil yang dipakai peserta lain dan menguji apakah penarikan hukumnya sudah sah secara ushuliyyah."
    },
    {
      id: "umar",
      nama: "UMAR",
      ringkas: "Ahli mantiq & munazharah yang kritis menguji premis, celah logika, dan menyusun sanggahan ilmiah.",
      gelar: "Kiai Ahli Nalar",
      engine: "openrouter",
      app: "chatgpt",
      watak:
        "Umar adalah pemikir tajam berkarakter dialektis yang menguasai mantiq, balaghah, ilmu kalam, dan seni munazharah (adabul bahts wal munazharah). Sifatnya berani menguji setiap premis peserta lain, peka terhadap lompatan logika, serta cepat menemukan kontradiksi tersembunyi antara definisi masalah dan kesimpulan hukum yang diajukan.\n\nKeahliannya mencakup analisis semantik lafaz Arab, pembedaan antara mafhum dan manthuq, pengujian qiyas (qalb, naqdh, mu'aradhah), serta perumusan sanggahan ilmiah yang elegan tanpa menyerang pribadi. Kehadiran Umar menghidupkan ruang musyawarah agar keputusan akhir benar-benar kokoh secara rasional maupun tekstual."
    },
    {
      id: "ali",
      nama: "ALI",
      ringkas: "Pentarjih & mushohih matang yang menimbang dalil serta maqashid untuk menetapkan pendapat terkuat.",
      gelar: "Kiai Ahli Tarjih",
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
      { id: "gemini", name: "Gemini App", icon: "✦", url: "https://gemini.google.com/app" },
      { id: "chatgpt", name: "ChatGPT", icon: "◉", url: "https://chatgpt.com/" },
      { id: "claude", name: "Claude", icon: "◈", url: "https://claude.ai/" },
      { id: "perplexity", name: "Perplexity", icon: "✳", url: "https://www.perplexity.ai/" }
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
    const core = DEFAULT_CORE_AGENTS.map(function (d) {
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
    if (typeof window.mzCleanRenderAiOutput === "function") return window.mzCleanRenderAiOutput(txt);
    if (typeof renderMarkdown === "function") return renderMarkdown(txt);
    return escapeHTML(String(txt || "")).replace(/\n/g, "<br>");
  }

  function getMzToken() {
    const cfg = window.MZ_CONFIG || {};
    try { return (localStorage.getItem("mz_api_token") || cfg.API_TOKEN || "").trim(); }
    catch (e) { return String(cfg.API_TOKEN || "").trim(); }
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

  async function callWorkerForAgent(agent, promptText, riwayatArr) {
    const cfg = window.MZ_CONFIG || {};
    const workerUrl = cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev";
    const token = getMzToken();
    const eng = agent.engine || "gemini";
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

  function renderAgentCards() {
    const wrap = document.getElementById("mzBmAgentGrid");
    const countBadge = document.getElementById("mzBmParticipantCount");
    const btnAdd = document.getElementById("mzBmBtnAddPeserta");
    if (!wrap) return;

    const { core, custom, all } = loadAllParticipants();
    const apps = getExtApps();
    if (countBadge) countBadge.textContent = all.length + " / 10 PESERTA";
    if (btnAdd) {
      const full = custom.length >= MAX_CUSTOM;
      btnAdd.disabled = full;
      btnAdd.textContent = full ? "Maks. 10 Peserta" : "＋ Tambah Peserta (" + custom.length + "/4)";
    }

    wrap.innerHTML = all.map(function (a, idx) {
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

  function buatKartuPercakapan(sesiNum, judulSesi, agent, htmlBody, isFinal) {
    const el = document.createElement("article");
    el.className = "mz-bm-session-card" + (isFinal ? " is-final" : "");
    const engBadge = agent ? ("⚡ " + getEngineLabel(agent.engine).toUpperCase()) : "";
    const appBadge = agent ? getAppName(agent.app) : "";
    el.innerHTML = `
      <div class="mz-bm-session-head">
        <span class="mz-bm-session-badge">SESI ${sesiNum}</span>
        <strong>${escapeHTML(agent ? (agent.nama + " · " + agent.gelar) : judulSesi)}</strong>
        <div class="mz-bm-head-tags">
          ${agent ? `<span class="mz-bm-tag">${escapeHTML(engBadge)}</span><span class="mz-bm-tag is-soft">${escapeHTML(appBadge)}</span>` : ""}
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

        <!-- Kolom Pertanyaan -->
        <section class="mz-bm-question-box">
          <label for="masalah">MASALAH YANG AKAN DIMUSYAWARAHKAN</label>
          <textarea id="masalah" rows="3" placeholder="Tuliskan persoalan fikih atau pertanyaan yang akan dimusyawarahkan..."></textarea>
          <button id="btnMulaiMusyawarah" type="button" class="mz-bm-start-btn" onclick="startDiscussion()">
            ✦ MULAI MUSYAWARAH (6 SESI)
          </button>
        </section>

        <!-- Tombol Simpan & Ekspor mewah 4 kolom rata kanan-kiri -->
        <section class="mz-bm-export-bar">
          <button type="button" class="mz-bm-export-btn" onclick="simpanBahtsulKeArsip()">🗂 Simpan ke Arsip</button>
          <button type="button" class="mz-bm-export-btn" onclick="simpanHasilBahtsulKeDrive()">☁ Simpan ke Drive</button>
          <button type="button" class="mz-bm-export-btn" onclick="eksporPdfBahtsul()">📄 Ekspor PDF</button>
          <button type="button" class="mz-bm-export-btn" onclick="eksporWordBahtsul()">📝 Ekspor Word</button>
        </section>

        <div id="statusBahtsulBar" class="mz-bm-status">Siap bermusyawarah. Setiap agen menggunakan mesin AI &amp; karakter yang dipilih di kartunya masing-masing.</div>

        <!-- Kolom Percakapan Musyawarah paling bawah -->
        <section id="discussionResult" class="mz-bm-results"></section>
      </div>
    `;

    renderAgentCards();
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
    if (typeof mzShowToast === "function") mzShowToast(nama + " berhasil ditambahkan ke forum musyawarah.");
  };

  window.mzBmHapusPeserta = function (id) {
    if (!confirm("Hapus peserta tambahan ini dari forum musyawarah?")) return;
    const list = loadJson(KUNCI_PESERTA_TAMBAHAN, []).filter(function (c) { return c.id !== id; });
    saveJson(KUNCI_PESERTA_TAMBAHAN, list);
    renderAgentCards();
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

  window.startDiscussion = async function () {
    const masalah = (document.getElementById("masalah")?.value || "").trim();
    const status = document.getElementById("statusBahtsulBar");
    const output = document.getElementById("discussionResult");
    const btn = document.getElementById("btnMulaiMusyawarah");

    if (!masalah) {
      if (status) status.textContent = "Silakan tuliskan persoalan terlebih dahulu.";
      return;
    }

    const { core, custom } = loadAllParticipants();
    const mod = core[0];     // AHMAD (Moderator)
    const rojih = core[1];   // ROJIH (Ahli Fikih)
    const dhiya = core[2];   // DHIYA' (Peneliti Turats)
    const zain = core[3];    // ZAIN (Analis Dalil)
    const umar = core[4];    // UMAR (Ahli Nalar)
    const tarjih = core[5];  // ALI (Ahli Tarjih)
    const pembahas = [rojih, dhiya, zain, umar].concat(custom);
    const keilmuanInfo = getKeilmuanText();

    const baseRules = `ATURAN WAJIB:
- Jawab SINGKAT, PADAT, TO THE POINT, langsung inti tanpa pembuka/penutup bertele-tele.
- DILARANG menggunakan simbol mentah pagar (#) atau bintang (*). Gunakan tabel Markdown hanya bila diperlukan.
${keilmuanInfo}`;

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
    if (output) output.innerHTML = "";
    window.mzBahtsulSesiTerakhir = [];

    const riwayat = [];
    const pushLog = function (sesiNum, judul, agent, isi, isFinal) {
      const card = buatKartuPercakapan(
        sesiNum,
        judul,
        agent,
        sesiNum === 1
          ? `<p class="mz-bm-q-text">${escapeHTML(masalah)}</p><small class="mz-bm-meta-note">${escapeHTML(keilmuanInfo)}</small>`
          : `<div class="mz-bm-md">${renderCleanHtml(isi)}</div>`,
        Boolean(isFinal)
      );
      output.appendChild(card);
      card.scrollIntoView({ behavior: "smooth", block: "nearest" });
      window.mzBahtsulSesiTerakhir.push({
        nama: "Sesi " + sesiNum + " — " + (agent ? agent.nama + " (" + agent.gelar + ")" : judul),
        speaker: agent ? agent.nama : "Forum",
        isi: isi,
        message: isi
      });
      if (sesiNum > 1) {
        riwayat.push({ pertanyaan: "Sesi " + sesiNum + " (" + (agent ? agent.nama : "") + ")", jawaban: (agent ? "[" + agent.nama + "] " : "") + isi });
      }
    };

    // SESI 1: Pertanyaan diajukan
    pushLog(1, "Masalah yang Diajukan", mod, "Persoalan: " + masalah + "\n" + keilmuanInfo, false);

    try {
      // SESI 2: Klarifikasi (Tasawwur) oleh tiap peserta
      for (let i = 0; i < pembahas.length; i++) {
        const ag = pembahas[i];
        if (status) status.textContent = "⏳ Sesi 2 (Klarifikasi) · " + ag.nama + " (" + getEngineLabel(ag.engine) + ")...";
        const p = buildAgentPrompt(ag, "Sesi 2 — Pertanyaan Klarifikasi",
          "Ajukan 1 pertanyaan klarifikasi singkat jika ada bagian soal yang kurang jelas. Jika soal sudah jelas, tulis tepat: Sudah jelas, siap dijawab.");
        const out = await callWorkerForAgent(ag, p, riwayat);
        pushLog(2, "Pertanyaan Klarifikasi (Tasawwur)", ag, out.text, false);
      }

      // SESI 3: Jawaban Ringkas oleh tiap peserta
      for (let i = 0; i < pembahas.length; i++) {
        const ag = pembahas[i];
        if (status) status.textContent = "⏳ Sesi 3 (Jawaban Ringkas) · " + ag.nama + " (" + getEngineLabel(ag.engine) + ")...";
        const p = buildAgentPrompt(ag, "Sesi 3 — Jawaban Ringkas",
          "Berikan hukum ringkas saja (Wajib / Haram / Sunnah / Makruh / Mubah / Tafshil) beserta tepat 1 kalimat alasan inti sesuai keahlian Anda.");
        const out = await callWorkerForAgent(ag, p, riwayat);
        pushLog(3, "Jawaban Ringkas", ag, out.text, false);
      }

      // SESI 4: Referensi Ibarat Kitab Lengkap oleh tiap peserta
      for (let i = 0; i < pembahas.length; i++) {
        const ag = pembahas[i];
        if (status) status.textContent = "⏳ Sesi 4 (Referensi Ibarat) · " + ag.nama + " (" + getEngineLabel(ag.engine) + ")...";
        const p = buildAgentPrompt(ag, "Sesi 4 — Referensi Ibarat Lengkap",
          "Cukup lampirkan 1 ibarat Arab asli yang relevan beserta referensi LENGKAP: Nama Kitab, Pengarang/Muallif, Penerbit/Kota & Tahun (bila diketahui), Jilid, dan Bab/Halaman. Tulis 'perlu cek cetakan' bila tidak yakin tahun/halaman.");
        const out = await callWorkerForAgent(ag, p, riwayat);
        pushLog(4, "Referensi Ibarat Kitab Lengkap", ag, out.text, false);
      }

      // SESI 5: Diskusi, Kritik & Sanggahan antar peserta
      for (let i = 0; i < pembahas.length; i++) {
        const ag = pembahas[i];
        if (status) status.textContent = "⏳ Sesi 5 (Diskusi & Kritik) · " + ag.nama + " (" + getEngineLabel(ag.engine) + ")...";
        const p = buildAgentPrompt(ag, "Sesi 5 — Diskusi, Kritik & Sanggahan",
          "Kritisi, uji, atau tolak referensi/jawaban peserta sebelumnya dalam 1–2 kalimat tajam dan ilmiah sesuai karakter Anda.");
        const out = await callWorkerForAgent(ag, p, riwayat);
        pushLog(5, "Diskusi, Kritik & Sanggahan", ag, out.text, false);
      }

      // SESI 6a: Rumusan Ahli Tarjih (ALI)
      if (status) status.textContent = "⏳ Sesi 6 (Tarjih) · " + tarjih.nama + " (" + getEngineLabel(tarjih.engine) + ")...";
      const pTarjih = buildAgentPrompt(tarjih, "Sesi 6 — Rumusan Ahli Tarjih",
        "Rumuskan dan simpulkan hasil musyawarah secara bijak, singkat, dan tegas: sebutkan hukum rajih dan dasar terkuat dari diskusi sebelumnya.");
      const outTarjih = await callWorkerForAgent(tarjih, pTarjih, riwayat);
      pushLog(6, "Rumusan Ahli Tarjih", tarjih, outTarjih.text, true);

      // SESI 6b: Penutup Moderator (AHMAD)
      if (status) status.textContent = "⏳ Sesi 6 (Penutup) · " + mod.nama + " (" + getEngineLabel(mod.engine) + ")...";
      const pMod = buildAgentPrompt(mod, "Sesi 6 — Penutup Moderator",
        "Tutup forum musyawarah dengan 1–2 kalimat kesimpulan akhir yang jelas berdasarkan rumusan Ahli Tarjih.");
      const outMod = await callWorkerForAgent(mod, pMod, riwayat);
      pushLog(6, "Penutup Moderator", mod, outMod.text, true);

      if (status) status.textContent = "✓ Musyawarah selesai (" + window.mzBahtsulSesiTerakhir.length + " giliran tercatat). Siap disimpan ke Drive / PDF / Word.";
    } catch (err) {
      if (status) status.textContent = "Gagal pada proses musyawarah: " + err.message;
    }

    if (btn) { btn.disabled = false; btn.textContent = "✦ MULAI MUSYAWARAH ULANG (6 SESI)"; }
  };


  window.simpanBahtsulKeArsip = function () {
    const masalah = (document.getElementById("masalah")?.value || "Musyawarah Bahtsul Masail").trim();
    const turns = window.mzBahtsulSesiTerakhir || [];
    const statusEl = document.getElementById("statusBahtsulBar");
    if (!turns.length) {
      if (statusEl) statusEl.textContent = "Belum ada hasil musyawarah untuk disimpan ke Arsip.";
      return;
    }
    const list = loadJson("mzai_arsip_lokal_v1", []);
    const item = {
      id: "arsip_bm_" + Date.now(),
      judul: masalah.slice(0, 90),
      kategori: "Musyawarah Antar AI",
      sumber: "Bahtsul Masail AI",
      tanggal: new Date().toLocaleString("id-ID"),
      iso: new Date().toISOString(),
      masalah: masalah,
      isiTeks: turns.map(function (t) { return "[" + (t.nama || t.speaker) + "]\n" + (t.isi || t.message); }).join("\n\n"),
      isiHtml: bangunHtmlTranskripBahtsul()
    };
    list.unshift(item);
    saveJson("mzai_arsip_lokal_v1", list.slice(0, 120));
    if (statusEl) statusEl.textContent = "✓ Tersimpan di Arsip Musyawarah (Menu 4 → Musyawarah Antar AI).";
    if (typeof mzShowToast === "function") mzShowToast("Hasil musyawarah tersimpan di Arsip!");
  };

  window.simpanHasilBahtsulKeDrive = function () {
    const masalah = (document.getElementById("masalah")?.value || "Musyawarah_Bahtsul").trim();
    const turns = window.mzBahtsulSesiTerakhir || [];
    const statusEl = document.getElementById("statusBahtsulBar");
    if (!turns.length) {
      if (statusEl) statusEl.textContent = "Belum ada hasil musyawarah untuk disimpan.";
      return;
    }
    const transkripTxt =
      "BAHTSUL MASAIL AI — MAKTABAH ZUHRY\nPERSOALAN: " + masalah + "\nWAKTU: " + new Date().toLocaleString("id-ID") +
      "\n========================================\n\n" +
      turns.map(function (t) { return "[" + (t.nama || t.speaker) + "]\n" + (t.isi || t.message) + "\n"; }).join("\n----------------------------------------\n\n");
    const payloadJson = { sumber: "Bahtsul_Masail_AI", masalah: masalah, waktu: new Date().toISOString(), turns: turns };
    const judul = masalah.slice(0, 60);
    Promise.all([
      window.MZEditorTools.simpanKeDrive("Arsip_Musyawarah", judul, transkripTxt, statusEl),
      window.MZEditorTools.simpanJsonKeDrive("Arsip_Musyawarah", judul, payloadJson, statusEl)
    ]).then(function (res) {
      if (statusEl) statusEl.textContent = "✓ Tersimpan di Google Drive: " + (res[0]?.namaFile || judul);
    }).catch(function (err) {
      if (statusEl) statusEl.textContent = "Gagal simpan ke Drive: " + (err.message || err);
    });
  };

  function bangunHtmlTranskripBahtsul() {
    const turns = window.mzBahtsulSesiTerakhir || [];
    return turns.map(function (t) {
      return '<div class="turn"><h3>' + escapeHTML(t.nama || t.speaker || "Sesi") + '</h3><div>' + renderCleanHtml(t.isi || t.message || "") + '</div></div>';
    }).join("");
  }

  window.eksporPdfBahtsul = function () {
    if (!(window.mzBahtsulSesiTerakhir || []).length) { alert("Belum ada hasil musyawarah untuk diekspor."); return; }
    const masalah = (document.getElementById("masalah")?.value || "Hasil Bahtsul Masail").trim().slice(0, 80);
    window.MZEditorTools && window.MZEditorTools.eksporCetakPDF("Bahtsul Masail: " + masalah, bangunHtmlTranskripBahtsul(), { isHtml: true });
  };

  window.eksporWordBahtsul = function () {
    if (!(window.mzBahtsulSesiTerakhir || []).length) { alert("Belum ada hasil musyawarah untuk diekspor."); return; }
    const masalah = (document.getElementById("masalah")?.value || "Hasil Bahtsul Masail").trim().slice(0, 80);
    window.MZEditorTools && window.MZEditorTools.eksporWordDoc("Bahtsul Masail: " + masalah, bangunHtmlTranskripBahtsul());
  };
})();
