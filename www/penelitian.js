/* =========================================================
   MODUL 04: ASISTEN PENELITIAN, ARTIKEL, KOMPARASI & REFERENSI
========================================================= */
(function injectStylePenelitian() {
  if (document.getElementById("mzai-style-penelitian")) return;
  const style = document.createElement("style");
  style.id = "mzai-style-penelitian";
  style.textContent = `
    .hasil-analisis-teks, .hasil-analisis-teks * {
      font-family: Calibri, Arial, sans-serif !important;
      font-size: inherit !important;
      color: inherit !important;
      text-align: justify !important;
      line-height: 1.9 !important;
      font-variant: normal !important;
    }
    .hasil-analisis-teks h1, .hasil-analisis-teks h2, .hasil-analisis-teks h3, .hasil-analisis-teks h4,
    .hasil-analisis-teks strong, .hasil-analisis-teks b {
      font-weight: 700 !important;
    }
    #diskusiLanjutanPenelitian, #diskusiLanjutanPenelitian * {
      font-family: Calibri, Arial, sans-serif !important;
      font-size: 16px !important;
      color: #e8e4d8 !important;
      line-height: 1.7 !important;
      box-sizing: border-box;
    }
    #diskusiLanjutanPenelitian h3 { font-weight: 700 !important; }
    #riwayatDiskusiPenelitian p, #riwayatDiskusiPenelitian div { margin: 8px 0; text-align: justify; }
    #diskusiLanjutanPenelitian #tombolKirimDiskusi {
      background: #c6a75e !important;
      color: #173326 !important;
      border: 1px solid #e0c77f !important;
      padding: 12px 22px !important;
      font-weight: 700 !important;
      border-radius: 6px !important;
      cursor: pointer;
    }
    #diskusiLanjutanPenelitian #tombolKirimDiskusi:disabled { opacity: 0.65; cursor: wait; }
    #diskusiLanjutanPenelitian #inputDiskusiPenelitian {
      background: #ffffff !important;
      color: #24352d !important;
    }
    #diskusiLanjutanPenelitian #inputDiskusiPenelitian::placeholder { color: #777777 !important; }
    .hasil-pertanyaan, .hasil-pertanyaan * {
      font-family: Calibri, Arial, sans-serif !important;
      font-size: 16px !important;
      color: inherit !important;
      line-height: 1.9 !important;
    }
    .hasil-pertanyaan { text-align: justify; margin: 16px 0; }
    .hasil-pertanyaan strong { font-weight: 700 !important; }
    .hasil-referensi details {
      border: 1px solid #b99a52;
      border-radius: 9px;
      overflow: hidden;
      background: linear-gradient(135deg, #173c2d, #09251c);
    }
    .hasil-referensi summary {
      padding: 15px;
      color: #e8c875;
      font-family: Calibri, Arial, sans-serif;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
    }
    .hasil-referensi summary:hover { background: rgba(212, 175, 85, 0.14); }
    .hasil-referensi details[open] summary {
      border-bottom: 1px solid #b99a52;
      background: rgba(212, 175, 85, 0.10);
    }
    .naskah-referensi {
      width: 100%;
      direction: rtl;
      text-align: justify;
      text-align-last: right;
      font-family: Calibri, Arial, sans-serif;
      line-height: 2.2;
      overflow-wrap: break-word;
      user-select: text;
      -webkit-user-select: text;
    }
    #isiPembacaArtikel, #isiPembacaArtikel *, #ruangPembacaArtikel, #ruangPembacaArtikel * {
      transform: none !important;
      scale: none !important;
      transition: none !important;
      animation: none !important;
    }
  `;
  document.head.appendChild(style);
})();

window.MZAI_MODULES = window.MZAI_MODULES || {};
window.mzRenderPenelitianLabLama = function(content) {
  content.innerHTML = `
    <div class="bahtsul-header">
      <h2>ASISTEN PENELITIAN</h2>
      <p>Pusat Penelitian dan Pengembangan Keilmuan</p>
      <div class="line"></div>
      <p>Ruang Penelitian, Penelusuran Referensi, Analisis Ilmiah, dan Penyusunan Karya Akademik.</p>
    </div>
    <h3 style="color:var(--gold);font-family:Cinzel,serif">
      PUSAT PENELITIAN
    </h3>
    <div class="agent-grid">
      <div class="agent-card" role="button" tabindex="0" onclick="bukaModulPenelitian('pusat')">
        <strong>01. PUSAT PENELITIAN</strong>
        <p>Penelitian dan analisis ilmiah berbantuan AI.</p>
      </div>
      <div class="agent-card" role="button" tabindex="0" onclick="bukaModulPenelitian('artikel')">
        <strong>02. PERPUSTAKAAN ARTIKEL</strong>
        <p>Koleksi dan pencarian artikel jurnal.</p>
      </div>
      <div class="agent-card" role="button" tabindex="0" onclick="bukaModulPenelitian('studio')">
        <strong>03. LABORATORIUM ANALISIS ILMIAH</strong>
        <p>Ruang analisis literatur, kitab turats, dalil, komparasi pendapat, dan kajian akademik.</p>
      </div>
      <div class="agent-card" role="button" tabindex="0" onclick="bukaModulPenelitian('referensi')">
        <strong>04. MESIN REFERENSI</strong>
        <p>Pencarian sumber dan penyusunan daftar pustaka.</p>
      </div>
    </div>
    <div id="statusPenelitian" class="discussion-status">
      Selamat datang di Asisten Penelitian Maktabah Zuhry AI.
      <br>
      Silakan pilih modul penelitian yang ingin digunakan.
    </div>
    <div id="isiModulPenelitian"></div>

    <div id="panelBahanKajianOCR" class="question-box" style="margin-top:20px;">
      <label style="color:var(--gold);font-family:Cinzel,serif;font-weight:bold;">📄 INPUT BAHAN KAJIAN (FOTO/OCR & PDF → TEKS)</label>
      <p style="font-size:13px;opacity:.9;margin:6px 0 12px;">
        Ekstrak teks dari foto halaman kitab/jurnal atau file PDF menjadi teks yang bisa diedit dan disimpan ke Google Drive (<code>Maktabah_Zuhry_DB/Penelitian_Kajian</code>).
      </p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin:10px 0;">
        <input id="ocrJudulPenelitian" type="text" placeholder="Judul bahan kajian / artikel..." style="flex:1;min-width:200px;padding:10px;border-radius:8px;border:1px solid rgba(228,199,134,.35);background:rgba(0,0,0,.25);color:#f5f0e5;">
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin:10px 0;">
        <label class="start-button" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
          📷 Kamera / Foto (OCR)
          <input type="file" accept="image/*" capture="environment" style="display:none" onchange="jalankanOcrPenelitian(this.files[0])">
        </label>
        <label class="start-button" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
          🖼️ Gambar (OCR)
          <input type="file" accept="image/*" style="display:none" onchange="jalankanOcrPenelitian(this.files[0])">
        </label>
        <label class="start-button" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
          📑 Ekstrak PDF
          <input type="file" accept="application/pdf,.pdf" style="display:none" onchange="jalankanPdfPenelitian(this.files[0])">
        </label>
      </div>
      <div class="mz-ocr-preview-wrap" style="display:none;margin-bottom:10px;padding:8px;border-radius:10px;border:1px dashed rgba(228,199,134,.4);background:rgba(0,0,0,.25);text-align:center;"><img id="previewOcrPenelitian" alt="Pratinjau bahan kajian" style="max-width:100%;max-height:220px;border-radius:8px;display:none;margin:0 auto;"></div>
      <div id="statusOcrPenelitian" style="font-size:13px;color:var(--gold);margin-bottom:8px;">Status: Siap menerima foto atau PDF bahan kajian.</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;"><button type="button" class="start-button" style="padding:6px 10px;font-size:12px;" onclick="MZEditorTools && MZEditorTools.rapikanTeksOCR('hasilOcrPenelitian','statusOcrPenelitian')">🧹 Rapikan Spasi</button><button type="button" class="start-button" style="padding:6px 10px;font-size:12px;" onclick="MZEditorTools && MZEditorTools.bersihkanArtefakOCR('hasilOcrPenelitian','statusOcrPenelitian')">✨ Hapus Karakter Aneh</button></div>
      <textarea id="hasilOcrPenelitian" dir="auto" placeholder="Teks bahan kajian dari foto OCR atau PDF akan muncul di sini..." style="width:100%;min-height:170px;padding:12px;border-radius:10px;border:1px solid rgba(228,199,134,.35);background:rgba(0,0,0,.35);color:#f5f0e5;font-size:15px;line-height:1.8;"></textarea>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
        <button type="button" class="start-button" style="padding:10px 14px;font-size:13px;" onclick="MZEditorTools && MZEditorTools.salinTeks('hasilOcrPenelitian','statusOcrPenelitian')">📋 Salin Teks</button>
        <button type="button" class="start-button" style="padding:10px 14px;font-size:13px;" onclick="simpanBahanKajianKeDrive()">☁️ Simpan ke Google Drive (TXT + JSON)</button>
        <button type="button" class="start-button" style="padding:10px 14px;font-size:13px;" onclick="MZEditorTools && MZEditorTools.eksporCetakPDF(document.getElementById('ocrJudulPenelitian').value||'Bahan Kajian', document.getElementById('hasilOcrPenelitian').value, {isHtml:false})">📄 Ekspor PDF</button>
        <button type="button" class="start-button" style="padding:10px 14px;font-size:13px;" onclick="MZEditorTools && MZEditorTools.eksporWordDoc(document.getElementById('ocrJudulPenelitian').value||'Bahan Kajian', document.getElementById('hasilOcrPenelitian').value)">📝 Ekspor Word</button>
      </div>
    </div>

    <div id="panelToggleRisetPro" class="question-box" style="margin-top:14px;">
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin:10px 0;">
        <button id="btnBukaRisetProPenelitian" type="button" class="start-button" onclick="toggleRisetProDiPenelitian()">⚖️ Riset Pro, Sitasi &amp; Muqaranah 4 Mazhab</button>
        <button type="button" class="start-button" onclick="if(typeof bukaDrawerKamus==='function') bukaDrawerKamus()">📖 Buka Mu'jam / Kamus</button>
      </div>
      <div id="wadahRisetProPenelitian" style="display:none;margin-top:12px;"></div>
    </div>

  `;
};

function bukaModulPenelitian(modul) {
  const area = document.getElementById("isiModulPenelitian");
  const status = document.getElementById("statusPenelitian");
  if (!area) return;

  if (modul === "studio") {
    if (status) status.innerHTML = "KOMPARASI PENDAPAT";
    area.innerHTML = `
      <div class="agent-card" style="margin-top:20px">
        <h3 style="color:var(--gold)">KOMPARASI PENDAPAT</h3>
        <p>
          Ruang perbandingan dua pendapat berdasarkan dalil, argumentasi,
          metode istidlal, dan pertimbangan ilmiah untuk menilai pendapat yang lebih kuat.
        </p>
        <h4 style="color:var(--gold);margin-top:25px">PERMASALAHAN YANG DIKAJI</h4>
        <textarea id="masalahKomparasi" placeholder="Tuliskan permasalahan yang akan dibandingkan..."
          style="width:100%;min-height:90px;padding:12px;box-sizing:border-box;border-radius:8px;background:rgba(0,0,0,.3);color:white;border:1px solid rgba(228,199,134,.4);"></textarea>
        <h4 style="color:var(--gold);margin-top:22px">PENDAPAT PERTAMA</h4>
        <textarea id="pendapatPertama" placeholder="Tuliskan pendapat pertama, nama ulama, mazhab, dalil, atau referensinya..."
          style="width:100%;min-height:150px;padding:12px;box-sizing:border-box;border-radius:8px;background:rgba(0,0,0,.3);color:white;border:1px solid rgba(228,199,134,.4);"></textarea>
        <h4 style="color:var(--gold);margin-top:22px">PENDAPAT KEDUA</h4>
        <textarea id="pendapatKedua" placeholder="Tuliskan pendapat kedua, nama ulama, mazhab, dalil, atau referensinya..."
          style="width:100%;min-height:150px;padding:12px;box-sizing:border-box;border-radius:8px;background:rgba(0,0,0,.3);color:white;border:1px solid rgba(228,199,134,.4);"></textarea>
        <button class="start-button" onclick="mulaiKomparasiPendapat()" style="margin-top:22px;">
          MULAI KOMPARASI
        </button>
        <div id="hasilKomparasiPendapat" style="margin-top:25px;line-height:1.9;"></div>
      </div>
    `;
    area.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  if (modul === "pusat") {
    if (status) status.innerHTML = "PUSAT PENELITIAN DAN ANALISIS ILMIAH";
    area.innerHTML = `
      <div class="agent-card" style="margin-top:20px">
        <h3 style="color:var(--gold)">PUSAT PENELITIAN DAN ANALISIS ILMIAH</h3>
        <p>Laboratorium penelitian dan pengembangan keilmuan Maktabah Zuhry AI.</p>
        <label style="color:var(--gold);display:block;margin-top:12px;">Judul atau Rumusan Masalah</label>
        <textarea id="pertanyaanPenelitian" placeholder="Tuliskan masalah atau pertanyaan penelitian..."
          style="width:100%;min-height:120px;padding:12px;margin-top:8px;border-radius:10px;background:#171717;color:white;border:1px solid #b89545;"></textarea>
        <h4 style="color:var(--gold);margin-top:20px">SUMBER PENELITIAN</h4>
        <label style="display:block;margin:6px 0;"><input type="checkbox" id="sumberMaktabah" checked> Maktabah Turats dan Non-Turats</label>
        <label style="display:block;margin:6px 0;"><input type="checkbox" id="sumberArsip" checked> Arsip Musyawarah</label>
        <label style="display:block;margin:6px 0;"><input type="checkbox" id="sumberArtikel" checked> Perpustakaan Artikel</label>
        <button class="start-button" onclick="kirimPenelitianIlmiah()" style="margin-top:20px;">
          MULAI PENELITIAN
        </button>
        <div id="hasilPenelitianIlmiah" style="margin-top:20px"></div>
      </div>
    `;
    area.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  if (modul === "artikel") {
    if (status) status.innerHTML = "PERPUSTAKAAN ARTIKEL";
    area.innerHTML = `
      <div class="agent-card" style="margin-top:20px">
        <h3 style="color:var(--gold)">PERPUSTAKAAN ARTIKEL</h3>
        <p>Pusat koleksi, pencarian, dan pembacaan artikel ilmiah Maktabah Zuhry AI.</p>
        <input id="pencarianArtikel" type="text" placeholder="Cari judul, penulis, jurnal, atau kata kunci..."
          oninput="cariArtikelLokal()"
          style="width:100%;padding:13px;box-sizing:border-box;margin-top:20px;border-radius:8px;background:rgba(0,0,0,.3);color:white;border:1px solid rgba(228,199,134,.4);">
        <div id="daftarArtikel" style="margin-top:20px"><p>Memuat koleksi artikel...</p></div>
        <div id="ruangPembacaArtikel" style="margin-top:30px;display:none;user-select:text;-webkit-user-select:text;">
          <h3 style="color:var(--gold)">PEMBACA ARTIKEL</h3>
          <div id="tabArtikel" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:15px;"></div>
          <div id="isiPembacaArtikel" class="agent-card" style="min-height:300px;padding:20px;user-select:text;-webkit-user-select:text;cursor:text;line-height:1.9;overflow-wrap:anywhere;">
            Pilih artikel dari katalog untuk mulai membaca.
          </div>
        </div>
      </div>
    `;
    area.scrollIntoView({ behavior: "smooth", block: "start" });
    if (typeof window.muatDaftarArtikel === "function") {
      window.muatDaftarArtikel();
    } else {
      google.script.run
        .withSuccessHandler(function(data) {
          window.koleksiArtikel = data || [];
          cariArtikelLokal();
        })
        .withFailureHandler(function(err) {
          const da = document.getElementById("daftarArtikel");
          if (da) da.textContent = "Gagal memuat artikel: " + err.message;
        })
        .getDaftarArtikel();
    }
    return;
  }

  if (modul === "referensi") {
    if (status) status.innerHTML = "MESIN REFERENSI & KAJIAN PUSTAKA";
    area.innerHTML = `
      <div class="agent-card" style="margin-top:20px">
        <div style="text-align:center;margin-bottom:25px">
          <h2 style="color:var(--gold)">MESIN REFERENSI</h2>
          <p>Penelusuran Sumber, Verifikasi Referensi, dan Penyusunan Kajian Pustaka</p>
        </div>
        <h3 style="color:var(--gold)">01. PEMERIKSAAN PEMBAHASAN</h3>
        <p>Masukkan uraian atau pernyataan ilmiah yang ingin diperiksa landasan referensinya.</p>
        <textarea id="isiPembahasanReferensi" placeholder="Tuliskan pembahasan atau argumentasi yang ingin diperiksa..."
          style="width:100%;min-height:150px;padding:14px;box-sizing:border-box;border-radius:8px;background:rgba(0,0,0,.3);color:white;border:1px solid rgba(228,199,134,.4);"></textarea>
        <h3 style="color:var(--gold);margin-top:25px">02. SUMBER PENELUSURAN</h3>
        <div style="display:grid;gap:12px">
          <label><input type="checkbox" id="refMaktabah" checked> Koleksi Maktabah Zuhry</label>
          <label><input type="checkbox" id="refArsip" checked> Arsip Bahtsul Masail</label>
          <label><input type="checkbox" id="refJurnal" checked> Jurnal dan Artikel Ilmiah</label>
          <label><input type="checkbox" id="refBuku" checked> Buku dan Referensi Akademik</label>
          <label><input type="checkbox" id="refEksternal" checked> Hukum Negara/Undang-undang</label>
        </div>
        <button class="start-button" onclick="mulaiPenelusuranReferensi()" style="margin-top:25px;">
          TELUSURI REFERENSI
        </button>
        <div id="hasilPenelusuranReferensi" style="margin-top:25px;line-height:1.9"></div>
        <div style="border-top:1px solid rgba(228,199,134,.3);margin-top:30px;padding-top:25px">
          <h3 style="color:var(--gold)">03. KAJIAN PUSTAKA</h3>
          <div id="referensiTerpilih"><p>Belum ada referensi yang dipilih.</p></div>
          <button onclick="susunKajianPustaka()"
            style="width:100%;padding:14px;margin-top:15px;border:1px solid var(--gold);border-radius:8px;background:transparent;color:var(--gold);font-weight:bold;cursor:pointer;">
            SUSUN KAJIAN PUSTAKA
          </button>
          <div id="hasilKajianPustaka" style="margin-top:20px"></div>
        </div>
      </div>
    `;
    area.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/* =========================================================
   PUSAT PENELITIAN ILMIAH & DISKUSI LANJUTAN
========================================================= */
function kirimPenelitianIlmiah() {
  const input = document.getElementById("pertanyaanPenelitian");
  const hasil = document.getElementById("hasilPenelitianIlmiah");
  if (!input || !hasil) return;
  const pertanyaan = input.value.trim();
  if (!pertanyaan) {
    alert("Silakan tuliskan rumusan masalah terlebih dahulu.");
    return;
  }
  hasil.innerHTML = `<p style="color:var(--gold)">Sedang menelusuri kitab dan menganalisis pertanyaan...</p>`;

  google.script.run
    .withSuccessHandler(function(res) {
      if (!res || !res.berhasil) {
        hasil.textContent = res && res.pesan ? res.pesan : "Tidak ditemukan sumber yang relevan.";
        return;
      }
      const aman = escapeHTML;
      const formatMarkdown = function(teks) {
        let html = aman(teks);
        html = html.replace(/^### (.+)$/gm, "<h5>$1</h5>");
        html = html.replace(/^## (.+)$/gm, "<h4>$1</h4>");
        html = html.replace(/^# (.+)$/gm, "<h3>$1</h3>");
        html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
        html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");
        html = html.replace(/^\s*[-*] (.+)$/gm, "• $1");
        return html.replace(/\n/g, "<br>");
      };

      const daftarReferensi = (res.referensiIbarat || [])
        .slice()
        .sort(function(a, b) {
          if (Number(a.halaman) !== Number(b.halaman)) return Number(a.halaman) - Number(b.halaman);
          return Number(a.urutan || 0) - Number(b.urutan || 0);
        })
        .map(function(item, index, daftar) {
          const halamanBerubah = index === 0 || String(item.halaman) !== String(daftar[index - 1].halaman);
          const jenis = String(item.jenis || "").toLowerCase();
          const adalahJudul = /judul|bab|fasal|pasal|subbab|heading/.test(jenis);
          return `
            ${halamanBerubah ? `<div dir="ltr" style="display:block;margin-top:18px;margin-bottom:10px;font-weight:600;color:#d8b96b;">Halaman ${aman(item.halaman)}</div>` : ""}
            ${adalahJudul
              ? `<div dir="rtl" style="display:block;margin-top:12px;margin-bottom:6px;text-align:right;font-weight:600;line-height:2.2;">${aman(item.teksArab)}</div>`
              : `<span dir="rtl" style="display:inline;direction:rtl;line-height:2.2;user-select:text;">${aman(item.teksArab)}</span>`
            }
          `;
        })
        .join(" ");

      const namaPengarangRef = res.pengarang || (res.metaKitab && res.metaKitab.pengarang) || "";
      const judulKitabRef = res.judulKitab || (res.metaKitab && res.metaKitab.judul) || (window.judulKitabAktif || "Referensi Ibarat Kitab");
      const infoTerbitRef = res.infoTerbit || (res.metaKitab && res.metaKitab.infoTerbit) || "Sumber: Koleksi Maktabah Zuhry";
      const labelRingkasanRef = namaPengarangRef ? (namaPengarangRef + " — " + judulKitabRef) : judulKitabRef;

      const htmlReferensi = daftarReferensi ? `
        <details class="hasil-referensi" style="padding:12px;margin:10px 0;border:1px solid #9b7938;border-radius:8px;">
          <summary style="cursor:pointer;color:var(--gold);font-weight:700;padding:5px;">
            ${aman(labelRingkasanRef)}
          </summary>
          <div style="margin-top:14px;line-height:1.9;overflow-wrap:anywhere;">
            <div style="margin-bottom:14px;text-align:justify;">${aman(infoTerbitRef)}</div>
            <div class="naskah-referensi">${daftarReferensi}</div>
          </div>
        </details>
      ` : "";

      hasil.innerHTML = `
        <h3 style="color:var(--gold)">HASIL PENELITIAN</h3>
        <div class="hasil-pertanyaan"><strong>Pertanyaan:</strong><div>${aman(res.pertanyaan)}</div></div>
        <h4 style="color:var(--gold)">ANALISIS AI</h4>
        <div class="hasil-analisis-teks" style="overflow-wrap:anywhere;">${formatMarkdown(res.jawaban)}</div>
        <h4 style="color:var(--gold);margin-top:22px;">REFERENSI IBARAT</h4>
        <p>Jumlah sumber: ${aman(res.jumlahIbarat)}</p>
        ${htmlReferensi || "<p>Tidak ada referensi yang dikembalikan.</p>"}
      `;

      window.konteksDiskusiPenelitian = {
        pertanyaanAwal: res.pertanyaan || pertanyaan,
        jawabanAwal: res.jawaban || "",
        referensi: res.referensiIbarat || []
      };
      window.riwayatChatPenelitian = [];

      hasil.insertAdjacentHTML("beforeend", `
        <div id="diskusiLanjutanPenelitian" style="margin-top:28px;padding-top:20px;border-top:1px solid var(--gold);">
          <h3 style="color:var(--gold);">DISKUSI LANJUTAN</h3>
          <p>Ajukan pertanyaan lanjutan berdasarkan hasil penelitian dan referensi kitab.</p>
          <div id="riwayatDiskusiPenelitian"></div>
          <textarea id="inputDiskusiPenelitian" placeholder="Tuliskan pertanyaan atau tanggapan Anda..."
            style="width:100%;min-height:100px;box-sizing:border-box;padding:12px;"></textarea>
          <button id="tombolKirimDiskusi" onclick="kirimDiskusiPenelitian()" style="margin-top:10px;">
            KIRIM DISKUSI
          </button>
          <p id="statusDiskusiPenelitian"></p>
        </div>
      `);
    })
    .withFailureHandler(function(error) {
      hasil.textContent = "Terjadi kesalahan: " + error.message;
    })
    .mulaiPenelitianIlmiah({
      pertanyaan: pertanyaan,
      idKitab: window.idKitabAktif || (window.kitabTerpilih && window.kitabTerpilih.ID_KITAB) || "KTB001",
      sumber: {
        maktabah: document.getElementById("sumberMaktabah").checked,
        arsip: document.getElementById("sumberArsip").checked,
        artikel: document.getElementById("sumberArtikel").checked
      },
      aiConfig: window.MZEditorTools ? window.MZEditorTools.getAIConfig() : {},
      pendampingAI: window.MZEditorTools ? window.MZEditorTools.getPendampingAI() : {}
    });
}

function kirimDiskusiPenelitian() {
  const input = document.getElementById("inputDiskusiPenelitian");
  const tombol = document.getElementById("tombolKirimDiskusi");
  const status = document.getElementById("statusDiskusiPenelitian");
  const wadah = document.getElementById("riwayatDiskusiPenelitian");
  if (!input || !tombol || !status || !wadah) return;

  const pertanyaan = input.value.trim();
  if (!pertanyaan) {
    status.textContent = "Silakan tuliskan pertanyaan terlebih dahulu.";
    return;
  }
  const konteks = window.konteksDiskusiPenelitian;
  if (!konteks) {
    status.textContent = "Konteks penelitian belum ditemukan. Silakan lakukan penelitian ulang.";
    return;
  }

  tombol.disabled = true;
  status.textContent = "AI sedang menyusun tanggapan...";

  google.script.run
    .withSuccessHandler(function(res) {
      tombol.disabled = false;
      if (!res || !res.berhasil) {
        status.textContent = "Jawaban diskusi belum berhasil dibuat.";
        return;
      }
      const jawaban = String(res.jawaban || "");
      window.riwayatChatPenelitian = window.riwayatChatPenelitian || [];
      window.riwayatChatPenelitian.push({ pertanyaan: pertanyaan, jawaban: jawaban });

      const blok = document.createElement("div");
      blok.style.cssText = "margin-top:18px;padding:12px;border:1px solid var(--gold);border-radius:8px;";

      const labelPengguna = document.createElement("p");
      labelPengguna.textContent = "PERTANYAAN ANDA";
      labelPengguna.style.fontWeight = "bold";

      const teksPertanyaan = document.createElement("p");
      teksPertanyaan.textContent = pertanyaan;

      const labelAI = document.createElement("p");
      labelAI.textContent = "Maktabah Zuhry AI";
      labelAI.style.fontWeight = "bold";

      const teksJawaban = document.createElement("div");
      teksJawaban.innerHTML = renderMarkdown(jawaban);

      blok.appendChild(labelPengguna);
      blok.appendChild(teksPertanyaan);
      blok.appendChild(labelAI);
      blok.appendChild(teksJawaban);
      wadah.appendChild(blok);

      input.value = "";
      status.textContent = "Diskusi berhasil dikirim.";
    })
    .withFailureHandler(function(error) {
      tombol.disabled = false;
      status.textContent = "Terjadi kesalahan: " + error.message;
    })
    .diskusiLanjutanIlmiah({
      pertanyaanAwal: konteks.pertanyaanAwal,
      jawabanAwal: konteks.jawabanAwal,
      referensi: konteks.referensi,
      riwayat: window.riwayatChatPenelitian || [],
      pertanyaanDiskusi: pertanyaan
    });
}

/* =========================================================
   PERPUSTAKAAN ARTIKEL (MULTI-TAB)
========================================================= */
function cariArtikelLokal() {
  const input = document.getElementById("pencarianArtikel");
  const kata = input ? input.value.toLowerCase().trim() : "";
  const area = document.getElementById("daftarArtikel");
  if (!area) return;

  const hasil = (window.koleksiArtikel || []).filter(function(item) {
    const gabungan = [item.judul, item.penulis, item.jurnal, item.kataKunci, item.abstrak].join(" ").toLowerCase();
    return gabungan.includes(kata);
  });

  area.innerHTML = "";
  if (hasil.length === 0) {
    area.textContent = "Artikel tidak ditemukan.";
    return;
  }

  hasil.forEach(function(item) {
    const kartu = document.createElement("div");
    kartu.className = "agent-card";
    kartu.style.marginTop = "12px";

    const judul = document.createElement("h4");
    judul.style.color = "var(--gold)";
    judul.textContent = item.judul;

    const detail = document.createElement("p");
    detail.textContent =
      (item.penulis || "Penulis tidak dicantumkan") +
      " | " + (item.jurnal || "Jurnal tidak dicantumkan") +
      " | " + (item.tahun || "Tahun tidak dicantumkan");

    const tombolBuka = document.createElement("button");
    tombolBuka.className = "start-button";
    tombolBuka.textContent = "BUKA ARTIKEL";
    tombolBuka.onclick = function() { bukaTabArtikel(item.id); };

    kartu.appendChild(judul);
    kartu.appendChild(detail);
    kartu.appendChild(tombolBuka);
    area.appendChild(kartu);
  });
}

function bukaTabArtikel(id) {
  const artikel = (window.koleksiArtikel || []).find(function(item) { return item.id === id; });
  if (!artikel) return;
  if (!window.tabArtikelTerbuka) window.tabArtikelTerbuka = [];
  const sudahTerbuka = window.tabArtikelTerbuka.some(function(item) { return item.id === id; });
  if (!sudahTerbuka) {
    if (window.tabArtikelTerbuka.length >= 3) {
      alert("Maksimal 3 artikel dapat dibuka bersamaan.");
      return;
    }
    window.tabArtikelTerbuka.push(artikel);
  }
  window.tabArtikelAktifId = id;
  tampilkanTabArtikel();
}

function pilihTabArtikel(id) {
  window.tabArtikelAktifId = id;
  tampilkanTabArtikel();
}

function tutupTabArtikel(id) {
  window.tabArtikelTerbuka = (window.tabArtikelTerbuka || []).filter(function(item) { return item.id !== id; });
  if (window.tabArtikelAktifId === id) {
    const terakhir = window.tabArtikelTerbuka[window.tabArtikelTerbuka.length - 1];
    window.tabArtikelAktifId = terakhir ? terakhir.id : null;
  }
  tampilkanTabArtikel();
}

function tampilkanTabArtikel() {
  const daftarTab = document.getElementById("tabArtikel");
  const ruang = document.getElementById("ruangPembacaArtikel");
  const isi = document.getElementById("isiPembacaArtikel");
  const tabs = window.tabArtikelTerbuka || [];
  if (!daftarTab || !ruang || !isi) return;

  if (tabs.length === 0) {
    ruang.style.display = "none";
    return;
  }
  ruang.style.display = "block";
  daftarTab.innerHTML = "";
  isi.innerHTML = "";

  tabs.forEach(function(item) {
    const wadah = document.createElement("div");
    wadah.style.display = "flex";
    wadah.style.gap = "4px";
    const tombol = document.createElement("button");
    tombol.textContent = item.judul;
    tombol.style.cssText = "padding:9px;border-radius:6px;cursor:pointer;";
    if (item.id === window.tabArtikelAktifId) {
      tombol.style.background = "var(--gold)";
      tombol.style.color = "#17120a";
    }
    tombol.onclick = function() { pilihTabArtikel(item.id); };

    const tutup = document.createElement("button");
    tutup.textContent = "×";
    tutup.title = "Tutup artikel";
    tutup.onclick = function() { tutupTabArtikel(item.id); };

    wadah.appendChild(tombol);
    wadah.appendChild(tutup);
    daftarTab.appendChild(wadah);
  });

  const aktif = tabs.find(function(item) { return item.id === window.tabArtikelAktifId; });
  if (!aktif) return;

  const judul = document.createElement("h2");
  judul.textContent = aktif.judul || "Tanpa Judul";
  judul.style.color = "var(--gold)";

  const metadata = document.createElement("p");
  metadata.textContent =
    (aktif.penulis || "Penulis tidak dicantumkan") + " | " +
    (aktif.jurnal || "Jurnal tidak dicantumkan") + " | " +
    (aktif.tahun || "Tahun tidak dicantumkan");

  const abstrakJudul = document.createElement("h3");
  abstrakJudul.textContent = "ABSTRAK";
  abstrakJudul.style.color = "var(--gold)";

  const abstrak = document.createElement("div");
  abstrak.textContent = aktif.abstrak || "Abstrak tidak tersedia.";

  const kataKunci = document.createElement("p");
  kataKunci.textContent = "Kata kunci: " + (aktif.kataKunci || "Tidak tersedia");

  const isiJudul = document.createElement("h3");
  isiJudul.textContent = "ISI ARTIKEL";
  isiJudul.style.color = "var(--gold)";

  const isiArtikel = document.createElement("div");
  isiArtikel.textContent = aktif.isi || aktif.isiArtikel || "Isi lengkap artikel belum tersedia dalam koleksi.";
  isiArtikel.style.cssText = "white-space:pre-wrap;text-align:justify;line-height:2;overflow-wrap:anywhere;user-select:text;-webkit-user-select:text;cursor:text;";

  isi.appendChild(judul);
  isi.appendChild(metadata);
  isi.appendChild(abstrakJudul);
  isi.appendChild(abstrak);
  isi.appendChild(kataKunci);
  isi.appendChild(document.createElement("hr"));
  isi.appendChild(isiJudul);
  isi.appendChild(isiArtikel);

  if (aktif.url || aktif.doi) {
    const tautan = document.createElement("p");
    const link = document.createElement("a");
    link.href = aktif.url || ("https://doi.org/" + String(aktif.doi).replace(/^\/+/, ""));
    link.textContent = "Buka sumber asli artikel";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.style.color = "var(--gold)";
    tautan.appendChild(link);
    isi.appendChild(tautan);
  }
  ruang.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* =========================================================
   PENGHUBUNG FRONTEND: KOMPARASI, REFERENSI & KAJIAN PUSTAKA
========================================================= */
function mulaiKomparasiPendapat() {
  const masalah = document.getElementById("masalahKomparasi")?.value.trim() || "";
  const p1 = document.getElementById("pendapatPertama")?.value.trim() || "";
  const p2 = document.getElementById("pendapatKedua")?.value.trim() || "";
  const hasil = document.getElementById("hasilKomparasiPendapat");
  if (!hasil) return;

  if (!masalah || !p1 || !p2) {
    hasil.innerHTML = "<p style='color:#ff9e9e;'>Harap isi permasalahan, pendapat pertama, dan pendapat kedua.</p>";
    return;
  }

  hasil.innerHTML = "<p style='color:var(--gold);'>Dewan AI sedang membandingkan dalil dan argumentasi kedua pendapat...</p>";

  google.script.run
    .withSuccessHandler(function(res) {
      hasil.innerHTML = `
        <div class="discussion-status">
          <strong style="color:var(--gold);">HASIL KOMPARASI PENDAPAT (${escapeHTML(res.provider || "AI")})</strong>
          <div class="markdown-output" style="margin-top:10px;">${renderMarkdown(res.jawaban)}</div>
        </div>
      `;
    })
    .withFailureHandler(function(err) {
      hasil.textContent = "Gagal melakukan komparasi: " + err.message;
    })
    .prosesKomparasiPendapatAI({ masalah: masalah, pendapat1: p1, pendapat2: p2, aiConfig: window.MZEditorTools ? window.MZEditorTools.getAIConfig() : {} });
}

function mulaiPenelusuranReferensi() {
  const pembahasan = document.getElementById("isiPembahasanReferensi")?.value.trim() || "";
  const hasil = document.getElementById("hasilPenelusuranReferensi");
  const wadahTerpilih = document.getElementById("referensiTerpilih");
  if (!hasil) return;

  if (!pembahasan) {
    hasil.innerHTML = "<p style='color:#ff9e9e;'>Silakan masukkan uraian pembahasan yang ingin diperiksa.</p>";
    return;
  }

  const sumber = [];
  if (document.getElementById("refMaktabah")?.checked) sumber.push("Koleksi Maktabah Zuhry");
  if (document.getElementById("refArsip")?.checked) sumber.push("Arsip Bahtsul Masail");
  if (document.getElementById("refJurnal")?.checked) sumber.push("Jurnal dan Artikel Ilmiah");
  if (document.getElementById("refBuku")?.checked) sumber.push("Buku dan Referensi Akademik");
  if (document.getElementById("refEksternal")?.checked) sumber.push("Hukum Negara/Undang-undang");

  hasil.innerHTML = "<p style='color:var(--gold);'>Sedang memeriksa dan menelusuri landasan referensi...</p>";

  google.script.run
    .withSuccessHandler(function(res) {
      window.dataReferensiTerakhir = {
        pembahasan: pembahasan,
        hasilReferensi: res.jawaban
      };
      hasil.innerHTML = `
        <div class="discussion-status">
          <strong style="color:var(--gold);">HASIL VERIFIKASI &amp; PENELUSURAN REFERENSI (${escapeHTML(res.provider || "AI")})</strong>
          <div class="markdown-output" style="margin-top:10px;">${renderMarkdown(res.jawaban)}</div>
        </div>
      `;
      if (wadahTerpilih) {
        wadahTerpilih.innerHTML = "<p style='color:var(--gold);'>✓ Hasil penelusuran referensi siap disusun menjadi Kajian Pustaka.</p>";
      }
    })
    .withFailureHandler(function(err) {
      hasil.textContent = "Gagal menelusuri referensi: " + err.message;
    })
    .prosesTelusurReferensiAI({ pembahasan: pembahasan, sumber: sumber, aiConfig: window.MZEditorTools ? window.MZEditorTools.getAIConfig() : {} });
}

function susunKajianPustaka() {
  const hasil = document.getElementById("hasilKajianPustaka");
  if (!hasil) return;

  const data = window.dataReferensiTerakhir;
  const pembahasanLangsung = document.getElementById("isiPembahasanReferensi")?.value.trim() || "";
  if (!data && !pembahasanLangsung) {
    hasil.innerHTML = "<p style='color:#ff9e9e;'>Silakan lakukan penelusuran referensi pada langkah 01 terlebih dahulu.</p>";
    return;
  }

  hasil.innerHTML = "<p style='color:var(--gold);'>Sedang menyusun draf narasi Kajian Pustaka...</p>";

  google.script.run
    .withSuccessHandler(function(res) {
      hasil.innerHTML = `
        <div class="discussion-status">
          <strong style="color:var(--gold);">DRAF KAJIAN PUSTAKA (${escapeHTML(res.provider || "AI")})</strong>
          <div class="markdown-output" style="margin-top:10px;">${renderMarkdown(res.jawaban)}</div>
        </div>
      `;
    })
    .withFailureHandler(function(err) {
      hasil.textContent = "Gagal menyusun kajian pustaka: " + err.message;
    })
    .prosesSusunKajianPustakaAI({
      pembahasan: data ? data.pembahasan : pembahasanLangsung,
      hasilReferensi: data ? data.hasilReferensi : "",
      aiConfig: window.MZEditorTools ? window.MZEditorTools.getAIConfig() : {}
    });
}

window.bukaModulPenelitian = bukaModulPenelitian;
window.kirimPenelitianIlmiah = kirimPenelitianIlmiah;
window.kirimDiskusiPenelitian = kirimDiskusiPenelitian;
window.cariArtikelLokal = cariArtikelLokal;
window.bukaTabArtikel = bukaTabArtikel;
window.pilihTabArtikel = pilihTabArtikel;
window.tutupTabArtikel = tutupTabArtikel;
window.tampilkanTabArtikel = tampilkanTabArtikel;
window.mulaiKomparasiPendapat = mulaiKomparasiPendapat;
window.mulaiPenelusuranReferensi = mulaiPenelusuranReferensi;
window.susunKajianPustaka = susunKajianPustaka;


/* =========================================================
   FITUR BARU: INPUT BAHAN KAJIAN (FOTO/OCR & PDF -> DRIVE DB)
========================================================= */
function jalankanOcrPenelitian(file) {
  if (!file || !window.MZEditorTools) return;
  window.MZEditorTools.tampilkanPreviewGambar(file, "previewOcrPenelitian");
  window.MZEditorTools.ocrKeTarget(file, "hasilOcrPenelitian", {
    lang: "ara+ind",
    statusEl: "statusOcrPenelitian"
  });
}

function jalankanPdfPenelitian(file) {
  if (!file || !window.MZEditorTools) return;
  window.MZEditorTools.pdfKeTarget(file, "hasilOcrPenelitian", {
    statusEl: "statusOcrPenelitian"
  });
}

function simpanBahanKajianKeDrive() {
  const judul = (document.getElementById("ocrJudulPenelitian")?.value || "Bahan_Kajian").trim();
  const teks = (document.getElementById("hasilOcrPenelitian")?.value || "").trim();
  const statusEl = document.getElementById("statusOcrPenelitian");
  if (!teks) {
    if (statusEl) statusEl.textContent = "Teks bahan kajian masih kosong.";
    return;
  }
  const payload = {
    sumber: "Penelitian_Bahan_Kajian",
    judul: judul,
    isiTeks: teks,
    diperbaruiPada: new Date().toISOString()
  };
  Promise.all([
    window.MZEditorTools.simpanKeDrive("Penelitian_Kajian", judul, teks, statusEl),
    window.MZEditorTools.simpanJsonKeDrive("Penelitian_Kajian", judul, payload, statusEl)
  ]).then(function(res) {
    if (statusEl) statusEl.textContent = "Bahan kajian tersimpan di Maktabah_Zuhry_DB/Penelitian_Kajian (" + (res[0]?.namaFile || judul) + ").";
  }).catch(function(err) {
    if (statusEl) statusEl.textContent = "Gagal simpan ke Google Drive: " + (err.message || err);
  });
}

window.jalankanOcrPenelitian = jalankanOcrPenelitian;
window.jalankanPdfPenelitian = jalankanPdfPenelitian;
window.simpanBahanKajianKeDrive = simpanBahanKajianKeDrive;

function toggleRisetProDiPenelitian() {
  const w = document.getElementById("wadahRisetProPenelitian");
  if (!w) return;
  if (w.style.display === "none") {
    w.style.display = "block";
    if (!w.innerHTML.trim() && window.MZAI_MODULES && typeof window.MZAI_MODULES.risetpro === "function") {
      window.MZAI_MODULES.risetpro(w);
    }
  } else {
    w.style.display = "none";
  }
}
window.toggleRisetProDiPenelitian = toggleRisetProDiPenelitian;


/* =========================================================
   PUSTAKA ARTIKEL & PENELITIAN (TAMPILAN SAMA PERSIS MAKTABAH)
   v85 — 3-Pane Explorer untuk Artikel Jurnal + Pengaturan Baca Artikel
========================================================= */
(function initPenelitianExplorerV85() {
  const KUNCI_ARTIKEL = "mzai_artikel_jurnal_v1";
  const KUNCI_FOLDER = "mzai_penelitian_folders_v1";
  const KUNCI_READER_CFG = "mzai_artikel_reader_cfg_v1";

  const DEFAULT_FOLDERS = [
    { key: "Fikih & Ushul", label: "Fikih & Ushul" },
    { key: "Tafsir & Hadits", label: "Tafsir & Hadits" },
    { key: "Pendidikan Islam", label: "Pendidikan Islam" },
    { key: "Ekonomi Syariah", label: "Ekonomi Syariah" },
    { key: "Sejarah & Pemikiran", label: "Sejarah & Pemikiran" },
    { key: "Metodologi & Umum", label: "Metodologi & Umum" }
  ];

  const SEED_ARTIKEL = [
    {
      id: "art_seed_1",
      judul: "Integrasi Maqashid al-Syariah dalam Fatwa Fikih Kontemporer",
      penulis: "Dr. H. Ahmad Fauzi",
      jurnal: "Jurnal Al-Ahkam",
      tahun: "2024",
      vol: "Vol. 34, No. 1, hlm. 45–68",
      doi: "",
      kategori: "Fikih & Ushul",
      kataKunci: "maqashid syariah, fatwa, fikih kontemporer, maslahah",
      abstrak: "Artikel ini mengkaji bagaimana prinsip maqashid al-syariah diterapkan secara proporsional oleh lembaga fatwa modern dalam merespons persoalan transaksi digital, bioetika, dan hukum keluarga tanpa meninggalkan kaidah ushul fikih klasik.",
      isi: "1. Pendahuluan\n\nPerkembangan teknologi digital dan dinamika sosial menuntut ijtihad kolektif yang tetap berpijak pada otoritas nash dan kaidah ushul fikih. Maqashid al-syariah hadir bukan sebagai pengganti teks syar'i, melainkan sebagai kompas penimbangan kemaslahatan (tahqiq al-manath) ketika menghadapi persoalan baru.\n\n2. Metodologi\n\nPenelitian ini menggunakan pendekatan kualitatif-normatif dengan telaah komparatif terhadap dokumen fatwa kontemporer dan literatur turats klasik seperti al-Muwafaqat karya al-Syathibi.\n\n3. Hasil & Pembahasan\n\nTemuan menunjukkan bahwa penerapan maqashid yang tidak terkendali berisiko melonggarkan batas hukum qath'i, sedangkan pendekatan tekstual kaku sering mengabaikan dampak sosial. Titik temu terbaik tercapai melalui verifikasi 'illat hukum dan skala prioritas dharuriyat, hajiyat, serta tahsiniyat.\n\n4. Kesimpulan\n\nMaqashid al-syariah wajib dioperasionalkan dengan disiplin kaidah ushul agar fatwa kontemporer tetap sah secara metodologis sekaligus relevan bagi masyarakat."
    },
    {
      id: "art_seed_2",
      judul: "Metodologi Penelitian Pesantren: Memadukan Turats dan Pendekatan Empiris",
      penulis: "Siti Rahmawati, M.Pd.",
      jurnal: "Jurnal Pendidikan Islam Nusantara",
      tahun: "2025",
      vol: "Vol. 12, No. 2, hlm. 112–134",
      doi: "",
      kategori: "Pendidikan Islam",
      kataKunci: "pesantren, metodologi, turats, riset empiris",
      abstrak: "Kajian ini menawarkan model penelitian terpadu bagi akademisi pesantren dengan menggabungkan kritik teks klasik (bahtsul kutub) dan metode observasi lapangan modern agar karya ilmiah memiliki kedalaman normatif sekaligus validitas sosial.",
      isi: "1. Latar Belakang\n\nTradisi keilmuan pesantren memiliki kekuatan luar biasa dalam pembacaan teks Arab klasik, namun sering menghadapi tantangan ketika harus menyajikan data lapangan dalam format jurnal bereputasi.\n\n2. Kerangka Terpadu\n\nModel integratif terdiri dari tiga tahap: (a) identifikasi masalah riil (tasawwur al-mas'alah), (b) pelacakan teks turats primer beserta perbandingan mazhab, dan (c) uji relevansi empiris melalui wawancara atau studi kasus.\n\n3. Kesimpulan\n\nSinergi antara disiplin turats dan metodologi empiris melahirkan riset keislaman yang orisinal, terukur, dan berdampak langsung bagi kebijakan pendidikan."
    },
    {
      id: "art_seed_3",
      judul: "Tinjauan Akad Murabahah pada Pembiayaan Digital Berbasis Aplikasi",
      penulis: "M. Rizal Hakim, M.E.",
      jurnal: "Jurnal Ekonomi & Perbankan Syariah",
      tahun: "2024",
      vol: "Vol. 19, No. 1, hlm. 77–95",
      doi: "",
      kategori: "Ekonomi Syariah",
      kataKunci: "murabahah, fintech syariah, akad digital, qabdh",
      abstrak: "Penelitian ini menganalisis keabsahan serah terima (qabdh hukmi) dan transparansi harga dalam pembiayaan murabahah digital ditinjau dari perspektif fikih muamalah klasik serta regulasi fatwa DSN-MUI.",
      isi: "1. Pendahuluan\n\nDigitalisasi akad murabahah mempermudah akses pembiayaan mikro, tetapi menimbulkan pertanyaan terkait kejelasan kepemilikan barang sebelum dijual kembali dan validitas ijab-qabul elektronik.\n\n2. Analisis Fikih\n\nBerdasarkan prinsip muamalah, syarat sah murabahah meliputi kepemilikan objek oleh penjual, keterbukaan harga pokok serta margin keuntungan, dan ketiadaan unsur riba atau gharar.\n\n3. Kesimpulan\n\nPembiayaan murabahah digital sah selama mekanisme wakalah dijalankan terpisah dan bukti kepemilikan serta jadwal angsuran ditampilkan transparan sebelum persetujuan akad."
    }
  ];

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadJson(k, fb) {
    try {
      const raw = localStorage.getItem(k);
      if (!raw) return fb;
      const p = JSON.parse(raw);
      return p == null ? fb : p;
    } catch (e) { return fb; }
  }
  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }

  function loadArticles() {
    const raw = loadJson(KUNCI_ARTIKEL, null);
    if (Array.isArray(raw)) return raw;
    saveJson(KUNCI_ARTIKEL, SEED_ARTIKEL);
    return SEED_ARTIKEL.slice();
  }
  function saveArticles(list) {
    saveJson(KUNCI_ARTIKEL, list);
  }
  function loadFolders() {
    const custom = loadJson(KUNCI_FOLDER, []);
    const all = DEFAULT_FOLDERS.slice();
    (Array.isArray(custom) ? custom : []).forEach(function (nm) {
      if (nm && !all.some(function (x) { return x.key.toLowerCase() === nm.toLowerCase(); })) {
        all.push({ key: nm, label: nm, isCustom: true });
      }
    });
    return all;
  }
  function loadReaderCfg() {
    return Object.assign({
      font: "sans",
      size: 16,
      lineHeight: 1.75,
      width: "standard",
      paper: "light"
    }, loadJson(KUNCI_READER_CFG, {}));
  }
  function saveReaderCfg(cfg) {
    saveJson(KUNCI_READER_CFG, cfg);
  }

  function formatSitasi(art, gaya) {
    if (!art) return "";
    const pen = art.penulis || "Penulis Tidak Diketahui";
    const thn = art.tahun || "t.t.";
    const jdl = art.judul || "Tanpa Judul";
    const jrn = art.jurnal || "Jurnal Penelitian";
    const vol = art.vol ? (", " + art.vol) : "";
    const doi = art.doi ? (" " + art.doi) : "";
    if (gaya === "chicago") {
      return pen + '. "' + jdl + '." ' + jrn + (art.vol ? " " + art.vol : "") + " (" + thn + ")." + doi;
    }
    if (gaya === "turabian") {
      return pen + ". " + thn + '. "' + jdl + '." ' + jrn + vol + "." + doi;
    }
    return pen + " (" + thn + "). " + jdl + ". " + jrn + vol + "." + doi;
  }

  let artAktifId = null;
  let folderAktif = "SEMUA";
  let kataCari = "";
  let filterPenulis = "";
  let filterTahun = "";
  let filterStatus = "";

  function getSelectedArticle() {
    const list = loadArticles();
    return list.find(function (a) { return a.id === artAktifId; }) || null;
  }

  function getFilteredArticles() {
    const list = loadArticles();
    return list.filter(function (a) {
      const okFolder = folderAktif === "SEMUA" || (a.kategori || "Metodologi & Umum") === folderAktif;
      if (!okFolder) return false;
      if (filterPenulis && String(a.penulis || "").toLowerCase().indexOf(filterPenulis.toLowerCase()) === -1) return false;
      if (filterTahun && String(a.tahun || "").indexOf(filterTahun) === -1) return false;
      if (filterStatus && (a.statusBaca || "Belum Dibaca") !== filterStatus) return false;
      if (!kataCari) return true;
      const hay = [a.judul, a.penulis, a.jurnal, a.tahun, a.kataKunci, a.abstrak, a.isi, a.turatsLink || ""].join(" ").toLowerCase();
      if (window.mzPnCrossLingualMatch) return window.mzPnCrossLingualMatch(hay, kataCari);
      return hay.indexOf(kataCari.toLowerCase()) !== -1;
    });
  }

  function renderNavTree() {
    const nav = document.getElementById("mzPnNavScroll");
    if (!nav) return;
    const list = loadArticles();
    const folders = loadFolders();
    let html = `
      <div class="mz-exp-nav-item is-all${folderAktif === "SEMUA" ? " active" : ""}" role="button" tabindex="0" onclick="mzPnPilihFolder('SEMUA')">
        <span>📚</span>
        <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Semua Artikel</span>
        <small style="opacity:.7;font-weight:700;">${list.length}</small>
      </div>
    `;
    folders.forEach(function (f) {
      const cnt = list.filter(function (a) { return (a.kategori || "Metodologi & Umum") === f.key; }).length;
      const act = folderAktif === f.key ? " active" : "";
      html += `
        <div class="mz-exp-nav-item${act}" role="button" tabindex="0" onclick="mzPnPilihFolder('${esc(f.key).replace(/'/g, "&#39;")}')">
          <span>${f.isCustom ? "🗂" : "📁"}</span>
          <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(f.label)}</span>
          <small style="opacity:.7;font-weight:700;">${cnt}</small>
        </div>
      `;
    });
    html += `<button type="button" class="mz-exp-add-folder-btn" onclick="mzPnTambahFolder()" style="width:100%;margin-top:8px;">＋ Folder Baru</button>`;
    nav.innerHTML = html;
  }

  function renderBreadcrumb() {
    const bc = document.getElementById("mzPnBreadcrumb");
    if (!bc) return;
    const label = folderAktif === "SEMUA" ? "Semua Artikel" : folderAktif;
    bc.innerHTML = `<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>${esc(label)}</strong>` +
      (kataCari ? `<span class="mz-win11-sep">›</span><span>Cari: "${esc(kataCari)}"</span>` : "");
  }

  function renderArticleList() {
    const wrap = document.getElementById("mzPnListScroll");
    const head = document.getElementById("mzPnListTitle");
    if (!wrap) return;
    const filtered = getFilteredArticles();
    if (head) head.textContent = "ISI FOLDER · " + (folderAktif === "SEMUA" ? "SEMUA ARTIKEL" : folderAktif.toUpperCase()) + " (" + filtered.length + ")";
    if (!filtered.length) {
      wrap.innerHTML = `<div class="mz-exp-empty">Belum ada artikel jurnal di folder ini.<br><small>Tekan <b>Artikel Baru</b> atau <b>OCR</b> untuk menambahkan.</small></div>`;
      return;
    }
    wrap.innerHTML = filtered.map(function (a) {
      const sel = a.id === artAktifId ? " active" : "";
      const words = String(a.isi || "").trim().split(/\s+/).filter(Boolean).length;
      return `
        <div class="mz-exp-list-item${sel}" role="button" tabindex="0" onclick="mzPnPilihArtikel('${esc(a.id)}')">
          <div style="font-weight:800;font-size:13px;line-height:1.35;margin-bottom:3px;">📄 ${esc(a.judul)}</div>
          <div style="font-size:11px;opacity:.82;">${esc(a.penulis || "-")} · <b>${esc(a.jurnal || "Jurnal")}</b> (${esc(a.tahun || "-")})</div>
          <div style="font-size:10px;opacity:.75;margin-top:2px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;"><span>${esc(a.kategori || "Umum")} · ${words} kata</span><span class="mz-pn-status-pill st-${esc(String(a.statusBaca || "Belum Dibaca").toLowerCase().replace(/\s+/g,"-"))}">${esc(a.statusBaca || "Belum Dibaca")}</span></div>
        </div>
      `;
    }).join("");
  }

  function renderPreview(editMode) {
    const wrap = document.getElementById("mzPnPreviewScroll");
    if (!wrap) return;
    const art = getSelectedArticle();
    if (!art) {
      wrap.innerHTML = `
        <div class="mz-exp-empty-preview">
          <span class="mz-exp-empty-ico" aria-hidden="true">📑</span>
          <strong>Belum ada artikel dipilih</strong>
          <p>Pilih folder di kiri, lalu klik salah satu artikel jurnal di tengah untuk melihat sampul, metadata, abstrak, dan sitasi.</p>
        </div>
      `;
      return;
    }
    if (editMode) {
      const folders = loadFolders();
      const fOpts = folders.map(function (f) {
        return `<option value="${esc(f.key)}"${(art.kategori === f.key) ? " selected" : ""}>${esc(f.label)}</option>`;
      }).join("");
      wrap.innerHTML = `
        <div class="mz-pn-edit-form">
          <div style="font-weight:800;font-size:13px;color:var(--pk-accent);margin-bottom:8px;">✎ Edit Informasi Artikel</div>
          <label>Judul Artikel<input id="mzPnEdJudul" value="${esc(art.judul)}"></label>
          <label>Penulis<input id="mzPnEdPenulis" value="${esc(art.penulis)}"></label>
          <label>Nama Jurnal / Prosiding<input id="mzPnEdJurnal" value="${esc(art.jurnal)}"></label>
          <div style="display:grid;grid-template-columns:90px 1fr;gap:8px;">
            <label>Tahun<input id="mzPnEdTahun" value="${esc(art.tahun)}"></label>
            <label>Vol / No / Hal<input id="mzPnEdVol" value="${esc(art.vol)}"></label>
          </div>
          <label>DOI / Tautan (Auto-Fill CrossRef)
            <div style="display:flex;gap:6px;">
              <input id="mzPnEdDoi" value="${esc(art.doi)}" style="flex:1;min-width:0;">
              <button type="button" class="mz-exp-cover-edit-btn" style="white-space:nowrap;" onclick="mzPnFetchDoiKeEdit()">⚡ Isi Otomatis</button>
            </div>
            <small id="mzPnEdDoiStatus" style="font-weight:500;opacity:.75;"></small>
          </label>
          <label>Folder<select id="mzPnEdKat">${fOpts}</select></label>
          <label>Kata Kunci<input id="mzPnEdKey" value="${esc(art.kataKunci)}"></label>
          <label>Abstrak / Ringkasan<textarea id="mzPnEdAbs" rows="4">${esc(art.abstrak)}</textarea></label>
          <label>Isi Artikel<textarea id="mzPnEdIsi" rows="6">${esc(art.isi)}</textarea></label>
          <div style="display:flex;gap:8px;margin-top:10px;">
            <button type="button" class="mz-exp-cover-edit-btn" style="flex:1;" onclick="mzPnSimpanEdit()">💾 Simpan</button>
            <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnBatalEdit()">Batal</button>
          </div>
        </div>
      `;
      return;
    }

    wrap.innerHTML = `
      <div class="mz-exp-cover-stage">
        <div class="mz-exp-cover-frame">
          <div class="mz-exp-cover-default mz-pn-cover-journal">
            <div class="mz-exp-cover-orn">✦ ${esc((art.kategori || "JURNAL").toUpperCase())} · ${esc(art.tahun || "")} ✦</div>
            <div class="mz-exp-cover-title" style="font-size:13px;line-height:1.35;">${esc(art.judul)}</div>
            <div class="mz-exp-cover-line"></div>
            <div class="mz-exp-cover-author">${esc(art.penulis || "-")}</div>
            <div class="mz-exp-cover-footer">${esc((art.jurnal || "ARTIKEL JURNAL").toUpperCase())}</div>
          </div>
        </div>
        <div class="mz-exp-cover-actions">
          <button type="button" class="mz-exp-cover-edit-btn" onclick="mzPnBukaReader('${esc(art.id)}')">📖 Baca Artikel</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnEditInfo()">✎ Edit Info</button>
        </div>
      </div>

      <div class="mz-pn-meta-plain">
        <div><span>Penulis</span><strong>${esc(art.penulis || "-")}</strong></div>
        <div><span>Jurnal</span><strong>${esc(art.jurnal || "-")}</strong></div>
        <div><span>Tahun / Vol</span><strong>${esc(art.tahun || "-")}${art.vol ? " · " + esc(art.vol) : ""}</strong></div>
        <div><span>Folder</span><strong>${esc(art.kategori || "Umum")}</strong></div>
        <div><span>Status Baca</span><strong>
          <select class="mz-pn-status-sel" onchange="mzPnSetStatusBaca('${esc(art.id)}', this.value)">
            <option value="Belum Dibaca"${(art.statusBaca || "Belum Dibaca") === "Belum Dibaca" ? " selected" : ""}>Belum Dibaca</option>
            <option value="Sedang Dibaca"${art.statusBaca === "Sedang Dibaca" ? " selected" : ""}>Sedang Dibaca</option>
            <option value="Sudah Dikutip"${art.statusBaca === "Sudah Dikutip" ? " selected" : ""}>Sudah Dikutip</option>
            <option value="Prioritas"${art.statusBaca === "Prioritas" ? " selected" : ""}>Prioritas</option>
          </select>
        </strong></div>
        ${art.doi ? `<div><span>DOI / Link</span><strong style="display:flex;align-items:center;gap:6px;justify-content:flex-end;"><span>${esc(art.doi)}</span><button type="button" class="mz-exp-cover-reset-btn" style="padding:2px 7px;font-size:10px;" onclick="mzPnSalinDoiAktif('${esc(art.doi).replace(/'/g, "&#39;")}')">Salin</button><button type="button" class="mz-exp-cover-reset-btn" style="padding:2px 7px;font-size:10px;" onclick="mzPnCekValiditasDoi('${esc(art.doi).replace(/'/g, "&#39;")}')">🛡 Cek</button></strong></div>` : ""}
        <div id="mzPnDoiCheckOut" style="display:none;font-size:11px;padding:6px 8px;border-radius:8px;border:1px solid var(--pk-border-strong);background:var(--pk-surface-2);"></div>
        ${art.kataKunci ? `<div><span>Kata Kunci</span><strong>${esc(art.kataKunci)}</strong></div>` : ""}
      </div>

      <div class="mz-pn-abs-box">
        <div class="mz-pn-abs-head">ABSTRAK / RINGKASAN</div>
        <p>${esc(art.abstrak || "Belum ada abstrak.")}</p>
      </div>
      <div id="mzPnAuditBox" class="mz-pn-audit-box" style="display:none;"></div>
      <div class="mz-pn-turats-box">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
          <span style="font-size:10px;font-weight:900;letter-spacing:.08em;color:var(--pk-accent);">🔗 TAUTAN KITAB TURATS</span>
          <button type="button" class="mz-exp-cover-reset-btn" style="padding:2px 8px;font-size:10px;" onclick="mzPnTautkanTurats('${esc(art.id)}')">＋ Tautkan</button>
        </div>
        <div id="mzPnTuratsLinks_${esc(art.id)}" style="font-size:11.5px;line-height:1.5;">${art.turatsLink ? esc(art.turatsLink).replace(/\n/g, "<br>") : '<span style="opacity:.7;">Belum ada tautan kitab turats.</span>'}</div>
        <div style="display:flex;gap:6px;margin-top:6px;">
          <button type="button" class="mz-exp-cover-reset-btn" style="flex:1;font-size:10.5px;" onclick="if(typeof openPage==='function')openPage('maktabah')">📚 Buka Maktabah</button>
          <button type="button" class="mz-exp-cover-reset-btn" style="flex:1;font-size:10.5px;" onclick="if(typeof openPage==='function')openPage('ibarah')">🔎 Cari Ibarat</button>
        </div>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
        <button type="button" class="mz-exp-cover-edit-btn" style="flex:1;" onclick="mzPnSalinSitasi('apa')">📋 Salin Sitasi APA</button>
        <button type="button" class="mz-exp-cover-reset-btn" style="flex:1;" onclick="mzPnBukaPanelInline('pusat')">🔬 Analisis AI &amp; Riset</button>
        <label class="mz-exp-cover-reset-btn" style="flex:1;text-align:center;cursor:pointer;" title="Lampirkan file PDF asli ke IndexedDB">
          📎 Lampirkan PDF
          <input type="file" accept=".pdf,application/pdf" style="display:none;" onchange="mzPnLampirkanPdfAsli('${esc(art.id)}', this)">
        </label>
        <button type="button" class="mz-exp-cover-edit-btn" style="flex:1;" onclick="mzPnBukaPdfAsli('${esc(art.id)}')">📄 Lihat PDF Asli</button>
        <button type="button" class="mz-exp-cover-reset-btn" style="flex:1;" onclick="mzPnAuditIlmiahAI('${esc(art.id)}')">🔬 Audit Bukti AI</button>
      </div>
    `;
  }

  function refreshCmdState() {
    const hasSel = Boolean(getSelectedArticle());
    ["mzPnCmdBaca", "mzPnCmdSalin", "mzPnCmdPindah", "mzPnCmdUbah"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.classList.toggle("is-muted", !hasSel);
    });
  }

  window.mzPnPilihFolder = function (key) {
    folderAktif = key || "SEMUA";
    renderNavTree();
    renderBreadcrumb();
    renderArticleList();
    refreshCmdState();
  };

  window.mzPnPilihArtikel = function (id) {
    artAktifId = id;
    renderArticleList();
    renderPreview(false);
    refreshCmdState();
  };

  window.mzPnToggleCari = function () {
    const bar = document.getElementById("mzPnSearchBar");
    if (!bar) return;
    const open = bar.style.display === "none" || !bar.style.display;
    bar.style.display = open ? "flex" : "none";
    if (open) {
      const inp = document.getElementById("mzPnSearchInput");
      if (inp) inp.focus();
    }
  };

  window.mzPnApplyCari = function (val) {
    kataCari = String(val || "").trim();
    renderBreadcrumb();
    renderArticleList();
  };
  window.mzPnSetExtraFilters = function (pen, thn, kw, st) {
    filterPenulis = String(pen || "").trim();
    filterTahun = String(thn || "").trim();
    if (st != null) filterStatus = String(st).trim();
    if (kw != null) kataCari = String(kw).trim();
    renderBreadcrumb();
    renderArticleList();
  };

  window.mzPnTambahFolder = function () {
    const nm = (prompt("Nama folder penelitian baru:") || "").trim();
    if (!nm) return;
    const custom = loadJson(KUNCI_FOLDER, []);
    if (!custom.some(function (x) { return x.toLowerCase() === nm.toLowerCase(); })) {
      custom.push(nm);
      saveJson(KUNCI_FOLDER, custom);
    }
    folderAktif = nm;
    renderNavTree();
    renderBreadcrumb();
    renderArticleList();
  };

  window.mzPnHapusAksi = function () {
    const art = getSelectedArticle();
    if (art) {
      if (!confirm('Hapus artikel "' + art.judul + '"?')) return;
      saveArticles(loadArticles().filter(function (a) { return a.id !== art.id; }));
      artAktifId = null;
      renderNavTree();
      renderArticleList();
      renderPreview(false);
      refreshCmdState();
      return;
    }
    const custom = loadJson(KUNCI_FOLDER, []);
    if (folderAktif !== "SEMUA" && custom.indexOf(folderAktif) !== -1) {
      if (!confirm('Hapus folder manual "' + folderAktif + '"?')) return;
      saveJson(KUNCI_FOLDER, custom.filter(function (x) { return x !== folderAktif; }));
      folderAktif = "SEMUA";
      renderNavTree();
      renderBreadcrumb();
      renderArticleList();
    } else {
      alert("Pilih artikel terlebih dahulu (atau pilih folder manual) untuk dihapus.");
    }
  };

  window.mzPnEditInfo = function () {
    if (!getSelectedArticle()) { alert("Pilih artikel terlebih dahulu."); return; }
    renderPreview(true);
  };
  window.mzPnBatalEdit = function () { renderPreview(false); };
  window.mzPnSimpanEdit = function () {
    const art = getSelectedArticle();
    if (!art) return;
    const list = loadArticles();
    const idx = list.findIndex(function (a) { return a.id === art.id; });
    if (idx === -1) return;
    list[idx] = Object.assign({}, list[idx], {
      judul: (document.getElementById("mzPnEdJudul")?.value || art.judul).trim(),
      penulis: (document.getElementById("mzPnEdPenulis")?.value || "").trim(),
      jurnal: (document.getElementById("mzPnEdJurnal")?.value || "").trim(),
      tahun: (document.getElementById("mzPnEdTahun")?.value || "").trim(),
      vol: (document.getElementById("mzPnEdVol")?.value || "").trim(),
      doi: (document.getElementById("mzPnEdDoi")?.value || "").trim(),
      kategori: document.getElementById("mzPnEdKat")?.value || art.kategori,
      kataKunci: (document.getElementById("mzPnEdKey")?.value || "").trim(),
      abstrak: (document.getElementById("mzPnEdAbs")?.value || "").trim(),
      isi: document.getElementById("mzPnEdIsi")?.value || ""
    });
    saveArticles(list);
    renderNavTree();
    renderArticleList();
    renderPreview(false);
    if (typeof mzShowToast === "function") mzShowToast("Informasi artikel berhasil diperbarui.");
  };

  window.mzPnPindahArtikel = function () {
    const art = getSelectedArticle();
    if (!art) { alert("Pilih artikel terlebih dahulu."); return; }
    const folders = loadFolders().map(function (f) { return f.key; });
    const target = (prompt("Pindahkan ke folder:\n" + folders.join(" | "), art.kategori || "Metodologi & Umum") || "").trim();
    if (!target) return;
    const list = loadArticles();
    const idx = list.findIndex(function (a) { return a.id === art.id; });
    if (idx !== -1) {
      list[idx].kategori = target;
      saveArticles(list);
      const custom = loadJson(KUNCI_FOLDER, []);
      if (!DEFAULT_FOLDERS.some(function (f) { return f.key === target; }) && custom.indexOf(target) === -1) {
        custom.push(target);
        saveJson(KUNCI_FOLDER, custom);
      }
      renderNavTree();
      renderArticleList();
      renderPreview(false);
    }
  };

  window.mzPnSalinSitasi = function (gaya) {
    const art = getSelectedArticle();
    if (!art) { alert("Pilih artikel terlebih dahulu."); return; }
    const txt = formatSitasi(art, gaya || "apa");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () {
        if (typeof mzShowToast === "function") mzShowToast("Sitasi " + String(gaya || "APA").toUpperCase() + " disalin!");
        else alert("Disalin:\n" + txt);
      }).catch(function () { alert(txt); });
    } else {
      alert(txt);
    }
  };

  window.mzPnArtikelBaruModal = function () {
    const old = document.getElementById("mzPnNewArtModal");
    if (old) old.remove();
    const folders = loadFolders();
    const fOpts = folders.map(function (f) {
      return `<option value="${esc(f.key)}"${folderAktif === f.key ? " selected" : ""}>${esc(f.label)}</option>`;
    }).join("");
    const modal = document.createElement("div");
    modal.id = "mzPnNewArtModal";
    modal.className = "mz-pn-modal-backdrop";
    modal.innerHTML = `
      <div class="mz-pn-modal-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <strong style="font-size:15px;color:var(--pk-accent);">📄 Tambah Artikel Jurnal Baru</strong>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="document.getElementById('mzPnNewArtModal').remove()">✕</button>
        </div>
        <div class="mz-pn-edit-form">
          <label>Judul Artikel *<input id="mzPnNewJudul" placeholder="Contoh: Hukum Transaksi Digital dalam Fikih Syafi'i"></label>
          <label>Penulis *<input id="mzPnNewPenulis" placeholder="Nama penulis"></label>
          <label>Nama Jurnal / Prosiding<input id="mzPnNewJurnal" placeholder="Contoh: Jurnal Al-Ahkam"></label>
          <div style="display:grid;grid-template-columns:90px 1fr;gap:8px;">
            <label>Tahun<input id="mzPnNewTahun" value="${new Date().getFullYear()}"></label>
            <label>Vol / No / Hal<input id="mzPnNewVol" placeholder="Vol. 10, No. 1, hlm. 1–20"></label>
          </div>
          <label>DOI Auto-Fill (Isi Otomatis dari CrossRef)
            <div style="display:flex;gap:6px;">
              <input id="mzPnNewDoi" placeholder="Contoh: 10.15642/ahkam.2024... atau https://doi.org/..." style="flex:1;min-width:0;">
              <button type="button" class="mz-exp-cover-edit-btn" style="white-space:nowrap;" onclick="mzPnFetchDoiKeForm()">⚡ Isi Otomatis</button>
            </div>
            <small id="mzPnDoiStatus" style="font-weight:500;opacity:.75;"></small>
          </label>
          <label>Folder<select id="mzPnNewKat">${fOpts}</select></label>
          <label>Kata Kunci<input id="mzPnNewKey" placeholder="fikih, digital, muamalah"></label>
          <label>Abstrak / Ringkasan<textarea id="mzPnNewAbs" rows="3" placeholder="Ringkasan singkat artikel..."></textarea></label>
          <label>Isi Artikel / Hasil Ekstrak PDF<textarea id="mzPnNewIsi" rows="5" placeholder="Tempel teks artikel atau unggah file PDF/TXT/gambar OCR di bawah..."></textarea><small id="mzPnImportFileStatus" style="font-weight:500;opacity:.75;"></small></label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">
            <label class="mz-exp-cover-reset-btn" style="cursor:pointer;">
              📄 Ekstrak PDF/TXT
              <input type="file" accept=".pdf,.txt,image/*" style="display:none;" onchange="mzPnImporFileKeForm(this)">
            </label>
            <button type="button" class="mz-exp-cover-edit-btn" style="flex:1;" onclick="mzPnSimpanArtikelBaru()">💾 Simpan Artikel</button>
          </div>
        </div>
      </div>
    `;
    modal.addEventListener("click", function (ev) { if (ev.target === modal) modal.remove(); });
    document.body.appendChild(modal);
  };

  window.mzPnImporFileKeForm = async function (inputEl) {
    const file = inputEl && inputEl.files && inputEl.files[0];
    if (!file) return;
    const isiEl = document.getElementById("mzPnNewIsi");
    const jdlEl = document.getElementById("mzPnNewJudul");
    const stEl = document.getElementById("mzPnImportFileStatus");
    if (jdlEl && !jdlEl.value.trim()) jdlEl.value = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ");
    const setSt = function (msg) { if (stEl) stEl.textContent = msg; };
    try {
      if (file.type === "text/plain" || /\.(txt|md|csv)$/i.test(file.name)) {
        setSt("⏳ Membaca file teks...");
        const txt = await file.text();
        if (isiEl) isiEl.value = txt;
        setSt("✅ Teks berhasil dimuat (" + txt.length.toLocaleString("id-ID") + " karakter).");
      } else if (/\.pdf$/i.test(file.name) && window.MZEditorTools && typeof window.MZEditorTools.pdfKeTarget === "function") {
        setSt("⏳ Mengekstrak teks PDF...");
        const txt = await window.MZEditorTools.pdfKeTarget(file, "mzPnNewIsi", { statusEl: stEl });
        if (!txt && isiEl && !isiEl.value.trim()) {
          isiEl.value = "(PDF tidak mengandung teks terbaca — coba foto/OCR halaman PDF)";
        }
        setSt(txt ? ("✅ PDF berhasil diekstrak (" + txt.length.toLocaleString("id-ID") + " karakter).") : "⚠ PDF tidak berisi teks terbaca (kemungkinan hasil scan gambar).");
      } else if ((/^image\//i.test(file.type) || /\.(png|jpe?g|webp|bmp|gif)$/i.test(file.name)) && window.MZEditorTools && typeof window.MZEditorTools.ocrKeTarget === "function") {
        setSt("⏳ Menjalankan OCR pada gambar...");
        const txt = await window.MZEditorTools.ocrKeTarget(file, "mzPnNewIsi", { lang: "ara+ind+eng", statusEl: stEl });
        setSt(txt ? ("✅ OCR selesai (" + String(txt).length.toLocaleString("id-ID") + " karakter).") : "⚠ Tidak ada teks terbaca dari gambar.");
      } else {
        setSt("⚠ Format tidak didukung atau mesin OCR/PDF belum siap.");
        alert("Format file didukung: .txt, .pdf, atau gambar OCR (.png/.jpg/.webp).");
      }
    } catch (e) {
      setSt("❌ Gagal membaca file: " + (e.message || e));
      if (isiEl && !isiEl.value.trim()) isiEl.value = "Gagal membaca file: " + (e.message || e);
    } finally {
      if (inputEl) inputEl.value = "";
    }
  };

  window.mzPnSimpanArtikelBaru = function () {
    const judul = (document.getElementById("mzPnNewJudul")?.value || "").trim();
    const penulis = (document.getElementById("mzPnNewPenulis")?.value || "").trim() || "Penulis";
    if (!judul) { alert("Judul artikel wajib diisi."); return; }
    const item = {
      id: "art_" + Date.now(),
      judul: judul,
      penulis: penulis,
      jurnal: (document.getElementById("mzPnNewJurnal")?.value || "").trim() || "Jurnal Penelitian",
      tahun: (document.getElementById("mzPnNewTahun")?.value || "").trim() || String(new Date().getFullYear()),
      vol: (document.getElementById("mzPnNewVol")?.value || "").trim(),
      doi: (document.getElementById("mzPnNewDoi")?.value || "").trim(),
      kategori: document.getElementById("mzPnNewKat")?.value || "Metodologi & Umum",
      kataKunci: (document.getElementById("mzPnNewKey")?.value || "").trim(),
      abstrak: (document.getElementById("mzPnNewAbs")?.value || "").trim(),
      isi: document.getElementById("mzPnNewIsi")?.value || ""
    };
    const list = loadArticles();
    list.unshift(item);
    saveArticles(list);
    artAktifId = item.id;
    folderAktif = item.kategori;
    const modal = document.getElementById("mzPnNewArtModal");
    if (modal) modal.remove();
    renderNavTree();
    renderBreadcrumb();
    renderArticleList();
    renderPreview(false);
    refreshCmdState();
    if (typeof mzShowToast === "function") mzShowToast("Artikel jurnal berhasil ditambahkan!");
  };

  /* ---- RUANG BACA ARTIKEL JURNAL (PENGATURAN BACA BERBEDA DARI KITAB TURATS) ---- */
  window.mzPnBukaReader = function (id) {
    const art = id ? loadArticles().find(function (a) { return a.id === id; }) : getSelectedArticle();
    if (!art) { alert("Pilih artikel jurnal terlebih dahulu."); return; }
    artAktifId = art.id;
    const old = document.getElementById("mzArtikelReaderOverlay");
    if (old) old.remove();

    const cfg = loadReaderCfg();
    const ov = document.createElement("div");
    ov.id = "mzArtikelReaderOverlay";
    ov.className = "mz-pn-reader paper-" + cfg.paper;

    const applyCfg = function () {
      const c = loadReaderCfg();
      ov.className = "mz-pn-reader paper-" + c.paper;
      const body = ov.querySelector(".mz-pn-reader-article");
      if (!body) return;
      const fontMap = {
        sans: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
        serif: 'Georgia, "Times New Roman", serif',
        calibri: 'Calibri, "Segoe UI", Arial, sans-serif'
      };
      const wMap = { focus: "680px", standard: "860px", full: "100%" };
      body.style.fontFamily = fontMap[c.font] || fontMap.sans;
      body.style.fontSize = c.size + "px";
      body.style.lineHeight = String(c.lineHeight);
      body.style.maxWidth = wMap[c.width] || "860px";
    };

    const isiPar = String(art.isi || art.abstrak || "Belum ada isi teks artikel.")
      .split(/\n{2,}/)
      .map(function (p) {
        const clean = p.trim();
        if (!clean) return "";
        if (/^\d+\.\s+/.test(clean) && clean.length < 90) return `<h3>${esc(clean)}</h3>`;
        return `<p>${esc(clean).replace(/\n/g, "<br>")}</p>`;
      }).join("");

    ov.innerHTML = `
      <div class="mz-pn-reader-bar">
        <button type="button" class="mz-exp-back-btn" onclick="document.getElementById('mzArtikelReaderOverlay').remove()">← Kembali</button>
        <div class="mz-pn-reader-title">${esc(art.judul)}</div>
        <button type="button" class="mz-exp-cover-reset-btn" id="mzPnBtnSaveQuote" title="Simpan kalimat yang diblok sebagai kutipan">🟡 Kutip</button>
        <button type="button" class="mz-exp-cover-reset-btn" id="mzPnBtnToggleQuotes" title="Daftar kutipan &amp; catatan">📝</button>
        <button type="button" class="mz-exp-cover-reset-btn" id="mzPnBtnToggleArtAI" title="Ringkas IMRAD &amp; Tanya AI">✦ AI</button>
        <button type="button" class="mz-exp-cover-reset-btn" id="mzPnBtnToggleCfg" title="Setelan Baca Jurnal">⚙</button>
        <button type="button" class="mz-exp-cover-edit-btn" id="mzPnBtnPrintArt">🖨 PDF</button>
      </div>
      <div class="mz-pn-reader-cfg" id="mzPnReaderCfgPanel" style="display:none;">
        <div class="mz-pn-cfg-group">
          <span>Font Akademik</span>
          <select id="mzPnCfgFont">
            <option value="sans"${cfg.font === "sans" ? " selected" : ""}>Sans Modern</option>
            <option value="serif"${cfg.font === "serif" ? " selected" : ""}>Serif Jurnal</option>
            <option value="calibri"${cfg.font === "calibri" ? " selected" : ""}>Calibri</option>
          </select>
        </div>
        <div class="mz-pn-cfg-group">
          <span>Ukuran (<b id="mzPnCfgSzLbl">${cfg.size}px</b>)</span>
          <input type="range" id="mzPnCfgSize" min="13" max="22" step="1" value="${cfg.size}">
        </div>
        <div class="mz-pn-cfg-group">
          <span>Spasi Baris</span>
          <select id="mzPnCfgLh">
            <option value="1.45"${Number(cfg.lineHeight) === 1.45 ? " selected" : ""}>Rapat (1.45)</option>
            <option value="1.75"${Number(cfg.lineHeight) === 1.75 ? " selected" : ""}>Standar (1.75)</option>
            <option value="2.05"${Number(cfg.lineHeight) === 2.05 ? " selected" : ""}>Lega (2.05)</option>
          </select>
        </div>
        <div class="mz-pn-cfg-group">
          <span>Lebar Kolom</span>
          <select id="mzPnCfgW">
            <option value="focus"${cfg.width === "focus" ? " selected" : ""}>Fokus (680px)</option>
            <option value="standard"${cfg.width === "standard" ? " selected" : ""}>Standar (860px)</option>
            <option value="full"${cfg.width === "full" ? " selected" : ""}>Penuh (100%)</option>
          </select>
        </div>
        <div class="mz-pn-cfg-group">
          <span>Kertas Baca</span>
          <select id="mzPnCfgPaper">
            <option value="light"${cfg.paper === "light" ? " selected" : ""}>Putih Jurnal</option>
            <option value="sepia"${cfg.paper === "sepia" ? " selected" : ""}>Krem Hangat</option>
            <option value="dark"${cfg.paper === "dark" ? " selected" : ""}>Gelap Malam</option>
          </select>
        </div>
        <div class="mz-pn-cfg-group">
          <span>Salin Sitasi</span>
          <div style="display:flex;gap:4px;">
            <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnSalinSitasi('apa')">APA</button>
            <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnSalinSitasi('chicago')">Chicago</button>
            <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnSalinSitasi('turabian')">Turabian</button>
          </div>
        </div>
      </div>
      <div class="mz-pn-reader-drawer" id="mzPnQuoteDrawer" style="display:none;">
        <div class="mz-pn-drawer-head">
          <strong>🟡 Catatan Kutipan &amp; Stabilo Artikel</strong>
          <button type="button" class="mz-exp-cover-reset-btn" style="padding:2px 8px;font-size:11px;" onclick="document.getElementById('mzPnQuoteDrawer').style.display='none'">Tutup</button>
        </div>
        <div id="mzPnQuoteList" class="mz-pn-drawer-body"></div>
      </div>
      <div class="mz-pn-reader-drawer" id="mzPnArtAIDrawer" style="display:none;">
        <div class="mz-pn-drawer-head">
          <strong>✦ Asisten AI Artikel (IMRAD &amp; Analisis Cepat)</strong>
          <button type="button" class="mz-exp-cover-reset-btn" style="padding:2px 8px;font-size:11px;" onclick="document.getElementById('mzPnArtAIDrawer').style.display='none'">Tutup</button>
        </div>
        <div class="mz-pn-drawer-body">
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
            <button type="button" class="mz-exp-cover-edit-btn" onclick="mzPnJalankanAIArtikel('imrad')">Ringkas IMRAD</button>
            <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnJalankanAIArtikel('gap')">Celah Riset &amp; Novelty</button>
            <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnJalankanAIArtikel('turats')">Tinjauan Fikih Turats</button>
          </div>
          <div style="display:flex;gap:6px;margin-bottom:8px;">
            <input id="mzPnArtAIInput" placeholder="Tanyakan sesuatu tentang artikel ini..." style="flex:1;min-width:0;padding:7px 10px;border-radius:8px;border:1px solid rgba(201,161,72,0.45);background:#0f1b17;color:#f5f1e6;">
            <button type="button" class="mz-exp-cover-edit-btn" onclick="mzPnJalankanAIArtikel('tanya')">Kirim</button>
          </div>
          <div id="mzPnArtAIOutput" class="mz-pn-ai-out">Pilih aksi di atas atau tulis pertanyaan terkait artikel ini.</div>
        </div>
      </div>
      <div class="mz-pn-reader-scroll">
        <article class="mz-pn-reader-article">
          <header class="mz-pn-art-header">
            <div class="mz-pn-art-kicker">${esc(art.jurnal || "JURNAL PENELITIAN")} · ${esc(art.tahun || "")}${art.vol ? " · " + esc(art.vol) : ""}</div>
            <h1>${esc(art.judul)}</h1>
            <div class="mz-pn-art-author">${esc(art.penulis || "-")}</div>
            ${art.abstrak ? `<div class="mz-pn-art-abs"><b>Abstrak:</b> ${esc(art.abstrak)}</div>` : ""}
          </header>
          <div class="mz-pn-art-body">${isiPar}</div>
          <footer class="mz-pn-art-cite">
            <b>Referensi / Sitasi (APA 7):</b><br>${esc(formatSitasi(art, "apa"))}
          </footer>
        </article>
      </div>
    `;
    document.body.appendChild(ov);
    applyCfg();

    if (typeof window.mzPnRenderQuotesForArticle === "function") {
      window.mzPnActiveReaderArt = art;
      window.mzPnLastArtAI = "";
      window.mzPnRenderQuotesForArticle(art.id);
    }
    ov.querySelector("#mzPnBtnSaveQuote").onclick = function () {
      window.mzPnSimpanKutipanAktif && window.mzPnSimpanKutipanAktif(art);
    };
    ov.querySelector("#mzPnBtnToggleQuotes").onclick = function () {
      const d = ov.querySelector("#mzPnQuoteDrawer");
      const ai = ov.querySelector("#mzPnArtAIDrawer");
      if (ai) ai.style.display = "none";
      d.style.display = d.style.display === "none" ? "block" : "none";
      if (d.style.display === "block" && window.mzPnRenderQuotesForArticle) window.mzPnRenderQuotesForArticle(art.id);
    };
    ov.querySelector("#mzPnBtnToggleArtAI").onclick = function () {
      const d = ov.querySelector("#mzPnArtAIDrawer");
      const q = ov.querySelector("#mzPnQuoteDrawer");
      if (q) q.style.display = "none";
      d.style.display = d.style.display === "none" ? "block" : "none";
    };
    ov.querySelector("#mzPnBtnToggleCfg").onclick = function () {
      const p = ov.querySelector("#mzPnReaderCfgPanel");
      p.style.display = p.style.display === "none" ? "grid" : "none";
    };
    ov.querySelector("#mzPnBtnPrintArt").onclick = function () {
      const htmlPrint =
        '<div class="turn"><h3>' + esc(art.penulis || "-") + ' · ' + esc(art.jurnal || "") + ' (' + esc(art.tahun || "") + ')</h3>' +
        (art.abstrak ? '<p><b>Abstrak:</b> ' + esc(art.abstrak) + '</p>' : '') +
        isiPar +
        '<p><b>Sitasi (APA 7):</b> ' + esc(formatSitasi(art, "apa")) + '</p></div>';
      window.MZEditorTools && window.MZEditorTools.eksporCetakPDF(art.judul, htmlPrint, { isHtml: true });
    };
    const bindCfg = function (sel, key, transform) {
      const el = ov.querySelector(sel);
      if (!el) return;
      el.addEventListener("input", function () {
        const c = loadReaderCfg();
        c[key] = transform ? transform(el.value) : el.value;
        saveReaderCfg(c);
        if (key === "size") {
          const lb = ov.querySelector("#mzPnCfgSzLbl");
          if (lb) lb.textContent = c.size + "px";
        }
        applyCfg();
      });
    };
    bindCfg("#mzPnCfgFont", "font");
    bindCfg("#mzPnCfgSize", "size", Number);
    bindCfg("#mzPnCfgLh", "lineHeight", Number);
    bindCfg("#mzPnCfgW", "width");
    bindCfg("#mzPnCfgPaper", "paper");
  };

  function setActiveCmdBtn(mode) {
    const map = {
      koleksi: "mzPnCmdKoleksi",
      pusat: "mzPnCmdPusat",
      studio: "mzPnCmdLab",
      referensi: "mzPnCmdRef",
      pustaka: "mzPnCmdPustaka",
      draf: "mzPnCmdDraf",
      matriks: "mzPnCmdMatriks",
      online: "mzPnCmdOnline",
      backup: "mzPnCmdBackup",
      multi: "mzPnCmdMulti",
      peta: "mzPnCmdPeta",
      publik: "mzPnCmdPublik",
      studio_poster: "mzPnCmdStudio"
    };
    Object.keys(map).forEach(function (k) {
      const el = document.getElementById(map[k]);
      if (el) el.classList.toggle("is-active", k === mode);
    });
  }

  window.mzPnBukaPanelInline = function (modul) {
    const grid = document.querySelector(".mz-exp-root .mz-exp-grid");
    const searchBar = document.getElementById("mzPnSearchBar");
    const wrap = document.getElementById("mzPnInlineToolWrap");
    const titleEl = document.getElementById("mzPnInlineToolTitle");
    const bc = document.getElementById("mzPnBreadcrumb");
    if (!wrap) return;

    const labels = {
      pusat: "01. PUSAT PENELITIAN AI",
      studio: "03. LABORATORIUM ANALISIS ILMIAH",
      referensi: "04. MESIN REFERENSI & DAFTAR PUSTAKA"
    };
    if (grid) grid.style.display = "none";
    if (searchBar) searchBar.style.display = "none";
    wrap.style.display = "flex";
    if (titleEl) titleEl.textContent = labels[modul] || "MODUL PENELITIAN";
    if (bc) bc.innerHTML = `<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>${esc(labels[modul] || modul)}</strong>`;
    setActiveCmdBtn(modul);

    if (typeof window.bukaModulPenelitian === "function") {
      window.bukaModulPenelitian(modul);
    }
  };

  window.mzPnTutupPanelInline = function () {
    const grid = document.querySelector(".mz-exp-root .mz-exp-grid");
    const wrap = document.getElementById("mzPnInlineToolWrap");
    if (wrap) wrap.style.display = "none";
    if (grid) grid.style.display = "";
    setActiveCmdBtn("koleksi");
    renderBreadcrumb();
  };

  window.MZAI_MODULES = window.MZAI_MODULES || {};
  window.MZAI_MODULES.penelitian = function (content) {
    document.body.classList.add("in-maktabah");
    const btnOuterBack = document.getElementById("btnPageBack");
    if (btnOuterBack) btnOuterBack.style.display = "none";

    folderAktif = "SEMUA";
    kataCari = "";
    const list = loadArticles();
    artAktifId = list.length ? list[0].id : null;

    content.innerHTML = `
      <div class="mz-exp-root">
        <div class="mz-exp-topbar">
          <div class="mz-exp-title-group">
            <span class="mz-exp-badge">PENELITIAN</span>
            <div>
              <h2>PUSTAKA ARTIKEL &amp; PENELITIAN</h2>
              <p>Perpustakaan Digital Artikel Jurnal &amp; Kajian Ilmiah</p>
            </div>
          </div>
          <button type="button" class="mz-exp-back-btn" onclick="document.body.classList.remove('in-maktabah');handlePageBack()">← Kembali</button>
        </div>

        <div class="mz-exp-cmdbar">
          <div class="mz-exp-cmds">
            <button type="button" class="mz-exp-cmd" id="mzPnCmdBaca" onclick="mzPnBukaReader()" title="Baca Artikel Jurnal">
              <span class="mz-exp-cmd-ico" aria-hidden="true">📖</span>
              <span>Baca</span>
            </button>
            <button type="button" class="mz-exp-cmd" id="mzPnCmdCari" onclick="mzPnToggleCari()" title="Cari Artikel Jurnal">
              <span class="mz-exp-cmd-ico" aria-hidden="true">🔎</span>
              <span>Cari</span>
            </button>
            <button type="button" class="mz-exp-cmd" onclick="mzPnArtikelBaruModal()" title="Tambah Artikel Jurnal Baru">
              <span class="mz-exp-cmd-ico" aria-hidden="true">📄</span>
              <span>Artikel Baru</span>
            </button>
            <button type="button" class="mz-exp-cmd" onclick="mzPnArtikelBaruModal()" title="OCR / Ekstrak PDF Jurnal">
              <span class="mz-exp-cmd-ico" aria-hidden="true">📷</span>
              <span>OCR</span>
            </button>
            <span class="mz-exp-cmd-sep" aria-hidden="true"></span>
            <button type="button" class="mz-exp-cmd" id="mzPnCmdSalin" onclick="mzPnSalinSitasi('apa')" title="Salin Sitasi APA">
              <span class="mz-exp-cmd-ico" aria-hidden="true">📋</span>
              <span>Salin</span>
            </button>
            <button type="button" class="mz-exp-cmd" id="mzPnCmdPindah" onclick="mzPnPindahArtikel()" title="Pindahkan Artikel ke Folder Lain">
              <span class="mz-exp-cmd-ico" aria-hidden="true">📁</span>
              <span>Pindah</span>
            </button>
            <button type="button" class="mz-exp-cmd" id="mzPnCmdUbah" onclick="mzPnEditInfo()" title="Ubah Metadata Artikel">
              <span class="mz-exp-cmd-ico" aria-hidden="true">✏️</span>
              <span>Ubah</span>
            </button>
            <button type="button" class="mz-exp-cmd" onclick="mzPnHapusAksi()" title="Hapus Artikel / Folder Manual">
              <span class="mz-exp-cmd-ico" aria-hidden="true">🗑️</span>
              <span>Hapus</span>
            </button>
            <span class="mz-exp-cmd-sep" aria-hidden="true"></span>
            <button type="button" class="mz-exp-cmd is-active" id="mzPnCmdKoleksi" onclick="mzPnTutupPanelInline()" title="Daftar Pustaka Artikel">
              <span class="mz-exp-cmd-ico" aria-hidden="true">🗂</span>
              <span>Koleksi</span>
            </button>
            <button type="button" class="mz-exp-cmd" id="mzPnCmdPusat" onclick="mzPnBukaPanelInline('pusat')" title="01. Pusat Penelitian AI">
              <span class="mz-exp-cmd-ico" aria-hidden="true">🔬</span>
              <span>Pusat Riset</span>
            </button>
            <button type="button" class="mz-exp-cmd" id="mzPnCmdLab" onclick="mzPnBukaPanelInline('studio')" title="03. Laboratorium Analisis Ilmiah">
              <span class="mz-exp-cmd-ico" aria-hidden="true">⚖️</span>
              <span>Lab Analisis</span>
            </button>
            <button type="button" class="mz-exp-cmd" id="mzPnCmdRef" onclick="mzPnBukaPanelInline('referensi')" title="04. Mesin Referensi">
              <span class="mz-exp-cmd-ico" aria-hidden="true">📚</span>
              <span>Referensi</span>
            </button>
            <span class="mz-exp-cmd-sep" aria-hidden="true"></span>
            <button type="button" class="mz-exp-cmd" id="mzPnCmdPustaka" onclick="mzPnBukaProPanel('pustaka')" title="Pengelola Daftar Pustaka &amp; BibTeX">
              <span class="mz-exp-cmd-ico" aria-hidden="true">🧾</span>
              <span>Pustaka</span>
            </button>
            <button type="button" class="mz-exp-cmd" id="mzPnCmdDraf" onclick="mzPnBukaProPanel('draf')" title="Template Draf Karya Ilmiah">
              <span class="mz-exp-cmd-ico" aria-hidden="true">📝</span>
              <span>Draf Karya</span>
            </button>
            <button type="button" class="mz-exp-cmd" id="mzPnCmdMatriks" onclick="mzPnBukaMegaPanel('matriks')" title="Matriks Sintesis Literatur">
              <span class="mz-exp-cmd-ico" aria-hidden="true">📊</span>
              <span>Matriks</span>
            </button>
            <button type="button" class="mz-exp-cmd" id="mzPnCmdOnline" onclick="mzPnBukaMegaPanel('online')" title="Cari Jurnal Online (CrossRef)">
              <span class="mz-exp-cmd-ico" aria-hidden="true">🌐</span>
              <span>Cari Online</span>
            </button>
            <button type="button" class="mz-exp-cmd" id="mzPnCmdMulti" onclick="mzPnBukaV92Panel('multi')" title="Tanya AI Lintas Banyak Artikel (Multi-Paper Chat)">
              <span class="mz-exp-cmd-ico" aria-hidden="true">🧠</span>
              <span>Multi-AI</span>
            </button>
            <button type="button" class="mz-exp-cmd" id="mzPnCmdPeta" onclick="mzPnBukaV92Panel('peta')" title="Peta Keterkaitan Literatur &amp; Tren Tahun">
              <span class="mz-exp-cmd-ico" aria-hidden="true">🕸</span>
              <span>Peta Riset</span>
            </button>
            <button type="button" class="mz-exp-cmd" id="mzPnCmdPublik" onclick="mzPnBukaV95Panel('publik')" title="Feed Publikasi Ilmiah Komunitas (Open Access)">
              <span class="mz-exp-cmd-ico" aria-hidden="true">🏛</span>
              <span>Publikasi</span>
            </button>
            <button type="button" class="mz-exp-cmd" id="mzPnCmdStudio" onclick="mzPnBukaV95Panel('studio_poster')" title="Studio Poster &amp; Kartu Kutipan Ilmiah (ala Canva)">
              <span class="mz-exp-cmd-ico" aria-hidden="true">🎨</span>
              <span>Studio</span>
            </button>
            <button type="button" class="mz-exp-cmd" id="mzPnCmdBackup" onclick="mzPnBukaMegaPanel('backup')" title="Backup &amp; Restore JSON Pustaka">
              <span class="mz-exp-cmd-ico" aria-hidden="true">💾</span>
              <span>Backup</span>
            </button>
          </div>
          <div class="mz-exp-crumb-wrap" id="mzPnBreadcrumb">
            <span>🏠 Penelitian</span>
            <span class="mz-win11-sep">›</span>
            <strong>Semua Artikel</strong>
          </div>
        </div>

        <div id="mzPnSearchBar" class="mz-pn-search-bar" style="display:none;flex-wrap:wrap;">
          <input id="mzPnSearchInput" type="search" placeholder="Cari judul, jurnal, kata kunci, atau abstrak..." oninput="mzPnApplyCari(this.value)" style="min-width:180px;">
          <input id="mzPnFilterPenulis" type="search" placeholder="Filter penulis..." oninput="mzPnApplyFilterExtra()" style="max-width:150px;">
          <input id="mzPnFilterTahun" type="search" placeholder="Tahun..." oninput="mzPnApplyFilterExtra()" style="max-width:90px;">
          <select id="mzPnFilterStatus" onchange="mzPnApplyFilterExtra()" style="max-width:140px;padding:6px 8px;border-radius:8px;border:1px solid var(--pk-border-strong);background:var(--pk-surface-1);color:var(--pk-text);font-size:12px;">
            <option value="">Semua Status</option>
            <option value="Belum Dibaca">Belum Dibaca</option>
            <option value="Sedang Dibaca">Sedang Dibaca</option>
            <option value="Sudah Dikutip">Sudah Dikutip</option>
            <option value="Prioritas">Prioritas</option>
          </select>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnResetFilters()">Reset</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnToggleCari()">Tutup</button>
        </div>

        <div class="mz-exp-grid">
          <aside class="mz-exp-pane mz-exp-nav" aria-label="Folder Koleksi Artikel">
            <div class="mz-exp-pane-head">FOLDER KOLEKSI</div>
            <div class="mz-exp-nav-scroll" id="mzPnNavScroll"></div>
          </aside>

          <section class="mz-exp-pane mz-exp-list" aria-label="Daftar Artikel Jurnal">
            <div class="mz-exp-pane-head">
              <span id="mzPnListTitle">ISI FOLDER · SEMUA ARTIKEL</span>
            </div>
            <div class="mz-exp-list-scroll" id="mzPnListScroll"></div>
          </section>

          <aside class="mz-exp-pane mz-exp-preview" aria-label="Pratinjau Artikel Jurnal">
            <div class="mz-exp-pane-head">
              <span>PRATINJAU ARTIKEL JURNAL</span>
            </div>
            <div class="mz-exp-preview-scroll" id="mzPnPreviewScroll"></div>
          </aside>
        </div>

        <section id="mzPnInlineToolWrap" class="mz-exp-pane mz-pn-inline-tool" style="display:none;" aria-label="Panel Riset Penelitian">
          <div class="mz-exp-pane-head" style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span id="mzPnInlineToolTitle">MODUL PENELITIAN</span>
            <button type="button" class="mz-exp-cover-reset-btn" style="padding:3px 10px;font-size:11px;" onclick="mzPnTutupPanelInline()">← Kembali ke Koleksi Artikel</button>
          </div>
          <div id="statusPenelitian" class="mz-pn-inline-status"></div><div id="isiModulPenelitian" class="mz-pn-inline-body"></div>
        </section>
      </div>
    `;

    renderNavTree();
    renderBreadcrumb();
    renderArticleList();
    renderPreview(false);
    refreshCmdState();
  };
})();


/* =========================================================
   PENELITIAN PRO SUITE v88
   1. Catatan Kutipan & Stabilo
   2. DOI Auto-Fill (CrossRef)
   3. Pengelola Daftar Pustaka (APA / Chicago / Turabian / BibTeX)
   4. Ringkas IMRAD & Tanya AI di Ruang Baca
   5. Template Draf Karya Ilmiah
========================================================= */
(function initPenelitianProV88() {
  const KUNCI_ARTIKEL = "mzai_artikel_jurnal_v1";
  const KUNCI_KUTIPAN = "mzai_penelitian_kutipan_v1";
  const KUNCI_DRAF = "mzai_penelitian_draf_v1";

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; }
  }
  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function toast(m) {
    if (typeof mzShowToast === "function") mzShowToast(m);
    else alert(m);
  }
  function stripTags(s) {
    return String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }
  function cleanMd(txt) {
    if (typeof window.mzCleanRenderAiOutput === "function") return window.mzCleanRenderAiOutput(txt);
    if (typeof renderMarkdown === "function") return renderMarkdown(txt);
    return esc(txt).replace(/\n/g, "<br>");
  }

  async function callAiWorker(promptText) {
    const cfg = window.MZ_CONFIG || {};
    const workerUrl = String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").trim();
    const token = (function () { try { return (localStorage.getItem("mz_api_token") || cfg.API_TOKEN || "").trim(); } catch (e) { return ""; } })();
    const activeEng = (typeof window.mzGetActiveEngine === "function") ? window.mzGetActiveEngine() : "gemini";
    const cands = [activeEng, "gemini", "groq", "openrouter"].filter(function (v, i, a) { return v && a.indexOf(v) === i; });
    let lastErr = null;
    for (let i = 0; i < cands.length; i++) {
      const payload = {
        action: "diskusiLanjutanIlmiah",
        args: [{
          pertanyaanAwal: promptText,
          jawabanAwal: "",
          referensi: [],
          riwayat: [],
          pertanyaanDiskusi: promptText,
          aiConfig: { style: "ringkas", modelUtama: cands[i] }
        }]
      };
      if (token) payload.token = token;
      try {
        const res = await fetch(workerUrl, {
          method: "POST",
          redirect: "follow",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        const r = (data && "result" in data) ? data.result : data;
        const txt = r && (typeof r === "string" ? r : (r.jawaban || r.hasil || r.text || r.response));
        if (txt) return String(txt).trim();
      } catch (e) {
        lastErr = e;
      }
    }
    throw new Error((lastErr && lastErr.message) || "Gagal terhubung ke server AI.");
  }

  /* ---- 1. KUTIPAN & STABILO ---- */
  window.mzPnRenderQuotesForArticle = function (artId) {
    const box = document.getElementById("mzPnQuoteList");
    if (!box) return;
    const all = loadJson(KUNCI_KUTIPAN, []).filter(function (q) { return q.artId === artId; });
    if (!all.length) {
      box.innerHTML = `<div style="opacity:.75;font-size:12px;">Belum ada kutipan tersimpan. Blok kalimat penting di artikel lalu tekan tombol <b>🟡 Kutip</b>.</div>`;
      return;
    }
    box.innerHTML = all.map(function (q) {
      return `
        <div class="mz-pn-quote-item">
          <div class="mz-pn-quote-text">"${esc(q.teks)}"</div>
          ${q.catatan ? `<div class="mz-pn-quote-note">Catatan: ${esc(q.catatan)}</div>` : ""}
          <div class="mz-pn-quote-meta">
            <span>${esc(q.ref || q.judul || "")}</span>
            <div style="display:flex;gap:5px;">
              <button type="button" onclick="mzPnKirimKutipanKeDraf('${esc(q.id)}')">➕ Draf</button>
              <button type="button" onclick="mzPnHapusKutipan('${esc(q.id)}','${esc(artId)}')">Hapus</button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  };

  window.mzPnSimpanKutipanAktif = function (art) {
    const sel = (window.getSelection ? window.getSelection().toString() : "").trim();
    const teks = sel || (prompt("Tulis atau tempel kalimat kutipan penting dari artikel:") || "").trim();
    if (!teks) return;
    const catatan = (prompt("Catatan / komentar singkat (opsional):") || "").trim();
    const list = loadJson(KUNCI_KUTIPAN, []);
    list.unshift({
      id: "qt_" + Date.now(),
      artId: art.id,
      judul: art.judul,
      ref: (art.penulis || "Penulis") + " (" + (art.tahun || "t.t.") + ")",
      teks: teks,
      catatan: catatan,
      waktu: new Date().toLocaleString("id-ID")
    });
    saveJson(KUNCI_KUTIPAN, list.slice(0, 300));
    window.mzPnRenderQuotesForArticle(art.id);
    const drawer = document.getElementById("mzPnQuoteDrawer");
    if (drawer) drawer.style.display = "block";
    toast("Kutipan berhasil disimpan!");
  };

  window.mzPnHapusKutipan = function (qId, artId) {
    const list = loadJson(KUNCI_KUTIPAN, []).filter(function (q) { return q.id !== qId; });
    saveJson(KUNCI_KUTIPAN, list);
    window.mzPnRenderQuotesForArticle(artId);
  };

  window.mzPnKirimKutipanKeDraf = function (qId) {
    const q = loadJson(KUNCI_KUTIPAN, []).find(function (x) { return x.id === qId; });
    if (!q) return;
    const draf = loadJson(KUNCI_DRAF, { judul: "", penulis: "", template: "imrad", s1: "", s2: "", s3: "", s4: "", s5: "", s6: "" });
    const snippet = '"' + q.teks + '" (' + (q.ref || q.judul) + ')' + (q.catatan ? ' — ' + q.catatan : '');
    draf.s2 = (draf.s2 ? draf.s2 + "\n\n" : "") + snippet;
    saveJson(KUNCI_DRAF, draf);
    toast("Kutipan dimasukkan ke Tinjauan Pustaka Draf Karya!");
  };

  /* ---- 2. DOI AUTO-FILL (CrossRef) ---- */
  window.mzPnFetchDoiKeForm = async function () {
    const raw = (document.getElementById("mzPnNewDoi")?.value || "").trim();
    const st = document.getElementById("mzPnDoiStatus");
    if (!raw) { if (st) st.textContent = "Tempel nomor DOI terlebih dahulu."; return; }
    const doi = raw.replace(/^https?:\/\/(dx\.)?doi\.org\//i, "").trim();
    if (st) st.textContent = "⏳ Mengambil metadata dari CrossRef...";
    try {
      const res = await fetch("https://api.crossref.org/works/" + encodeURIComponent(doi));
      if (!res.ok) throw new Error("DOI tidak ditemukan (HTTP " + res.status + ")");
      const json = await res.json();
      const m = json && json.message ? json.message : {};
      const title = Array.isArray(m.title) ? m.title[0] : (m.title || "");
      const authors = Array.isArray(m.author) ? m.author.map(function (a) {
        return [a.given, a.family].filter(Boolean).join(" ");
      }).join(", ") : "";
      const journal = Array.isArray(m["container-title"]) ? m["container-title"][0] : "";
      const year = (m.issued && m.issued["date-parts"] && m.issued["date-parts"][0] && m.issued["date-parts"][0][0]) || "";
      const volParts = [];
      if (m.volume) volParts.push("Vol. " + m.volume);
      if (m.issue) volParts.push("No. " + m.issue);
      if (m.page) volParts.push("hlm. " + m.page);
      const abs = m.abstract ? stripTags(m.abstract) : "";

      if (title) document.getElementById("mzPnNewJudul").value = stripTags(title);
      if (authors) document.getElementById("mzPnNewPenulis").value = authors;
      if (journal) document.getElementById("mzPnNewJurnal").value = journal;
      if (year) document.getElementById("mzPnNewTahun").value = String(year);
      if (volParts.length) document.getElementById("mzPnNewVol").value = volParts.join(", ");
      if (abs) document.getElementById("mzPnNewAbs").value = abs;
      if (st) st.textContent = "✓ Metadata berhasil diisi otomatis dari DOI!";
    } catch (e) {
      if (st) st.textContent = "Gagal mengambil DOI: " + (e.message || e);
    }
  };

  /* ---- 4. AI ARTIKEL DI RUANG BACA ---- */
  window.mzPnJalankanAIArtikel = async function (mode) {
    const art = window.mzPnActiveReaderArt;
    const out = document.getElementById("mzPnArtAIOutput");
    if (!art || !out) return;
    const teksRingkas = String(art.isi || art.abstrak || "").slice(0, 5500);
    let tugas = "";
    if (mode === "imrad") {
      tugas = "Buat ringkasan terstruktur IMRAD yang padat (Pendahuluan/Tujuan, Metode, Hasil Utama, Kesimpulan) dari artikel berikut.";
    } else if (mode === "gap") {
      tugas = "Analisis kekuatan argumen, keterbatasan metodologi, dan 3 peluang celah riset lanjutan (novelty) dari artikel berikut.";
    } else if (mode === "turats") {
      tugas = "Tinjau artikel berikut dari perspektif kitab turats & ushul fikih klasik: bagian mana yang sejalan, mana yang perlu dikritisi, dan rujukan kitab klasik apa yang relevan?";
    } else {
      const q = (document.getElementById("mzPnArtAIInput")?.value || "").trim();
      if (!q) { out.innerHTML = "Tulis pertanyaan terlebih dahulu."; return; }
      tugas = "Jawab pertanyaan peneliti berikut berdasarkan isi artikel: " + q;
    }
    out.innerHTML = "⏳ Sedang menganalisis artikel...";
    try {
      const prompt = "ATURAN: Jawab langsung ke inti, rapi, tanpa simbol # atau *.\n\nJUDUL: " + art.judul +
        "\nPENULIS: " + (art.penulis || "-") + "\nJURNAL: " + (art.jurnal || "-") + " (" + (art.tahun || "-") + ")" +
        "\nABSTRAK: " + (art.abstrak || "-") + "\n\nISI ARTIKEL:\n" + teksRingkas + "\n\nTUGAS:\n" + tugas;
      const ans = await callAiWorker(prompt);
      window.mzPnLastArtAI = ans;
      out.innerHTML = cleanMd(ans) +
        `<div style="margin-top:8px;"><button type="button" class="mz-exp-cover-edit-btn" onclick="mzPnSalinHasilAIKeDraf()">➕ Simpan ke Draf Pembahasan</button></div>`;
    } catch (e) {
      out.innerHTML = "Gagal menganalisis: " + esc(e.message || e);
    }
  };

  window.mzPnSalinHasilAIKeDraf = function () {
    if (!window.mzPnLastArtAI) return;
    const draf = loadJson(KUNCI_DRAF, { judul: "", penulis: "", template: "imrad", s1: "", s2: "", s3: "", s4: "", s5: "", s6: "" });
    draf.s4 = (draf.s4 ? draf.s4 + "\n\n" : "") + window.mzPnLastArtAI;
    saveJson(KUNCI_DRAF, draf);
    toast("Hasil AI ditambahkan ke Pembahasan Draf Karya!");
  };

  /* ---- 3. PENGELOLA DAFTAR PUSTAKA & 5. DRAF KARYA ILMIAH ---- */
  function fmtBib(art, style) {
    const pen = art.penulis || "Anonim";
    const thn = art.tahun || "t.t.";
    const jdl = art.judul || "Tanpa Judul";
    const jrn = art.jurnal || "Jurnal";
    const vol = art.vol ? (", " + art.vol) : "";
    const doi = art.doi ? (" " + art.doi) : "";
    if (style === "chicago") return pen + '. "' + jdl + '." ' + jrn + (art.vol ? " " + art.vol : "") + " (" + thn + ")." + doi;
    if (style === "turabian") return pen + ". " + thn + '. "' + jdl + '." ' + jrn + vol + "." + doi;
    if (style === "bibtex") {
      const key = (pen.split(/\s+/)[0] || "ref").replace(/[^a-zA-Z]/g, "").toLowerCase() + String(thn).replace(/\D/g, "");
      return "@article{" + key + ",\n  author = {" + pen + "},\n  title = {" + jdl + "},\n  journal = {" + jrn + "},\n  year = {" + thn + "}," + (art.vol ? "\n  note = {" + art.vol + "}," : "") + (art.doi ? "\n  doi = {" + art.doi + "}" : "") + "\n}";
    }
    return pen + " (" + thn + "). " + jdl + ". " + jrn + vol + "." + doi;
  }

  window.mzPnBukaProPanel = function (mode) {
    const grid = document.querySelector(".mz-exp-root .mz-exp-grid");
    const searchBar = document.getElementById("mzPnSearchBar");
    const wrap = document.getElementById("mzPnInlineToolWrap");
    const titleEl = document.getElementById("mzPnInlineToolTitle");
    const statusEl = document.getElementById("statusPenelitian");
    const bodyEl = document.getElementById("isiModulPenelitian");
    const bc = document.getElementById("mzPnBreadcrumb");
    if (!wrap || !bodyEl) return;

    if (grid) grid.style.display = "none";
    if (searchBar) searchBar.style.display = "none";
    wrap.style.display = "flex";

    ["mzPnCmdKoleksi","mzPnCmdPusat","mzPnCmdLab","mzPnCmdRef","mzPnCmdPustaka","mzPnCmdDraf","mzPnCmdMatriks","mzPnCmdOnline","mzPnCmdBackup","mzPnCmdMulti","mzPnCmdPeta","mzPnCmdPublik","mzPnCmdStudio"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.classList.toggle("is-active", (mode === "pustaka" && id === "mzPnCmdPustaka") || (mode === "draf" && id === "mzPnCmdDraf"));
    });

    if (mode === "pustaka") {
      if (titleEl) titleEl.textContent = "PENGELOLA DAFTAR PUSTAKA & BIBTEX";
      if (statusEl) statusEl.textContent = "PILIH ARTIKEL & FORMAT SITASI (APA 7 / CHICAGO / TURABIAN / BIBTEX)";
      if (bc) bc.innerHTML = `<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Daftar Pustaka</strong>`;
      renderPustakaPanel(bodyEl);
    } else if (mode === "draf") {
      if (titleEl) titleEl.textContent = "TEMPLATE DRAF KARYA ILMIAH";
      if (statusEl) statusEl.textContent = "OTOMATIS TERSIMPAN · TERHUBUNG KE KUTIPAN, AI ARTIKEL & PUSTAKA";
      if (bc) bc.innerHTML = `<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Draf Karya Ilmiah</strong>`;
      renderDrafPanel(bodyEl);
    }
  };

  function renderPustakaPanel(bodyEl) {
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const checks = arts.map(function (a, i) {
      return `<label class="mz-pn-bib-check"><input type="checkbox" class="mz-pn-bib-cb" value="${esc(a.id)}" checked> <span><b>${esc(a.judul)}</b> — <small>${esc(a.penulis || "-")} (${esc(a.tahun || "-")})</small></span></label>`;
    }).join("") || `<div style="opacity:.75;">Belum ada artikel di pustaka.</div>`;

    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card">
        <div class="mz-pn-pro-toolbar">
          <select id="mzPnBibStyle" onchange="mzPnUpdateBibPreview()">
            <option value="apa">APA 7th Edition</option>
            <option value="chicago">Chicago Style</option>
            <option value="turabian">Turabian Style</option>
            <option value="bibtex">BibTeX (.bib)</option>
          </select>
          <button type="button" onclick="mzPnToggleAllBib(true)">Pilih Semua</button>
          <button type="button" onclick="mzPnToggleAllBib(false)">Kosongkan</button>
          <button type="button" class="is-gold" onclick="mzPnSalinBib()">📋 Salin Semua</button>
          <button type="button" onclick="mzPnEksporBib('pdf')">🖨 PDF</button>
          <button type="button" onclick="mzPnEksporBib('word')">📝 Word</button>
          <button type="button" onclick="mzPnEksporBib('bib')">⬇ .bib</button>
          <label class="mz-exp-cover-reset-btn" style="cursor:pointer;display:inline-flex;align-items:center;padding:6px 11px;border-radius:999px;font-size:11.5px;">
            ⬆ Impor .bib/.ris
            <input type="file" accept=".bib,.ris,.txt" style="display:none;" onchange="mzPnImporBibRis(this)">
          </label>
        </div>
        <div class="mz-pn-bib-list">${checks}</div>
        <h4 style="margin:12px 0 6px;">PRATINJAU DAFTAR PUSTAKA (URUT A–Z)</h4>
        <pre id="mzPnBibPreview" class="mz-pn-bib-preview"></pre>
      </div>
    `;
    bodyEl.querySelectorAll(".mz-pn-bib-cb").forEach(function (cb) {
      cb.addEventListener("change", window.mzPnUpdateBibPreview);
    });
    window.mzPnUpdateBibPreview();
  }

  function getSelectedBibText(styleOverride) {
    const style = styleOverride || (document.getElementById("mzPnBibStyle")?.value || "apa");
    const ids = Array.from(document.querySelectorAll(".mz-pn-bib-cb:checked")).map(function (c) { return c.value; });
    const arts = loadJson(KUNCI_ARTIKEL, []).filter(function (a) { return ids.indexOf(a.id) !== -1; });
    arts.sort(function (a, b) { return String(a.penulis || a.judul).localeCompare(String(b.penulis || b.judul)); });
    return arts.map(function (a) { return fmtBib(a, style); }).join(style === "bibtex" ? "\n\n" : "\n\n");
  }

  window.mzPnUpdateBibPreview = function () {
    const pre = document.getElementById("mzPnBibPreview");
    if (!pre) return;
    pre.textContent = getSelectedBibText() || "(Pilih minimal 1 artikel di atas)";
  };
  window.mzPnToggleAllBib = function (on) {
    document.querySelectorAll(".mz-pn-bib-cb").forEach(function (c) { c.checked = Boolean(on); });
    window.mzPnUpdateBibPreview();
  };
  window.mzPnSalinBib = function () {
    const txt = getSelectedBibText();
    if (!txt) { toast("Pilih minimal 1 artikel."); return; }
    navigator.clipboard && navigator.clipboard.writeText(txt).then(function () { toast("Daftar pustaka disalin!"); });
  };
  window.mzPnEksporBib = function (kind) {
    if (kind === "bib") {
      const bib = getSelectedBibText("bibtex");
      const blob = new Blob([bib], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = "daftar-pustaka-santri-ai.bib";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1200);
      return;
    }
    const style = document.getElementById("mzPnBibStyle")?.value || "apa";
    const lines = getSelectedBibText(style).split(/\n{2,}/).filter(Boolean).map(function (l) {
      return '<p style="padding-left:28px;text-indent:-28px;margin:0 0 10px;">' + esc(l).replace(/\n/g, "<br>") + '</p>';
    }).join("");
    if (kind === "pdf") {
      window.MZEditorTools && window.MZEditorTools.eksporCetakPDF("Daftar Pustaka (" + style.toUpperCase() + ")", lines, { isHtml: true });
    } else {
      window.MZEditorTools && window.MZEditorTools.eksporWordDoc("Daftar Pustaka (" + style.toUpperCase() + ")", lines);
    }
  };

  function renderDrafPanel(bodyEl) {
    const d = loadJson(KUNCI_DRAF, {
      judul: "", penulis: "", template: "imrad",
      s1: "", s2: "", s3: "", s4: "", s5: "", s6: ""
    });
    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card">
        <div class="mz-pn-pro-toolbar">
          <select id="mzPnDrafTpl" onchange="mzPnSaveDraf();mzPnApplyDrafLabels();">
            <option value="imrad"${d.template === "imrad" ? " selected" : ""}>Artikel Jurnal (IMRAD)</option>
            <option value="makalah"${d.template === "makalah" ? " selected" : ""}>Makalah Akademik</option>
            <option value="skripsi"${d.template === "skripsi" ? " selected" : ""}>Proposal Skripsi (Bab I–III)</option>
          </select>
          <button type="button" onclick="mzPnTarikPustakaKeDraf()">↺ Tarik Daftar Pustaka</button>
          <button type="button" onclick="mzPnTambahFootnoteDraf()">⁺¹ Footnote Otomatis</button>
          <button type="button" onclick="mzPnPolesBahasaDraf()">✦ Poles Bahasa AI</button>
          <button type="button" class="is-gold" onclick="mzPnEksporDraf('pdf')">🖨 PDF</button>
          <button type="button" onclick="mzPnEksporDraf('word')">📝 Word</button>
          <button type="button" onclick="mzPnEksporSkripsiWord()">📘 Skripsi 4-3-3-3</button>
          <button type="button" onclick="mzPnBukaSlideSidang()">📽 Slide Sidang</button>
          <button type="button" onclick="mzPnCekKesamaanDraf()">🔍 Cek Mirip</button>
          <button type="button" onclick="mzPnCekSiapJurnal()">✅ Cek Jurnal</button>
          <button type="button" onclick="mzPnSimpanSnapshot()">📌 Snapshot</button>
          <button type="button" onclick="mzPnResetDraf()">Reset</button>
        </div>
        <div class="mz-pn-edit-form" style="margin-top:8px;">
          <div style="display:grid;grid-template-columns:2fr 1fr;gap:8px;">
            <label>Judul Karya Ilmiah<input id="mzPnDrafJudul" value="${esc(d.judul)}" placeholder="Judul makalah / artikel / skripsi..." oninput="mzPnSaveDraf()"></label>
            <label>Penulis / Penyusun<input id="mzPnDrafPenulis" value="${esc(d.penulis)}" placeholder="Nama penyusun..." oninput="mzPnSaveDraf()"></label>
          </div>
          <label><span id="mzPnLblS1">1. Pendahuluan / Latar Belakang &amp; Rumusan Masalah</span><textarea id="mzPnDrafS1" rows="4" oninput="mzPnSaveDraf()">${esc(d.s1)}</textarea></label>
          <label><span id="mzPnLblS2">2. Tinjauan Pustaka / Landasan Teori (kutipan masuk sini)</span><textarea id="mzPnDrafS2" rows="4" oninput="mzPnSaveDraf()">${esc(d.s2)}</textarea></label>
          <label><span id="mzPnLblS3">3. Metodologi Penelitian</span><textarea id="mzPnDrafS3" rows="3" oninput="mzPnSaveDraf()">${esc(d.s3)}</textarea></label>
          <label><span id="mzPnLblS4">4. Hasil &amp; Pembahasan (hasil AI Artikel masuk sini)</span><textarea id="mzPnDrafS4" rows="5" oninput="mzPnSaveDraf()">${esc(d.s4)}</textarea></label>
          <label><span id="mzPnLblS5">5. Kesimpulan &amp; Saran</span><textarea id="mzPnDrafS5" rows="3" oninput="mzPnSaveDraf()">${esc(d.s5)}</textarea></label>
          <label><span id="mzPnLblS6">6. Daftar Pustaka</span><textarea id="mzPnDrafS6" rows="4" oninput="mzPnSaveDraf()">${esc(d.s6)}</textarea></label>
        </div>
        <div id="mzPnDrafStatus" style="margin-top:8px;font-size:11.5px;color:var(--pk-accent);font-weight:700;">✓ Draf tersimpan otomatis di perangkat.</div>
        <div id="mzPnDrafSnaps" style="margin-top:8px;"></div>
        <div id="mzPnDrafAuditOut" style="margin-top:10px;display:none;"></div>
      </div>
    `;
    if (typeof window.mzPnApplyDrafLabels === "function") window.mzPnApplyDrafLabels();
    if (typeof window.mzPnRenderSnaps === "function") window.mzPnRenderSnaps();
  }

  window.mzPnApplyDrafLabels = function () {
    const tpl = document.getElementById("mzPnDrafTpl")?.value || "imrad";
    const labels = {
      imrad: [
        "1. Introduction — Latar Belakang & Tujuan",
        "2. Literature Review — Tinjauan Pustaka (kutipan masuk sini)",
        "3. Methods — Metodologi Penelitian",
        "4. Results & Discussion — Hasil & Pembahasan (AI Artikel masuk sini)",
        "5. Conclusion — Kesimpulan & Implikasi",
        "6. References — Daftar Pustaka"
      ],
      makalah: [
        "1. Bab I — Latar Belakang & Rumusan Masalah",
        "2. Bab II — Landasan Teori / Tinjauan Pustaka",
        "3. Bab III — Pendekatan / Kerangka Kajian",
        "4. Bab IV — Pembahasan & Analisis",
        "5. Bab V — Penutup (Kesimpulan & Saran)",
        "6. Daftar Pustaka"
      ],
      skripsi: [
        "1. Bab I — Latar Belakang, Rumusan & Tujuan Penelitian",
        "2. Bab II — Kajian Pustaka, Penelitian Terdahulu & Teori",
        "3. Bab III — Metodologi, Sumber Data & Teknik Analisis",
        "4. Kerangka Analisis / Temuan Awal (AI Artikel masuk sini)",
        "5. Rencana Kontribusi & Jadwal Penelitian",
        "6. Daftar Pustaka Sementara"
      ]
    }[tpl] || [];
    labels.forEach(function (t, i) {
      const el = document.getElementById("mzPnLblS" + (i + 1));
      if (el) el.textContent = t;
    });
  };

  window.mzPnSaveDraf = function () {
    const d = {
      template: document.getElementById("mzPnDrafTpl")?.value || "imrad",
      judul: document.getElementById("mzPnDrafJudul")?.value || "",
      penulis: document.getElementById("mzPnDrafPenulis")?.value || "",
      s1: document.getElementById("mzPnDrafS1")?.value || "",
      s2: document.getElementById("mzPnDrafS2")?.value || "",
      s3: document.getElementById("mzPnDrafS3")?.value || "",
      s4: document.getElementById("mzPnDrafS4")?.value || "",
      s5: document.getElementById("mzPnDrafS5")?.value || "",
      s6: document.getElementById("mzPnDrafS6")?.value || ""
    };
    saveJson(KUNCI_DRAF, d);
  };

  window.mzPnTarikPustakaKeDraf = function () {
    const arts = loadJson(KUNCI_ARTIKEL, []);
    arts.sort(function (a, b) { return String(a.penulis || a.judul).localeCompare(String(b.penulis || b.judul)); });
    const txt = arts.map(function (a) { return fmtBib(a, "apa"); }).join("\n\n");
    const el = document.getElementById("mzPnDrafS6");
    if (el) { el.value = txt; window.mzPnSaveDraf(); }
    toast("Daftar pustaka ditarik dari Perpustakaan Artikel!");
  };

  window.mzPnPolesBahasaDraf = async function () {
    const st = document.getElementById("mzPnDrafStatus");
    const s4 = document.getElementById("mzPnDrafS4");
    const targetTxt = (s4 && s4.value.trim()) || "";
    if (!targetTxt) { toast("Isi bagian Hasil & Pembahasan dulu sebelum dipoles AI."); return; }
    if (st) st.textContent = "⏳ AI sedang memoles bahasa akademik bagian Hasil & Pembahasan...";
    try {
      const ans = await callAiWorker("Poles ulang teks berikut menjadi bahasa akademik Indonesia standar jurnal ilmiah yang rapi, lugas, dan tanpa simbol # atau *:\n\n" + targetTxt);
      s4.value = ans;
      window.mzPnSaveDraf();
      if (st) st.textContent = "✓ Bahasa akademik berhasil dipoles & disimpan.";
    } catch (e) {
      if (st) st.textContent = "Gagal memoles bahasa: " + (e.message || e);
    }
  };

  window.mzPnResetDraf = function () {
    if (!confirm("Kosongkan semua isi draf karya ilmiah?")) return;
    localStorage.removeItem(KUNCI_DRAF);
    const bodyEl = document.getElementById("isiModulPenelitian");
    if (bodyEl) renderDrafPanel(bodyEl);
  };

  window.mzPnEksporDraf = function (kind) {
    window.mzPnSaveDraf();
    const d = loadJson(KUNCI_DRAF, {});
    const jdl = d.judul || "Draf Karya Ilmiah";
    const sec = function (t, v) {
      return v ? '<div class="turn"><h3>' + esc(t) + '</h3><p>' + esc(v).replace(/\n/g, "<br>") + '</p></div>' : '';
    };
    const html =
      '<div class="turn"><h3>IDENTITAS KARYA</h3><p><b>Judul:</b> ' + esc(jdl) + '<br><b>Penyusun:</b> ' + esc(d.penulis || "-") + '</p></div>' +
      sec("1. PENDAHULUAN", d.s1) + sec("2. TINJAUAN PUSTAKA", d.s2) +
      sec("3. METODOLOGI PENELITIAN", d.s3) + sec("4. HASIL & PEMBAHASAN", d.s4) +
      sec("5. KESIMPULAN & SARAN", d.s5) + sec("6. DAFTAR PUSTAKA", d.s6);
    if (kind === "pdf") {
      window.MZEditorTools && window.MZEditorTools.eksporCetakPDF(jdl, html, { isHtml: true });
    } else {
      window.MZEditorTools && window.MZEditorTools.eksporWordDoc(jdl, html);
    }
  };
})();


/* =========================================================
   PENELITIAN MEGA RESEARCH SUITE v90
   - Filter Penulis/Tahun & Salin DOI
   - DOI Auto-Fill di Edit Info
   - Footnote / Endnote Otomatis di Draf Karya
   - Matriks Sintesis Literatur + Isi Otomatis AI
   - Pencarian Jurnal Online Gratis (CrossRef API)
   - Backup & Restore JSON Lengkap
========================================================= */
(function initPenelitianMegaV90() {
  const KUNCI_ARTIKEL = "mzai_artikel_jurnal_v1";
  const KUNCI_FOLDER = "mzai_penelitian_folders_v1";
  const KUNCI_KUTIPAN = "mzai_penelitian_kutipan_v1";
  const KUNCI_DRAF = "mzai_penelitian_draf_v1";
  const KUNCI_MATRIKS = "mzai_penelitian_matriks_v1";

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; }
  }
  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function stripTags(s) {
    return String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }
  function toast(m) {
    if (typeof mzShowToast === "function") mzShowToast(m);
    else alert(m);
  }

  window.mzPnApplyFilterExtra = function () {
    const fp = document.getElementById("mzPnFilterPenulis");
    const ft = document.getElementById("mzPnFilterTahun");
    const fs = document.getElementById("mzPnFilterStatus");
    const ev = document.getElementById("mzPnSearchInput")?.value || "";
    window.mzPnSetExtraFilters && window.mzPnSetExtraFilters(fp ? fp.value.trim() : "", ft ? ft.value.trim() : "", ev, fs ? fs.value : "");
  };
  window.mzPnResetFilters = function () {
    ["mzPnSearchInput", "mzPnFilterPenulis", "mzPnFilterTahun", "mzPnFilterStatus"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.value = "";
    });
    window.mzPnSetExtraFilters && window.mzPnSetExtraFilters("", "", "", "");
  };
  window.mzPnSalinDoiAktif = function (doi) {
    if (!doi) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(doi).then(function () { toast("DOI disalin: " + doi); });
    } else alert(doi);
  };

  window.mzPnFetchDoiKeEdit = async function () {
    const raw = (document.getElementById("mzPnEdDoi")?.value || "").trim();
    const st = document.getElementById("mzPnEdDoiStatus");
    if (!raw) { if (st) st.textContent = "Tempel nomor DOI terlebih dahulu."; return; }
    const doi = raw.replace(/^https?:\/\/(dx\.)?doi\.org\//i, "").trim();
    if (st) st.textContent = "⏳ Mengambil metadata dari CrossRef...";
    try {
      const res = await fetch("https://api.crossref.org/works/" + encodeURIComponent(doi));
      if (!res.ok) throw new Error("DOI tidak ditemukan (HTTP " + res.status + ")");
      const m = (await res.json()).message || {};
      const title = Array.isArray(m.title) ? m.title[0] : (m.title || "");
      const authors = Array.isArray(m.author) ? m.author.map(function (a) { return [a.given, a.family].filter(Boolean).join(" "); }).join(", ") : "";
      const journal = Array.isArray(m["container-title"]) ? m["container-title"][0] : "";
      const year = (m.issued && m.issued["date-parts"] && m.issued["date-parts"][0] && m.issued["date-parts"][0][0]) || "";
      const vp = [];
      if (m.volume) vp.push("Vol. " + m.volume);
      if (m.issue) vp.push("No. " + m.issue);
      if (m.page) vp.push("hlm. " + m.page);
      if (title) document.getElementById("mzPnEdJudul").value = stripTags(title);
      if (authors) document.getElementById("mzPnEdPenulis").value = authors;
      if (journal) document.getElementById("mzPnEdJurnal").value = journal;
      if (year) document.getElementById("mzPnEdTahun").value = String(year);
      if (vp.length) document.getElementById("mzPnEdVol").value = vp.join(", ");
      if (m.abstract) document.getElementById("mzPnEdAbs").value = stripTags(m.abstract);
      if (st) st.textContent = "✓ Metadata berhasil diperbarui dari DOI!";
    } catch (e) {
      if (st) st.textContent = "Gagal mengambil DOI: " + (e.message || e);
    }
  };

  /* ---- Footnote / Endnote Otomatis ---- */
  window.mzPnTambahFootnoteDraf = function () {
    const s4 = document.getElementById("mzPnDrafS4");
    const s6 = document.getElementById("mzPnDrafS6");
    if (!s4 || !s6) return;
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const refHint = arts.length ? (arts[0].penulis + ", \"" + arts[0].judul + "\", " + (arts[0].jurnal || "") + " (" + (arts[0].tahun || "") + ").") : "Tulis rujukan footnote di sini.";
    const isiFn = (prompt("Isi catatan kaki (footnote) otomatis:", refHint) || "").trim();
    if (!isiFn) return;
    const existing = s6.value.match(/^\[\d+\]/gm) || [];
    const nextNo = existing.length + 1;
    const pos = s4.selectionStart != null ? s4.selectionStart : s4.value.length;
    s4.value = s4.value.slice(0, pos) + " [" + nextNo + "]" + s4.value.slice(pos);
    s6.value = (s6.value.trim() ? s6.value.trim() + "\n" : "") + "[" + nextNo + "] " + isiFn;
    window.mzPnSaveDraf && window.mzPnSaveDraf();
    toast("Footnote [" + nextNo + "] ditambahkan otomatis!");
  };

  /* ---- Panel Mega: Matriks / Cari Online / Backup ---- */
  window.mzPnBukaMegaPanel = function (mode) {
    const grid = document.querySelector(".mz-exp-root .mz-exp-grid");
    const searchBar = document.getElementById("mzPnSearchBar");
    const wrap = document.getElementById("mzPnInlineToolWrap");
    const titleEl = document.getElementById("mzPnInlineToolTitle");
    const statusEl = document.getElementById("statusPenelitian");
    const bodyEl = document.getElementById("isiModulPenelitian");
    const bc = document.getElementById("mzPnBreadcrumb");
    if (!wrap || !bodyEl) return;

    if (grid) grid.style.display = "none";
    if (searchBar) searchBar.style.display = "none";
    wrap.style.display = "flex";

    ["mzPnCmdKoleksi","mzPnCmdPusat","mzPnCmdLab","mzPnCmdRef","mzPnCmdPustaka","mzPnCmdDraf","mzPnCmdMatriks","mzPnCmdOnline","mzPnCmdBackup","mzPnCmdMulti","mzPnCmdPeta","mzPnCmdPublik","mzPnCmdStudio"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.classList.toggle("is-active",
        (mode === "matriks" && id === "mzPnCmdMatriks") ||
        (mode === "online" && id === "mzPnCmdOnline") ||
        (mode === "backup" && id === "mzPnCmdBackup")
      );
    });

    if (mode === "matriks") {
      if (titleEl) titleEl.textContent = "MATRIKS SINTESIS LITERATUR";
      if (statusEl) statusEl.textContent = "BANDINGKAN METODE, TEMUAN & CELAH RISET ANTAR ARTIKEL";
      if (bc) bc.innerHTML = `<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Matriks Sintesis</strong>`;
      renderMatriks(bodyEl);
    } else if (mode === "online") {
      if (titleEl) titleEl.textContent = "PENCARIAN JURNAL ONLINE (CROSSREF)";
      if (statusEl) statusEl.textContent = "CARI ARTIKEL ILMIAH DUNIA & SIMPAN LANGSUNG KE PUSTAKA";
      if (bc) bc.innerHTML = `<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Cari Jurnal Online</strong>`;
      renderCariOnline(bodyEl);
    } else if (mode === "backup") {
      if (titleEl) titleEl.textContent = "BACKUP, RESTORE & STATISTIK PUSTAKA";
      if (statusEl) statusEl.textContent = "AMANKAN SELURUH ARTIKEL, KUTIPAN, DRAF & MATRIKS DALAM 1 FILE JSON";
      if (bc) bc.innerHTML = `<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Backup &amp; Statistik</strong>`;
      renderBackupPanel(bodyEl);
    }
  };

  function renderMatriks(bodyEl) {
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const notes = loadJson(KUNCI_MATRIKS, {});
    const rows = arts.map(function (a) {
      const n = notes[a.id] || { metode: "", temuan: "", celah: "" };
      return `
        <tr>
          <td><b>${esc(a.judul)}</b><br><small>${esc(a.penulis || "-")} (${esc(a.tahun || "-")})</small></td>
          <td><textarea class="mz-pn-mx-in" data-id="${esc(a.id)}" data-f="metode" rows="2" placeholder="Kualitatif / Normatif / Kuantitatif...">${esc(n.metode)}</textarea></td>
          <td><textarea class="mz-pn-mx-in" data-id="${esc(a.id)}" data-f="temuan" rows="2" placeholder="Temuan utama...">${esc(n.temuan)}</textarea></td>
          <td><textarea class="mz-pn-mx-in" data-id="${esc(a.id)}" data-f="celah" rows="2" placeholder="Celah / catatan kritis...">${esc(n.celah)}</textarea></td>
        </tr>
      `;
    }).join("") || `<tr><td colspan="4" style="text-align:center;opacity:.75;">Belum ada artikel di pustaka.</td></tr>`;

    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card">
        <div class="mz-pn-pro-toolbar">
          <button type="button" class="is-gold" onclick="mzPnAutoIsiMatriksAI()">✦ Isi Otomatis AI</button>
          <button type="button" onclick="mzPnEksporMatriks('pdf')">🖨 Ekspor PDF</button>
          <button type="button" onclick="mzPnEksporMatriks('word')">📝 Ekspor Word</button>
          <button type="button" onclick="mzPnSimpanMatriks()">💾 Simpan Catatan</button>
          <span id="mzPnMxStatus" style="font-size:11px;font-weight:700;color:var(--pk-accent);"></span>
        </div>
        <div style="overflow-x:auto;">
          <table class="mz-pn-mx-table">
            <thead>
              <tr><th>Artikel &amp; Penulis</th><th>Metode</th><th>Temuan Utama</th><th>Celah / Kritik</th></tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    `;
    bodyEl.querySelectorAll(".mz-pn-mx-in").forEach(function (ta) {
      ta.addEventListener("input", window.mzPnSimpanMatriks);
    });
  }

  window.mzPnSimpanMatriks = function () {
    const notes = loadJson(KUNCI_MATRIKS, {});
    document.querySelectorAll(".mz-pn-mx-in").forEach(function (ta) {
      const id = ta.dataset.id;
      const f = ta.dataset.f;
      notes[id] = notes[id] || { metode: "", temuan: "", celah: "" };
      notes[id][f] = ta.value;
    });
    saveJson(KUNCI_MATRIKS, notes);
  };

  window.mzPnEksporMatriks = function (kind) {
    window.mzPnSimpanMatriks();
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const notes = loadJson(KUNCI_MATRIKS, {});
    const tr = arts.map(function (a) {
      const n = notes[a.id] || {};
      return '<tr><td style="border:1px solid #bbb;padding:6px;"><b>' + esc(a.judul) + '</b><br>' + esc(a.penulis || "-") + ' (' + esc(a.tahun || "-") + ')</td>' +
        '<td style="border:1px solid #bbb;padding:6px;">' + esc(n.metode || "-") + '</td>' +
        '<td style="border:1px solid #bbb;padding:6px;">' + esc(n.temuan || "-") + '</td>' +
        '<td style="border:1px solid #bbb;padding:6px;">' + esc(n.celah || "-") + '</td></tr>';
    }).join("");
    const html = '<table style="width:100%;border-collapse:collapse;font-size:10.5pt;"><thead><tr style="background:#eee;"><th style="border:1px solid #bbb;padding:6px;">Artikel</th><th style="border:1px solid #bbb;padding:6px;">Metode</th><th style="border:1px solid #bbb;padding:6px;">Temuan</th><th style="border:1px solid #bbb;padding:6px;">Celah</th></tr></thead><tbody>' + tr + '</tbody></table>';
    if (kind === "pdf") window.MZEditorTools && window.MZEditorTools.eksporCetakPDF("Matriks Sintesis Literatur", html, { isHtml: true });
    else window.MZEditorTools && window.MZEditorTools.eksporWordDoc("Matriks Sintesis Literatur", html);
  };

  /* ---- Pencarian Jurnal Online (CrossRef) ---- */
  function renderCariOnline(bodyEl) {
    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card">
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
          <input id="mzPnOnlineQ" type="search" placeholder="Cari topik jurnal ilmiah (mis. maqashid syariah, fikih digital, pesantren)..." style="flex:1;min-width:200px;" onkeydown="if(event.key==='Enter')mzPnCariCrossRef()">
          <button type="button" class="is-gold" onclick="mzPnCariCrossRef()">🌐 Cari Jurnal</button>
        </div>
        <div id="mzPnOnlineResults" style="font-size:12.5px;opacity:.85;">Masukkan kata kunci untuk mencari metadata jurnal asli dari database global CrossRef.</div>
      </div>
    `;
  }

  window.mzPnCariCrossRef = async function () {
    const q = (document.getElementById("mzPnOnlineQ")?.value || "").trim();
    const out = document.getElementById("mzPnOnlineResults");
    if (!q || !out) return;
    out.innerHTML = "⏳ Mencari artikel di database CrossRef...";
    try {
      const res = await fetch("https://api.crossref.org/works?rows=8&query=" + encodeURIComponent(q));
      if (!res.ok) throw new Error("HTTP " + res.status);
      const items = ((await res.json()).message || {}).items || [];
      window.__mzPnOnlineHits = items;
      if (!items.length) { out.innerHTML = "Tidak ditemukan hasil untuk kata kunci tersebut."; return; }
      out.innerHTML = items.map(function (m, i) {
        const title = Array.isArray(m.title) ? stripTags(m.title[0]) : "Tanpa Judul";
        const auth = Array.isArray(m.author) ? m.author.map(function (a) { return [a.given, a.family].filter(Boolean).join(" "); }).slice(0, 3).join(", ") : "-";
        const jrn = Array.isArray(m["container-title"]) ? m["container-title"][0] : "-";
        const yr = (m.issued && m.issued["date-parts"] && m.issued["date-parts"][0] && m.issued["date-parts"][0][0]) || "-";
        return `
          <div class="mz-pn-online-card">
            <div style="font-weight:800;font-size:13px;">${esc(title)}</div>
            <div style="font-size:11.5px;opacity:.82;margin:3px 0;">${esc(auth)} · <b>${esc(jrn)}</b> (${esc(yr)})</div>
            ${m.DOI ? `<div style="font-size:10.5px;opacity:.7;margin-bottom:6px;">DOI: ${esc(m.DOI)}</div>` : ""}
            <button type="button" class="mz-exp-cover-edit-btn" onclick="mzPnSimpanOnlineHit(${i})">＋ Simpan ke Pustaka</button>
          </div>
        `;
      }).join("");
    } catch (e) {
      out.innerHTML = "Gagal mencari online: " + esc(e.message || e);
    }
  };

  window.mzPnSimpanOnlineHit = function (idx) {
    const m = (window.__mzPnOnlineHits || [])[idx];
    if (!m) return;
    const list = loadJson(KUNCI_ARTIKEL, []);
    const vp = [];
    if (m.volume) vp.push("Vol. " + m.volume);
    if (m.issue) vp.push("No. " + m.issue);
    if (m.page) vp.push("hlm. " + m.page);
    const item = {
      id: "art_cr_" + Date.now() + "_" + idx,
      judul: Array.isArray(m.title) ? stripTags(m.title[0]) : "Tanpa Judul",
      penulis: Array.isArray(m.author) ? m.author.map(function (a) { return [a.given, a.family].filter(Boolean).join(" "); }).join(", ") : "Penulis",
      jurnal: Array.isArray(m["container-title"]) ? m["container-title"][0] : "Jurnal",
      tahun: String((m.issued && m.issued["date-parts"] && m.issued["date-parts"][0] && m.issued["date-parts"][0][0]) || ""),
      vol: vp.join(", "),
      doi: m.DOI ? ("https://doi.org/" + m.DOI) : "",
      kategori: "Metodologi & Umum",
      kataKunci: "",
      abstrak: m.abstract ? stripTags(m.abstract) : "",
      isi: m.abstract ? stripTags(m.abstract) : ""
    };
    list.unshift(item);
    saveJson(KUNCI_ARTIKEL, list);
    toast("Artikel disimpan ke Perpustakaan Penelitian!");
  };

  /* ---- Backup, Restore & Statistik Pustaka ---- */
  function renderBackupPanel(bodyEl) {
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const quotes = loadJson(KUNCI_KUTIPAN, []);
    const folders = loadJson(KUNCI_FOLDER, []);
    const draf = loadJson(KUNCI_DRAF, {});
    const totalWords = arts.reduce(function (s, a) {
      return s + String(a.isi || "").trim().split(/\s+/).filter(Boolean).length;
    }, 0);
    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card">
        <div class="mz-pn-stats-grid">
          <div><strong>${arts.length}</strong><span>Artikel Jurnal</span></div>
          <div><strong>${quotes.length}</strong><span>Kutipan Stabilo</span></div>
          <div><strong>${folders.length}</strong><span>Folder Manual</span></div>
          <div><strong>${totalWords.toLocaleString("id-ID")}</strong><span>Total Kata</span></div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;">
          <button type="button" class="is-gold" onclick="mzPnEksporBackupJson()">⬇ Ekspor Backup JSON</button>
          <label class="mz-exp-cover-reset-btn" style="cursor:pointer;display:inline-flex;align-items:center;padding:8px 14px;border-radius:999px;">
            ⬆ Impor Backup JSON
            <input type="file" accept=".json,application/json" style="display:none;" onchange="mzPnImporBackupJson(this)">
          </label>
          <button type="button" onclick="mzPnCekDuplikat()">🔍 Cek Duplikat</button>
          <button type="button" onclick="mzPnSyncDriveSave()">☁ Drive Pengguna</button>
          <button type="button" onclick="mzPnSyncSmzSave()">🗄 Simpan ke SMZ</button>
          <button type="button" onclick="mzPnSyncIdbNow()">⚡ Sinkron IndexedDB</button>
        </div>
        <div id="mzPnDupResults" style="margin-top:12px;"></div>
        <div id="mzPnDriveStatus" style="margin-top:8px;font-size:11.5px;color:var(--pk-accent);font-weight:700;"></div>
        <div id="mzPnIdbStatus" style="margin-top:6px;font-size:11px;opacity:.85;"></div>
        <div class="mz-pn-collab-box">
          <div style="font-weight:800;font-size:12px;color:var(--pk-accent);margin-bottom:6px;">🤝 Kolaborasi Cepat (Kirim ke Dosen / Tim via WhatsApp)</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <button type="button" onclick="mzPnBuatKodeBagikan()">📤 Salin Kode Berbagi Draf</button>
            <button type="button" onclick="mzPnImporKodeBagikan()">📥 Tempel Kode dari Tim</button>
          </div>
          <div style="margin-top:10px;padding-top:10px;border-top:1px dashed color-mix(in srgb,var(--pk-border-strong) 45%,transparent);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
            <div style="font-size:11.5px;"><b>👑 Status Lisensi:</b> <span id="mzPnTierLbl">PRO PREVIEW (Semua fitur terbuka)</span></div>
            <button type="button" onclick="mzPnBukaModalLisensi()">Kelola Paket / Kode Pro</button>
          </div>
        </div>
        <div style="margin-top:10px;font-size:11.5px;opacity:.8;">
          Status Draf Aktif: <b>${esc(draf.judul || "Belum diberi judul")}</b><br>
          File JSON &amp; Drive mencakup seluruh artikel, folder manual, kutipan stabilo, matriks sintesis, dan draf karya ilmiah.
        </div>
      </div>
    `;
  }

  window.mzPnEksporBackupJson = function () {
    const payload = {
      app: "Santri AI — Penelitian Mega Backup",
      version: "v90",
      exportedAt: new Date().toISOString(),
      artikel: loadJson(KUNCI_ARTIKEL, []),
      folders: loadJson(KUNCI_FOLDER, []),
      kutipan: loadJson(KUNCI_KUTIPAN, []),
      draf: loadJson(KUNCI_DRAF, {}),
      matriks: loadJson(KUNCI_MATRIKS, {})
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "backup-penelitian-santri-ai.json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    toast("Backup JSON berhasil diunduh!");
  };

  window.mzPnImporBackupJson = async function (inputEl) {
    const file = inputEl && inputEl.files && inputEl.files[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (Array.isArray(data.artikel)) saveJson(KUNCI_ARTIKEL, data.artikel);
      if (Array.isArray(data.folders)) saveJson(KUNCI_FOLDER, data.folders);
      if (Array.isArray(data.kutipan)) saveJson(KUNCI_KUTIPAN, data.kutipan);
      if (data.draf && typeof data.draf === "object") saveJson(KUNCI_DRAF, data.draf);
      if (data.matriks && typeof data.matriks === "object") saveJson(KUNCI_MATRIKS, data.matriks);
      toast("Backup JSON berhasil dipulihkan!");
      window.mzPnBukaMegaPanel("backup");
    } catch (e) {
      alert("File backup tidak valid: " + (e.message || e));
    }
  };
})();


/* =========================================================
   PENELITIAN AI SUPER HUB v91
   - Isi Otomatis Matriks Sintesis dengan AI
   - Pendeteksi & Pembersih Duplikat Artikel
   - Sinkronisasi Cloud Backup ke Google Drive
========================================================= */
(function initPenelitianV91() {
  const KUNCI_ARTIKEL = "mzai_artikel_jurnal_v1";
  const KUNCI_FOLDER = "mzai_penelitian_folders_v1";
  const KUNCI_KUTIPAN = "mzai_penelitian_kutipan_v1";
  const KUNCI_DRAF = "mzai_penelitian_draf_v1";
  const KUNCI_MATRIKS = "mzai_penelitian_matriks_v1";

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; }
  }
  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function toast(m) {
    if (typeof mzShowToast === "function") mzShowToast(m);
    else alert(m);
  }

  async function askAi(promptText) {
    const cfg = window.MZ_CONFIG || {};
    const workerUrl = String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").trim();
    const token = (function () { try { return (localStorage.getItem("mz_api_token") || cfg.API_TOKEN || "").trim(); } catch (e) { return ""; } })();
    const payload = {
      action: "diskusiLanjutanIlmiah",
      args: [{
        pertanyaanAwal: promptText, jawabanAwal: "", referensi: [], riwayat: [],
        pertanyaanDiskusi: promptText, aiConfig: { style: "ringkas", modelUtama: "gemini" }
      }]
    };
    if (token) payload.token = token;
    const res = await fetch(workerUrl, {
      method: "POST", redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    const r = (data && "result" in data) ? data.result : data;
    return String((r && (typeof r === "string" ? r : (r.jawaban || r.hasil || r.text || r.response))) || "").trim();
  }

  /* ---- 1. Isi Otomatis Matriks dengan AI ---- */
  window.mzPnAutoIsiMatriksAI = async function () {
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const notes = loadJson(KUNCI_MATRIKS, {});
    const st = document.getElementById("mzPnMxStatus");
    if (!arts.length) { toast("Belum ada artikel untuk dianalisis."); return; }

    let done = 0;
    for (let i = 0; i < arts.length; i++) {
      const a = arts[i];
      const cur = notes[a.id] || {};
      if (cur.metode && cur.temuan && cur.celah) continue;
      if (st) st.textContent = "⏳ AI mengisi " + (i + 1) + "/" + arts.length + ": " + a.judul.slice(0, 28) + "...";
      const teks = String(a.abstrak || a.isi || "").slice(0, 2400);
      try {
        const prompt = "Kembalikan HANYA objek JSON valid tanpa markdown dengan 3 kunci singkat (maks 1 kalimat tiap kunci): {\"metode\":\"...\",\"temuan\":\"...\",\"celah\":\"...\"}.\n\nJUDUL: " + a.judul + "\nPENULIS: " + (a.penulis || "-") + "\nTEKS:\n" + teks;
        const raw = await askAi(prompt);
        const m = raw.match(/\{[\s\S]*\}/);
        let obj = null;
        if (m) { try { obj = JSON.parse(m[0]); } catch (e) {} }
        if (obj) {
          notes[a.id] = {
            metode: cur.metode || String(obj.metode || "").trim(),
            temuan: cur.temuan || String(obj.temuan || "").trim(),
            celah: cur.celah || String(obj.celah || "").trim()
          };
          done++;
        }
      } catch (e) {
        if (st) st.textContent = "Terhenti pada artikel " + (i + 1) + ": " + (e.message || e);
        break;
      }
    }
    saveJson(KUNCI_MATRIKS, notes);
    if (st) st.textContent = "✓ Selesai mengisi " + done + " artikel otomatis.";
    window.mzPnBukaMegaPanel && window.mzPnBukaMegaPanel("matriks");
  };

  /* ---- 2. Pendeteksi & Pembersih Duplikat ---- */
  function normKey(s) {
    return String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  }

  window.mzPnCekDuplikat = function () {
    const out = document.getElementById("mzPnDupResults");
    if (!out) return;
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const seenTitle = {};
    const seenDoi = {};
    const dups = [];
    arts.forEach(function (a) {
      const tk = normKey(a.judul);
      const dk = normKey(a.doi);
      let reason = "";
      if (dk && seenDoi[dk]) reason = "DOI sama";
      else if (tk && seenTitle[tk]) reason = "Judul sama";
      if (reason) dups.push({ art: a, reason: reason });
      else {
        if (tk) seenTitle[tk] = a.id;
        if (dk) seenDoi[dk] = a.id;
      }
    });
    if (!dups.length) {
      out.innerHTML = `<div class="mz-pn-ok-banner">✓ Tidak ditemukan artikel duplikat. Pustaka bersih!</div>`;
      return;
    }
    out.innerHTML = `<div style="font-size:12px;font-weight:800;color:#f59e0b;margin-bottom:6px;">⚠ Ditemukan ${dups.length} potensi duplikat:</div>` +
      dups.map(function (d) {
        return `<div class="mz-pn-dup-row">
          <div><b>${esc(d.art.judul)}</b><br><small>${esc(d.reason)} · ${esc(d.art.penulis || "-")}</small></div>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnHapusDuplikat('${esc(d.art.id)}')">Hapus Salinan</button>
        </div>`;
      }).join("");
  };

  window.mzPnHapusDuplikat = function (id) {
    saveJson(KUNCI_ARTIKEL, loadJson(KUNCI_ARTIKEL, []).filter(function (a) { return a.id !== id; }));
    toast("Salinan duplikat dihapus.");
    window.mzPnCekDuplikat();
  };

  /* ---- 3. Sinkronisasi Backup ke Google Drive ---- */
  window.mzPnSyncDriveSave = function () {
    const st = document.getElementById("mzPnDriveStatus");
    if (!window.MZEditorTools || !window.MZEditorTools.simpanJsonKeDrive) {
      if (st) st.textContent = "Fitur simpan Google Drive belum tersedia.";
      return;
    }
    const payload = {
      app: "Santri AI — Penelitian Mega Backup",
      version: "v91",
      exportedAt: new Date().toISOString(),
      artikel: loadJson(KUNCI_ARTIKEL, []),
      folders: loadJson(KUNCI_FOLDER, []),
      kutipan: loadJson(KUNCI_KUTIPAN, []),
      draf: loadJson(KUNCI_DRAF, {}),
      matriks: loadJson(KUNCI_MATRIKS, {})
    };
    if (st) st.textContent = "⏳ Mengunggah backup Penelitian ke Google Drive...";
    window.MZEditorTools.simpanJsonKeDrive("Penelitian_Kajian", "Backup_Penelitian_" + new Date().toISOString().slice(0, 10), payload, st)
      .then(function (res) {
        if (st) st.textContent = "✓ Tersimpan di Google Drive: " + ((res && res.namaFile) || "Backup_Penelitian");
      })
      .catch(function (err) {
        if (st) st.textContent = "Gagal simpan ke Drive: " + (err.message || err);
      });
  };

  window.mzPnSyncDriveLoad = function () {
    const st = document.getElementById("mzPnDriveStatus");
    if (st) st.textContent = "Backup JSON tersimpan di folder Google Drive: Maktabah_Zuhry_DB/Penelitian_Kajian. Unduh file .json tersebut dari Drive lalu gunakan tombol ⬆ Impor Backup JSON untuk memulihkan di perangkat lain.";
  };
})();


/* =========================================================
   PENELITIAN GLOBAL-GRADE SUITE v92
   1. Multi-Paper RAG Chat (Tanya AI Lintas Banyak Artikel)
   2. Impor .bib (BibTeX) & .ris (Zotero / Mendeley / Scholar)
   3. Status Baca Artikel
   4. Peta Keterkaitan Literatur & Grafik Tahun (Offline SVG)
   5. Snapshot Revisi & Ekspor Word Skripsi (4-3-3-3 cm)
========================================================= */
(function initPenelitianV92() {
  const KUNCI_ARTIKEL = "mzai_artikel_jurnal_v1";
  const KUNCI_DRAF = "mzai_penelitian_draf_v1";
  const KUNCI_SNAPS = "mzai_penelitian_draf_snaps_v1";

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; }
  }
  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function toast(m) {
    if (typeof mzShowToast === "function") mzShowToast(m);
    else alert(m);
  }
  function cleanMd(txt) {
    if (typeof window.mzCleanRenderAiOutput === "function") return window.mzCleanRenderAiOutput(txt);
    if (typeof renderMarkdown === "function") return renderMarkdown(txt);
    return esc(txt).replace(/\n/g, "<br>");
  }

  async function askAi(promptText) {
    const cfg = window.MZ_CONFIG || {};
    const workerUrl = String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").trim();
    const token = (function () { try { return (localStorage.getItem("mz_api_token") || cfg.API_TOKEN || "").trim(); } catch (e) { return ""; } })();
    const payload = {
      action: "diskusiLanjutanIlmiah",
      args: [{
        pertanyaanAwal: promptText, jawabanAwal: "", referensi: [], riwayat: [],
        pertanyaanDiskusi: promptText, aiConfig: { style: "ringkas", modelUtama: "gemini" }
      }]
    };
    if (token) payload.token = token;
    const res = await fetch(workerUrl, {
      method: "POST", redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    const r = (data && "result" in data) ? data.result : data;
    const txt = r && (typeof r === "string" ? r : (r.jawaban || r.hasil || r.text || r.response));
    if (!txt) throw new Error("Respons AI kosong.");
    return String(txt).trim();
  }

  /* ---- 3. Status Baca Artikel ---- */
  window.mzPnSetStatusBaca = function (id, val) {
    const list = loadJson(KUNCI_ARTIKEL, []);
    const idx = list.findIndex(function (a) { return a.id === id; });
    if (idx !== -1) {
      list[idx].statusBaca = val;
      saveJson(KUNCI_ARTIKEL, list);
      toast("Status artikel: " + val);
      window.mzPnApplyFilterExtra && window.mzPnApplyFilterExtra();
    }
  };

  /* ---- 2. Impor .bib / .ris ---- */
  function parseBib(text) {
    const entries = [];
    const blocks = text.split(/@\w+\s*\{/).slice(1);
    blocks.forEach(function (b, i) {
      const getField = function (name) {
        const re = new RegExp(name + "\\s*=\\s*[{\"]([^}\"]+)[}\"]", "i");
        const m = b.match(re);
        return m ? m[1].replace(/\s+/g, " ").trim() : "";
      };
      const title = getField("title");
      if (!title) return;
      entries.push({
        id: "art_imp_" + Date.now() + "_" + i,
        judul: title,
        penulis: getField("author") || "Penulis",
        jurnal: getField("journal") || getField("booktitle") || "Jurnal",
        tahun: getField("year") || "",
        vol: [getField("volume") ? "Vol. " + getField("volume") : "", getField("number") ? "No. " + getField("number") : "", getField("pages") ? "hlm. " + getField("pages") : ""].filter(Boolean).join(", "),
        doi: getField("doi") || getField("url") || "",
        kategori: "Metodologi & Umum",
        kataKunci: getField("keywords") || "",
        abstrak: getField("abstract") || "",
        isi: getField("abstract") || "",
        statusBaca: "Belum Dibaca"
      });
    });
    return entries;
  }

  function parseRis(text) {
    const entries = [];
    const recs = text.split(/\nER\s*-\s*/);
    recs.forEach(function (r, i) {
      const getAll = function (tag) {
        const re = new RegExp("^" + tag + "\\s*-\\s*(.+)$", "gm");
        const arr = [];
        let m;
        while ((m = re.exec(r))) arr.push(m[1].trim());
        return arr;
      };
      const title = (getAll("TI")[0] || getAll("T1")[0] || "").trim();
      if (!title) return;
      entries.push({
        id: "art_ris_" + Date.now() + "_" + i,
        judul: title,
        penulis: getAll("AU").concat(getAll("A1")).join(", ") || "Penulis",
        jurnal: getAll("JO")[0] || getAll("JF")[0] || getAll("T2")[0] || "Jurnal",
        tahun: (getAll("PY")[0] || getAll("Y1")[0] || "").slice(0, 4),
        vol: [getAll("VL")[0] ? "Vol. " + getAll("VL")[0] : "", getAll("IS")[0] ? "No. " + getAll("IS")[0] : "", getAll("SP")[0] ? "hlm. " + getAll("SP")[0] + (getAll("EP")[0] ? "-" + getAll("EP")[0] : "") : ""].filter(Boolean).join(", "),
        doi: getAll("DO")[0] || getAll("UR")[0] || "",
        kategori: "Metodologi & Umum",
        kataKunci: getAll("KW").join(", "),
        abstrak: getAll("AB")[0] || "",
        isi: getAll("AB")[0] || "",
        statusBaca: "Belum Dibaca"
      });
    });
    return entries;
  }

  window.mzPnImporBibRis = async function (inputEl) {
    const file = inputEl && inputEl.files && inputEl.files[0];
    if (!file) return;
    const raw = await file.text();
    const added = /\.ris$/i.test(file.name) || /^TY\s*-/m.test(raw) ? parseRis(raw) : parseBib(raw);
    if (!added.length) { alert("Tidak ada entri BibTeX/RIS valid yang ditemukan."); return; }
    const list = loadJson(KUNCI_ARTIKEL, []);
    saveJson(KUNCI_ARTIKEL, added.concat(list));
    toast("Berhasil mengimpor " + added.length + " artikel dari " + file.name + "!");
    window.mzPnBukaProPanel && window.mzPnBukaProPanel("pustaka");
  };

  /* ---- Panel v92: Multi-AI & Peta Riset ---- */
  window.mzPnBukaV92Panel = function (mode) {
    const grid = document.querySelector(".mz-exp-root .mz-exp-grid");
    const searchBar = document.getElementById("mzPnSearchBar");
    const wrap = document.getElementById("mzPnInlineToolWrap");
    const titleEl = document.getElementById("mzPnInlineToolTitle");
    const statusEl = document.getElementById("statusPenelitian");
    const bodyEl = document.getElementById("isiModulPenelitian");
    const bc = document.getElementById("mzPnBreadcrumb");
    if (!wrap || !bodyEl) return;

    if (grid) grid.style.display = "none";
    if (searchBar) searchBar.style.display = "none";
    wrap.style.display = "flex";

    ["mzPnCmdKoleksi","mzPnCmdPusat","mzPnCmdLab","mzPnCmdRef","mzPnCmdPustaka","mzPnCmdDraf","mzPnCmdMatriks","mzPnCmdOnline","mzPnCmdBackup","mzPnCmdMulti","mzPnCmdPeta","mzPnCmdPublik","mzPnCmdStudio"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.classList.toggle("is-active",
        (mode === "multi" && id === "mzPnCmdMulti") ||
        (mode === "peta" && id === "mzPnCmdPeta")
      );
    });

    if (mode === "multi") {
      if (titleEl) titleEl.textContent = "TANYA AI LINTAS BANYAK ARTIKEL (MULTI-PAPER)";
      if (statusEl) statusEl.textContent = "CENTANG BEBERAPA ARTIKEL · AI MENJAWAB DENGAN NOMOR SUMBER [1], [2], [3]";
      if (bc) bc.innerHTML = `<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Multi-AI</strong>`;
      renderMultiAiPanel(bodyEl);
    } else if (mode === "peta") {
      if (titleEl) titleEl.textContent = "PETA KETERKAITAN LITERATUR & TREN TAHUN";
      if (statusEl) statusEl.textContent = "ANALISIS KLASTER TOPIK, SEBARAN TAHUN & CELAH RISET";
      if (bc) bc.innerHTML = `<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Peta Riset</strong>`;
      renderPetaPanel(bodyEl);
    }
  };

  /* ---- 1. Multi-Paper RAG Chat ---- */
  function renderMultiAiPanel(bodyEl) {
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const checks = arts.map(function (a, i) {
      return `<label class="mz-pn-bib-check"><input type="checkbox" class="mz-pn-multi-cb" value="${esc(a.id)}" checked> <span><b>[${i + 1}] ${esc(a.judul)}</b> — <small>${esc(a.penulis || "-")} (${esc(a.tahun || "-")})</small></span></label>`;
    }).join("") || `<div style="opacity:.75;">Belum ada artikel di pustaka.</div>`;

    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card">
        <div class="mz-pn-pro-toolbar">
          <button type="button" onclick="document.querySelectorAll('.mz-pn-multi-cb').forEach(c=>c.checked=true)">Pilih Semua</button>
          <button type="button" onclick="document.querySelectorAll('.mz-pn-multi-cb').forEach(c=>c.checked=false)">Kosongkan</button>
        </div>
        <div class="mz-pn-bib-list">${checks}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
          <input id="mzPnMultiQ" type="text" placeholder="Contoh: Bandingkan metode, temuan & celah riset dari artikel-artikel yang dicentang..." style="flex:1;min-width:220px;" onkeydown="if(event.key==='Enter')mzPnJalankanMultiAI()">
          <button type="button" class="is-gold" onclick="mzPnJalankanMultiAI()">🧠 Analisis Lintas Artikel</button>
        </div>
        <div id="mzPnMultiOut" class="mz-pn-multi-out" style="margin-top:10px;">Pilih artikel lalu tulis pertanyaan untuk dibandingkan lintas sumber.</div>
      </div>
    `;
  }

  window.mzPnJalankanMultiAI = async function () {
    const q = (document.getElementById("mzPnMultiQ")?.value || "").trim();
    const out = document.getElementById("mzPnMultiOut");
    if (!q || !out) return;
    const ids = Array.from(document.querySelectorAll(".mz-pn-multi-cb:checked")).map(function (c) { return c.value; });
    const arts = loadJson(KUNCI_ARTIKEL, []).filter(function (a) { return ids.indexOf(a.id) !== -1; });
    if (!arts.length) { out.innerHTML = "Centang minimal 1 artikel terlebih dahulu."; return; }

    const ctx = arts.slice(0, 12).map(function (a, i) {
      const fullTxt = ((a.abstrak || "") + "\n\n" + (a.isi || "")).trim();
      const picked = window.mzPnSmartRagPick ? window.mzPnSmartRagPick(fullTxt, q, 1800) : fullTxt.slice(0, 1400);
      return "[" + (i + 1) + "] " + a.judul + " — " + (a.penulis || "-") + " (" + (a.tahun || "-") + ")\n" + picked;
    }).join("\n\n---\n\n");

    out.innerHTML = "⏳ Menganalisis " + arts.length + " artikel sekaligus...";
    try {
      const prompt = "ATURAN: Jawab langsung, tajam, rapi, tanpa simbol # atau *. WAJIB rujuk nomor sumber seperti [1], [2], [3] sesuai daftar artikel di bawah. Gunakan tabel Markdown bila membandingkan.\n\nDAFTAR ARTIKEL:\n" + ctx + "\n\nPERTANYAAN:\n" + q;
      const ans = await askAi(prompt);
      window.mzPnLastArtAI = ans;
      out.innerHTML = cleanMd(ans) + `<div style="margin-top:8px;"><button type="button" class="mz-exp-cover-edit-btn" onclick="mzPnSalinHasilAIKeDraf && mzPnSalinHasilAIKeDraf()">➕ Kirim ke Draf Pembahasan</button></div>`;
    } catch (e) {
      out.innerHTML = "Gagal menganalisis: " + esc(e.message || e);
    }
  };

  /* ---- 4. Peta Keterkaitan Literatur & Tren Tahun ---- */
  function renderPetaPanel(bodyEl) {
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const byYear = {};
    const byTag = {};
    arts.forEach(function (a) {
      const yr = String(a.tahun || "").match(/\d{4}/)?.[0] || "Lain";
      byYear[yr] = (byYear[yr] || 0) + 1;
      String(a.kataKunci || "").split(/[,;]+/).forEach(function (t) {
        const k = t.trim().toLowerCase();
        if (k.length < 3) return;
        byTag[k] = byTag[k] || [];
        byTag[k].push(a.judul);
      });
    });
    const years = Object.keys(byYear).sort();
    const maxY = Math.max.apply(null, years.map(function (y) { return byYear[y]; }).concat([1]));
    const bars = years.map(function (y) {
      const pct = Math.round((byYear[y] / maxY) * 100);
      return `<div class="mz-pn-yr-col"><div class="mz-pn-yr-bar" style="height:${Math.max(pct, 12)}%;"><span>${byYear[y]}</span></div><small>${esc(y)}</small></div>`;
    }).join("") || `<div style="opacity:.75;">Belum ada data tahun publikasi.</div>`;

    const tagEntries = Object.keys(byTag).sort(function (a, b) { return byTag[b].length - byTag[a].length; }).slice(0, 18);
    const tagPills = tagEntries.map(function (k) {
      return `<button type="button" class="mz-pn-topic-pill" onclick="alert(${esc(JSON.stringify("Artikel dengan topik '" + k + "':\n- " + byTag[k].join("\n- ")))})">#${esc(k)} <b>${byTag[k].length}</b></button>`;
    }).join("") || `<div style="opacity:.75;">Tambahkan kata kunci pada artikel untuk melihat klaster topik.</div>`;

    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card">
        <h4 style="margin:0 0 10px;">📈 Tren Tahun Publikasi (${arts.length} Artikel)</h4>
        <div class="mz-pn-yr-chart">${bars}</div>
        <h4 style="margin:18px 0 8px;">🕸 Klaster Kata Kunci / Keterkaitan Topik</h4>
        <div class="mz-pn-topic-cloud">${tagPills}</div>
        <div style="margin-top:8px;font-size:11px;opacity:.75;">Ketuk salah satu topik untuk melihat daftar artikel yang saling terhubung.</div>
      </div>
    `;
  }

  /* ---- 5. Snapshot Riwayat Revisi & Ekspor Word Skripsi 4-3-3-3 ---- */
  window.mzPnSimpanSnapshot = function () {
    window.mzPnSaveDraf && window.mzPnSaveDraf();
    const d = loadJson(KUNCI_DRAF, {});
    const snaps = loadJson(KUNCI_SNAPS, []);
    snaps.unshift({
      id: "sn_" + Date.now(),
      waktu: new Date().toLocaleString("id-ID"),
      judul: d.judul || "Draf Tanpa Judul",
      data: d
    });
    saveJson(KUNCI_SNAPS, snaps.slice(0, 15));
    window.mzPnRenderSnaps && window.mzPnRenderSnaps();
    toast("Snapshot revisi tersimpan!");
  };

  window.mzPnRenderSnaps = function renderSnaps() {
    const box = document.getElementById("mzPnDrafSnaps");
    if (!box) return;
    const snaps = loadJson(KUNCI_SNAPS, []);
    if (!snaps.length) { box.innerHTML = ""; return; }
    box.innerHTML = `<div style="font-size:11px;font-weight:800;margin-bottom:4px;opacity:.85;">RIWAYAT SNAPSHOT (${snaps.length}):</div>` +
      snaps.slice(0, 5).map(function (s) {
        return `<span class="mz-pn-snap-chip" onclick="mzPnPulihkanSnapshot('${esc(s.id)}')">↺ ${esc(s.waktu)}</span>`;
      }).join(" ");
  }

  window.mzPnPulihkanSnapshot = function (id) {
    const s = loadJson(KUNCI_SNAPS, []).find(function (x) { return x.id === id; });
    if (!s || !confirm("Pulihkan draf ke versi " + s.waktu + "?")) return;
    saveJson(KUNCI_DRAF, s.data);
    window.mzPnBukaProPanel && window.mzPnBukaProPanel("draf");
    toast("Draf dipulihkan ke snapshot!");
  };

  window.mzPnEksporSkripsiWord = function () {
    window.mzPnSaveDraf && window.mzPnSaveDraf();
    const d = loadJson(KUNCI_DRAF, {});
    const jdl = d.judul || "Naskah Karya Ilmiah";
    const sec = function (t, v) {
      return v ? '<h2 style="text-align:center;font-size:12pt;margin:18pt 0 8pt;">' + esc(t) + '</h2><p style="text-align:justify;line-height:1.5;text-indent:1.25cm;">' + esc(v).replace(/\n/g, "</p><p style='text-align:justify;line-height:1.5;text-indent:1.25cm;'>") + '</p>' : '';
    };
    const doc =
      '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">' +
      '<head><meta charset="utf-8"><title>' + esc(jdl) + '</title>' +
      '<style>@page Section1{size:21cm 29.7cm;margin:3cm 3cm 3cm 4cm;} div.Section1{page:Section1;} body{font-family:"Times New Roman",serif;font-size:12pt;line-height:1.5;}</style></head>' +
      '<body><div class="Section1">' +
      '<div style="text-align:center;margin:80pt 0 40pt;"><h1 style="font-size:14pt;text-transform:uppercase;">' + esc(jdl) + '</h1><p style="margin-top:24pt;">Disusun oleh:<br><b>' + esc(d.penulis || "Penyusun") + '</b></p><p style="margin-top:40pt;">Santri AI — Maktabah Zuhry</p></div>' +
      '<br clear="all" style="page-break-before:always"/>' +
      sec("BAB I PENDAHULUAN", d.s1) +
      sec("BAB II TINJAUAN PUSTAKA", d.s2) +
      sec("BAB III METODOLOGI PENELITIAN", d.s3) +
      sec("BAB IV HASIL DAN PEMBAHASAN", d.s4) +
      sec("BAB V KESIMPULAN DAN SARAN", d.s5) +
      '<br clear="all" style="page-break-before:always"/>' +
      '<h2 style="text-align:center;font-size:12pt;margin:0 0 12pt;">DAFTAR PUSTAKA</h2>' +
      (d.s6 ? d.s6.split(/\n+/).filter(Boolean).map(function (l) {
        return '<p style="padding-left:1.25cm;text-indent:-1.25cm;line-height:1.5;margin:0 0 8pt;">' + esc(l) + '</p>';
      }).join("") : "<p>-</p>") +
      '</div></body></html>';

    const blob = new Blob(["\ufeff", doc], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = (jdl.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 50) || "naskah-skripsi") + "-4333.doc";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    toast("File Word standar 4-3-3-3 cm diunduh!");
  };
})();


/* =========================================================
   PENELITIAN ULTIMATE ENGINE v93
   1. IndexedDB Otomatis (kapasitas ratusan MB)
   2. Smart Paragraph RAG Scoring untuk Multi-AI
   3. Cek Sitasi Global & Status Retraction DOI (CrossRef)
   4. Simpan ke Drive Pengguna & Arsip Pengembang SMZ
========================================================= */
(function initPenelitianV93() {
  const KUNCI_ARTIKEL = "mzai_artikel_jurnal_v1";
  const KUNCI_FOLDER = "mzai_penelitian_folders_v1";
  const KUNCI_KUTIPAN = "mzai_penelitian_kutipan_v1";
  const KUNCI_DRAF = "mzai_penelitian_draf_v1";
  const KUNCI_MATRIKS = "mzai_penelitian_matriks_v1";

  const DB_NAME = "MaktabahZuhry_Penelitian_IDB";
  const STORE_NAME = "datasets";
  const DB_VER = 1;

  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; }
  }
  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function toast(m) {
    if (typeof mzShowToast === "function") mzShowToast(m);
    else alert(m);
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* ---- 1. IndexedDB Mirror Engine ---- */
  function openIdb() {
    return new Promise(function (resolve, reject) {
      if (!window.indexedDB) { reject(new Error("IndexedDB tidak didukung")); return; }
      const req = indexedDB.open(DB_NAME, DB_VER);
      req.onupgradeneeded = function () {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error || new Error("Gagal membuka IndexedDB")); };
    });
  }

  async function idbPut(key, val) {
    const db = await openIdb();
    return new Promise(function (resolve, reject) {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put(val, key);
      tx.oncomplete = function () { db.close(); resolve(true); };
      tx.onerror = function () { db.close(); reject(tx.error); };
    });
  }

  async function idbGet(key) {
    const db = await openIdb();
    return new Promise(function (resolve, reject) {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = function () { db.close(); resolve(req.result); };
      req.onerror = function () { db.close(); reject(req.error); };
    });
  }

  window.mzPnSyncIdbNow = async function () {
    const st = document.getElementById("mzPnIdbStatus");
    try {
      const arts = loadJson(KUNCI_ARTIKEL, []);
      const bundle = {
        syncedAt: new Date().toISOString(),
        artikel: arts,
        folders: loadJson(KUNCI_FOLDER, []),
        kutipan: loadJson(KUNCI_KUTIPAN, []),
        draf: loadJson(KUNCI_DRAF, {}),
        matriks: loadJson(KUNCI_MATRIKS, {})
      };
      await idbPut("research_bundle_v93", bundle);
      const kb = (JSON.stringify(bundle).length / 1024).toFixed(1);
      let quotaTxt = "";
      if (navigator.storage && navigator.storage.estimate) {
        const est = await navigator.storage.estimate();
        const usedMb = ((est.usage || 0) / (1024 * 1024)).toFixed(1);
        const maxMb = ((est.quota || 0) / (1024 * 1024)).toFixed(0);
        quotaTxt = " · Kuota perangkat: " + usedMb + " MB / " + maxMb + " MB";
      }
      if (st) st.textContent = "⚡ IndexedDB aktif (" + arts.length + " artikel, " + kb + " KB tersimpan aman" + quotaTxt + ").";
      toast("Data Penelitian disinkronkan ke IndexedDB!");
    } catch (e) {
      if (st) st.textContent = "IndexedDB info: " + (e.message || e);
    }
  };

  // Auto-hydrate dari IndexedDB bila localStorage kosong (misal setelah pindah/bersihkan cache ringan)
  (async function autoHydrateFromIdb() {
    try {
      const existing = loadJson(KUNCI_ARTIKEL, null);
      if (Array.isArray(existing) && existing.length) {
        // Backup diam-diam ke IndexedDB
        await idbPut("research_bundle_v93", {
          syncedAt: new Date().toISOString(),
          artikel: existing,
          folders: loadJson(KUNCI_FOLDER, []),
          kutipan: loadJson(KUNCI_KUTIPAN, []),
          draf: loadJson(KUNCI_DRAF, {}),
          matriks: loadJson(KUNCI_MATRIKS, {})
        });
        return;
      }
      const saved = await idbGet("research_bundle_v93");
      if (saved && Array.isArray(saved.artikel) && saved.artikel.length) {
        saveJson(KUNCI_ARTIKEL, saved.artikel);
        if (Array.isArray(saved.folders)) saveJson(KUNCI_FOLDER, saved.folders);
        if (Array.isArray(saved.kutipan)) saveJson(KUNCI_KUTIPAN, saved.kutipan);
        if (saved.draf) saveJson(KUNCI_DRAF, saved.draf);
        if (saved.matriks) saveJson(KUNCI_MATRIKS, saved.matriks);
      }
    } catch (e) {}
  })();

  /* ---- 2. Smart Relevance-Scored Paragraph RAG ---- */
  window.mzPnSmartRagPick = function (fullText, query, maxChars) {
    const txt = String(fullText || "").trim();
    const limit = Number(maxChars) || 1800;
    if (txt.length <= limit) return txt;
    const kw = String(query || "").toLowerCase().split(/\W+/).filter(function (w) { return w.length >= 3; });
    const paras = txt.split(/\n{2,}|(?<=[.!?])\s{2,}/).map(function (p) { return p.trim(); }).filter(Boolean);
    if (!kw.length || paras.length <= 2) return txt.slice(0, limit);
    const scored = paras.map(function (p, idx) {
      const low = p.toLowerCase();
      let score = idx === 0 ? 2 : 0; // beri bobot pembuka/abstrak
      kw.forEach(function (k) {
        if (low.indexOf(k) !== -1) score += 3;
      });
      return { p: p, idx: idx, score: score };
    });
    scored.sort(function (a, b) { return b.score - a.score || a.idx - b.idx; });
    const picked = [];
    let total = 0;
    for (let i = 0; i < scored.length; i++) {
      if (total + scored[i].p.length > limit && picked.length > 0) continue;
      picked.push(scored[i]);
      total += scored[i].p.length;
      if (total >= limit) break;
    }
    picked.sort(function (a, b) { return a.idx - b.idx; });
    return picked.map(function (x) { return x.p; }).join("\n...\n");
  };

  /* ---- 3. Cek Jumlah Sitasi & Retraction DOI (CrossRef) ---- */
  window.mzPnCekValiditasDoi = async function (rawDoi) {
    const out = document.getElementById("mzPnDoiCheckOut");
    if (!out) return;
    const doi = String(rawDoi || "").replace(/^https?:\/\/(dx\.)?doi\.org\//i, "").trim();
    if (!doi) return;
    out.style.display = "block";
    out.innerHTML = "⏳ Memeriksa status publikasi &amp; sitasi di CrossRef...";
    try {
      const res = await fetch("https://api.crossref.org/works/" + encodeURIComponent(doi));
      if (!res.ok) throw new Error("HTTP " + res.status);
      const m = (await res.json()).message || {};
      const cites = Number(m["is-referenced-by-count"] || 0);
      const updates = Array.isArray(m["update-to"]) ? m["update-to"] : [];
      const retracted = updates.some(function (u) { return /retract/i.test(String(u.type || u.label || "")); });
      const statusHtml = retracted
        ? `<span style="color:#ef4444;font-weight:800;">⚠ PERINGATAN: Terindikasi RETRACTED (ditarik)!</span>`
        : `<span style="color:#16a34a;font-weight:800;">✓ Valid · Tidak ada catatan retraksi</span>`;
      out.innerHTML = `${statusHtml}<br>Sitasi global (CrossRef): <b>${cites.toLocaleString("id-ID")} kali</b>` +
        (m.publisher ? ` · Penerbit: <b>${esc(m.publisher)}</b>` : "");
    } catch (e) {
      out.innerHTML = "Gagal memeriksa DOI: " + esc(e.message || e);
    }
  };

  /* ---- 4. Simpan ke Kanal Pengembang SMZ (brankaz-mz / Folder SMZ Drive) ---- */
  window.mzPnSyncSmzSave = function () {
    const st = document.getElementById("mzPnDriveStatus");
    const payload = {
      app: "Santri AI — SMZ Penelitian Hub",
      version: "v93",
      exportedAt: new Date().toISOString(),
      artikel: loadJson(KUNCI_ARTIKEL, []),
      folders: loadJson(KUNCI_FOLDER, []),
      kutipan: loadJson(KUNCI_KUTIPAN, []),
      draf: loadJson(KUNCI_DRAF, {}),
      matriks: loadJson(KUNCI_MATRIKS, {})
    };
    if (!window.MZEditorTools || !window.MZEditorTools.simpanJsonKeDrive) {
      if (st) st.textContent = "Koneksi penyimpanan Drive/SMZ belum tersedia.";
      return;
    }
    if (st) st.textContent = "⏳ Mengarsipkan snapshot ke folder SMZ (Maktabah_Zuhry_DB/SMZ_Penelitian)...";
    window.MZEditorTools.simpanJsonKeDrive("SMZ_Penelitian", "SMZ_Penelitian_" + new Date().toISOString().slice(0, 10), payload, st)
      .then(function (res) {
        if (st) st.textContent = "✓ Arsip SMZ tersimpan: " + ((res && res.namaFile) || "SMZ_Penelitian") + " (siap disinkronkan pengembang).";
      })
      .catch(function (err) {
        if (st) st.textContent = "Gagal menyimpan ke SMZ: " + (err.message || err);
      });
  };
})();


/* =========================================================
   PENELITIAN v94 — PDF ASLI (IDB BLOB), AUDIT BUKTI AI,
   KOLABORASI TIM KODE SHARING & SIAP MONETISASI PRO
========================================================= */
(function initPenelitianV94() {
  const KUNCI_ARTIKEL = "mzai_artikel_jurnal_v1";
  const KUNCI_DRAF = "mzai_penelitian_draf_v1";
  const KUNCI_TIER = "mzai_user_tier_v1";

  const PDF_DB = "MaktabahZuhry_PDF_Blobs";
  const PDF_STORE = "pdfs";

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; }
  }
  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function toast(m) {
    if (typeof mzShowToast === "function") mzShowToast(m);
    else alert(m);
  }
  function cleanMd(txt) {
    if (typeof window.mzCleanRenderAiOutput === "function") return window.mzCleanRenderAiOutput(txt);
    if (typeof renderMarkdown === "function") return renderMarkdown(txt);
    return esc(txt).replace(/\n/g, "<br>");
  }

  /* ---- 1. PDF Asli di IndexedDB (Blob) ---- */
  function openPdfDb() {
    return new Promise(function (resolve, reject) {
      if (!window.indexedDB) { reject(new Error("IndexedDB tidak didukung")); return; }
      const req = indexedDB.open(PDF_DB, 1);
      req.onupgradeneeded = function () {
        if (!req.result.objectStoreNames.contains(PDF_STORE)) req.result.createObjectStore(PDF_STORE);
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
  }

  window.mzPnLampirkanPdfAsli = async function (artId, inputEl) {
    const file = inputEl && inputEl.files && inputEl.files[0];
    if (!file || !artId) return;
    try {
      const db = await openPdfDb();
      await new Promise(function (resolve, reject) {
        const tx = db.transaction(PDF_STORE, "readwrite");
        tx.objectStore(PDF_STORE).put({ blob: file, name: file.name, size: file.size, savedAt: Date.now() }, artId);
        tx.oncomplete = function () { db.close(); resolve(true); };
        tx.onerror = function () { db.close(); reject(tx.error); };
      });
      toast("PDF asli dilampirkan ke artikel (" + (file.size / 1024).toFixed(0) + " KB)!");
    } catch (e) {
      alert("Gagal melampirkan PDF: " + (e.message || e));
    }
  };

  window.mzPnBukaPdfAsli = async function (artId) {
    if (!artId) return;
    try {
      const db = await openPdfDb();
      const rec = await new Promise(function (resolve, reject) {
        const tx = db.transaction(PDF_STORE, "readonly");
        const r = tx.objectStore(PDF_STORE).get(artId);
        r.onsuccess = function () { db.close(); resolve(r.result); };
        r.onerror = function () { db.close(); reject(r.error); };
      });
      if (!rec || !rec.blob) {
        alert("Belum ada PDF asli yang dilampirkan pada artikel ini. Tekan tombol 📎 Lampirkan PDF terlebih dahulu.");
        return;
      }
      const objUrl = URL.createObjectURL(rec.blob);
      const old = document.getElementById("mzInAppRawPdfViewer");
      if (old) old.remove();
      const ov = document.createElement("div");
      ov.id = "mzInAppRawPdfViewer";
      ov.style.cssText = "position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;background:#101715;color:#f5f1e6;";
      ov.innerHTML =
        '<div style="display:flex;align-items:center;gap:8px;padding:10px 12px;padding-top:max(10px,env(safe-area-inset-top));background:#172420;border-bottom:1.5px solid rgba(201,161,72,0.55);">' +
          '<button type="button" id="mzRawPdfBack" style="padding:8px 14px;border-radius:999px;border:1px solid #c9a148;background:#233731;color:#f7f2e4;font-weight:800;font-size:12px;cursor:pointer;">← Kembali</button>' +
          '<div style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700;font-size:13px;color:#e8c97a;">' + esc(rec.name || "Dokumen PDF") + '</div>' +
          '<a href="' + objUrl + '" download="' + esc(rec.name || "artikel.pdf") + '" style="padding:8px 12px;border-radius:999px;border:1px solid #c9a148;background:linear-gradient(135deg,#c9a148,#9c7322);color:#111;font-weight:800;font-size:11.5px;text-decoration:none;">⬇ Unduh</a>' +
        '</div>' +
        '<iframe src="' + objUrl + '" style="flex:1;width:100%;border:0;background:#fff;" title="PDF Asli"></iframe>';
      document.body.appendChild(ov);
      ov.querySelector("#mzRawPdfBack").onclick = function () {
        URL.revokeObjectURL(objUrl);
        ov.remove();
      };
    } catch (e) {
      alert("Gagal membuka PDF: " + (e.message || e));
    }
  };

  /* ---- 2. Audit Ilmiah AI (Alternatif Scite / Evidence Check) ---- */
  window.mzPnAuditIlmiahAI = async function (artId) {
    const box = document.getElementById("mzPnAuditBox");
    if (!box) return;
    const art = loadJson(KUNCI_ARTIKEL, []).find(function (a) { return a.id === artId; });
    if (!art) return;
    box.style.display = "block";
    box.innerHTML = "⏳ AI sedang mengaudit kekuatan bukti &amp; konteks sitasi...";
    const cfg = window.MZ_CONFIG || {};
    const workerUrl = String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").trim();
    const token = (function () { try { return (localStorage.getItem("mz_api_token") || cfg.API_TOKEN || "").trim(); } catch (e) { return ""; } })();
    const prompt = "ATURAN: Jawab singkat, tajam, tanpa simbol # atau *.\n" +
      "Lakukan AUDIT ILMIAH terhadap artikel berikut dalam 4 poin:\n" +
      "1. Kekuatan Bukti & Metodologi (Kuat / Sedang / Terbatas + alasan)\n" +
      "2. Posisi Kajian (Mendukung arus utama / Alternatif / Mengkritisi)\n" +
      "3. Potensi Bias / Keterbatasan\n" +
      "4. 1 Kalimat Siap Kutip untuk Bab II / IV\n\n" +
      "JUDUL: " + art.judul + "\nPENULIS: " + (art.penulis || "-") + " (" + (art.tahun || "-") + ")\n" +
      "TEKS: " + String(art.abstrak || art.isi || "").slice(0, 3200);
    try {
      const payload = {
        action: "diskusiLanjutanIlmiah",
        args: [{ pertanyaanAwal: prompt, jawabanAwal: "", referensi: [], riwayat: [], pertanyaanDiskusi: prompt, aiConfig: { style: "ringkas", modelUtama: "gemini" } }]
      };
      if (token) payload.token = token;
      const res = await fetch(workerUrl, { method: "POST", redirect: "follow", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
      const data = await res.json();
      const r = (data && "result" in data) ? data.result : data;
      const txt = String((r && (typeof r === "string" ? r : (r.jawaban || r.hasil || r.text || r.response))) || "").trim();
      box.innerHTML = `<div style="font-size:10px;font-weight:900;letter-spacing:.08em;color:var(--pk-accent);margin-bottom:4px;">🔬 HASIL AUDIT BUKTI ILMIAH</div>` + cleanMd(txt);
    } catch (e) {
      box.innerHTML = "Gagal mengaudit artikel: " + esc(e.message || e);
    }
  };

  /* ---- 3. Kolaborasi Cepat via Kode Berbagi (WhatsApp / Telegram) ---- */
  window.mzPnBuatKodeBagikan = function () {
    const draf = loadJson(KUNCI_DRAF, null);
    if (!draf || (!draf.judul && !draf.s1 && !draf.s4)) {
      toast("Isi draf karya terlebih dahulu sebelum dibagikan.");
      return;
    }
    const packet = { v: "MZ-SHARE-1", at: new Date().toISOString(), draf: draf };
    const code = "MZ1:" + btoa(unescape(encodeURIComponent(JSON.stringify(packet))));
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(function () {
        toast("Kode berbagi disalin! Tempel ke WhatsApp/Telegram untuk dikirim ke tim/dosen.");
      });
    } else {
      prompt("Salin kode berbagi ini:", code);
    }
  };

  window.mzPnImporKodeBagikan = function () {
    const raw = (prompt("Tempel kode berbagi MZ1:... dari tim/dosen:") || "").trim();
    if (!raw) return;
    try {
      const b64 = raw.replace(/^MZ1:/, "");
      const obj = JSON.parse(decodeURIComponent(escape(atob(b64))));
      if (!obj || !obj.draf) throw new Error("Format tidak dikenali.");
      if (!confirm("Timpa draf lokal dengan draf kiriman: \"" + (obj.draf.judul || "Tanpa Judul") + "\"?")) return;
      saveJson(KUNCI_DRAF, obj.draf);
      toast("Draf kiriman tim berhasil dimuat!");
      window.mzPnBukaProPanel && window.mzPnBukaProPanel("draf");
    } catch (e) {
      alert("Kode berbagi tidak valid: " + (e.message || e));
    }
  };

  /* ---- 4. Kerangka Siap Monetisasi (Gratis vs Pro) ---- */
  window.MZ_TIER = {
    get: function () { return loadJson(KUNCI_TIER, { plan: "pro_preview", code: "", updatedAt: "" }); },
    isPro: function () {
      const t = this.get();
      return t.plan === "pro" || t.plan === "pro_preview";
    },
    set: function (plan, code) {
      saveJson(KUNCI_TIER, { plan: plan, code: code || "", updatedAt: new Date().toISOString() });
    }
  };

  window.mzPnBukaModalLisensi = function () {
    const cur = window.MZ_TIER.get();
    const old = document.getElementById("mzPnTierModal");
    if (old) old.remove();
    const m = document.createElement("div");
    m.id = "mzPnTierModal";
    m.className = "mz-pn-modal-backdrop";
    m.innerHTML = `
      <div class="mz-pn-modal-card" style="max-width:440px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <strong style="font-size:15px;color:var(--pk-accent);">👑 Paket Santri AI Penelitian</strong>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="document.getElementById('mzPnTierModal').remove()">✕</button>
        </div>
        <div style="font-size:12px;line-height:1.55;margin-bottom:12px;">
          <b>Status Saat Ini:</b> ${esc(cur.plan === "pro" ? "PRO AKTIF" : (cur.plan === "free" ? "GRATIS" : "PRO PREVIEW (Uji Coba Pengembang)"))}
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;">
            <div style="padding:10px;border-radius:10px;border:1px solid var(--pk-border-strong);background:var(--pk-surface-1);">
              <b>GRATIS</b><br><small>• Pustaka &amp; PDF Asli<br>• DOI Auto-Fill &amp; BibTeX<br>• Kutipan Stabilo<br>• Backup JSON &amp; Drive</small>
            </div>
            <div style="padding:10px;border-radius:10px;border:1.5px solid #c9a148;background:rgba(201,161,72,0.12);">
              <b>PRO (Langganan)</b><br><small>• Multi-AI Lintas 12 Artikel<br>• Audit Bukti Ilmiah AI<br>• Matriks Sintesis AI<br>• Ekspor Skripsi 4-3-3-3</small>
            </div>
          </div>
        </div>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;margin-bottom:10px;">
          Masukkan Kode Aktivasi Pro (nanti dihubungkan ke server brankaz-mz / Midtrans)
          <input id="mzPnLicCode" placeholder="Contoh: SANTRI-PRO-2027" value="${esc(cur.code || "")}" style="padding:8px 10px;border-radius:8px;border:1px solid var(--pk-border-strong);background:var(--pk-surface-1);color:var(--pk-text);">
        </label>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="mz-exp-cover-edit-btn" style="flex:1;" onclick="mzPnAktifkanLisensi()">Aktifkan Kode Pro</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="window.MZ_TIER.set('free','');document.getElementById('mzPnTierModal').remove();toast('Mode uji beralih ke GRATIS');">Uji Mode Gratis</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="window.MZ_TIER.set('pro_preview','');document.getElementById('mzPnTierModal').remove();toast('Kembali ke PRO PREVIEW');">Pro Preview</button>
        </div>
      </div>
    `;
    m.addEventListener("click", function (ev) { if (ev.target === m) m.remove(); });
    document.body.appendChild(m);
  };

  window.mzPnAktifkanLisensi = function () {
    const code = (document.getElementById("mzPnLicCode")?.value || "").trim().toUpperCase();
    if (code.startsWith("SANTRI-PRO-") && code.length >= 13) {
      window.MZ_TIER.set("pro", code);
      const modal = document.getElementById("mzPnTierModal");
      if (modal) modal.remove();
      toast("Lisensi PRO aktif (" + code + ")!");
    } else {
      alert("Format contoh kode demo: SANTRI-PRO-2027 (nanti bisa diganti verifikasi server brankaz-mz).");
    }
  };
})();


/* =========================================================
   PENELITIAN v95 — STUDIO POSTER ILMIAH (ALA CANVA) &
   FEED PUBLIKASI KOMUNITAS (OPEN ACCESS / LEGAL UGC)
========================================================= */
(function initPenelitianV95() {
  const KUNCI_ARTIKEL = "mzai_artikel_jurnal_v1";
  const KUNCI_PUBLIK = "mzai_penelitian_publik_v1";
  const KUNCI_LAPOR = "mzai_penelitian_lapor_v1";

  const SEED_PUBLIK = [
    {
      id: "pub_seed_1",
      judul: "Menimbang Ulang Konsep Maslahah Mursalah di Era Kecerdasan Buatan",
      penulis: "Komunitas Kajian Maktabah Zuhry",
      bidang: "Fikih & Ushul",
      tahun: "2026",
      lisensi: "CC-BY 4.0 · Open Access",
      abstrak: "Tulisan contoh komunitas yang membahas batas etis pemanfaatan AI dalam riset keislaman tanpa meninggalkan otoritas kitab turats dan verifikasi sanad keilmuan.",
      isi: "Kecerdasan buatan dapat mempercepat penelusuran teks dan perbandingan pendapat, tetapi keputusan hukum dan verifikasi ibarat tetap berada pada otoritas keilmuan manusia yang memahami konteks dan kaidah ushul.",
      suka: 18
    },
    {
      id: "pub_seed_2",
      judul: "Panduan Praktis Menulis Artikel Jurnal Berbasis Kitab Kuning",
      penulis: "Tim Riset Santri AI",
      bidang: "Metodologi & Umum",
      tahun: "2026",
      lisensi: "Karya Santri · Open Access",
      abstrak: "Ringkasan langkah mengubah hasil diskusi Bahtsul Masail menjadi artikel jurnal ilmiah terstruktur (IMRAD) lengkap dengan sitasi standar APA 7.",
      isi: "Mulai dari perumusan masalah yang tajam (tasawwur), pemetaan khilafiyah dalam matriks sintesis, hingga penulisan kesimpulan yang terukur dengan rujukan yang dapat diverifikasi.",
      suka: 27
    }
  ];

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; }
  }
  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function toast(m) {
    if (typeof mzShowToast === "function") mzShowToast(m);
    else alert(m);
  }
  function loadPublik() {
    const raw = loadJson(KUNCI_PUBLIK, null);
    if (Array.isArray(raw) && raw.length) return raw;
    saveJson(KUNCI_PUBLIK, SEED_PUBLIK);
    return SEED_PUBLIK.slice();
  }

  window.mzPnBukaV95Panel = function (mode) {
    const grid = document.querySelector(".mz-exp-root .mz-exp-grid");
    const searchBar = document.getElementById("mzPnSearchBar");
    const wrap = document.getElementById("mzPnInlineToolWrap");
    const titleEl = document.getElementById("mzPnInlineToolTitle");
    const statusEl = document.getElementById("statusPenelitian");
    const bodyEl = document.getElementById("isiModulPenelitian");
    const bc = document.getElementById("mzPnBreadcrumb");
    if (!wrap || !bodyEl) return;

    if (grid) grid.style.display = "none";
    if (searchBar) searchBar.style.display = "none";
    wrap.style.display = "flex";

    ["mzPnCmdKoleksi","mzPnCmdPusat","mzPnCmdLab","mzPnCmdRef","mzPnCmdPustaka","mzPnCmdDraf","mzPnCmdMatriks","mzPnCmdOnline","mzPnCmdBackup","mzPnCmdMulti","mzPnCmdPeta","mzPnCmdPublik","mzPnCmdStudio"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.classList.toggle("is-active",
        (mode === "publik" && id === "mzPnCmdPublik") ||
        (mode === "studio_poster" && id === "mzPnCmdStudio")
      );
    });

    if (mode === "publik") {
      if (titleEl) titleEl.textContent = "FEED PUBLIKASI KOMUNITAS (OPEN ACCESS)";
      if (statusEl) statusEl.textContent = "UNGGAH KARYA ASLI / OPEN ACCESS · DILENGKAPI PERNYATAAN HAK CIPTA & LAPORKAN";
      if (bc) bc.innerHTML = `<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Publikasi Komunitas</strong>`;
      renderPublikPanel(bodyEl);
    } else if (mode === "studio_poster") {
      if (titleEl) titleEl.textContent = "STUDIO POSTER & KARTU ILMIAH (ALA CANVA)";
      if (statusEl) statusEl.textContent = "DESAIN KUTIPAN / RINGKASAN JURNAL SIAP UNDUH PNG (1:1 · 4:5 · 9:16)";
      if (bc) bc.innerHTML = `<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Studio Poster</strong>`;
      renderStudioPanel(bodyEl);
    }
  };

  /* ---- 1. FEED PUBLIKASI KOMUNITAS ---- */
  function renderPublikPanel(bodyEl) {
    const items = loadPublik();
    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card">
        <div class="mz-pn-subtabs">
          <button type="button" class="is-active" id="mzPnPubTabFeed" onclick="mzPnSwitchPubTab('feed')">🏛 Feed Publikasi</button>
          <button type="button" id="mzPnPubTabRak" onclick="mzPnSwitchPubTab('rak')">📚 Rak Baca</button>
          <button type="button" id="mzPnPubTabProfil" onclick="mzPnSwitchPubTab('profil')">👤 Profil Peneliti</button>
        </div>
        <div id="mzPnPubPaneFeed">
          <div class="mz-pn-pro-toolbar">
            <input id="mzPnPubCari" type="search" placeholder="Cari lintas bahasa (ID / EN / Arab, mis. riba / usury / الربا)..." oninput="mzPnFilterPublik(this.value)" style="flex:1;min-width:180px;">
            <button type="button" class="is-gold" onclick="mzPnBukaFormTerbit()">＋ Terbitkan Karya Saya</button>
            <button type="button" onclick="mzPnPublikSyncSmz()">☁ Sinkron SMZ</button>
          </div>
          <div class="mz-pn-legal-note">
            <b>Aturan Publikasi Aman:</b> Hanya unggah karya asli sendiri, berlisensi Open Access (CC-BY), atau domain publik. Dilarang mengunggah buku/jurnal berhak cipta tanpa izin.
          </div>
          <div id="mzPnPubList" style="margin-top:10px;"></div>
        </div>
        <div id="mzPnPubPaneRak" style="display:none;"></div>
        <div id="mzPnPubPaneProfil" style="display:none;"></div>
      </div>
    `;
    window.mzPnFilterPublik("");
  }

  window.mzPnFilterPublik = function (q) {
    const box = document.getElementById("mzPnPubList");
    if (!box) return;
    const low = String(q || "").toLowerCase();
    const list = loadPublik().filter(function (p) {
      if (!low) return true;
      const hay = [p.judul, p.penulis, p.bidang, p.abstrak, p.isi || ""].join(" ").toLowerCase();
      return window.mzPnCrossLingualMatch ? window.mzPnCrossLingualMatch(hay, low) : hay.indexOf(low) !== -1;
    });
    if (!list.length) {
      box.innerHTML = `<div style="opacity:.75;font-size:12.5px;">Tidak ada publikasi yang cocok.</div>`;
      return;
    }
    box.innerHTML = list.map(function (p) {
      return `
        <article class="mz-pn-pub-card">
          <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
            <span class="mz-pn-lic-pill">${esc(p.lisensi || "Open Access")}</span>
            <small style="opacity:.72;">${esc(p.bidang || "Umum")} · ${esc(p.tahun || "")}</small>
          </div>
          <h4 style="margin:2px 0 4px;font-size:14px;">${esc(p.judul)}</h4>
          <div style="font-size:11.5px;opacity:.82;margin-bottom:6px;">Oleh <b>${esc(p.penulis)}</b></div>
          <p style="font-size:12.5px;line-height:1.55;margin:0 0 8px;text-align:justify;">${esc(p.abstrak)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            <button type="button" class="mz-exp-cover-edit-btn" onclick="mzPnSimpanPublikKePustaka('${esc(p.id)}')">＋ Simpan ke Pustaka</button>
            <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnSukaPublik('${esc(p.id)}')">👍 ${Number(p.suka || 0)}</button>
            <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnToggleUlasan('${esc(p.id)}')">💬 Ulasan (${(window.mzPnGetUlasanCount ? window.mzPnGetUlasanCount(p.id) : 0)})</button>
            <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnLaporkanPublik('${esc(p.id)}')">⚑ Laporkan</button>
          </div>
          <div id="mzPnRevBox_${esc(p.id)}" class="mz-pn-rev-box" style="display:none;"></div>
        </article>
      `;
    }).join("");
  };

  window.mzPnSimpanPublikKePustaka = function (pubId) {
    const p = loadPublik().find(function (x) { return x.id === pubId; });
    if (!p) return;
    const arts = loadJson(KUNCI_ARTIKEL, []);
    arts.unshift({
      id: "art_pub_" + Date.now(),
      judul: p.judul,
      penulis: p.penulis,
      jurnal: "Publikasi Komunitas Maktabah Zuhry",
      tahun: p.tahun || String(new Date().getFullYear()),
      vol: p.lisensi || "Open Access",
      doi: "",
      kategori: p.bidang || "Metodologi & Umum",
      kataKunci: "open access, publikasi komunitas",
      abstrak: p.abstrak || "",
      isi: (p.abstrak || "") + "\n\n" + (p.isi || ""),
      statusBaca: "Belum Dibaca"
    });
    saveJson(KUNCI_ARTIKEL, arts);
    toast("Artikel disimpan ke Perpustakaan Penelitian Anda!");
  };

  window.mzPnSukaPublik = function (pubId) {
    const list = loadPublik();
    const idx = list.findIndex(function (x) { return x.id === pubId; });
    if (idx !== -1) {
      list[idx].suka = Number(list[idx].suka || 0) + 1;
      saveJson(KUNCI_PUBLIK, list);
      window.mzPnFilterPublik(document.getElementById("mzPnPubCari")?.value || "");
    }
  };

  window.mzPnLaporkanPublik = function (pubId) {
    const alasan = (prompt("Alasan laporan (mis. dugaan pelanggaran hak cipta / spam / konten tidak pantas):") || "").trim();
    if (!alasan) return;
    const lapor = loadJson(KUNCI_LAPOR, []);
    lapor.unshift({ pubId: pubId, alasan: alasan, waktu: new Date().toISOString() });
    saveJson(KUNCI_LAPOR, lapor);
    toast("Laporan dicatat untuk peninjauan pengelola.");
  };

  window.mzPnBukaFormTerbit = function () {
    const old = document.getElementById("mzPnPublishModal");
    if (old) old.remove();
    const m = document.createElement("div");
    m.id = "mzPnPublishModal";
    m.className = "mz-pn-modal-backdrop";
    m.innerHTML = `
      <div class="mz-pn-modal-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong style="font-size:15px;color:var(--pk-accent);">🏛 Terbitkan Karya Ilmiah</strong>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="document.getElementById('mzPnPublishModal').remove()">✕</button>
        </div>
        <div class="mz-pn-edit-form">
          <label>Judul Karya *<input id="mzPnPubJdl" placeholder="Judul artikel atau ringkasan penelitian..."></label>
          <label>Nama Penulis *<input id="mzPnPubPen" placeholder="Nama lengkap penulis"></label>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <label>Bidang<select id="mzPnPubBid"><option>Fikih & Ushul</option><option>Tafsir & Hadits</option><option>Pendidikan Islam</option><option>Ekonomi Syariah</option><option>Sejarah & Pemikiran</option><option>Metodologi & Umum</option></select></label>
            <label>Lisensi<select id="mzPnPubLic"><option>CC-BY 4.0 · Open Access</option><option>Karya Santri · Open Access</option><option>Domain Publik</option></select></label>
          </div>
          <label>Abstrak / Ringkasan *<textarea id="mzPnPubAbs" rows="3"></textarea></label>
          <label>Isi Ringkas / Artikel<textarea id="mzPnPubIsi" rows="4"></textarea></label>
          <label style="flex-direction:row;align-items:flex-start;gap:8px;font-size:11.5px;font-weight:600;margin-top:4px;">
            <input type="checkbox" id="mzPnPubAgree" style="margin-top:2px;">
            <span>Saya menyatakan karya ini adalah tulisan asli saya / berlisensi Open Access / domain publik dan tidak melanggar hak cipta pihak lain.</span>
          </label>
          <button type="button" class="mz-exp-cover-edit-btn" style="margin-top:8px;" onclick="mzPnSimpanTerbit()">🚀 Terbitkan ke Feed</button>
        </div>
      </div>
    `;
    m.addEventListener("click", function (ev) { if (ev.target === m) m.remove(); });
    document.body.appendChild(m);
  };

  window.mzPnSimpanTerbit = function () {
    if (!document.getElementById("mzPnPubAgree")?.checked) {
      alert("Harap centang pernyataan hak cipta terlebih dahulu.");
      return;
    }
    const judul = (document.getElementById("mzPnPubJdl")?.value || "").trim();
    const penulis = (document.getElementById("mzPnPubPen")?.value || "").trim();
    const abstrak = (document.getElementById("mzPnPubAbs")?.value || "").trim();
    if (!judul || !penulis || !abstrak) {
      alert("Judul, Penulis, dan Abstrak wajib diisi.");
      return;
    }
    const list = loadPublik();
    list.unshift({
      id: "pub_" + Date.now(),
      judul: judul,
      penulis: penulis,
      bidang: document.getElementById("mzPnPubBid")?.value || "Metodologi & Umum",
      tahun: String(new Date().getFullYear()),
      lisensi: document.getElementById("mzPnPubLic")?.value || "CC-BY 4.0 · Open Access",
      abstrak: abstrak,
      isi: document.getElementById("mzPnPubIsi")?.value || "",
      suka: 0
    });
    saveJson(KUNCI_PUBLIK, list);
    document.getElementById("mzPnPublishModal")?.remove();
    window.mzPnFilterPublik("");
    toast("Karya berhasil diterbitkan ke Feed Publikasi!");
  };

  /* ---- 2. STUDIO POSTER & KARTU ILMIAH (ALA CANVA — CANVAS PNG) ---- */
  function renderStudioPanel(bodyEl) {
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const first = arts[0] || { judul: "Integrasi Maqashid al-Syariah dalam Fatwa Modern", penulis: "Dr. H. Ahmad Fauzi", jurnal: "Jurnal Al-Ahkam", tahun: "2024", abstrak: "Prinsip maqashid al-syariah diterapkan secara proporsional tanpa meninggalkan kaidah ushul fikih klasik." };
    const opts = arts.map(function (a, i) {
      return `<option value="${i}">${esc(a.judul.slice(0, 60))}</option>`;
    }).join("");
    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card">
        <div class="mz-pn-studio-grid">
          <div class="mz-pn-edit-form">
            <label>Tarik dari Pustaka Artikel<select id="mzPnStPick" onchange="mzPnStudioLoadArt(this.value)"><option value="">— Pilih artikel —</option>${opts}</select></label>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <label>Tema Poster<select id="mzPnStTheme" onchange="mzPnStudioDraw()">
                <option value="emerald">Emerald Gold</option>
                <option value="navy">Royal Navy</option>
                <option value="parchment">Turats Parchment</option>
                <option value="midnight">Minimal Midnight</option>
              </select></label>
              <label>Ukuran Kanvas<select id="mzPnStRatio" onchange="mzPnStudioDraw()">
                <option value="1:1">1:1 (Feed IG / WA)</option>
                <option value="4:5">4:5 (Portrait)</option>
                <option value="9:16">9:16 (Story)</option>
              </select></label>
            </div>
            <label>Judul Poster<input id="mzPnStTitle" value="${esc(first.judul)}" oninput="mzPnStudioDraw()"></label>
            <label>Kutipan / Intisari<textarea id="mzPnStBody" rows="4" oninput="mzPnStudioDraw()">${esc(first.abstrak || first.isi || "")}</textarea></label>
            <label>Penulis · Jurnal · Tahun<input id="mzPnStMeta" value="${esc((first.penulis || "-") + " · " + (first.jurnal || "") + " (" + (first.tahun || "") + ")")}" oninput="mzPnStudioDraw()"></label>
            <button type="button" class="is-gold" style="margin-top:6px;" onclick="mzPnStudioDownload()">⬇ Unduh Poster PNG</button>
          </div>
          <div class="mz-pn-studio-preview">
            <canvas id="mzPnStudioCanvas" width="720" height="720" style="max-width:100%;height:auto;border-radius:12px;border:1.5px solid var(--pk-border-strong);"></canvas>
          </div>
        </div>
      </div>
    `;
    window.mzPnStudioDraw();
  }

  window.mzPnStudioLoadArt = function (idxStr) {
    if (idxStr === "") return;
    const a = loadJson(KUNCI_ARTIKEL, [])[Number(idxStr)];
    if (!a) return;
    document.getElementById("mzPnStTitle").value = a.judul || "";
    document.getElementById("mzPnStBody").value = (a.abstrak || a.isi || "").slice(0, 320);
    document.getElementById("mzPnStMeta").value = (a.penulis || "-") + " · " + (a.jurnal || "") + " (" + (a.tahun || "") + ")";
    window.mzPnStudioDraw();
  };

  function wrapLines(ctx, text, maxW, maxLines) {
    const words = String(text || "").split(/\s+/);
    const lines = [];
    let cur = "";
    for (let i = 0; i < words.length; i++) {
      const test = cur ? (cur + " " + words[i]) : words[i];
      if (ctx.measureText(test).width > maxW && cur) {
        lines.push(cur);
        cur = words[i];
        if (lines.length >= maxLines - 1) { cur += (i < words.length - 1 ? "…" : ""); break; }
      } else cur = test;
    }
    if (cur) lines.push(cur);
    return lines;
  }

  window.mzPnStudioDraw = function () {
    const c = document.getElementById("mzPnStudioCanvas");
    if (!c) return;
    const ratio = document.getElementById("mzPnStRatio")?.value || "1:1";
    const theme = document.getElementById("mzPnStTheme")?.value || "emerald";
    const title = document.getElementById("mzPnStTitle")?.value || "Judul Artikel";
    const body = document.getElementById("mzPnStBody")?.value || "";
    const meta = document.getElementById("mzPnStMeta")?.value || "";

    const w = 720;
    const h = ratio === "4:5" ? 900 : (ratio === "9:16" ? 1280 : 720);
    c.width = w; c.height = h;
    const ctx = c.getContext("2d");

    const palettes = {
      emerald: { bg1: "#0d281f", bg2: "#1b4d3e", accent: "#e0be68", text: "#f7f3e8", sub: "#cbd5d0" },
      navy: { bg1: "#0f1e36", bg2: "#1d3557", accent: "#eab308", text: "#f8fafc", sub: "#cbd5e1" },
      parchment: { bg1: "#f5ebd6", bg2: "#e8d6b3", accent: "#7c5319", text: "#261e12", sub: "#5a4628" },
      midnight: { bg1: "#0b0d12", bg2: "#1c2029", accent: "#d4af37", text: "#f5f5f4", sub: "#a8a29e" }
    }[theme];

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, palettes.bg1);
    grad.addColorStop(1, palettes.bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Inner gold frame
    ctx.strokeStyle = palettes.accent;
    ctx.lineWidth = 4;
    ctx.strokeRect(34, 34, w - 68, h - 68);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(46, 46, w - 92, h - 92);

    // Kicker badge
    ctx.fillStyle = palettes.accent;
    ctx.font = "bold 20px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("✦  MAKTABAH ZUHRY · SANTRI AI  ✦", w / 2, 108);

    // Title
    ctx.fillStyle = palettes.text;
    ctx.font = "bold 40px Georgia, serif";
    const tLines = wrapLines(ctx, title, w - 150, 4);
    let y = ratio === "9:16" ? 280 : (ratio === "4:5" ? 220 : 190);
    tLines.forEach(function (ln) {
      ctx.fillText(ln, w / 2, y);
      y += 52;
    });

    // Divider
    ctx.fillStyle = palettes.accent;
    ctx.fillRect(w / 2 - 60, y - 14, 120, 4);
    y += 42;

    // Body quote
    ctx.fillStyle = palettes.sub;
    ctx.font = "italic 25px Georgia, serif";
    const bLines = wrapLines(ctx, '"' + body + '"', w - 150, ratio === "9:16" ? 12 : 7);
    bLines.forEach(function (ln) {
      ctx.fillText(ln, w / 2, y);
      y += 38;
    });

    // Footer metadata
    ctx.fillStyle = palettes.accent;
    ctx.font = "bold 21px sans-serif";
    const mLines = wrapLines(ctx, meta, w - 140, 2);
    let fy = h - 92;
    mLines.forEach(function (ln) {
      ctx.fillText(ln, w / 2, fy);
      fy += 28;
    });
  };

  window.mzPnStudioDownload = function () {
    const c = document.getElementById("mzPnStudioCanvas");
    if (!c) return;
    const url = c.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = "poster-ilmiah-santri-ai.png";
    document.body.appendChild(a); a.click(); a.remove();
    toast("Poster PNG siap dibagikan!");
  };
})();


/* =========================================================
   PENELITIAN v96 — SCHOLAR & SCRIBD KILLER SUITE
   1. Pencarian Lintas Bahasa Arab–Indonesia–Inggris
   2. Tautan Balik ke Kitab Turats
   3. Profil Peneliti & Portofolio Terverifikasi
   4. Rak Baca Terkurasi (Reading Lists)
   5. Open Peer-Review Ringan pada Publikasi Komunitas
========================================================= */
(function initPenelitianV96() {
  const KUNCI_ARTIKEL = "mzai_artikel_jurnal_v1";
  const KUNCI_PROFIL = "mzai_peneliti_profil_v1";
  const KUNCI_RAK = "mzai_penelitian_rak_v1";
  const KUNCI_REV = "mzai_penelitian_reviews_v1";
  const KUNCI_PUBLIK = "mzai_penelitian_publik_v1";

  const SYN_GROUPS = [
    ["riba", "bunga", "usury", "interest", "الربا"],
    ["zakat", "alms", "charity", "الزكاة"],
    ["wakaf", "waqf", "endowment", "الوقف"],
    ["maqashid", "maqasid", "objectives", "tujuan syariah", "المقاصد"],
    ["ijtihad", "reasoning", "jurisprudential", "الاجتهاد"],
    ["murabahah", "markup", "cost-plus", "المرابحة"],
    ["hadits", "hadith", "sunnah", "الحديث"],
    ["tafsir", "exegesis", "interpretation", "التفسير"],
    ["fikih", "fiqih", "fiqh", "jurisprudence", "الفقه"],
    ["maslahah", "maslahat", "welfare", "public interest", "المصلحة"],
    ["fatwa", "ruling", "legal opinion", "الفتوى"],
    ["nikah", "marriage", "pernikahan", "النكاح"],
    ["waris", "faraidh", "inheritance", "الميراث"],
    ["pesantren", "boarding school", "madrasah", "معهد"]
  ];

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; }
  }
  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function toast(m) {
    if (typeof mzShowToast === "function") mzShowToast(m);
    else alert(m);
  }

  /* ---- 1. Pencarian Lintas Bahasa ID ↔ EN ↔ AR ---- */
  window.mzPnCrossLingualMatch = function (haystackLower, query) {
    const q = String(query || "").toLowerCase().trim();
    if (!q) return true;
    const hay = String(haystackLower || "").toLowerCase();
    if (hay.indexOf(q) !== -1) return true;
    const terms = q.split(/\s+/).filter(Boolean);
    return terms.every(function (term) {
      if (hay.indexOf(term) !== -1) return true;
      for (let i = 0; i < SYN_GROUPS.length; i++) {
        const g = SYN_GROUPS[i];
        if (g.some(function (w) { return w.indexOf(term) !== -1 || term.indexOf(w) !== -1; })) {
          if (g.some(function (w) { return hay.indexOf(w.toLowerCase()) !== -1; })) return true;
        }
      }
      return false;
    });
  };

  /* ---- 2. Tautan Balik ke Kitab Turats ---- */
  window.mzPnTautkanTurats = function (artId) {
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const idx = arts.findIndex(function (a) { return a.id === artId; });
    if (idx === -1) return;
    const ref = (prompt("Tulis rujukan kitab turats terkait (mis. Fathul Mu'in, Bab Buyu', hlm. 45):") || "").trim();
    if (!ref) return;
    arts[idx].turatsLink = (arts[idx].turatsLink ? arts[idx].turatsLink + "\n" : "") + "• " + ref;
    saveJson(KUNCI_ARTIKEL, arts);
    const box = document.getElementById("mzPnTuratsLinks_" + artId);
    if (box) box.innerHTML = esc(arts[idx].turatsLink).replace(/\n/g, "<br>");
    toast("Tautan kitab turats ditambahkan!");
  };

  /* ---- Subtab Switcher Publikasi ---- */
  window.mzPnSwitchPubTab = function (tab) {
    ["Feed", "Rak", "Profil"].forEach(function (t) {
      const btn = document.getElementById("mzPnPubTab" + t);
      const pane = document.getElementById("mzPnPubPane" + t);
      const on = t.toLowerCase() === tab;
      if (btn) btn.classList.toggle("is-active", on);
      if (pane) pane.style.display = on ? "block" : "none";
    });
    if (tab === "rak") renderRakBaca();
    if (tab === "profil") renderProfilPeneliti();
  };

  /* ---- 3. Profil Peneliti & Portofolio Terverifikasi ---- */
  function renderProfilPeneliti() {
    const box = document.getElementById("mzPnPubPaneProfil");
    if (!box) return;
    const pf = loadJson(KUNCI_PROFIL, { nama: "", afiliasi: "", keahlian: "", bio: "", orcid: "" });
    const pubs = loadJson(KUNCI_PUBLIK, []);
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const revs = loadJson(KUNCI_REV, []);
    const myPubs = pf.nama ? pubs.filter(function (p) { return String(p.penulis || "").toLowerCase().indexOf(pf.nama.toLowerCase()) !== -1; }) : pubs;
    const totalLikes = myPubs.reduce(function (s, p) { return s + Number(p.suka || 0); }, 0);

    box.innerHTML = `
      <div class="mz-pn-stats-grid" style="margin-bottom:12px;">
        <div><strong>${arts.length}</strong><span>Artikel Pustaka</span></div>
        <div><strong>${myPubs.length}</strong><span>Karya Terbit</span></div>
        <div><strong>${totalLikes}</strong><span>Total Apresiasi</span></div>
        <div><strong>${revs.length}</strong><span>Total Ulasan</span></div>
      </div>
      <div class="mz-pn-edit-form">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <label>Nama Peneliti<input id="mzPnPfNama" value="${esc(pf.nama)}" placeholder="Nama lengkap & gelar..."></label>
          <label>Afiliasi / Pesantren / Kampus<input id="mzPnPfAfil" value="${esc(pf.afiliasi)}" placeholder="Contoh: PP. Maktabah Zuhry"></label>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <label>Bidang Keahlian<input id="mzPnPfBid" value="${esc(pf.keahlian)}" placeholder="Fikih Kontemporer, Ushul..."></label>
          <label>ORCID / Google Scholar URL<input id="mzPnPfOrcid" value="${esc(pf.orcid)}" placeholder="https://orcid.org/..."></label>
        </div>
        <label>Bio Singkat Peneliti<textarea id="mzPnPfBio" rows="3" placeholder="Fokus penelitian dan minat keilmuan...">${esc(pf.bio)}</textarea></label>
        <button type="button" class="mz-exp-cover-edit-btn" style="align-self:flex-start;" onclick="mzPnSimpanProfil()">💾 Simpan Profil Peneliti</button>
      </div>
    `;
  }

  window.mzPnSimpanProfil = function () {
    saveJson(KUNCI_PROFIL, {
      nama: (document.getElementById("mzPnPfNama")?.value || "").trim(),
      afiliasi: (document.getElementById("mzPnPfAfil")?.value || "").trim(),
      keahlian: (document.getElementById("mzPnPfBid")?.value || "").trim(),
      orcid: (document.getElementById("mzPnPfOrcid")?.value || "").trim(),
      bio: (document.getElementById("mzPnPfBio")?.value || "").trim()
    });
    toast("Profil peneliti berhasil disimpan!");
    renderProfilPeneliti();
  };

  /* ---- 4. Rak Baca Terkurasi (Reading Lists) ---- */
  function renderRakBaca() {
    const box = document.getElementById("mzPnPubPaneRak");
    if (!box) return;
    const raks = loadJson(KUNCI_RAK, []);
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const listHtml = raks.map(function (r) {
      const items = (r.artIds || []).map(function (id) {
        const a = arts.find(function (x) { return x.id === id; });
        return a ? `<li>${esc(a.judul)} <small>(${esc(a.tahun || "-")})</small></li>` : "";
      }).join("");
      return `
        <div class="mz-pn-pub-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong>📚 ${esc(r.nama)}</strong>
            <div style="display:flex;gap:5px;flex-wrap:wrap;">
              <button type="button" class="mz-exp-cover-reset-btn" style="padding:3px 9px;font-size:10.5px;" onclick="mzPnEditRak('${esc(r.id)}')">✎ Atur Isi</button>
              <button type="button" class="mz-exp-cover-reset-btn" style="padding:3px 9px;font-size:10.5px;" onclick="mzPnBagikanRak('${esc(r.id)}')">📤 Bagikan</button>
              <button type="button" class="mz-exp-cover-reset-btn" style="padding:3px 9px;font-size:10.5px;" onclick="mzPnHapusRak('${esc(r.id)}')">Hapus</button>
            </div>
          </div>
          ${r.desc ? `<div style="font-size:11.5px;opacity:.8;margin:4px 0;">${esc(r.desc)}</div>` : ""}
          <ul style="margin:6px 0 0 18px;font-size:12px;">${items || "<li><em>Belum ada artikel</em></li>"}</ul>
        </div>
      `;
    }).join("") || `<div style="font-size:12.5px;opacity:.75;">Belum ada rak baca terkurasi. Tekan tombol di atas untuk membuatnya.</div>`;

    box.innerHTML = `
      <div class="mz-pn-pro-toolbar">
        <button type="button" class="is-gold" onclick="mzPnBuatRakBaru()">＋ Buat Rak Baca Baru</button>
      </div>
      ${listHtml}
    `;
  }

  function openRakModal(editId) {
    const existing = document.getElementById("mzPnRakModal");
    if (existing) existing.remove();
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const raks = loadJson(KUNCI_RAK, []);
    const target = editId ? raks.find(function (x) { return x.id === editId; }) : null;
    const selectedSet = new Set(target ? (target.artIds || []) : []);

    const listRows = arts.map(function (a) {
      const checked = selectedSet.has(a.id) ? "checked" : "";
      const meta = [a.penulis || "-", a.tahun || "-"].join(" • ");
      return `
        <label class="mz-pn-rak-item" data-search="${esc((a.judul + " " + (a.penulis || "") + " " + (a.tahun || "")).toLowerCase())}" style="display:flex;align-items:flex-start;gap:8px;padding:7px 8px;border:1px solid var(--mz-border,rgba(128,128,128,.25));border-radius:8px;cursor:pointer;font-size:12px;">
          <input type="checkbox" class="mz-pn-rak-cb" value="${esc(a.id)}" ${checked} style="margin-top:2px;flex-shrink:0;">
          <span style="min-width:0;line-height:1.35;">
            <strong style="display:block;">${esc(a.judul)}</strong>
            <small style="opacity:.75;">${esc(meta)}</small>
          </span>
        </label>
      `;
    }).join("") || `<div style="font-size:12px;opacity:.75;padding:8px;">Belum ada artikel di pustaka. Tambahkan artikel terlebih dahulu.</div>`;

    const modal = document.createElement("div");
    modal.id = "mzPnRakModal";
    modal.className = "mz-exp-modal-bg";
    modal.innerHTML = `
      <div class="mz-exp-modal" style="max-width:520px;width:94vw;">
        <div class="mz-exp-modal-head">
          <strong>${target ? "✎ Atur Isi Rak Baca" : "📚 Buat Rak Baca Baru"}</strong>
          <button type="button" class="mz-exp-close-x" onclick="document.getElementById('mzPnRakModal')?.remove()">✕</button>
        </div>
        <div class="mz-exp-modal-body" style="display:flex;flex-direction:column;gap:8px;">
          <label>Nama Rak Baca<input id="mzPnRakNama" placeholder="mis. 10 Rujukan Utama Fikih AI" value="${esc(target ? target.nama : "")}"></label>
          <label>Deskripsi Singkat (opsional)<input id="mzPnRakDesc" placeholder="Catatan kurasi singkat..." value="${esc(target ? (target.desc || "") : "")}"></label>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <input id="mzPnRakCari" placeholder="🔍 Filter artikel..." style="flex:1;min-width:140px;padding:6px 8px;border-radius:7px;border:1px solid var(--mz-border,rgba(128,128,128,.3));font-size:12px;">
            <button type="button" class="mz-exp-cover-reset-btn" style="padding:5px 8px;font-size:11px;" onclick="document.querySelectorAll('#mzPnRakModal .mz-pn-rak-item').forEach(function(el){ if(el.style.display!=='none'){ var cb=el.querySelector('input'); if(cb) cb.checked=true; } })">Pilih Semua</button>
            <button type="button" class="mz-exp-cover-reset-btn" style="padding:5px 8px;font-size:11px;" onclick="document.querySelectorAll('#mzPnRakModal .mz-pn-rak-cb').forEach(function(cb){ cb.checked=false; })">Kosongkan</button>
          </div>
          <div id="mzPnRakList" style="max-height:240px;overflow-y:auto;display:flex;flex-direction:column;gap:5px;padding-right:2px;">
            ${listRows}
          </div>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:4px;">
            <button type="button" class="mz-exp-cover-reset-btn" onclick="document.getElementById('mzPnRakModal')?.remove()">Batal</button>
            <button type="button" class="mz-exp-cover-edit-btn" onclick="mzPnSimpanRakModal('${esc(editId || "")}')">💾 ${target ? "Simpan Perubahan" : "Buat Rak Baca"}</button>
          </div>
        </div>
      </div>
    `;
    modal.addEventListener("click", function (ev) { if (ev.target === modal) modal.remove(); });
    document.body.appendChild(modal);
    const cariEl = document.getElementById("mzPnRakCari");
    if (cariEl) {
      cariEl.addEventListener("input", function () {
        const q = (cariEl.value || "").trim().toLowerCase();
        modal.querySelectorAll(".mz-pn-rak-item").forEach(function (el) {
          const h = el.getAttribute("data-search") || "";
          el.style.display = (!q || h.indexOf(q) !== -1) ? "flex" : "none";
        });
      });
    }
  }

  window.mzPnBuatRakBaru = function () { openRakModal(""); };
  window.mzPnEditRak = function (id) { openRakModal(id); };

  window.mzPnSimpanRakModal = function (editId) {
    const nama = ((document.getElementById("mzPnRakNama") || {}).value || "").trim();
    const desc = ((document.getElementById("mzPnRakDesc") || {}).value || "").trim();
    if (!nama) {
      alert("Nama Rak Baca wajib diisi.");
      return;
    }
    const artIds = Array.from(document.querySelectorAll("#mzPnRakModal .mz-pn-rak-cb:checked")).map(function (cb) { return cb.value; });
    const raks = loadJson(KUNCI_RAK, []);
    if (editId) {
      const idx = raks.findIndex(function (x) { return x.id === editId; });
      if (idx !== -1) {
        raks[idx].nama = nama;
        raks[idx].desc = desc;
        raks[idx].artIds = artIds;
      }
      saveJson(KUNCI_RAK, raks);
      toast("Rak baca diperbarui (" + artIds.length + " artikel dipilih).");
    } else {
      raks.unshift({ id: "rak_" + Date.now(), nama: nama, desc: desc, artIds: artIds });
      saveJson(KUNCI_RAK, raks);
      toast("Rak baca dibuat (" + artIds.length + " artikel dipilih).");
    }
    const modal = document.getElementById("mzPnRakModal");
    if (modal) modal.remove();
    renderRakBaca();
  };

  window.mzPnHapusRak = function (id) {
    saveJson(KUNCI_RAK, loadJson(KUNCI_RAK, []).filter(function (r) { return r.id !== id; }));
    renderRakBaca();
  };

  window.mzPnBagikanRak = function (id) {
    const r = loadJson(KUNCI_RAK, []).find(function (x) { return x.id === id; });
    if (!r) return;
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const lines = ["📚 RAK BACA: " + r.nama].concat(r.desc ? [r.desc] : []).concat(
      (r.artIds || []).map(function (aid, i) {
        const a = arts.find(function (x) { return x.id === aid; });
        return a ? (i + 1) + ". " + a.judul + " — " + (a.penulis || "-") + " (" + (a.tahun || "-") + ")" : "";
      }).filter(Boolean)
    ).join("\n");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(lines).then(function () { toast("Daftar rak baca disalin!"); });
    } else alert(lines);
  };

  /* ---- 5. Open Peer-Review Ringan ---- */
  window.mzPnGetUlasanCount = function (pubId) {
    return loadJson(KUNCI_REV, []).filter(function (r) { return r.pubId === pubId; }).length;
  };

  window.mzPnToggleUlasan = function (pubId) {
    const box = document.getElementById("mzPnRevBox_" + pubId);
    if (!box) return;
    const open = box.style.display === "none" || !box.style.display;
    box.style.display = open ? "block" : "none";
    if (!open) return;
    const revs = loadJson(KUNCI_REV, []).filter(function (r) { return r.pubId === pubId; });
    const items = revs.map(function (r) {
      return `<div class="mz-pn-rev-item"><span class="mz-pn-rev-cat">${esc(r.kategori)}</span> <b>${esc(r.nama || "Pengulas")}</b><p>${esc(r.isi)}</p></div>`;
    }).join("") || `<div style="font-size:11.5px;opacity:.75;margin-bottom:6px;">Belum ada ulasan sejawat. Jadilah pengulas pertama!</div>`;

    box.innerHTML = `
      ${items}
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
        <select id="mzPnRevCat_${esc(pubId)}" style="padding:5px 7px;border-radius:8px;font-size:11.5px;">
          <option>Setuju</option>
          <option>Perlu Dalil Tambahan</option>
          <option>Saran Metode</option>
          <option>Koreksi Bahasa</option>
        </select>
        <input id="mzPnRevTxt_${esc(pubId)}" placeholder="Tulis tanggapan ilmiah singkat..." style="flex:1;min-width:150px;padding:5px 8px;border-radius:8px;font-size:11.5px;">
        <button type="button" class="mz-exp-cover-edit-btn" style="padding:5px 10px;font-size:11px;" onclick="mzPnKirimUlasan('${esc(pubId)}')">Kirim</button>
      </div>
    `;
  };

  window.mzPnKirimUlasan = function (pubId) {
    const txt = (document.getElementById("mzPnRevTxt_" + pubId)?.value || "").trim();
    if (!txt) return;
    const cat = document.getElementById("mzPnRevCat_" + pubId)?.value || "Setuju";
    const pf = loadJson(KUNCI_PROFIL, {});
    const all = loadJson(KUNCI_REV, []);
    all.unshift({
      id: "rv_" + Date.now(),
      pubId: pubId,
      kategori: cat,
      nama: pf.nama || "Peneliti Santri AI",
      isi: txt,
      waktu: new Date().toISOString()
    });
    saveJson(KUNCI_REV, all);
    toast("Ulasan sejawat dikirim!");
    const box = document.getElementById("mzPnRevBox_" + pubId);
    if (box) { box.style.display = "none"; window.mzPnToggleUlasan(pubId); }
  };
})();


/* =========================================================
   PENELITIAN v97 — KEDALAMAN, KECEPATAN KERJA & PRESENTASI
   1. Generator Slide Presentasi Seminar / Sidang Interaktif
   2. Pemeriksa Kesamaan Kalimat Lokal (Self-Plagiarism Check)
   3. Checklist Kesiapan Pengajuan Jurnal (SINTA / Kampus)
   4. Sinkron Publikasi Komunitas ke Kanal SMZ
========================================================= */
(function initPenelitianV97() {
  const KUNCI_ARTIKEL = "mzai_artikel_jurnal_v1";
  const KUNCI_KUTIPAN = "mzai_penelitian_kutipan_v1";
  const KUNCI_DRAF = "mzai_penelitian_draf_v1";
  const KUNCI_PUBLIK = "mzai_penelitian_publik_v1";

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; }
  }
  function toast(m) {
    if (typeof mzShowToast === "function") mzShowToast(m);
    else alert(m);
  }
  function wordCount(s) {
    return String(s || "").trim().split(/\s+/).filter(Boolean).length;
  }

  /* ---- 1. Generator Slide Presentasi Seminar / Sidang ---- */
  window.mzPnBukaSlideSidang = function () {
    window.mzPnSaveDraf && window.mzPnSaveDraf();
    const d = loadJson(KUNCI_DRAF, {});
    const jdl = d.judul || "Presentasi Karya Ilmiah";
    const pen = d.penulis || "Penyusun";
    const makeBullets = function (txt) {
      const s = String(txt || "").trim();
      if (!s) return ["(Belum diisi — lengkapi pada Draf Karya)"];
      return s.split(/\n+|(?<=[.!?])\s+/).map(function (x) { return x.trim(); }).filter(function (x) { return x.length > 6; }).slice(0, 5);
    };
    const slides = [
      { kind: "cover", title: jdl, sub: "Disusun oleh: " + pen, kicker: "SEMINAR / SIDANG ILMIAH · SANTRI AI" },
      { kind: "list", title: "1. Pendahuluan & Latar Belakang", items: makeBullets(d.s1) },
      { kind: "list", title: "2. Tinjauan Pustaka", items: makeBullets(d.s2) },
      { kind: "list", title: "3. Metodologi Penelitian", items: makeBullets(d.s3) },
      { kind: "list", title: "4. Hasil & Pembahasan", items: makeBullets(d.s4) },
      { kind: "list", title: "5. Kesimpulan & Saran", items: makeBullets(d.s5) },
      { kind: "list", title: "6. Daftar Pustaka Utama", items: makeBullets(d.s6) }
    ];

    let idx = 0;
    const old = document.getElementById("mzPnSlideOverlay");
    if (old) old.remove();
    const ov = document.createElement("div");
    ov.id = "mzPnSlideOverlay";
    ov.className = "mz-pn-slide-ov";
    ov.innerHTML =
      '<div class="mz-pn-slide-bar">' +
        '<button type="button" class="mz-exp-back-btn" id="mzSlideClose">← Kembali</button>' +
        '<div id="mzSlideCount" style="font-weight:800;font-size:13px;color:#e8c97a;">1 / ' + slides.length + '</div>' +
        '<div style="display:flex;gap:6px;">' +
          '<button type="button" class="mz-exp-cover-reset-btn" id="mzSlidePrev">‹ Sebelumnya</button>' +
          '<button type="button" class="mz-exp-cover-edit-btn" id="mzSlideNext">Berikutnya ›</button>' +
        '</div>' +
      '</div>' +
      '<div class="mz-pn-slide-stage"><div id="mzSlideCard" class="mz-pn-slide-card"></div></div>';
    document.body.appendChild(ov);

    const draw = function () {
      const s = slides[idx];
      const card = ov.querySelector("#mzSlideCard");
      ov.querySelector("#mzSlideCount").textContent = (idx + 1) + " / " + slides.length;
      if (s.kind === "cover") {
        card.innerHTML = '<div class="mz-pn-sl-kicker">' + esc(s.kicker) + '</div><h1>' + esc(s.title) + '</h1><div class="mz-pn-sl-line"></div><p class="mz-pn-sl-sub">' + esc(s.sub) + '</p>';
      } else {
        card.innerHTML = '<h2>' + esc(s.title) + '</h2><ul>' + s.items.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join("") + '</ul>';
      }
    };
    draw();

    const onKey = function (ev) {
      if (ev.key === "ArrowRight" || ev.key === " ") { if (idx < slides.length - 1) { idx++; draw(); } }
      else if (ev.key === "ArrowLeft") { if (idx > 0) { idx--; draw(); } }
      else if (ev.key === "Escape") { cleanup(); }
    };
    const cleanup = function () {
      document.removeEventListener("keydown", onKey);
      ov.remove();
    };
    document.addEventListener("keydown", onKey);
    ov.querySelector("#mzSlideClose").onclick = cleanup;
    ov.querySelector("#mzSlidePrev").onclick = function () { if (idx > 0) { idx--; draw(); } };
    ov.querySelector("#mzSlideNext").onclick = function () { if (idx < slides.length - 1) { idx++; draw(); } };
  };

  /* ---- 2. Pemeriksa Kesamaan Kalimat Lokal (Self-Plagiarism) ---- */
  function toSet(s) {
    return new Set(String(s || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(function (w) { return w.length >= 4; }));
  }
  function jaccard(a, b) {
    if (!a.size || !b.size) return 0;
    let inter = 0;
    a.forEach(function (w) { if (b.has(w)) inter++; });
    return inter / (a.size + b.size - inter);
  }

  window.mzPnCekKesamaanDraf = function () {
    window.mzPnSaveDraf && window.mzPnSaveDraf();
    const out = document.getElementById("mzPnDrafAuditOut");
    if (!out) return;
    const d = loadJson(KUNCI_DRAF, {});
    const draftText = ((d.s1 || "") + " " + (d.s4 || "")).trim();
    if (!draftText) {
      out.style.display = "block";
      out.innerHTML = `<div class="mz-pn-legal-note">Isi bagian <b>Pendahuluan</b> atau <b>Hasil &amp; Pembahasan</b> terlebih dahulu untuk diperiksa.</div>`;
      return;
    }
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const quotes = loadJson(KUNCI_KUTIPAN, []);
    const corpus = [];
    arts.forEach(function (a) {
      String((a.abstrak || "") + " " + (a.isi || "")).split(/[.!?\n]+/).forEach(function (sent) {
        if (wordCount(sent) >= 6) corpus.push({ src: a.judul, set: toSet(sent) });
      });
    });
    quotes.forEach(function (q) {
      if (wordCount(q.teks) >= 6) corpus.push({ src: "Kutipan: " + (q.judul || ""), set: toSet(q.teks) });
    });

    const flagged = [];
    draftText.split(/[.!?\n]+/).forEach(function (sent) {
      if (wordCount(sent) < 7) return;
      const ss = toSet(sent);
      let best = 0, bestSrc = "";
      corpus.forEach(function (c) {
        const sc = jaccard(ss, c.set);
        if (sc > best) { best = sc; bestSrc = c.src; }
      });
      if (best >= 0.45) flagged.push({ sent: sent.trim(), pct: Math.round(best * 100), src: bestSrc });
    });

    out.style.display = "block";
    if (!flagged.length) {
      out.innerHTML = `<div class="mz-pn-ok-banner">✓ Tidak ditemukan kalimat dengan kemiripan tinggi (&ge;45%) terhadap pustaka lokal Anda.</div>`;
      return;
    }
    out.innerHTML = `<div class="mz-pn-audit-box"><b>🔍 Ditemukan ${flagged.length} kalimat mirip sumber pustaka (disarankan parafrasa / beri tanda kutip):</b>` +
      flagged.slice(0, 8).map(function (f) {
        return `<div style="margin-top:6px;padding-top:6px;border-top:1px dashed color-mix(in srgb,var(--pk-border-strong) 45%,transparent);">
          <span style="color:#f59e0b;font-weight:800;">${f.pct}% mirip</span> dengan <i>${esc(f.src)}</i><br>"${esc(f.sent)}"
        </div>`;
      }).join("") + `</div>`;
  };

  /* ---- 3. Checklist Kesiapan Pengajuan Jurnal ---- */
  window.mzPnCekSiapJurnal = function () {
    window.mzPnSaveDraf && window.mzPnSaveDraf();
    const out = document.getElementById("mzPnDrafAuditOut");
    if (!out) return;
    const d = loadJson(KUNCI_DRAF, {});
    const totalWords = wordCount([d.s1, d.s2, d.s3, d.s4, d.s5].join(" "));
    const inTextFn = ((d.s4 || "").match(/\[\d+\]/g) || []).length;
    const listedFn = ((d.s6 || "").match(/^\[\d+\]/gm) || []).length;
    const checks = [
      { ok: Boolean((d.judul || "").trim()) && wordCount(d.judul) <= 22, label: "Judul tersedia & ringkas (" + wordCount(d.judul) + " kata, ideal ≤22)" },
      { ok: Boolean((d.penulis || "").trim()), label: "Nama penulis / penyusun terisi" },
      { ok: wordCount(d.s1) >= 60, label: "Pendahuluan memadai (" + wordCount(d.s1) + " kata)" },
      { ok: wordCount(d.s2) >= 40, label: "Tinjauan Pustaka terisi (" + wordCount(d.s2) + " kata)" },
      { ok: wordCount(d.s3) >= 25, label: "Metodologi Penelitian dijelaskan (" + wordCount(d.s3) + " kata)" },
      { ok: wordCount(d.s4) >= 100, label: "Hasil & Pembahasan terisi (" + wordCount(d.s4) + " kata)" },
      { ok: wordCount(d.s5) >= 25, label: "Kesimpulan & Saran terisi (" + wordCount(d.s5) + " kata)" },
      { ok: Boolean((d.s6 || "").trim()) && inTextFn === listedFn, label: "Daftar Pustaka & konsistensi footnote cocok (" + inTextFn + " di teks / " + listedFn + " di daftar)" }
    ];
    const score = checks.filter(function (c) { return c.ok; }).length;
    out.style.display = "block";
    out.innerHTML = `<div class="mz-pn-audit-box">
      <div style="font-weight:900;color:var(--pk-accent);margin-bottom:6px;">✅ Skor Kesiapan Jurnal: ${score} / ${checks.length} &middot; Total: ${totalWords.toLocaleString("id-ID")} kata</div>
      ${checks.map(function (c) {
        return `<div style="font-size:12px;margin:3px 0;">${c.ok ? '<span style="color:#16a34a;">✔</span>' : '<span style="color:#f59e0b;">○</span>'} ${esc(c.label)}</div>`;
      }).join("")}
    </div>`;
  };

  /* ---- 4. Sinkron Publikasi Komunitas ke SMZ ---- */
  window.mzPnPublikSyncSmz = function () {
    const pubs = loadJson(KUNCI_PUBLIK, []);
    if (!window.MZEditorTools || !window.MZEditorTools.simpanJsonKeDrive) {
      toast("Koneksi Drive/SMZ belum aktif.");
      return;
    }
    const payload = { app: "Santri AI — Feed Publikasi Komunitas", version: "v97", updatedAt: new Date().toISOString(), items: pubs };
    window.MZEditorTools.simpanJsonKeDrive("SMZ_Publikasi", "Publikasi_Komunitas_" + new Date().toISOString().slice(0, 10), payload, null)
      .then(function () { toast("Feed Publikasi tersinkron ke SMZ Drive (" + pubs.length + " karya)!"); })
      .catch(function (err) { toast("Gagal sinkron SMZ: " + (err.message || err)); });
  };
})();
