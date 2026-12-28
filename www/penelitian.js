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
window.MZAI_MODULES.penelitian = function(content) {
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
