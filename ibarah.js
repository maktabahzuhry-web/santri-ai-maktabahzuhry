/* =========================================================
   MODUL 02: PENCARIAN IBARAT SELURUH KOLEKSI MAKTABAH
========================================================= */
window.MZAI_MODULES = window.MZAI_MODULES || {};
window.MZAI_MODULES.ibarah = function(content) {
  content.innerHTML = `
    <div class="bahtsul-header">
      <h2>PENCARIAN IBARAT</h2>
      <p>Penelusuran Seluruh Koleksi Maktabah</p>
      <div class="line"></div>
      <p>Temukan ibarat Arab dari seluruh dokumen kitab Turats dan Non-Turats.</p>
    </div>
    <div class="question-box">
      <label for="kataIbarat">MASUKKAN KATA ATAU FRASA ARAB</label>
      <input id="kataIbarat"
        type="text"
        dir="rtl"
        placeholder="اكتب الكلمة أو العبارة هنا"
        style="width:100%;padding:15px;font-size:23px">
      <button class="start-button" onclick="jalankanPencarianIbarat()">
        CARI SELURUH KITAB
      </button>
    </div>
    <div id="statusIbarat" class="discussion-status">
      Siap mencari seluruh dokumen Maktabah.
    </div>
    <div id="hasilIbarat"></div>
  `;
};

function jalankanPencarianIbarat() {
  const input = document.getElementById("kataIbarat");
  const status = document.getElementById("statusIbarat");
  const hasil = document.getElementById("hasilIbarat");
  const kata = input.value.trim();

  if (!kata) {
    status.textContent = "Masukkan kata atau frasa Arab terlebih dahulu.";
    return;
  }

  status.textContent = "Sedang mencari ke seluruh dokumen kitab...";
  hasil.innerHTML = "";

  google.script.run
    .withSuccessHandler(function(data) {
      data = data || [];
      status.textContent = "Pencarian selesai. Ditemukan " + data.length + " dokumen.";
      if (!data.length) {
        hasil.innerHTML = `
          <div class="discussion-status">
            Tidak ditemukan ibarat yang cocok dalam dokumen Maktabah.
          </div>
        `;
        return;
      }
      window.hasilIbaratGlobal = data;
      hasil.innerHTML = data.map(function(item, index) {
        return `
          <div class="agent-card" style="margin-top:15px">
            <strong>${index + 1}. ${escapeHTML(item.judul || "Tanpa Judul")}</strong>
            <p>Pengarang: ${escapeHTML(item.pengarang || "-")}</p>
            <p>Kategori: ${escapeHTML(item.kategori || "-")}</p>
            <p>Jenis koleksi: ${escapeHTML(item.jenis || "-")}</p>
            <p>Jilid: ${escapeHTML(item.jilid || "-")}</p>
            <div dir="rtl" style="
              font-size:21px;
              line-height:2.2;
              text-align:justify;
              padding:12px;
              margin-top:12px;
              background:rgba(0,0,0,.2);
              user-select:text;
              white-space:pre-wrap;
            ">${escapeHTML(item.cuplikan || "")}</div>
            <button class="start-button" onclick="bukaHasilIbarat(${index})">
              📖 BUKA TEKS ASLI
            </button>
          </div>
        `;
      }).join("");
    })
    .withFailureHandler(function(error) {
      status.textContent = "Terjadi kesalahan: " + error.message;
    })
    .cariIbaratSemuaDokumen(kata);
}

function bukaHasilIbarat(index) {
  const hasil = window.hasilIbaratGlobal || [];
  const item = hasil[index];
  if (!item || !item.idKitab) {
    alert("Data kitab tidak ditemukan.");
    return;
  }
  const nomorJilid = Number(item.jilid) || 1;
  openPage("maktabah");
  const status = document.getElementById("daftarKitab");
  if (status) {
    status.innerHTML = `
      <div class="discussion-status">
        Sedang membuka teks asli kitab...
      </div>
    `;
  }
  google.script.run
    .withSuccessHandler(function(semuaKitab) {
      const kitab = (semuaKitab || []).find(function(k) {
        return String(k.ID_KITAB) === String(item.idKitab);
      });
      if (!kitab) {
        if (status) {
          status.innerHTML = `
            <div class="discussion-status">
              Kitab tidak ditemukan dalam katalog Maktabah.
            </div>
          `;
        }
        return;
      }
      window.kitabTerpilih = kitab;
      window.jilidKitabAktif = nomorJilid;
      window.koleksiSedangDitampilkan = [kitab];
      if (typeof window.pilihKitab === "function") window.pilihKitab(0);
      if (typeof window.bukaFiturKitab === "function") window.bukaFiturKitab("baca");
    })
    .withFailureHandler(function(error) {
      if (status) {
        status.innerHTML = "Gagal membuka kitab: " + escapeHTML(error.message);
      }
    })
    .getKoleksiKitab();
}

window.jalankanPencarianIbarat = jalankanPencarianIbarat;
window.bukaHasilIbarat = bukaHasilIbarat;
