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
    status.innerHTML = "KOMPARASI PENDAPAT";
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
    status.innerHTML = "PUSAT PENELITIAN DAN ANALISIS ILMIAH";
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
    status.innerHTML = "PERPUSTAKAAN ARTIKEL";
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
    status.innerHTML = "MESIN REFERENSI & KAJIAN PUSTAKA";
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

  function getSelectedArticle() {
    const list = loadArticles();
    return list.find(function (a) { return a.id === artAktifId; }) || null;
  }

  function getFilteredArticles() {
    const list = loadArticles();
    return list.filter(function (a) {
      const okFolder = folderAktif === "SEMUA" || (a.kategori || "Metodologi & Umum") === folderAktif;
      if (!okFolder) return false;
      if (!kataCari) return true;
      const hay = [a.judul, a.penulis, a.jurnal, a.tahun, a.kataKunci, a.abstrak, a.isi].join(" ").toLowerCase();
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
          <div style="font-size:10px;opacity:.65;margin-top:2px;">${esc(a.kategori || "Umum")} · ${words} kata</div>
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
          <label>DOI / Tautan<input id="mzPnEdDoi" value="${esc(art.doi)}"></label>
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
        ${art.doi ? `<div><span>DOI / Link</span><strong>${esc(art.doi)}</strong></div>` : ""}
        ${art.kataKunci ? `<div><span>Kata Kunci</span><strong>${esc(art.kataKunci)}</strong></div>` : ""}
      </div>

      <div class="mz-pn-abs-box">
        <div class="mz-pn-abs-head">ABSTRAK / RINGKASAN</div>
        <p>${esc(art.abstrak || "Belum ada abstrak.")}</p>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
        <button type="button" class="mz-exp-cover-edit-btn" style="flex:1;" onclick="mzPnSalinSitasi('apa')">📋 Salin Sitasi APA</button>
        <button type="button" class="mz-exp-cover-reset-btn" style="flex:1;" onclick="mzPnBukaPanelInline('pusat')">🔬 Analisis AI &amp; Riset</button>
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
          <label>DOI / URL<input id="mzPnNewDoi" placeholder="https://doi.org/..."></label>
          <label>Folder<select id="mzPnNewKat">${fOpts}</select></label>
          <label>Kata Kunci<input id="mzPnNewKey" placeholder="fikih, digital, muamalah"></label>
          <label>Abstrak / Ringkasan<textarea id="mzPnNewAbs" rows="3" placeholder="Ringkasan singkat artikel..."></textarea></label>
          <label>Isi Artikel / Hasil Ekstrak PDF<textarea id="mzPnNewIsi" rows="5" placeholder="Tempel teks artikel atau unggah file PDF/TXT di bawah..."></textarea></label>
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
    if (jdlEl && !jdlEl.value.trim()) jdlEl.value = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ");
    try {
      if (file.type === "text/plain" || /\.txt$/i.test(file.name)) {
        const txt = await file.text();
        if (isiEl) isiEl.value = txt;
      } else if (/\.pdf$/i.test(file.name) && window.MZEditorTools && window.MZEditorTools.ekstrakTeksPDF) {
        if (isiEl) isiEl.value = "⏳ Sedang mengekstrak teks PDF...";
        const txt = await window.MZEditorTools.ekstrakTeksPDF(file);
        if (isiEl) isiEl.value = txt || "(PDF tidak mengandung teks terbaca)";
      } else if (window.MZEditorTools && window.MZEditorTools.jalankanOCR) {
        if (isiEl) isiEl.value = "⏳ Sedang menjalankan OCR...";
        const res = await window.MZEditorTools.jalankanOCR(file);
        if (isiEl) isiEl.value = (typeof res === "string" ? res : (res && res.text)) || "";
      } else {
        alert("Format file didukung: .txt, .pdf, atau gambar OCR.");
      }
    } catch (e) {
      if (isiEl) isiEl.value = "Gagal membaca file: " + (e.message || e);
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
        <button type="button" class="mz-exp-cover-reset-btn" id="mzPnBtnToggleCfg">⚙ Setelan Baca</button>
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
      referensi: "mzPnCmdRef"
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
          </div>
          <div class="mz-exp-crumb-wrap" id="mzPnBreadcrumb">
            <span>🏠 Penelitian</span>
            <span class="mz-win11-sep">›</span>
            <strong>Semua Artikel</strong>
          </div>
        </div>

        <div id="mzPnSearchBar" class="mz-pn-search-bar" style="display:none;">
          <input id="mzPnSearchInput" type="search" placeholder="Cari judul, penulis, nama jurnal, tahun, kata kunci, atau abstrak..." oninput="mzPnApplyCari(this.value)">
          <button type="button" class="mz-exp-cover-reset-btn" onclick="document.getElementById('mzPnSearchInput').value='';mzPnApplyCari('');mzPnToggleCari()">Tutup</button>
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
          <div id="areaPenelitian" class="mz-pn-inline-body"></div>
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
