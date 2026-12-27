/* =========================================================
   MODUL 01: MAKTABAH DIGITAL, BACA KITAB & PENCARIAN KATA
   (Ditempatkan khusus di modul/folder maktabah)
========================================================= */
(function initModulMaktabah() {
  let kitabTerpilih = null;
  let timerSimpanDokumenKitab = null;
  let timerDeteksiMatanKitab = null;

  window.paragrafAktifKitab = null;
  window.rentangSeleksiKitab = null;
  window.undoStackKitab = [];
  window.redoStackKitab = [];
  window.subSisipkanAktif = "";
  window.dokumenKitabBelumTersimpan = false;
  window.shapeTerpilihKitab = null;

  function daftarkanKitabBaruJikaPerlu(tampilkanNotif) {
    const input = document.getElementById("inputJudulKitabBaru");
    const judul = (input && input.value ? input.value : window.judulKitabBaruAktif || "").trim();
    if (!judul) {
      if (tampilkanNotif) alert("Tulis judul kitab terlebih dahulu.");
      return;
    }
    window.judulKitabBaruAktif = judul;
    const status = document.getElementById("statusSimpanKitab");
    if (status) status.textContent = "Judul kitab disimpan: " + judul;
  }

  window.MZAI_MODULES = window.MZAI_MODULES || {};
  window.MZAI_MODULES.maktabah = function(content) {
    content.innerHTML = `
      <div class="bahtsul-header">
        <h2>MAKTABAH DIGITAL</h2>
        <p>Perpustakaan Digital Kitab Turats</p>
        <div class="line"></div>
        <p>Pusat koleksi dan referensi keilmuan Islam.</p>
      </div>

      <h3 style="color:var(--gold);font-family:Cinzel,serif">
        KOLEKSI TURATS
      </h3>
      <div class="agent-grid">
        <div class="agent-card" data-kategori="Fikih" data-jenis="Turats"><strong>FIKIH</strong></div>
        <div class="agent-card" data-kategori="Hadis" data-jenis="Turats"><strong>HADIS</strong></div>
        <div class="agent-card" data-kategori="Tafsir" data-jenis="Turats"><strong>TAFSIR</strong></div>
        <div class="agent-card" data-kategori="Ushul Fiqh" data-jenis="Turats"><strong>USHUL FIQH</strong></div>
        <div class="agent-card" data-kategori="Aqidah" data-jenis="Turats"><strong>AQIDAH</strong></div>
        <div class="agent-card" data-kategori="Akhlaq" data-jenis="Turats"><strong>AKHLAQ</strong></div>
        <div class="agent-card" data-kategori="Qowaid Lughoh" data-jenis="Turats"><strong>QOWAID LUGHOH</strong></div>
        <div class="agent-card" data-kategori="Tarikh" data-jenis="Turats"><strong>TARIKH</strong></div>
      </div>

      <h3 style="color:var(--gold);font-family:Cinzel,serif;margin-top:22px;">
        KOLEKSI NON-TURATS
      </h3>
      <div class="agent-grid">
        <div class="agent-card" data-kategori="Umum" data-jenis="Non-Turats"><strong>UMUM</strong></div>
        <div class="agent-card" data-kategori="Islam" data-jenis="Non-Turats"><strong>ISLAM</strong></div>
      </div>

      <div class="agent-card" data-kategori="SEMUA" style="margin-top:15px;text-align:center">
        <strong>SEMUA KITAB</strong>
      </div>

      <div id="daftarKitab"></div>
    `;

    if (typeof window.pasangUkiranKayuKeKartuMenu === "function") {
      window.pasangUkiranKayuKeKartuMenu();
    }

    muatKatalogKitab();

    content.onclick = function(event) {
      const kartu = event.target.closest("[data-kategori]");
      if (!kartu) return;
      const kategori = kartu.dataset.kategori;
      const jenis = kartu.dataset.jenis || "";
      if (kategori === "SEMUA") {
        tampilkanKatalogKitab(window.dataKoleksiKitab || [], "SEMUA");
      } else {
        filterKategori(kategori, jenis);
      }
    };
  };

  function muatKatalogKitab() {
    const daftar = document.getElementById("daftarKitab");
    if (!daftar) return;
    daftar.innerHTML = "<p style='color:var(--gold);margin-top:20px;'>Memuat koleksi kitab...</p>";
    google.script.run
      .withSuccessHandler(function(kitab) {
        window.dataKoleksiKitab = kitab || [];
        daftar.innerHTML = `
          <p style="color:var(--gold);margin-top:25px">
            Silakan pilih kategori kitab di atas.
          </p>
        `;
      })
      .withFailureHandler(function(error) {
        daftar.innerHTML = "<p>Gagal memuat koleksi: " + escapeHTML(error.message) + "</p>";
      })
      .getKoleksiKitab();
  }

  function filterKategori(kategori, jenis) {
    const semua = window.dataKoleksiKitab || [];
    function normalisasi(teks) {
      return String(teks || "")
        .trim()
        .toLowerCase()
        .replace(/fiqih/g, "fikih");
    }
    const hasil = semua.filter(function(kitab) {
      return (
        normalisasi(kitab.KATEGORI) === normalisasi(kategori) &&
        normalisasi(kitab.JENIS_KOLEKSI) === normalisasi(jenis)
      );
    });
    tampilkanKatalogKitab(hasil, kategori);
  }

  function tampilkanKatalogKitab(data, kategori) {
    const daftar = document.getElementById("daftarKitab");
    if (!daftar) return;
    if (!data || !data.length) {
      daftar.innerHTML = `
        <p style="color:var(--gold);margin-top:25px">
          Belum ada kitab dalam kategori ${escapeHTML(kategori || "ini")}.
        </p>`;
      return;
    }
    daftar.innerHTML = `
      <h3 style="color:var(--gold);margin-top:25px">
        DAFTAR KITAB ${escapeHTML(kategori || "")}
      </h3>
      <div class="agent-grid">
        ${data.map(function(kitab, index) {
          return `
            <div class="agent-card" style="cursor:pointer" data-pilih-kitab="${index}">
              <strong>${escapeHTML(kitab.JUDUL_KITAB || "Tanpa Judul")}</strong>
              <p>Pengarang: ${escapeHTML(kitab.PENGARANG || "-")}</p>
              <p>Penerbit: ${escapeHTML(kitab.PENERBIT || "-")}</p>
              <p>Jumlah jilid: ${escapeHTML(kitab.JUMLAH_JILID || 0)}</p>
              <p style="color:var(--gold);margin-top:10px">
                Buka kitab →
              </p>
            </div>
          `;
        }).join("")}
      </div>
    `;
    if (typeof window.pasangUkiranKayuKeKartuMenu === "function") {
      window.pasangUkiranKayuKeKartuMenu();
    }
    window.koleksiSedangDitampilkan = data;
    daftar.onclick = function(event) {
      const kartu = event.target.closest("[data-pilih-kitab]");
      if (!kartu) return;
      const index = Number(kartu.dataset.pilihKitab);
      pilihKitab(index);
    };
  }

  function pilihKitab(index) {
    const data = window.koleksiSedangDitampilkan || [];
    kitabTerpilih = data[index];
    if (!kitabTerpilih) return;
    const daftar = document.getElementById("daftarKitab");
    if (!daftar) return;

    daftar.innerHTML = `
      <button type="button" class="back-button mzai-kembali-pencarian" onclick="kembaliKeDaftarKitab()">
        ← Kembali ke Daftar Kitab
      </button>
      <div class="agent-card" style="margin-top:20px">
        <h2>${escapeHTML(kitabTerpilih.JUDUL_KITAB)}</h2>
        <p>Pengarang: ${escapeHTML(kitabTerpilih.PENGARANG || "-")}</p>
        <p>Penerbit: ${escapeHTML(kitabTerpilih.PENERBIT || "-")}</p>
        <p>Tahun: ${escapeHTML(kitabTerpilih.TAHUN_TERBIT || "-")}</p>
        <p>Bahasa: ${escapeHTML(kitabTerpilih.BAHASA || "-")}</p>
        <p>Jumlah jilid: ${escapeHTML(kitabTerpilih.JUMLAH_JILID || 0)}</p>
        <h3 style="color:var(--gold);margin-top:25px">PILIH FITUR KITAB</h3>
        <div class="agent-grid" style="grid-template-columns: repeat(3, minmax(0, 1fr));">
          <div class="agent-card" style="cursor:pointer" onclick="bukaFiturKitab('baca')">
            <strong>📖 BACA KITAB</strong>
            <p>Membaca teks lengkap kitab.</p>
          </div>
          <div class="agent-card" style="cursor:pointer" onclick="bukaFiturKitab('cari')">
            <strong>🔎 PENCARIAN KATA</strong>
            <p>Mencari kata dan ibarat dalam kitab.</p>
          </div>
          <div class="agent-card" style="cursor:pointer" onclick="bukaFiturKitab('tambah')">
            <strong>✍️ TAMBAH KITAB</strong>
            <p>Menulis kitab baru dari awal dengan editor halaman.</p>
          </div>
        </div>
      </div>
    `;
    if (typeof window.pasangUkiranKayuKeKartuMenu === "function") {
      window.pasangUkiranKayuKeKartuMenu();
    }
  }

  function kembaliKeDaftarKitab() {
    tampilkanKatalogKitab(
      window.koleksiSedangDitampilkan || [],
      kitabTerpilih ? kitabTerpilih.KATEGORI : ""
    );
  }

  function pilihKitabKembali() {
    if (!kitabTerpilih) return;
    const koleksi = window.koleksiSedangDitampilkan || [];
    const index = koleksi.findIndex(function(item) {
      return String(item.ID_KITAB) === String(kitabTerpilih.ID_KITAB);
    });
    if (index !== -1) {
      pilihKitab(index);
    }
  }

  function bukaFiturKitab(jenis) {
    const daftar = document.getElementById("daftarKitab");
    if (!daftar || !kitabTerpilih) return;
    const judul = escapeHTML(kitabTerpilih.JUDUL_KITAB);

    if (jenis === "baca") {
      document.body.style.overflow = "hidden";
      const lama = document.getElementById("ruangBacaKitabFullscreen");
      if (lama) lama.remove();

      const overlay = document.createElement("div");
      overlay.id = "ruangBacaKitabFullscreen";
      overlay.innerHTML = `
        <style>
          #ruangBacaKitabFullscreen { position: fixed; inset: 0; z-index: 99999; display: flex; flex-direction: column; width: 100vw; height: 100dvh; background: radial-gradient(circle at 50% 20%, #0e3d2f 0%, #041c15 100%); color: #f5e8c8; overflow: hidden; box-sizing: border-box; }
          .mz-reader-topbar { flex-shrink: 0; display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 14px; background: linear-gradient(180deg, rgba(2, 20, 15, 0.98), rgba(6, 36, 27, 0.96)); border-bottom: 1px solid rgba(228, 199, 134, 0.38); box-shadow: 0 4px 16px rgba(0, 0, 0, 0.45); }
          .mz-reader-back-btn { display: inline-flex; align-items: center; gap: 6px; height: 40px; padding: 0 14px; border-radius: 11px; border: 1px solid rgba(228, 199, 134, 0.55); background: linear-gradient(145deg, #165944, #082e22); color: #f6e6be; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 12px; font-weight: 700; cursor: pointer; white-space: nowrap; box-shadow: 0 3px 0 #02130e; }
          .mz-reader-title-wrap { flex: 1; min-width: 0; text-align: center; }
          .mz-reader-title-wrap strong { display: block; font-family: 'Cinzel', serif; font-size: 13px; font-weight: 700; color: #e4c786; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
          .mz-reader-ai-toggle { display: inline-flex; align-items: center; gap: 5px; height: 40px; padding: 0 12px; border-radius: 11px; border: 1px solid #f5dfa5; background: linear-gradient(135deg, #f3dc9f, #c49b52); color: #0b261d; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 11px; font-weight: 700; cursor: pointer; white-space: nowrap; box-shadow: 0 3px 0 #59411a; }
          .mz-reader-stage { flex: 1; min-height: 0; overflow-y: auto; overflow-x: hidden; -webkit-overflow-scrolling: touch; padding: 12px; display: flex; flex-direction: column; align-items: center; }
          #halamanKitab { width: 100%; max-width: 920px; margin: 0 auto; }
          #drawerAnalisisReader { display: none; width: 100%; max-width: 920px; margin-top: 12px; padding: 14px; border-radius: 14px; border: 1px solid rgba(228, 199, 134, 0.45); background: rgba(4, 28, 21, 0.96); box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5); }
          .mz-reader-bottomdock { flex-shrink: 0; max-height: 52vh; overflow-y: auto; padding: 8px 12px 12px; background: linear-gradient(0deg, rgba(2, 18, 13, 0.99), rgba(5, 32, 24, 0.96)); border-top: 1px solid rgba(228, 199, 134, 0.38); box-shadow: 0 -6px 20px rgba(0, 0, 0, 0.45); }
          .mz-reader-bottomdock #navigasiHalaman { max-width: 920px; margin: 0 auto !important; }
        </style>
        <div class="mz-reader-topbar">
          <button type="button" class="mz-reader-back-btn" onclick="tutupRuangBacaKitab()">← Kembali</button>
          <div class="mz-reader-title-wrap"><strong>${judul}</strong></div>
          <button type="button" class="mz-reader-ai-toggle" onclick="toggleDrawerAnalisisReader()">✦ Analisis AI</button>
        </div>
        <div class="mz-reader-stage" id="stageBacaKitab">
          <div id="halamanKitab"><p style="text-align:center;color:#e4c786;padding:40px 0;">Memuat halaman kitab...</p></div>
          <div id="drawerAnalisisReader">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong style="color:#e4c786;font-family:'Cinzel',serif;font-size:12px;">✦ ANALISIS BAHASA ARAB &amp; IBARAH</strong>
              <button type="button" onclick="toggleDrawerAnalisisReader()" style="background:none;border:1px solid rgba(228,199,134,0.4);color:#e4c786;border-radius:6px;padding:3px 9px;cursor:pointer;">✕</button>
            </div>
            <p style="font-size:11px;color:#cbd6cc;margin:0 0 8px;">Blok kalimat Arab di dalam kitab terlebih dahulu, lalu pilih jenis analisis:</p>
            <div id="alatAnalisisKitab">${tombolAnalisis()}</div>
            <div id="hasilAnalisisKitab"></div>
          </div>
        </div>
        <div class="mz-reader-bottomdock"><div id="navigasiHalaman"></div></div>
      `;
      document.body.appendChild(overlay);

      window.idKitabHalamanAktif = String(kitabTerpilih.ID_KITAB);
      google.script.run
        .withSuccessHandler(function(halaman) {
          window.daftarHalamanAktif = halaman || [];
          window.indexHalamanAktif = 0;
          if (!halaman || !halaman.length) {
            const hk = document.getElementById("halamanKitab");
            if (hk) hk.innerHTML = "<p style='text-align:center;color:#e4c786;padding:40px;'>Belum ada data halaman untuk kitab ini.</p>";
            return;
          }
          renderHalamanKitab();
        })
        .withFailureHandler(function(error) {
          const hk = document.getElementById("halamanKitab");
          if (hk) hk.textContent = "Gagal memuat halaman: " + error.message;
        })
        .getDaftarHalamanKitab(window.idKitabHalamanAktif);
      return;
    }

    if (jenis === "tambah") {
      document.body.style.overflow = "hidden";
      const lama = document.getElementById("ruangBacaKitabFullscreen");
      if (lama) lama.remove();

      window.modeTambahKitabBaru = true;
      window.idKitabBaruTersimpan = "";
      window.idKitabHalamanAktif = "KITAB_BARU_DRAFT";
      window.idKitabAktif = "KITAB_BARU_DRAFT";
      window.daftarHalamanAktif = [1];
      window.indexHalamanAktif = 0;
      window.nomorHalamanAktif = 1;

      const htmlAwalKosong = `<p class="mz-paragraf-kitab" dir="rtl" style="direction:rtl;text-align:justify;line-height:2.2;margin-bottom:10px;"><br></p>`;
      window.cacheHalamanKitab = window.cacheHalamanKitab || Object.create(null);
      window.cacheHalamanKitab["KITAB_BARU_DRAFT|1"] = htmlAwalKosong;

      const overlay = document.createElement("div");
      overlay.id = "ruangBacaKitabFullscreen";
      overlay.innerHTML = `
        <style>
          #ruangBacaKitabFullscreen { position: fixed; inset: 0; z-index: 99999; display: flex; flex-direction: column; width: 100vw; height: 100dvh; background: radial-gradient(circle at 50% 20%, #0e3d2f 0%, #041c15 100%); color: #f5e8c8; overflow: hidden; box-sizing: border-box; }
          .mz-reader-topbar { flex-shrink: 0; display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 14px; background: linear-gradient(180deg, rgba(2, 20, 15, 0.98), rgba(6, 36, 27, 0.96)); border-bottom: 1px solid rgba(228, 199, 134, 0.38); box-shadow: 0 4px 16px rgba(0, 0, 0, 0.45); }
          .mz-reader-back-btn { display: inline-flex; align-items: center; gap: 6px; height: 40px; padding: 0 14px; border-radius: 11px; border: 1px solid rgba(228, 199, 134, 0.55); background: linear-gradient(145deg, #165944, #082e22); color: #f6e6be; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 12px; font-weight: 700; cursor: pointer; white-space: nowrap; box-shadow: 0 3px 0 #02130e; }
          .mz-reader-title-wrap { flex: 1; min-width: 0; display: flex; align-items: center; justify-content: center; gap: 8px; }
          .mz-input-judul-kitab-baru { width: 100%; max-width: 360px; height: 38px; padding: 0 12px; border-radius: 10px; border: 1px solid rgba(228, 199, 134, 0.55); background: rgba(2, 20, 15, 0.85); color: #fff3d1; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13px; font-weight: 600; outline: none; }
          .mz-input-judul-kitab-baru::placeholder { color: rgba(228, 199, 134, 0.6); }
          .mz-reader-ai-toggle { display: inline-flex; align-items: center; gap: 5px; height: 40px; padding: 0 12px; border-radius: 11px; border: 1px solid #f5dfa5; background: linear-gradient(135deg, #f3dc9f, #c49b52); color: #0b261d; font-family: 'Plus Jakarta Sans', sans-serif; font-size: 11px; font-weight: 700; cursor: pointer; white-space: nowrap; box-shadow: 0 3px 0 #59411a; }
          .mz-reader-stage { flex: 1; min-height: 0; overflow-y: auto; overflow-x: hidden; -webkit-overflow-scrolling: touch; padding: 12px; display: flex; flex-direction: column; align-items: center; }
          #halamanKitab { width: 100%; max-width: 920px; margin: 0 auto; }
          #drawerAnalisisReader { display: none; width: 100%; max-width: 920px; margin-top: 12px; padding: 14px; border-radius: 14px; border: 1px solid rgba(228, 199, 134, 0.45); background: rgba(4, 28, 21, 0.96); box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5); }
          .mz-reader-bottomdock { flex-shrink: 0; max-height: 52vh; overflow-y: auto; padding: 8px 12px 12px; background: linear-gradient(0deg, rgba(2, 18, 13, 0.99), rgba(5, 32, 24, 0.96)); border-top: 1px solid rgba(228, 199, 134, 0.38); box-shadow: 0 -6px 20px rgba(0, 0, 0, 0.45); }
          .mz-reader-bottomdock #navigasiHalaman { max-width: 920px; margin: 0 auto !important; }
        </style>
        <div class="mz-reader-topbar">
          <button type="button" class="mz-reader-back-btn" onclick="tutupRuangBacaKitab()">← Kembali</button>
          <div class="mz-reader-title-wrap">
            <input type="text" id="inputJudulKitabBaru" class="mz-input-judul-kitab-baru" placeholder="Tulis judul kitab baru di sini..." oninput="window.judulKitabBaruAktif = this.value.trim()">
          </div>
          <button type="button" class="mz-reader-ai-toggle" onclick="daftarkanKitabBaruJikaPerlu(true)">✦ Simpan Judul</button>
        </div>
        <div class="mz-reader-stage" id="stageBacaKitab">
          <div id="halamanKitab"></div>
          <div id="drawerAnalisisReader">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong style="color:#e4c786;font-family:'Cinzel',serif;font-size:12px;">✦ ANALISIS BAHASA ARAB &amp; IBARAH</strong>
              <button type="button" onclick="toggleDrawerAnalisisReader()" style="background:none;border:1px solid rgba(228,199,134,0.4);color:#e4c786;border-radius:6px;padding:3px 9px;cursor:pointer;">✕</button>
            </div>
            <div id="alatAnalisisKitab">${tombolAnalisis()}</div>
            <div id="hasilAnalisisKitab"></div>
          </div>
        </div>
        <div class="mz-reader-bottomdock"><div id="navigasiHalaman"></div></div>
      `;
      document.body.appendChild(overlay);
      renderHalamanKitab();
      if (!window.modeEditorKitabAktif) aktifkanEditorKitab();
      const isiAwal = document.getElementById("isiHalamanArab");
      if (isiAwal) isiAwal.focus();
      return;
    }

    if (jenis === "cari") {
      daftar.innerHTML = `
        <button type="button" class="back-button mzai-kembali-pencarian" onclick="pilihKitabKembali()">← Kembali ke Pilihan Fitur</button>
        <div class="agent-card" style="margin-top:20px">
          <h2>PENCARIAN KATA</h2>
          <h3>${judul}</h3>
          <p>Cari kata atau frasa Arab dalam seluruh teks kitab.</p>
          <input id="kataDicari" type="text" dir="rtl" placeholder="اكتب الكلمة أو العبارة هنا" style="width:100%;padding:14px;font-size:22px;border-radius:10px;border:1px solid rgba(228,199,134,.4);background:rgba(0,0,0,.3);color:white;">
          <button class="start-button" onclick="cariKataKitab()">CARI DALAM KITAB</button>
          <div id="statusPencarianKitab" style="margin-top:12px;color:var(--gold);"></div>
          <div id="hasilPencarianKitab"></div>
        </div>
      `;
      if (typeof window.pasangUkiranKayuKeKartuMenu === "function") {
        window.pasangUkiranKayuKeKartuMenu();
      }
      const idAktif = String(kitabTerpilih.ID_KITAB);
      if (!window.teksKitabAktif || window.idKitabTeksAktif !== idAktif) {
        const status = document.getElementById("statusPencarianKitab");
        status.textContent = "Memuat teks kitab...";
        google.script.run
          .withSuccessHandler(function(result) {
            window.teksKitabAktif = result.teks;
            window.idKitabTeksAktif = idAktif;
            const pesan = document.getElementById("statusPencarianKitab");
            if (pesan) pesan.textContent = "Teks kitab berhasil dimuat. Silakan mencari.";
          })
          .withFailureHandler(function(error) {
            const pesan = document.getElementById("statusPencarianKitab");
            if (pesan) pesan.textContent = "Gagal memuat teks: " + error.message;
          })
          .getTeksKitab(kitabTerpilih.ID_KITAB, 1);
      }
    }
  }

  function tutupRuangBacaKitab() {
    clearTimeout(timerDeteksiMatanKitab);
    if (window.dokumenKitabBelumTersimpan || window.modeEditorKitabAktif) {
      simpanDokumenKitabSekarang(false);
    }
    const sedangTambahBaru = Boolean(window.modeTambahKitabBaru);
    const idBaru = String(window.idKitabBaruTersimpan || "").trim();
    const judulBaru = String(
      (document.getElementById("inputJudulKitabBaru") && document.getElementById("inputJudulKitabBaru").value) ||
      window.judulKitabBaruAktif || ""
    ).trim();

    window.modeTambahKitabBaru = false;
    window.idKitabBaruTersimpan = "";
    window.judulKitabBaruAktif = "";
    document.body.style.overflow = "";
    const overlay = document.getElementById("ruangBacaKitabFullscreen");
    if (overlay) overlay.remove();

    if (sedangTambahBaru && idBaru) {
      const itemBaru = { ID_KITAB: idBaru, JUDUL_KITAB: judulBaru || idBaru };
      if (Array.isArray(window.daftarKitabData)) {
        if (!window.daftarKitabData.some(function(k) { return String(k.ID_KITAB) === idBaru; })) {
          window.daftarKitabData.unshift(itemBaru);
        }
      }
      if (typeof window.muatDaftarKitab === "function") {
        window.muatDaftarKitab();
        return;
      }
    }
    pilihKitabKembali();
  }

  function toggleDrawerAnalisisReader() {
    const drawer = document.getElementById("drawerAnalisisReader");
    if (!drawer) return;
    const sedangTerbuka = drawer.style.display === "block";
    drawer.style.display = sedangTerbuka ? "none" : "block";
    if (!sedangTerbuka) drawer.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function normalisasiArab(teks) {
    return String(teks || "").normalize("NFD").replace(/[\u064B-\u065F\u0670\u0640]/g, "").normalize("NFC");
  }

  function cariKataKitab() {
    const input = document.getElementById("kataDicari");
    const hasil = document.getElementById("hasilPencarianKitab");
    const status = document.getElementById("statusPencarianKitab");
    if (!input || !hasil) return;
    const kata = input.value.trim();
    if (!kata) { hasil.textContent = "Masukkan kata atau frasa Arab terlebih dahulu."; return; }
    const teks = window.teksKitabAktif;
    if (!teks) { hasil.textContent = "Teks kitab belum berhasil dimuat."; return; }

    const teksAsli = Array.from(teks);
    const kataNormal = normalisasiArab(kata);
    if (!kataNormal) return;
    const karakterNormal = [];
    const petaPosisi = [];
    teksAsli.forEach(function(karakter, index) {
      Array.from(normalisasiArab(karakter)).forEach(function(huruf) {
        karakterNormal.push(huruf);
        petaPosisi.push(index);
      });
    });
    const sumber = karakterNormal.join("");
    const pencarian = Array.from(kataNormal);
    const hasilTemuan = [];
    let posisi = 0;
    while (posisi <= sumber.length - pencarian.length) {
      const ditemukan = sumber.indexOf(kataNormal, posisi);
      if (ditemukan === -1) break;
      hasilTemuan.push({ awal: petaPosisi[ditemukan], akhir: petaPosisi[ditemukan + pencarian.length - 1] + 1 });
      posisi = ditemukan + Math.max(1, pencarian.length);
    }
    if (!hasilTemuan.length) {
      hasil.innerHTML = `<div class="discussion-status">Kata "<span dir="rtl">${escapeHTML(kata)}</span>" tidak ditemukan dalam teks kitab.</div>`;
      return;
    }
    const cuplikan = hasilTemuan.map(function(item, index) {
      const awal = Math.max(0, item.awal - 100);
      const akhir = Math.min(teksAsli.length, item.akhir + 100);
      return `
        <div class="agent-card" style="margin-top:15px">
          <strong style="color:var(--gold)">HASIL ${index + 1}</strong>
          <div dir="rtl" style="text-align:justify;line-height:2.3;font-size:21px;padding:12px;user-select:text;">
            ${escapeHTML(teksAsli.slice(awal, item.awal).join(""))}<mark style="background:#d8b65c;color:#17251d;padding:2px 5px">${escapeHTML(teksAsli.slice(item.awal, item.akhir).join(""))}</mark>${escapeHTML(teksAsli.slice(item.akhir, akhir).join(""))}
          </div>
          <button class="start-button" onclick="pilihHasilPencarian(${index})">ANALISIS KATA INI</button>
        </div>
      `;
    }).join("");
    window.hasilCariKitab = hasilTemuan;
    if (status) status.textContent = "";
    hasil.innerHTML = `<div class="discussion-status" style="margin-top:20px"><h3>HASIL PENCARIAN</h3><p>Kata: <strong dir="rtl">${escapeHTML(kata)}</strong></p><p>Ditemukan ${hasilTemuan.length} kemunculan dalam teks kitab.</p></div>${cuplikan}`;
    if (typeof window.pasangUkiranKayuKeKartuMenu === "function") window.pasangUkiranKayuKeKartuMenu();
  }

  function pilihHasilPencarian(index) {
    const item = (window.hasilCariKitab || [])[index];
    if (!item) return;
    const kata = Array.from(window.teksKitabAktif || "").slice(item.awal, item.akhir).join("");
    window.kataAnalisisAktif = kata;
    const hasilAnalisis = document.getElementById("hasilPencarianKitab");
    if (hasilAnalisis) {
      hasilAnalisis.innerHTML += `<div class="discussion-status" style="margin-top:15px"><h3>ANALISIS KATA</h3><p dir="rtl" style="font-size:25px">${escapeHTML(kata)}</p>${tombolAnalisis()}<div id="hasilAnalisisKitab"></div></div>`;
    }
  }

  function pindahHalamanKitab(arah) {
    clearTimeout(timerDeteksiMatanKitab);
    if (window.dokumenKitabBelumTersimpan || window.modeEditorKitabAktif) simpanDokumenKitabSekarang(false);
    const daftar = window.daftarHalamanAktif || [];
    const tujuan = (Number(window.indexHalamanAktif) || 0) + Number(arah);
    if (tujuan < 0 || tujuan >= daftar.length) return;
    window.indexHalamanAktif = tujuan;
    renderHalamanKitab();
  }

  function tambahHalamanBaruKitab() {
    const idKitab = window.idKitabAktif || window.idKitabHalamanAktif;
    if (!idKitab) { alert("Data kitab aktif tidak ditemukan."); return; }
    clearTimeout(timerDeteksiMatanKitab);
    if (window.dokumenKitabBelumTersimpan || window.modeEditorKitabAktif) simpanDokumenKitabSekarang(false);
    const daftar = Array.isArray(window.daftarHalamanAktif) ? window.daftarHalamanAktif.slice() : [];
    const nomorBaru = daftar.reduce(function(m, i) { const n = parseInt(i, 10); return !isNaN(n) && n > m ? n : m; }, daftar.length) + 1;
    daftar.push(nomorBaru);
    window.daftarHalamanAktif = daftar;
    window.indexHalamanAktif = daftar.length - 1;
    const htmlKosongBaru = `<p class="mz-paragraf-kitab" dir="rtl" style="direction:rtl;text-align:justify;line-height:2.2;margin-bottom:10px;"><br></p>`;
    window.cacheHalamanKitab = window.cacheHalamanKitab || Object.create(null);
    window.cacheHalamanKitab[String(idKitab) + "|" + String(nomorBaru)] = htmlKosongBaru;
    renderHalamanKitab(false);
  }

  function aktifkanEditorKitab() {
    const isi = document.getElementById("isiHalamanArab");
    const tombol = document.getElementById("tombolEditorKitab");
    if (!isi || !tombol) return;
    window.modeEditorKitabAktif = !window.modeEditorKitabAktif;
    isi.contentEditable = window.modeEditorKitabAktif ? "true" : "false";
    tombol.textContent = window.modeEditorKitabAktif ? "✓ Selesai Mengedit" : "✎ Aktifkan Editor";
  }

  function simpanDokumenKitabSekarang(tampilkanNotif) {
    clearTimeout(timerSimpanDokumenKitab);
    const isi = document.getElementById("isiHalamanArab");
    const idKitab = window.idKitabAktif || window.idKitabHalamanAktif;
    const nomorHalaman = window.nomorHalamanAktif || (window.daftarHalamanAktif && window.daftarHalamanAktif[window.indexHalamanAktif]);
    if (!isi || !idKitab || !nomorHalaman) return;
    const status = document.getElementById("statusSimpanKitab");
    if (status) status.textContent = "Menyimpan perubahan halaman...";
    window.dokumenKitabBelumTersimpan = false;
    google.script.run
      .withSuccessHandler(function() { if (status) status.textContent = "Perubahan tersimpan."; })
      .withFailureHandler(function(err) { if (tampilkanNotif) alert("Gagal menyimpan: " + err.message); })
      .simpanDokumenEditingKitab({ idKitab: idKitab, nomorHalaman: nomorHalaman, konten: isi.innerHTML });
  }

  function pulihkanNaskahAsliKitab() {
    if (!confirm("Kembalikan halaman ini ke naskah asli?")) return;
    renderHalamanKitab(true);
  }

  function renderHalamanKitab(paksaNaskahAsli) {
    const daftar = window.daftarHalamanAktif || [];
    const index = window.indexHalamanAktif || 0;
    if (!daftar.length || !daftar[index]) return;
    const nomor = daftar[index];
    const idKitab = window.idKitabHalamanAktif;
    window.idKitabAktif = idKitab;
    window.nomorHalamanAktif = nomor;
    const area = document.getElementById("halamanKitab");
    const navigasi = document.getElementById("navigasiHalaman");
    if (!area || !navigasi) return;

    area.innerHTML = `<div style="background:#fbf6ea;color:#262118;border-radius:12px;padding:24px;"><div id="isiHalamanArab" dir="rtl" style="text-align:justify;line-height:2.1;font-size:23px;font-family:'Amiri',serif;">Memuat teks...</div><div id="statusSimpanKitab" style="font-size:11px;color:#8a6b3e;margin-top:16px;">Siap dibaca</div></div>`;
    navigasi.innerHTML = `<div style="display:flex;gap:8px;justify-content:center;"><button class="mz-btn-nav-page" ${index === 0 ? "disabled" : ""} onclick="pindahHalamanKitab(-1)">← Sebelumnya</button><span style="color:#e4c786;padding:10px;">HAL. ${nomor}</span><button class="mz-btn-nav-page" ${index === daftar.length - 1 ? "disabled" : ""} onclick="pindahHalamanKitab(1)">Berikutnya →</button><button class="mz-btn-3d-gold" id="tombolEditorKitab" style="width:auto;padding:0 14px;" onclick="aktifkanEditorKitab()">✎ Aktifkan Editor</button><button class="mz-btn-3d-emerald" style="width:auto;padding:0 14px;" onclick="tambahHalamanBaruKitab()">+ Halaman</button></div>`;

    const kunci = String(idKitab) + "|" + String(nomor);
    if (!paksaNaskahAsli && window.cacheHalamanKitab && window.cacheHalamanKitab[kunci]) {
      const isi = document.getElementById("isiHalamanArab");
      if (isi) isi.innerHTML = window.cacheHalamanKitab[kunci];
      return;
    }
    google.script.run
      .withSuccessHandler(function(paket) {
        const isi = document.getElementById("isiHalamanArab");
        if (isi) isi.innerHTML = (paket && paket.kontenEdit) ? paket.kontenEdit : "<p dir='rtl'>Halaman ini belum memiliki teks.</p>";
      })
      .withFailureHandler(function(err) {
        const isi = document.getElementById("isiHalamanArab");
        if (isi) isi.textContent = "Gagal memuat kitab: " + err.message;
      })
      .getPaketHalamanKitab(idKitab, nomor);
  }

  window.kembaliKeDaftarKitab = kembaliKeDaftarKitab;
  window.pilihKitabKembali = pilihKitabKembali;
  window.bukaFiturKitab = bukaFiturKitab;
  window.tutupRuangBacaKitab = tutupRuangBacaKitab;
  window.toggleDrawerAnalisisReader = toggleDrawerAnalisisReader;
  window.cariKataKitab = cariKataKitab;
  window.pilihHasilPencarian = pilihHasilPencarian;
  window.pindahHalamanKitab = pindahHalamanKitab;
  window.tambahHalamanBaruKitab = tambahHalamanBaruKitab;
  window.aktifkanEditorKitab = aktifkanEditorKitab;
  window.simpanDokumenKitabSekarang = simpanDokumenKitabSekarang;
  window.pulihkanNaskahAsliKitab = pulihkanNaskahAsliKitab;
  window.daftarkanKitabBaruJikaPerlu = daftarkanKitabBaruJikaPerlu;
})();
