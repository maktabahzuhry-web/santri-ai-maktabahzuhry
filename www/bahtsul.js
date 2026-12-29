/* =========================================================
   MODUL 03: BAHTSUL MASAIL AI — v73
   - Header 1 baris sejajar (← Kembali | Judul Besar | ⚙ Keilmuan)
   - Dewan Enam Agen tepat di bawah judul, TANPA motif kotak sudut
     (Landscape: 3 kolom × 2 baris | Portrait: 2 kolom × 3 baris)
   - Tombol Edit Karakter & Default (tersimpan di localStorage)
   - Pilihan Mesin AI (Gemini/Groq/OpenRouter) & Aplikasi AI eksternal
   - Seluruh tombol audio dihapus
   - Tombol Simpan & Ekspor rapi mewah 3 kolom rata kanan-kiri
   - Kolom Musyawarah tampil paling bawah dengan alur 6 sesi ringkas:
     1) Masalah yang diajukan
     2) Pertanyaan klarifikasi (tasawwur)
     3) Jawaban ringkas (wajib/haram/makruh/tafshil dll.)
     4) Referensi ibarat kitab lengkap
     5) Diskusi, kritik & sanggahan antar peserta
     6) Rumusan Ahli Tarjih & Penutup Moderator
========================================================= */
(function () {
  const KUNCI_AGEN_BM = "mzai_bahtsul_agents_v1";
  const KUNCI_ENGINE = "mz_active_engine_v1";
  const KUNCI_APP_BM = "mzai_bahtsul_ext_app_v1";
  const KUNCI_KEILMUAN = "mzai_preferensi_keilmuan_v1";

  const ENGINE_LIST = [
    { id: "gemini", label: "Gemini" },
    { id: "groq", label: "Groq" },
    { id: "openrouter", label: "OpenRouter" }
  ];

  const DEFAULT_AGENTS = [
    {
      id: "ahmad",
      nama: "AHMAD",
      gelar: "Sang Moderator",
      watak: "Asisten utama seluruh aplikasi. Hangat, bijaksana, ramah, komunikatif, tegas menjaga alur, dan menutup hasil diskusi dengan jelas."
    },
    {
      id: "rojih",
      nama: "ROJIH",
      gelar: "Kiai Ahli Fikih",
      watak: "Menguasai fikih empat mazhab, ushul fikih, qawaid fiqhiyyah, fatwa klasik dan kontemporer. Lugas memberi putusan hukum."
    },
    {
      id: "dhiya",
      nama: "DHIYA'",
      gelar: "Kiai Peneliti Turats",
      watak: "Teliti meneliti kitab, ibarah Arab, nahwu, sharaf, syarah, hasyiyah, dan perbedaan edisi/halaman cetakan."
    },
    {
      id: "zain",
      nama: "ZAIN",
      gelar: "Kiai Analis Dalil",
      watak: "Tajam menganalisis Al-Qur'an, hadis, tafsir, sanad, matan, nasikh-mansukh, dan kekuatan istidlal."
    },
    {
      id: "umar",
      nama: "UMAR",
      gelar: "Kiai Ahli Nalar",
      watak: "Menguasai mantiq, filsafat, ilmu kalam, nahwu, sharaf, balaghah, dan munazharah. Kritis menguji celah logika & sanggahan."
    },
    {
      id: "ali",
      nama: "ALI",
      gelar: "Kiai Ahli Tarjih",
      watak: "Mengintegrasikan berbagai disiplin keilmuan sebagai pentarjih dan mushohih yang bijak merumuskan titik temu terkuat."
    }
  ];

  window.MZAI_MODULES = window.MZAI_MODULES || {};
  window.mzBahtsulSesiTerakhir = [];

  function loadAgents() {
    try {
      const saved = JSON.parse(localStorage.getItem(KUNCI_AGEN_BM) || "null");
      if (Array.isArray(saved) && saved.length === 6) {
        return saved.map(function (a, i) {
          const d = DEFAULT_AGENTS[i];
          return {
            id: d.id,
            nama: String(a.nama || d.nama).trim() || d.nama,
            gelar: String(a.gelar || d.gelar).trim() || d.gelar,
            watak: String(a.watak || d.watak).trim() || d.watak
          };
        });
      }
    } catch (e) {}
    return DEFAULT_AGENTS.map(function (a) { return Object.assign({}, a); });
  }

  function saveAgents(list) {
    try { localStorage.setItem(KUNCI_AGEN_BM, JSON.stringify(list)); } catch (e) {}
  }

  function getActiveEngine() {
    if (typeof window.mzGetActiveEngine === "function") return window.mzGetActiveEngine();
    try {
      const v = String(localStorage.getItem(KUNCI_ENGINE) || "gemini").toLowerCase().trim();
      if (ENGINE_LIST.some(function (e) { return e.id === v; })) return v;
    } catch (e) {}
    return "gemini";
  }

  function setActiveEngine(id) {
    if (typeof window.mzSetActiveEngine === "function") return window.mzSetActiveEngine(id);
    const clean = ENGINE_LIST.some(function (e) { return e.id === id; }) ? id : "gemini";
    try { localStorage.setItem(KUNCI_ENGINE, clean); } catch (e) {}
    return clean;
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

  function getSelectedExtApp() {
    const apps = getExtApps();
    const id = (() => { try { return localStorage.getItem(KUNCI_APP_BM) || ""; } catch (e) { return ""; } })();
    return apps.find(function (a) { return a.id === id; }) || apps[0];
  }

  function renderCleanHtml(txt) {
    if (typeof window.mzCleanRenderAiOutput === "function") {
      return window.mzCleanRenderAiOutput(txt);
    }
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

  async function callWorkerBahtsul(promptText, riwayatArr) {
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

  function renderAgentGrid() {
    const wrap = document.getElementById("mzBmAgentGrid");
    if (!wrap) return;
    const agents = loadAgents();
    wrap.innerHTML = agents.map(function (a, idx) {
      return `
        <article class="mz-bm-agent-card">
          <div class="mz-bm-agent-top">
            <span class="mz-bm-agent-num">0${idx + 1}</span>
            <strong class="mz-bm-agent-name">${escapeHTML(a.nama)}</strong>
          </div>
          <div class="mz-bm-agent-role">${escapeHTML(a.gelar)}</div>
          <p class="mz-bm-agent-desc">${escapeHTML(a.watak)}</p>
        </article>
      `;
    }).join("");
  }

  function renderAgentEditor() {
    const box = document.getElementById("mzBmAgentEditor");
    if (!box) return;
    const agents = loadAgents();
    box.innerHTML = `
      <div class="mz-bm-ed-grid">
        ${agents.map(function (a, i) {
          return `
            <div class="mz-bm-ed-item">
              <div class="mz-bm-ed-head">AGEN 0${i + 1}</div>
              <div class="mz-bm-ed-row">
                <input type="text" id="mzBmEdNama_${i}" value="${escapeHTML(a.nama)}" placeholder="Nama">
                <input type="text" id="mzBmEdGelar_${i}" value="${escapeHTML(a.gelar)}" placeholder="Gelar/Peran">
              </div>
              <textarea id="mzBmEdWatak_${i}" rows="2" placeholder="Karakter & watak...">${escapeHTML(a.watak)}</textarea>
            </div>
          `;
        }).join("")}
      </div>
      <div class="mz-bm-ed-actions">
        <button type="button" class="mz-bm-btn-sm is-accent" onclick="mzBmSimpanKarakterAgen()">💾 Simpan Karakter</button>
        <button type="button" class="mz-bm-btn-sm" onclick="mzBmResetKarakterAgen()">↺ Default</button>
        <button type="button" class="mz-bm-btn-sm" onclick="mzBmToggleEditAgen()">Tutup</button>
      </div>
    `;
  }

  function buatKartuSesi(sesiNum, labelSesi, subLabel, htmlBody, isFinal) {
    const el = document.createElement("article");
    el.className = "mz-bm-session-card" + (isFinal ? " is-final" : "");
    el.innerHTML = `
      <div class="mz-bm-session-head">
        <span class="mz-bm-session-badge">SESI ${sesiNum}</span>
        <strong>${escapeHTML(labelSesi)}</strong>
        ${subLabel ? `<small>${escapeHTML(subLabel)}</small>` : ""}
      </div>
      <div class="mz-bm-session-body">${htmlBody}</div>
    `;
    return el;
  }

  window.MZAI_MODULES.bahtsul = function (content) {
    document.body.classList.add("in-bahtsul");
    const curEng = getActiveEngine();
    const apps = getExtApps();
    const curApp = getSelectedExtApp();

    content.innerHTML = `
      <div class="mz-bm-shell">
        <header class="mz-bm-topbar">
          <button type="button" class="mz-bm-back-btn" onclick="mzBmKembali()">← Kembali</button>
          <div class="mz-bm-title-wrap">
            <h1 class="mz-bm-title">BAHTSUL MASAIL AI</h1>
          </div>
          <button type="button" class="mz-bm-cfg-btn" onclick="mzBmBukaPengaturan()" title="Atur Fan & Madzhab">⚙ Keilmuan</button>
        </header>

        <!-- Dewan Enam Agen tepat di bawah judul -->
        <section class="mz-bm-section">
          <div class="mz-bm-sec-head">
            <strong>DEWAN ENAM AGEN</strong>
            <div class="mz-bm-sec-tools">
              <button type="button" class="mz-bm-btn-sm" onclick="mzBmToggleEditAgen()">✎ Edit Karakter</button>
              <button type="button" class="mz-bm-btn-sm" onclick="mzBmResetKarakterAgen()">↺ Default</button>
            </div>
          </div>
          <div id="mzBmAgentGrid" class="mz-bm-agent-grid"></div>
          <div id="mzBmAgentEditor" class="mz-bm-agent-editor" style="display:none;"></div>
        </section>

        <!-- Pilihan Mesin AI & Aplikasi AI -->
        <section class="mz-bm-ai-bar">
          <div class="mz-bm-ai-field">
            <label for="mzBmEngineSelect">MESIN AI DEBAT</label>
            <select id="mzBmEngineSelect" class="mz-global-engine-select" onchange="mzBmUbahEngine(this.value)">
              ${ENGINE_LIST.map(function (e) {
                return `<option value="${e.id}" ${e.id === curEng ? "selected" : ""}>⚡ ${e.label}</option>`;
              }).join("")}
            </select>
          </div>
          <div class="mz-bm-ai-field">
            <label for="mzBmAppSelect">APLIKASI AI EKSTERNAL</label>
            <div class="mz-bm-app-row">
              <select id="mzBmAppSelect" onchange="mzBmUbahExtApp(this.value)">
                ${apps.map(function (a) {
                  return `<option value="${escapeHTML(a.id)}" ${curApp && a.id === curApp.id ? "selected" : ""}>${escapeHTML(a.name)}</option>`;
                }).join("")}
              </select>
              <button type="button" class="mz-bm-btn-sm" onclick="mzBmBukaAppEksternal()" title="Buka di AI Hub / salin prompt">Buka AI</button>
            </div>
          </div>
        </section>

        <!-- Kolom Pertanyaan -->
        <section class="mz-bm-question-box">
          <label for="masalah">MASALAH YANG AKAN DIMUSYAWARAHKAN</label>
          <textarea id="masalah" rows="3" placeholder="Tuliskan persoalan fikih atau pertanyaan yang akan dimusyawarahkan secara ringkas..."></textarea>
          <button id="btnMulaiMusyawarah" type="button" class="mz-bm-start-btn" onclick="startDiscussion()">
            ✦ MULAI MUSYAWARAH (6 SESI)
          </button>
        </section>

        <!-- Tombol Simpan & Ekspor rata kanan-kiri mewah -->
        <section class="mz-bm-export-bar">
          <button type="button" class="mz-bm-export-btn" onclick="simpanHasilBahtsulKeDrive()">☁ Simpan ke Drive</button>
          <button type="button" class="mz-bm-export-btn" onclick="eksporPdfBahtsul()">📄 Ekspor PDF</button>
          <button type="button" class="mz-bm-export-btn" onclick="eksporWordBahtsul()">📝 Ekspor Word</button>
        </section>

        <div id="statusBahtsulBar" class="mz-bm-status">Siap bermusyawarah sesuai karakter 6 agen &amp; pengaturan keilmuan aktif.</div>

        <!-- Kolom Musyawarah paling bawah -->
        <section id="discussionResult" class="mz-bm-results"></section>
      </div>
    `;

    renderAgentGrid();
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

  window.mzBmToggleEditAgen = function () {
    const box = document.getElementById("mzBmAgentEditor");
    if (!box) return;
    const open = box.style.display === "none" || !box.style.display;
    if (open) renderAgentEditor();
    box.style.display = open ? "block" : "none";
  };

  window.mzBmSimpanKarakterAgen = function () {
    const updated = DEFAULT_AGENTS.map(function (d, i) {
      return {
        id: d.id,
        nama: (document.getElementById("mzBmEdNama_" + i)?.value || "").trim() || d.nama,
        gelar: (document.getElementById("mzBmEdGelar_" + i)?.value || "").trim() || d.gelar,
        watak: (document.getElementById("mzBmEdWatak_" + i)?.value || "").trim() || d.watak
      };
    });
    saveAgents(updated);
    renderAgentGrid();
    const box = document.getElementById("mzBmAgentEditor");
    if (box) box.style.display = "none";
    if (typeof mzShowToast === "function") mzShowToast("Karakter Dewan Enam Agen disimpan.");
  };

  window.mzBmResetKarakterAgen = function () {
    if (!confirm("Kembalikan karakter seluruh 6 agen ke pengaturan default?")) return;
    try { localStorage.removeItem(KUNCI_AGEN_BM); } catch (e) {}
    renderAgentGrid();
    const box = document.getElementById("mzBmAgentEditor");
    if (box && box.style.display !== "none") renderAgentEditor();
    if (typeof mzShowToast === "function") mzShowToast("Karakter 6 agen dikembalikan ke default.");
  };

  window.mzBmUbahEngine = function (val) {
    setActiveEngine(val);
    const st = document.getElementById("statusBahtsulBar");
    if (st) st.textContent = "Mesin AI debat diganti ke " + String(val || "").toUpperCase() + ".";
  };

  window.mzBmUbahExtApp = function (val) {
    try { localStorage.setItem(KUNCI_APP_BM, val); } catch (e) {}
  };

  window.mzBmBukaAppEksternal = function () {
    const app = getSelectedExtApp();
    const masalah = (document.getElementById("masalah")?.value || "").trim();
    if (masalah) {
      const prompt = "Diskusikan persoalan Bahtsul Masail berikut secara singkat & langsung ke inti (hukum ringkas + referensi kitab lengkap):\n" + masalah;
      try { navigator.clipboard && navigator.clipboard.writeText(prompt); } catch (e) {}
      if (typeof mzShowToast === "function") mzShowToast("Pertanyaan disalin. Membuka " + app.name + "...");
    }
    if (typeof window.pkAiHubOpenApp === "function" && app) {
      try { window.pkAiHubOpenApp(app.id); return; } catch (e) {}
    }
    if (app && app.url) window.open(app.url, "_blank");
  };

  window.startDiscussion = async function () {
    const masalah = (document.getElementById("masalah")?.value || "").trim();
    const status = document.getElementById("statusBahtsulBar");
    const output = document.getElementById("discussionResult");
    const btn = document.getElementById("btnMulaiMusyawarah");

    if (!masalah) {
      if (status) status.textContent = "Silakan tuliskan persoalan yang akan dibahas terlebih dahulu.";
      return;
    }

    const agents = loadAgents();
    const [mod, fikih, turats, dalil, nalar, tarjih] = agents;
    const keilmuanInfo = getKeilmuanText();
    const profilDewan = agents.map(function (a, i) {
      return (i + 1) + ". " + a.nama + " (" + a.gelar + "): " + a.watak;
    }).join("\n");

    const aturanUmum = `ATURAN WAJIB:
- Jawaban SINGKAT, PADAT, TO THE POINT, langsung inti tanpa pembuka/penutup bertele-tele.
- DILARANG memakai simbol mentah pagar (#) atau bintang (*). Gunakan tabel Markdown hanya bila memperjelas perbandingan.
- Setiap agen WAJIB berbicara sesuai karakter/wataknya masing-masing.
${keilmuanInfo}
Daftar Dewan Enam Agen:
${profilDewan}`;

    if (btn) { btn.disabled = true; btn.textContent = "⏳ SEDANG BERMUSYAWARAH..."; }
    if (output) output.innerHTML = "";
    window.mzBahtsulSesiTerakhir = [];

    const riwayat = [];
    const simpanSesi = function (nomor, nama, isi) {
      window.mzBahtsulSesiTerakhir.push({
        nama: "Sesi " + nomor + " — " + nama,
        speaker: nama,
        isi: isi,
        message: isi
      });
    };

    // SESI 1: Pertanyaan yang diajukan
    const s1Text = "Persoalan: " + masalah + "\n" + keilmuanInfo;
    simpanSesi(1, "Masalah yang Diajukan", s1Text);
    output.appendChild(buatKartuSesi(1, "MASALAH YANG DIAJUKAN", mod.nama + " membuka forum", `<p class="mz-bm-q-text">${escapeHTML(masalah)}</p><small class="mz-bm-meta-note">${escapeHTML(keilmuanInfo)}</small>`, false));

    const steps = [
      {
        num: 2,
        judul: "PERTANYAAN KLARIFIKASI (TASAWWUR)",
        sub: "Peserta menanyakan hal yang kurang jelas",
        prompt: `${aturanUmum}\n\nMASALAH: "${masalah}"\n\nTugas SESI 2 (Pertanyaan Klarifikasi):\nSebagai peserta musyawarah (${fikih.nama}, ${turats.nama}, ${dalil.nama}, ${nalar.nama}), ajukan masing-masing 1 pertanyaan klarifikasi singkat jika ada unsur soal yang kurang jelas/ambigu. Jika soal sudah jelas, nyatakan "Sudah jelas, siap dijawab."`
      },
      {
        num: 3,
        judul: "JAWABAN RINGKAS",
        sub: "Wajib / Haram / Makruh / Tafshil + alasan 1 kalimat",
        prompt: `${aturanUmum}\n\nMASALAH: "${masalah}"\n\nTugas SESI 3 (Jawaban Ringkas):\nBuat tabel atau poin singkat untuk ${fikih.nama}, ${turats.nama}, ${dalil.nama}, dan ${nalar.nama}. Setiap peserta HANYA menulis hukum ringkas (Wajib / Haram / Sunnah / Makruh / Mubah / Tafshil) beserta 1 kalimat alasan inti sesuai wataknya.`
      },
      {
        num: 4,
        judul: "REFERENSI IBARAT KITAB LENGKAP",
        sub: "Judul kitab, pengarang, penerbit/tahun, jilid, halaman",
        prompt: `${aturanUmum}\n\nMASALAH: "${masalah}"\n\nTugas SESI 4 (Referensi Ibarat Lengkap):\nPeserta (${turats.nama}, ${fikih.nama}, ${dalil.nama}) cukup melampirkan ibarat Arab asli yang relevan beserta referensi LENGKAP: Nama Kitab, Pengarang/Muallif, Penerbit/Kota & Tahun (bila diketahui), Jilid, dan Bab/Halaman. Tulis "perlu cek cetakan" jika tidak yakin tahun/halaman.`
      },
      {
        num: 5,
        judul: "DISKUSI, KRITIK & SANGGAHAN",
        sub: "Saling mengkritisi & menguji referensi/jawaban",
        prompt: `${aturanUmum}\n\nMASALAH: "${masalah}"\n\nTugas SESI 5 (Diskusi & Kritik):\nLakukan dialog saling mengkritisi, menguji, atau menolak referensi/jawaban sebelumnya antar peserta (${nalar.nama}, ${fikih.nama}, ${turats.nama}, ${dalil.nama}). Padat, tajam, masing-masing 1-2 kalimat sesuai karakter.`
      },
      {
        num: 6,
        judul: "TARJIH & PENUTUP MODERATOR",
        sub: tarjih.nama + " (Tarjih) & " + mod.nama + " (Moderator)",
        isFinal: true,
        prompt: `${aturanUmum}\n\nMASALAH: "${masalah}"\n\nTugas SESI 6 (Tarjih & Penutup):\n1. ${tarjih.nama} (${tarjih.gelar}): Merumuskan & menyimpulkan hasil musyawarah secara bijak dan tegas (sebut hukum akhir + dasar terkuat).\n2. ${mod.nama} (${mod.gelar}): Menutup diskusi dengan 1-2 kalimat kesimpulan akhir yang jelas.`
      }
    ];

    try {
      for (let i = 0; i < steps.length; i++) {
        const st = steps[i];
        if (status) status.textContent = "⏳ Menjalankan Sesi " + st.num + " dari 6: " + st.judul + " (" + getActiveEngine().toUpperCase() + ")...";
        const out = await callWorkerBahtsul(st.prompt, riwayat);
        riwayat.push({ pertanyaan: "Sesi " + st.num + ": " + st.judul, jawaban: out.text });
        simpanSesi(st.num, st.judul, out.text);
        const card = buatKartuSesi(st.num, st.judul, st.sub, `<div class="mz-bm-md">${renderCleanHtml(out.text)}</div>`, Boolean(st.isFinal));
        output.appendChild(card);
        card.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      if (status) status.textContent = "✓ Musyawarah 6 sesi selesai. Anda dapat menyimpan ke Drive atau ekspor PDF / Word.";
    } catch (err) {
      if (status) status.textContent = "Gagal pada proses musyawarah: " + err.message;
    }

    if (btn) { btn.disabled = false; btn.textContent = "✦ MULAI MUSYAWARAH ULANG (6 SESI)"; }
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
      "BAHTSUL MASAIL AI — MAKTABAH ZUHRY\n" +
      "PERSOALAN: " + masalah + "\n" +
      "WAKTU: " + new Date().toLocaleString("id-ID") + "\n" +
      "========================================\n\n" +
      turns.map(function (t) {
        return "[" + (t.nama || t.speaker) + "]\n" + (t.isi || t.message) + "\n";
      }).join("\n----------------------------------------\n\n");
    const payloadJson = {
      sumber: "Bahtsul_Masail_AI",
      masalah: masalah,
      waktu: new Date().toISOString(),
      turns: turns
    };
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
