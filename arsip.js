/* =========================================================
   MODUL 05: ARSIP MUSYAWARAH & DOKUMENTASI KAJIAN
========================================================= */
window.MZAI_MODULES = window.MZAI_MODULES || {};
window.MZAI_MODULES.arsip = function(content) {
  content.innerHTML = `
    <div class="bahtsul-header">
      <h2>ARSIP MUSYAWARAH</h2>
      <p>Pusat Dokumentasi Kajian Ilmiah</p>
      <div class="line"></div>
      <p>Dokumentasi musyawarah dan diskusi lintas disiplin ilmu.</p>
    </div>
    <div class="question-box">
      <label for="cariArsip">PENCARIAN SELURUH ARSIP</label>
      <input
        id="cariArsip"
        type="text"
        placeholder="Cari judul, pembahasan, atau istilah Arab..."
        style="width:100%;padding:14px"
        onkeydown="if(event.key==='Enter') jalankanCariArsip()">
      <button class="start-button" onclick="jalankanCariArsip()">
        CARI ARSIP
      </button>
    </div>
    <h3 style="color:var(--gold);font-family:Cinzel,serif">
      KATEGORI ARSIP
    </h3>
    <div class="agent-grid">
      <div class="agent-card" onclick="pilihKategoriArsip('Musyawarah Riil')">
        <strong>MUSYAWARAH RIIL</strong>
        <p>Dokumentasi musyawarah nyata.</p>
      </div>
      <div class="agent-card" onclick="pilihKategoriArsip('Musyawarah Antar AI')">
        <strong>MUSYAWARAH ANTAR AI</strong>
        <p>Diskusi dan perdebatan antaragen AI.</p>
      </div>
      <div class="agent-card" onclick="pilihKategoriArsip('Diskusi Keilmuan')">
        <strong>DISKUSI KEILMUAN</strong>
        <p>Kajian berbagai cabang ilmu.</p>
      </div>
      <div class="agent-card" onclick="pilihKategoriArsip('Nasihat Spiritual')">
        <strong>NASIHAT SPIRITUAL</strong>
        <p>Hikmah, akhlak, dan pembinaan ruhani.</p>
      </div>
    </div>
    <div id="statusArsip" class="discussion-status">
      Silakan pilih kategori atau cari arsip.
    </div>
    <div id="hasilArsip"></div>
    <div id="bacaArsip"></div>
  `;
};

function pilihKategoriArsip(kategori) {
  const status = document.getElementById("statusArsip");
  if (status) {
    status.textContent = "Memuat arsip kategori " + kategori + "...";
  }
  google.script.run
    .withSuccessHandler(function(hasil) {
      tampilkanHasilArsip(hasil);
    })
    .withFailureHandler(function(error) {
      if (status) status.textContent = "Terjadi kesalahan: " + error.message;
    })
    .cariArsipMusyawarah("", kategori);
}

function jalankanCariArsip() {
  const input = document.getElementById("cariArsip");
  const status = document.getElementById("statusArsip");
  const kata = input ? input.value.trim() : "";
  if (!kata) {
    status.textContent = "Masukkan kata pencarian terlebih dahulu.";
    return;
  }
  status.textContent = "Sedang mencari arsip...";
  google.script.run
    .withSuccessHandler(function(hasil) {
      tampilkanHasilArsip(hasil);
    })
    .withFailureHandler(function(error) {
      status.textContent = "Terjadi kesalahan: " + error.message;
    })
    .cariArsipMusyawarah(kata, "");
}

function tampilkanHasilArsip(hasil) {
  const area = document.getElementById("hasilArsip");
  const status = document.getElementById("statusArsip");
  if (!area) return;
  area.innerHTML = "";
  if (!hasil || hasil.length === 0) {
    status.textContent = "Belum ditemukan arsip yang sesuai.";
    return;
  }
  status.textContent = "Ditemukan " + hasil.length + " arsip.";
  hasil.forEach(function(arsip) {
    const kartu = document.createElement("div");
    kartu.className = "agent-card";
    kartu.style.marginTop = "12px";

    const judul = document.createElement("strong");
    judul.textContent = arsip.judul;

    const kategori = document.createElement("p");
    kategori.textContent = arsip.kategori;

    const nomor = document.createElement("p");
    nomor.textContent = arsip.id;

    const tombol = document.createElement("button");
    tombol.className = "start-button";
    tombol.textContent = "BUKA ARSIP";
    tombol.onclick = function() {
      bukaArsipMusyawarah(arsip.id);
    };

    kartu.appendChild(judul);
    kartu.appendChild(kategori);
    kartu.appendChild(nomor);
    kartu.appendChild(tombol);
    area.appendChild(kartu);
  });
}

function bukaArsipMusyawarah(idArsip) {
  const area = document.getElementById("bacaArsip");
  const status = document.getElementById("statusArsip");
  status.textContent = "Sedang membuka arsip " + idArsip + "...";
  area.innerHTML = "";

  google.script.run
    .withSuccessHandler(function(hasil) {
      if (!hasil || !hasil.berhasil) {
        status.textContent = "Arsip tidak ditemukan.";
        return;
      }
      const metadata = hasil.metadata;
      const judul = document.createElement("h3");
      judul.textContent = metadata.judul;
      judul.style.color = "var(--gold)";

      const info = document.createElement("p");
      info.textContent = metadata.id + " | " + metadata.kategori + " | " + metadata.bidangIlmu;

      const tombolSalin = document.createElement("button");
      tombolSalin.className = "start-button";
      tombolSalin.textContent = "SALIN SELURUH TEKS";

      const teks = document.createElement("textarea");
      teks.value = hasil.isi;
      teks.readOnly = true;
      teks.setAttribute("dir", "auto");
      teks.style.cssText =
        "width:100%;min-height:450px;padding:15px;margin-top:12px;font-size:17px;line-height:1.8;white-space:pre-wrap;user-select:text;-webkit-user-select:text;border-radius:10px;background:rgba(0,0,0,.35);color:#f5f0e5;border:1px solid rgba(228,199,134,.35);";

      tombolSalin.onclick = async function() {
        try {
          await navigator.clipboard.writeText(teks.value);
          tombolSalin.textContent = "TEKS BERHASIL DISALIN";
        } catch (error) {
          teks.focus();
          teks.select();
          document.execCommand("copy");
          tombolSalin.textContent = "SILAKAN PERIKSA HASIL SALIN";
        }
      };

      area.innerHTML = "";
      area.appendChild(judul);
      area.appendChild(info);
      area.appendChild(tombolSalin);
      area.appendChild(teks);
      status.textContent = "Arsip berhasil dibuka.";
    })
    .withFailureHandler(function(error) {
      status.textContent = "Gagal membuka arsip: " + error.message;
    })
    .ambilArsipMusyawarah(idArsip);
}

window.pilihKategoriArsip = pilihKategoriArsip;
window.jalankanCariArsip = jalankanCariArsip;
window.tampilkanHasilArsip = tampilkanHasilArsip;
window.bukaArsipMusyawarah = bukaArsipMusyawarah;
