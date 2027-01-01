/* =========================================================
   MODUL PENDAMPING BAHTSUL MASAIL: bahtsul-modes.js (v236)
   - 3 Mode Sidang dengan karakter, latar, dan alur sesi berbeda:
     1. bahtsul : Bahtsul Masail (6 peserta + Ahli Tarjih, tanpa gelar "Kiai")
     2. ilmiah  : Diskusi Ilmiah Kampus (1 Moderator + 5 Panelis, TANPA Ahli Tarjih;
                  alur: Presentasi Ringkas -> Pertanyaan Kritis -> Referensi -> Diskusi -> Refleksi)
     3. versus  : Bahtsul vs Diskusi Ilmiah (7 peserta: 1 Moderator Netral +
                  3 Kubu Bahtsul dipilih manual + 3 Kubu Diskusi dipilih manual, TANPA Ahli Tarjih)
   - Helper renderer catatan arti istilah ilmiah di dalam kolom chat
========================================================= */
(function () {
  const KUNCI_VERSUS_PICKS = "mzai_bm_versus_picks_v1";

  const MODE_META = {
    bahtsul: {
      id: "bahtsul",
      label: "⚖️ Mode Bahtsul Masail",
      stageTitle: "✦ AULA 3D MAJLIS BAHTSUL MASAIL",
      stageBg: "./bahtsul-hall-3d.jpg",
      stageHint: "Ahli Tarjih di meja pimpinan belakang · Moderator di depannya · Sail di kanan · Peserta yang bicara menyala dengan gelembung dialog komik.",
      hint: "Referensi otomatis: Kitab Maktabah + kitab mu'tabarah luar bila diperlukan + Arsip Bahtsul (dengan Ahli Tarjih).",
      placeholder: "Tuliskan persoalan fikih atau pertanyaan yang akan dimusyawarahkan...",
      startLabel: "✦ MULAI MUSYAWARAH MAJELIS (6 SESI + SAIL)",
      d1Sources: ["kitab", "arsip"],
      hasTarjih: true,
      glossaryMode: true,
      rules:
        "Mode Aktif: BAHTSUL MASAIL (Menjawab Persoalan) — Utamakan dalil fikih, kaidah ushul, ibarat Kitab Maktabah internal, atau kitab mu'tabarah luar (bila internal tidak tersedia). Jangan memaksakan kitab tertentu (mis. Fathul Qorib) bila tidak relevan.\n" +
        "WAJIB GLOSARIUM AWAM: Setiap kali memakai istilah fikih/ushul/turats Arab yang mungkin asing bagi pembaca awam (mis. i'anah 'alal ma'shiyat, qawl mu'tamad, ihtiyath, 'illat, sadd dzari'ah, tahqiq al-manath, tafshil, dll.), tuliskan artinya secara sederhana di baris PALING AKHIR dalam kolom chat Anda dengan format persis:\n" +
        "[Istilah: istilah1 = arti sederhana 1 kalimat; istilah2 = arti sederhana 1 kalimat]"
    },
    ilmiah: {
      id: "ilmiah",
      label: "🎓 Mode Diskusi Ilmiah",
      stageTitle: "✦ AUDITORIUM KAMPUS · DISKUSI ILMIAH",
      stageBg: "./campus-auditorium.jpg",
      stageHint: "Moderator netral di podium depan · 5 panelis mahasiswa & akademisi (tanpa Ahli Tarjih) · Alur: Presentasi → Pertanyaan → Diskusi · Istilah ilmiah diberi arti di dalam chat.",
      hint: "Tanpa Ahli Tarjih · Alur: Presentasi Ringkas → Tanya-Jawab → Referensi Jurnal/Buku → Diskusi → Refleksi.",
      placeholder: "Tuliskan topik diskusi ilmiah, teori, fenomena sosial, atau masalah riset yang ingin dibedah & dikritisi...",
      startLabel: "✦ MULAI DISKUSI ILMIAH KAMPUS (PRESENTASI → DISKUSI)",
      d1Sources: ["artikel", "arsip"],
      hasTarjih: false,
      glossaryMode: true,
      rules:
        "Mode Aktif: DISKUSI ILMIAH KAMPUS (Menciptakan & Membedah Persoalan) — Tanpa Ahli Tarjih/Mushohih! Gaya bicara ala mahasiswa/akademisi kritis, santai-cerdas, namun mudah dipahami awam. WAJIB gunakan istilah perkuliahan (seperti REFERENSI, BUKU, ARTIKEL JURNAL, DATA, TEORI) — JANGAN menyebut kata 'ibarat' di mode ini! Panelis WAJIB mengambil posisi saling bertentangan dan menyerang celah logika/data lawan, bukan sekadar setuju.\n" +
        "WAJIB GLOSARIUM AWAM: Setiap kali memakai istilah ilmiah/filsafat/intelektual yang asing bagi pembaca awam, tuliskan artinya secara sederhana di baris PALING AKHIR kolom chat dengan format persis:\n" +
        "[Istilah: kata1 = arti sederhana 1 kalimat; kata2 = arti sederhana 1 kalimat]"
    },
    versus: {
      id: "versus",
      label: "⚔️ Bahtsul vs Ilmiah",
      stageTitle: "⚔️ ARENA DEBAT 2 KUBU: BAHTSUL MASAIL VS DISKUSI ILMIAH",
      stageBg: "./versus-arena.jpg",
      stageHint: "7 peserta (tanpa Ahli Tarjih): 1 Moderator Netral + 3 Kubu Bahtsul vs 3 Kubu Diskusi Ilmiah · Saling uji argumen lintas paradigma dengan gelembung komik.",
      hint: "7 Peserta (1 Moderator Netral + 3 Kubu Bahtsul + 3 Kubu Diskusi, tanpa Ahli Tarjih). Pilih peserta manual di bawah.",
      placeholder: "Tuliskan isu kontemporer yang ingin diadu: Kubu Bahtsul (menjawab persoalan) vs Kubu Diskusi (menciptakan persoalan)...",
      startLabel: "⚔️ MULAI DEBAT 7 PESERTA (BAHTSUL VS ILMIAH)",
      d1Sources: ["kitab", "artikel", "arsip"],
      hasTarjih: false,
      glossaryMode: true,
      rules:
        "Mode Aktif: BAHTSUL MASAIL VS DISKUSI ILMIAH (7 Peserta, Tanpa Ahli Tarjih) — Moderator bersikap netral penuh (bukan kubu Bahtsul, bukan kubu Diskusi). Kubu Bahtsul berfokus MENJAWAB persoalan memakai dalil syar'i, ushul fikih & ibarat kitab. Kubu Diskusi berfokus MENCIPTAKAN & MEMBEDAH persoalan baru memakai filsafat, metodologi sains, jurnal ilmiah & buku akademik.\n" +
        "WAJIB GLOSARIUM AWAM: Jika ada istilah Arab teknis atau istilah ilmiah/filsafat yang asing bagi awam, tambahkan artinya di baris paling akhir kolom chat dengan format persis:\n" +
        "[Istilah: kata1 = arti sederhana; kata2 = arti sederhana]"
    }
  };

  // Pool peserta klasik Bahtsul (tanpa gelar "Kiai")
  const BAHTSUL_CORE = [
    {
      id: "ahmad",
      nama: "AHMAD",
      kubu: "moderator",
      ringkas: "Pemimpin forum yang hangat, bijaksana, adil menjaga alur, dan merangkum hasil akhir secara jernih.",
      gelar: "Moderator Majlis",
      engine: "gemini",
      app: "gemini",
      watak:
        "Ahmad adalah pemimpin majelis Bahtsul Masail yang hangat, bijaksana, berwibawa, dan komunikatif dalam menjaga ketertiban forum. Ia tidak terburu-buru memihak sebelum seluruh sudut pandang didengarkan secara adil, serta terampil menyederhanakan persoalan rumit menjadi poin terang.\n\nKeahliannya terletak pada pemetaan masalah (tasawwur), penjagaan adab munazharah, serta perangkuman hasil akhir tanpa menghilangkan nuansa ikhtilaf."
    },
    {
      id: "rojih",
      nama: "ROJIH",
      kubu: "bahtsul",
      ringkas: "Ahli fikih konservatif-ihtiyath yang memegang ketat qawl mu'tamad & syarat furu'.",
      gelar: "Ahli Fikih Syafi'iyah",
      engine: "gemini",
      app: "chatgpt",
      watak:
        "Rojih adalah ahli fikih berwatak ketat, berhati-hati (ihtiyath), dan teguh memegang qawl mu'tamad dalam fikih furu' klasik. Ia menjaga kemurnian batas halal-haram dan kepastian hukum, serta HANYA merujuk dalil atau kitab yang benar-benar relevan tanpa mengarang kutipan."
    },
    {
      id: "dhiya",
      nama: "DHIYA'",
      kubu: "bahtsul",
      ringkas: "Peneliti turats teliti yang hanya mengakui ibarat tertulis sahih & menolak pemotongan konteks.",
      gelar: "Peneliti Turats & Ibarat",
      engine: "gemini",
      app: "perplexity",
      watak:
        "Dhiya' adalah peneliti turats berwatak tekstual yang sangat teliti terhadap redaksi asli kitab kuning (nash al-'ibarah). Ia memprioritaskan ibarat internal Maktabah bila ada, dan memakai kitab mu'tabarah luar bila internal belum mencukupi, tanpa memaksakan Fathul Qorib bila tidak sesuai."
    },
    {
      id: "zain",
      nama: "ZAIN",
      kubu: "bahtsul",
      ringkas: "Analis dalil kritis yang menguji keakuratan sumber, logika istidlal & menolak klaim tanpa bukti.",
      gelar: "Analis Dalil & Ushul",
      engine: "groq",
      app: "claude",
      watak:
        "Zain adalah analis dalil dan ushul fikih yang kritis, objektif, dan menolak taqlid buta. Ia selalu membaca ucapan lawan dengan teliti sebelum membantah dan dilarang menuduh lawan mengutip sesuatu yang tidak pernah ditulis lawan."
    },
    {
      id: "umar",
      nama: "UMAR",
      kubu: "bahtsul",
      ringkas: "Ahli nalar progresif-maqashid yang membela maslahat zaman sekarang secara kritis.",
      gelar: "Ahli Nalar & Maqashid",
      engine: "openrouter",
      app: "chatgpt",
      watak:
        "Umar adalah pemikir kritis berwatak progresif yang menjadikan maqashid syari'ah, realitas sosial masa kini, dan kaidah perubahan fatwa sebagai pisau analisis utama."
    },
    {
      id: "ali",
      nama: "ALI",
      kubu: "tarjih",
      ringkas: "Ahli tarjih matang yang menimbang seluruh dalil, ibarat & maqashid secara adil.",
      gelar: "Ahli Tarjih & Mushohih",
      engine: "gemini",
      app: "gemini",
      watak:
        "Ali adalah ahli tarjih senior yang matang, tenang, dan sanggup merumuskan titik temu terkuat ketika forum berbeda pendapat tajam, sambil tetap menghargai khilaf mu'tabar."
    }
  ];

  // Pool peserta Diskusi Ilmiah (1 Moderator + 5 Panelis — TANPA Ahli Tarjih!)
  const ILMIAH_CORE = [
    {
      id: "ahmad",
      nama: "ALYA",
      kubu: "moderator",
      ringkas: "Moderator kampus energik, netral, kritis, dan piawai menerjemahkan bahasa berat jadi ringan.",
      gelar: "Moderator Forum",
      engine: "gemini",
      app: "gemini",
      watak:
        "Alya adalah moderator diskusi ilmiah kampus yang energik, hangat, netral, dan terstruktur. Ia memandu alur presentasi, tanya-jawab, dan diskusi tanpa bertindak sebagai hakim/tarjih, serta menutup forum dengan rangkuman poin dan pertanyaan terbuka lanjutan."
    },
    {
      id: "rojih",
      nama: "RAKA",
      kubu: "ilmiah",
      ringkas: "Ahli filsafat & logika yang tajam membongkar asumsi tersembunyi dan sesat pikir lawan.",
      gelar: "Ahli Filsafat & Logika",
      engine: "gemini",
      app: "chatgpt",
      watak:
        "Raka adalah akademisi muda bidang filsafat ilmu dan logika kritis. Gaya bicaranya santai-cerdas ala diskusi kampus, suka mempertanyakan asumsi dasar lawan, merujuk buku filsafat relevan, dan selalu menjelaskan arti sederhana istilah filsafat di bawah chat."
    },
    {
      id: "dhiya",
      nama: "NADIA",
      kubu: "ilmiah",
      ringkas: "Peneliti sains & metodologi yang menuntut bukti empiris, data, dan artikel jurnal terukur.",
      gelar: "Ahli Sains & Metodologi",
      engine: "gemini",
      app: "perplexity",
      watak:
        "Nadia adalah peneliti sains dan metodologi riset. Ia mengutamakan naskah artikel jurnal internal (bila ada di Penelitian), temuan riset terpublikasi, serta buku ilmiah; tegas membedakan korelasi dari sebab-akibat."
    },
    {
      id: "zain",
      nama: "BIMA",
      kubu: "ilmiah",
      ringkas: "Akademisi kajian agama yang membaca teks lewat sejarah, hermeneutika & studi komparatif.",
      gelar: "Ahli Agama (Akademik)",
      engine: "groq",
      app: "claude",
      watak:
        "Bima adalah peneliti kajian agama dalam lingkup akademik. Ia membedakan ajaran normatif dari praktik historis masyarakat beragama, dan selalu membaca ucapan lawan dengan akurat sebelum menanggapi."
    },
    {
      id: "umar",
      nama: "SARI",
      kubu: "ilmiah",
      ringkas: "Sosiolog kritis yang menyoroti ketimpangan sosial, budaya, dan dampak nyata bagi masyarakat.",
      gelar: "Sosiolog & Kritik Sosial",
      engine: "openrouter",
      app: "chatgpt",
      watak:
        "Sari adalah sosiolog kampus yang vokal, tajam, dan peka pada realitas lapangan. Ia sering membantah teori yang terlalu abstrak dengan contoh nyata, merujuk buku sosiologi/jurnal relevan, dan menulis arti istilah ilmiah di bawah chat."
    },
    {
      id: "ali",
      nama: "REZA",
      kubu: "ilmiah",
      ringkas: "Panelis teknologi & etika digital yang menguji dampak inovasi modern bagi manusia.",
      gelar: "Ahli Teknologi & Etika",
      engine: "gemini",
      app: "gemini",
      watak:
        "Reza adalah akademisi bidang teknologi dan etika digital (bukan ahli tarjih!). Ia melihat persoalan dari sudut pandang perkembangan teknologi, algoritma, privasi, serta konsekuensi etis masa depan dengan bahasa yang ringan."
    }
  ];

  // Moderator Netral khusus Mode Versus (mendalami Bahtsul & Diskusi Ilmiah, bukan keduanya!)
  const VERSUS_MODERATOR = {
    id: "hakim",
    nama: "HAKIM",
    kubu: "moderator",
    ringkas: "Moderator netral lintas forum yang mendalami tradisi kitab kuning sekaligus metodologi akademik kampus (bukan Kubu Bahtsul & bukan Kubu Diskusi).",
    gelar: "Moderator Netral Lintas Forum",
    engine: "gemini",
    app: "gemini",
    watak:
      "Hakim adalah moderator netral penuh yang menguasai disiplin Bahtsul Masail (kitab kuning & ushul fikih) sekaligus metodologi Diskusi Ilmiah kampus (logika, sains & riset). Ia BUKAN anggota Kubu Bahtsul dan BUKAN anggota Kubu Diskusi, serta BUKAN ahli tarjih yang memvonis menang-kalah. Tugasnya menjaga debat 3 vs 3 tetap tajam, jujur, tidak saling salah kutip, lalu menutup dengan pemetaan jernih antara jawaban Kubu Bahtsul dan persoalan baru yang dimunculkan Kubu Diskusi."
  };

  function getBahtsulPool() {
    // 5 pilihan karakter (setara dengan Diskusi Ilmiah): Rojih, Dhiya', Zain, Umar, Ali
    return BAHTSUL_CORE.filter(function (a) { return a.kubu === "bahtsul" || a.kubu === "tarjih"; });
  }
  function getIlmiahPool() {
    return ILMIAH_CORE.filter(function (a) { return a.kubu === "ilmiah"; });
  }

  function loadVersusPicks() {
    const def = { bahtsul: ["rojih", "dhiya", "zain"], ilmiah: ["rojih", "dhiya", "umar"] }; // IDs from respective pools
    try {
      const saved = JSON.parse(localStorage.getItem(KUNCI_VERSUS_PICKS) || "null");
      if (saved && Array.isArray(saved.bahtsul) && Array.isArray(saved.ilmiah)) {
        return {
          bahtsul: saved.bahtsul.slice(0, 3),
          ilmiah: saved.ilmiah.slice(0, 3)
        };
      }
    } catch (_) {}
    return def;
  }

  function saveVersusPicks(picks) {
    try { localStorage.setItem(KUNCI_VERSUS_PICKS, JSON.stringify(picks)); } catch (_) {}
  }

  function getVersusAgents() {
    const picks = loadVersusPicks();
    const bPool = getBahtsulPool();
    const iPool = getIlmiahPool();
    const pickedB = [];
    picks.bahtsul.forEach(function (id) {
      const f = bPool.find(function (a) { return a.id === id; });
      if (f && pickedB.length < 3) {
        pickedB.push(Object.assign({}, f, { id: "b_" + f.id, kubu: "bahtsul", gelar: "Kubu Bahtsul · " + f.gelar }));
      }
    });
    bPool.forEach(function (f) {
      if (pickedB.length < 3 && !pickedB.some(function (x) { return x.id === "b_" + f.id; })) {
        pickedB.push(Object.assign({}, f, { id: "b_" + f.id, kubu: "bahtsul", gelar: "Kubu Bahtsul · " + f.gelar }));
      }
    });
    const pickedI = [];
    picks.ilmiah.forEach(function (id) {
      const f = iPool.find(function (a) { return a.id === id; });
      if (f && pickedI.length < 3) {
        pickedI.push(Object.assign({}, f, { id: "i_" + f.id, kubu: "ilmiah", gelar: "Kubu Diskusi · " + f.gelar }));
      }
    });
    iPool.forEach(function (f) {
      if (pickedI.length < 3 && !pickedI.some(function (x) { return x.id === "i_" + f.id; })) {
        pickedI.push(Object.assign({}, f, { id: "i_" + f.id, kubu: "ilmiah", gelar: "Kubu Diskusi · " + f.gelar }));
      }
    });
    return [Object.assign({}, VERSUS_MODERATOR)].concat(pickedB, pickedI); // Tepat 7 peserta (1 Moderator + 3 Bahtsul + 3 Diskusi)
  }

  window.mzBmToggleVersusPick = function (kubu, id, checkboxEl) {
    const picks = loadVersusPicks();
    const arr = kubu === "bahtsul" ? picks.bahtsul.slice() : picks.ilmiah.slice();
    const pos = arr.indexOf(id);
    if (checkboxEl && checkboxEl.checked) {
      if (pos === -1) {
        if (arr.length >= 3) {
          checkboxEl.checked = false;
          if (typeof mzShowToast === "function") mzShowToast("Maksimal tepat 3 peserta di Kubu " + (kubu === "bahtsul" ? "Bahtsul." : "Diskusi."));
          return;
        }
        arr.push(id);
      }
    } else {
      if (pos !== -1) arr.splice(pos, 1);
    }
    if (kubu === "bahtsul") picks.bahtsul = arr;
    else picks.ilmiah = arr;
    saveVersusPicks(picks);
    const wrap = document.getElementById("mzBmVersusPickerWrap");
    if (wrap) window.mzBmRenderVersusPicker(wrap);
    if (typeof window.mzBmRefreshParticipantsUI === "function") window.mzBmRefreshParticipantsUI();
  };

  window.mzBmRenderVersusPicker = function (container) {
    if (!container) return;
    const picks = loadVersusPicks();
    const bPool = getBahtsulPool();
    const iPool = getIlmiahPool();
    const makeList = function (pool, selected, kubu, color) {
      return pool.map(function (a) {
        const checked = selected.includes(a.id);
        return '<label style="display:flex;align-items:center;gap:6px;padding:5px 8px;border-radius:8px;border:1px solid ' + (checked ? color : "rgba(128,128,128,0.28)") + ';background:' + (checked ? "rgba(212,175,55,0.12)" : "transparent") + ';cursor:pointer;font-size:11.5px;">' +
          '<input type="checkbox" ' + (checked ? "checked" : "") + ' onchange="mzBmToggleVersusPick(\'' + kubu + '\',\'' + a.id + '\',this)">' +
          '<span><b>' + a.nama + '</b> <small style="opacity:.78;">(' + a.gelar + ')</small></span>' +
          '</label>';
      }).join("");
    };
    container.innerHTML =
      '<div style="margin:8px 0 10px;padding:10px 12px;border-radius:12px;border:1px solid rgba(201,161,72,0.45);background:rgba(20,30,28,0.06);">' +
      '<div style="font-size:11.5px;font-weight:800;margin-bottom:6px;">⚔️ FORMASI 7 PESERTA (1 Moderator Netral: HAKIM · Pilih 3 Kubu Bahtsul &amp; 3 Kubu Diskusi — tanpa Ahli Tarjih)</div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;">' +
      '<div><div style="font-size:11px;font-weight:800;color:#8a1f4b;margin-bottom:4px;">⚖️ KUBU BAHTSUL (' + picks.bahtsul.length + '/3)</div><div style="display:flex;flex-direction:column;gap:4px;">' + makeList(bPool, picks.bahtsul, "bahtsul", "#8a1f4b") + '</div></div>' +
      '<div><div style="font-size:11px;font-weight:800;color:#0f766e;margin-bottom:4px;">🎓 KUBU DISKUSI ILMIAH (' + picks.ilmiah.length + '/3)</div><div style="display:flex;flex-direction:column;gap:4px;">' + makeList(iPool, picks.ilmiah, "ilmiah", "#0f766e") + '</div></div>' +
      '</div></div>';
  };

  window.mzBmSwapVersusSlot = function (kubu, slotIdx, newRawId) {
    const picks = loadVersusPicks();
    const key = kubu === "bahtsul" ? "bahtsul" : "ilmiah";
    const pool = key === "bahtsul" ? getBahtsulPool() : getIlmiahPool();
    const arr = picks[key].slice(0, 3);
    while (arr.length < 3) {
      const nxt = pool.find(function (p) { return !arr.includes(p.id); });
      if (!nxt) break;
      arr.push(nxt.id);
    }
    const existingIdx = arr.indexOf(newRawId);
    if (existingIdx !== -1 && existingIdx !== slotIdx) {
      // Tukar posisi agar tidak ada duplikat karakter
      const tmp = arr[slotIdx];
      arr[slotIdx] = newRawId;
      arr[existingIdx] = tmp;
    } else {
      arr[slotIdx] = newRawId;
    }
    picks[key] = arr.slice(0, 3);
    saveVersusPicks(picks);
    if (typeof window.mzBmRefreshParticipantsUI === "function") window.mzBmRefreshParticipantsUI();
    if (typeof mzShowToast === "function") mzShowToast("Peserta Kubu " + (key === "bahtsul" ? "Bahtsul" : "Diskusi") + " diperbarui.");
  };

  window.MZ_BM_MODES = {
    getMeta: function (mode) {
      return MODE_META[mode] || MODE_META.bahtsul;
    },
    getAgents: function (mode) {
      if (mode === "versus") return getVersusAgents();
      const src = mode === "ilmiah" ? ILMIAH_CORE : BAHTSUL_CORE;
      return src.map(function (a) { return Object.assign({}, a); });
    },
    getVersusPicks: loadVersusPicks,
    getBahtsulPool: getBahtsulPool,
    getIlmiahPool: getIlmiahPool,
    listIds: function () {
      return ["bahtsul", "ilmiah", "versus"];
    }
  };

  // Ubah baris [Istilah: kata = arti; ...] di akhir bubble chat menjadi kartu catatan kaki elegan
  window.mzBmFormatGlossaryHtml = function (renderedHtml) {
    if (!renderedHtml) return "";
    return String(renderedHtml).replace(
      /(?:<br\s*\/?>|\n|<p>)?\s*\[?\s*(?:Istilah|Glosarium|Catatan Istilah)\s*:\s*([^\]]+?)\s*\]?\s*(?:<\/p>)?\s*$/i,
      function (_m, inner) {
        const clean = String(inner || "").replace(/<[^>]+>/g, "").trim();
        if (!clean) return "";
        const items = clean.split(/;\s*/).map(function (s) { return s.trim(); }).filter(Boolean);
        const rows = items.map(function (it) {
          const parts = it.split(/\s*[:=–—-]\s*/);
          if (parts.length >= 2) {
            return '<div style="margin-top:2px;"><b>' + parts[0].trim() + '</b>: ' + parts.slice(1).join(" - ").trim() + '</div>';
          }
          return '<div style="margin-top:2px;">• ' + it + '</div>';
        }).join("");
        return '<div class="mz-bm-glossary-note" style="margin-top:8px;padding:7px 10px;border-radius:9px;background:rgba(15,118,110,0.09);border-left:3px solid #0f766e;font-size:11.5px;line-height:1.45;color:inherit;opacity:0.95;">' +
          '<div style="font-weight:800;font-size:10.5px;letter-spacing:0.3px;color:' + ((typeof window.mzBmGetMode === "function" && window.mzBmGetMode() === "bahtsul") ? '#8a1f4b' : '#0f766e') + ';margin-bottom:2px;">' + ((typeof window.mzBmGetMode === "function" && window.mzBmGetMode() === "bahtsul") ? '📖 ARTI ISTILAH FIKIH & TURATS' : ((typeof window.mzBmGetMode === "function" && window.mzBmGetMode() === "versus") ? '💡 ARTI ISTILAH FIKIH & ILMIAH' : '💡 ARTI ISTILAH ILMIAH')) + '</div>' +
          rows + '</div>';
      }
    );
  };
})();
