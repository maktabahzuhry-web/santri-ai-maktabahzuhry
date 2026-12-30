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
      <div class="mz-pn-pro-card" style="padding:18px 20px;box-sizing:border-box;">
        <div style="margin-bottom:14px;">
          <div style="font-size:15px;font-weight:800;color:#5c240c;letter-spacing:.03em;">⚖️ KOMPARASI PENDAPAT</div>
          <div style="font-size:12px;opacity:.82;margin-top:3px;">Bandingkan dua pendapat berdasarkan dalil, argumentasi, metode istidlal, dan pertimbangan ilmiah.</div>
        </div>
        <label style="display:block;font-size:12px;font-weight:700;color:#4e220d;margin-bottom:10px;">
          Permasalahan yang Dikaji
          <textarea id="masalahKomparasi" rows="3" placeholder="Tuliskan permasalahan yang akan dibandingkan..."
            style="width:100%;box-sizing:border-box;margin-top:5px;padding:10px 12px;border-radius:10px;border:1px solid #c9b288;background:#fffdf7;color:#2c1810;font-family:inherit;font-size:12.5px;"></textarea>
        </label>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin-bottom:14px;">
          <label style="display:block;font-size:12px;font-weight:700;color:#4e220d;">
            Pendapat Pertama
            <textarea id="pendapatPertama" rows="5" placeholder="Nama ulama, mazhab, dalil, atau referensinya..."
              style="width:100%;box-sizing:border-box;margin-top:5px;padding:10px 12px;border-radius:10px;border:1px solid #c9b288;background:#fffdf7;color:#2c1810;font-family:inherit;font-size:12.5px;"></textarea>
          </label>
          <label style="display:block;font-size:12px;font-weight:700;color:#4e220d;">
            Pendapat Kedua
            <textarea id="pendapatKedua" rows="5" placeholder="Nama ulama, mazhab, dalil, atau referensinya..."
              style="width:100%;box-sizing:border-box;margin-top:5px;padding:10px 12px;border-radius:10px;border:1px solid #c9b288;background:#fffdf7;color:#2c1810;font-family:inherit;font-size:12.5px;"></textarea>
          </label>
        </div>
        <button type="button" class="is-gold" onclick="mulaiKomparasiPendapat()" style="width:100%;padding:11px 16px;font-weight:800;letter-spacing:.04em;">⚖️ MULAI KOMPARASI</button>
        <div id="hasilKomparasiPendapat" style="margin-top:16px;line-height:1.75;font-size:13px;"></div>
      </div>
    `;
    area.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  if (modul === "pusat") {
    if (status) status.innerHTML = "PUSAT PENELITIAN DAN ANALISIS ILMIAH";
    area.innerHTML = `
      <div class="mz-pn-pro-card" style="padding:18px 20px;box-sizing:border-box;">
        <div style="margin-bottom:14px;">
          <div style="font-size:15px;font-weight:800;color:#5c240c;letter-spacing:.03em;">🔬 PUSAT PENELITIAN &amp; ANALISIS ILMIAH</div>
          <div style="font-size:12px;opacity:.82;margin-top:3px;">Laboratorium penelitian AI yang menggabungkan kitab Maktabah, arsip musyawarah, dan koleksi artikel jurnalmu.</div>
        </div>
        <label style="display:block;font-size:12px;font-weight:700;color:#4e220d;margin-bottom:12px;">
          Judul atau Rumusan Masalah
          <textarea id="pertanyaanPenelitian" rows="4" placeholder="Tuliskan masalah atau pertanyaan penelitian..."
            style="width:100%;box-sizing:border-box;margin-top:5px;padding:10px 12px;border-radius:10px;border:1px solid #c9b288;background:#fffdf7;color:#2c1810;font-family:inherit;font-size:12.5px;"></textarea>
        </label>
        <div style="font-size:11px;font-weight:800;letter-spacing:.06em;color:#7c5b3e;text-transform:uppercase;margin-bottom:7px;">Sumber Penelitian</div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
          <label style="display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;border:1px solid #c9b288;background:#faf4e6;font-size:12px;color:#3d2314;cursor:pointer;">
            <input type="checkbox" id="sumberMaktabah" checked> Maktabah Turats &amp; Non-Turats
          </label>
          <label style="display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;border:1px solid #c9b288;background:#faf4e6;font-size:12px;color:#3d2314;cursor:pointer;">
            <input type="checkbox" id="sumberArsip" checked> Arsip Musyawarah
          </label>
          <label style="display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;border:1px solid #c9b288;background:#faf4e6;font-size:12px;color:#3d2314;cursor:pointer;">
            <input type="checkbox" id="sumberArtikel" checked> Perpustakaan Artikel
          </label>
        </div>
        <button type="button" class="is-gold" onclick="kirimPenelitianIlmiah()" style="width:100%;padding:11px 16px;font-weight:800;letter-spacing:.04em;">🔬 MULAI PENELITIAN</button>
        <div id="hasilPenelitianIlmiah" style="margin-top:16px;line-height:1.75;font-size:13px;"></div>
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
      <div class="mz-pn-pro-card" style="padding:18px 20px;box-sizing:border-box;">
        <div style="margin-bottom:14px;">
          <div style="font-size:15px;font-weight:800;color:#5c240c;letter-spacing:.03em;">📚 MESIN REFERENSI &amp; KAJIAN PUSTAKA</div>
          <div style="font-size:12px;opacity:.82;margin-top:3px;">Periksa landasan referensi sebuah argumen dan susun kajian pustaka otomatis dari berbagai sumber.</div>
        </div>
        <label style="display:block;font-size:12px;font-weight:700;color:#4e220d;margin-bottom:12px;">
          01. Pembahasan / Pernyataan yang Ingin Diperiksa
          <textarea id="isiPembahasanReferensi" rows="4" placeholder="Tuliskan pembahasan atau argumentasi yang ingin diperiksa landasan referensinya..."
            style="width:100%;box-sizing:border-box;margin-top:5px;padding:10px 12px;border-radius:10px;border:1px solid #c9b288;background:#fffdf7;color:#2c1810;font-family:inherit;font-size:12.5px;"></textarea>
        </label>
        <div style="font-size:11px;font-weight:800;letter-spacing:.06em;color:#7c5b3e;text-transform:uppercase;margin-bottom:7px;">02. Sumber Penelusuran</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          <label style="display:inline-flex;align-items:center;gap:6px;padding:6px 11px;border-radius:999px;border:1px solid #c9b288;background:#faf4e6;font-size:12px;color:#3d2314;cursor:pointer;"><input type="checkbox" id="refMaktabah" checked> Koleksi Maktabah Zuhry</label>
          <label style="display:inline-flex;align-items:center;gap:6px;padding:6px 11px;border-radius:999px;border:1px solid #c9b288;background:#faf4e6;font-size:12px;color:#3d2314;cursor:pointer;"><input type="checkbox" id="refArsip" checked> Arsip Bahtsul Masail</label>
          <label style="display:inline-flex;align-items:center;gap:6px;padding:6px 11px;border-radius:999px;border:1px solid #c9b288;background:#faf4e6;font-size:12px;color:#3d2314;cursor:pointer;"><input type="checkbox" id="refJurnal" checked> Jurnal &amp; Artikel Ilmiah</label>
          <label style="display:inline-flex;align-items:center;gap:6px;padding:6px 11px;border-radius:999px;border:1px solid #c9b288;background:#faf4e6;font-size:12px;color:#3d2314;cursor:pointer;"><input type="checkbox" id="refBuku" checked> Buku &amp; Referensi Akademik</label>
          <label style="display:inline-flex;align-items:center;gap:6px;padding:6px 11px;border-radius:999px;border:1px solid #c9b288;background:#faf4e6;font-size:12px;color:#3d2314;cursor:pointer;"><input type="checkbox" id="refEksternal" checked> Hukum Negara / UU</label>
        </div>
        <button type="button" class="is-gold" onclick="mulaiPenelusuranReferensi()" style="width:100%;padding:11px 16px;font-weight:800;letter-spacing:.04em;">🔎 TELUSURI REFERENSI</button>
        <div id="hasilPenelusuranReferensi" style="margin-top:16px;line-height:1.75;font-size:13px;"></div>
        <div style="border-top:1px solid #d4bf99;margin-top:18px;padding-top:14px;">
          <div style="font-size:12px;font-weight:800;color:#5c240c;margin-bottom:6px;">03. Kajian Pustaka</div>
          <div id="referensiTerpilih" style="font-size:12px;opacity:.8;margin-bottom:10px;">Belum ada referensi yang dipilih.</div>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="susunKajianPustaka()" style="width:100%;padding:10px 14px;font-weight:700;">📝 SUSUN KAJIAN PUSTAKA</button>
          <div id="hasilKajianPustaka" style="margin-top:14px;line-height:1.75;font-size:13px;"></div>
        </div>
      </div>
    `;
    area.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/* =========================================================
   PUSAT PENELITIAN ILMIAH & DISKUSI LANJUTAN
========================================================= */
function mzPnStripMdClean(s) {
  return String(s == null ? "" : s)
    .replace(/^\s*#{1,6}\s*/gm, "")
    .replace(/^\s*[-*_]{3,}\s*$/gm, "")
    .replace(/^\s*[\*-]\s+/gm, "• ")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*\n]+)\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/[`~]/g, "")
    .replace(/[#*]+/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function mzPnKumpulkanSumberArtikel(pertanyaan) {
  let arts = [];
  try { arts = JSON.parse(localStorage.getItem("mzai_artikel_jurnal_v1") || "[]") || []; } catch (e) {}
  if (!Array.isArray(arts)) arts = [];

  // Gabungkan teks halaman PDF yang sedang terbuka di Baca Artikel (jika ada)
  const pdfCtx = (window.MZPdfStudio && typeof window.MZPdfStudio.getContext === "function")
    ? window.MZPdfStudio.getContext()
    : null;
  const activePagesText = (pdfCtx && pdfCtx.pageTexts && Object.keys(pdfCtx.pageTexts).length)
    ? Object.keys(pdfCtx.pageTexts).sort(function (a, b) { return Number(a) - Number(b); }).map(function (pg) {
        return "[Halaman " + pg + "] " + String(pdfCtx.pageTexts[pg] || "").trim();
      }).join("\n")
    : "";

  const items = arts.map(function (a) {
    let isi = String(a.isi || "");
    if (pdfCtx && pdfCtx.artMeta && ((pdfCtx.artMeta.id && pdfCtx.artMeta.id === a.id) || (pdfCtx.artMeta.judul && pdfCtx.artMeta.judul === a.judul)) && activePagesText) {
      isi = activePagesText + (isi ? "\n" + isi : "");
    }
    return {
      judul: String(a.judul || "Tanpa Judul"),
      penulis: String(a.penulis || "Penulis"),
      jurnal: String(a.jurnal || "Jurnal"),
      tahun: String(a.tahun || "t.t."),
      vol: String(a.vol || ""),
      doi: String(a.doi || ""),
      abstrak: String(a.abstrak || ""),
      kataKunci: String(a.kataKunci || ""),
      isi: isi
    };
  });

  if (activePagesText) {
    const matched = pdfCtx.artMeta && items.some(function (x) { return x.judul === pdfCtx.artMeta.judul; });
    if (!matched) {
      const m = pdfCtx.artMeta || {};
      items.unshift({
        judul: String(m.judul || String(pdfCtx.fileName || "PDF Aktif").replace(/\.pdf$/i, "")),
        penulis: String(m.penulis || "Penulis"),
        jurnal: String(m.jurnal || "Jurnal / PDF Aktif"),
        tahun: String(m.tahun || "t.t."),
        vol: String(m.vol || ""),
        doi: String(m.doi || ""),
        abstrak: String(m.abstrak || ""),
        kataKunci: String(m.kataKunci || ""),
        isi: activePagesText
      });
    }
  }

  const qWords = String(pertanyaan || "").toLowerCase().split(/[^a-z0-9\u0600-\u06FF]+/).filter(function (w) { return w.length >= 3; });
  const scored = items.map(function (it) {
    const hay = (it.judul + " " + it.penulis + " " + it.jurnal + " " + it.kataKunci + " " + it.abstrak + " " + it.isi).toLowerCase();
    let score = 0;
    qWords.forEach(function (w) {
      if (hay.indexOf(w) !== -1) score += (it.judul.toLowerCase().indexOf(w) !== -1 ? 4 : 1);
    });
    if (it.isi && it.isi.indexOf("[Halaman ") !== -1) score += 1;
    return { it: it, score: score };
  });

  scored.sort(function (a, b) { return b.score - a.score; });
  return { total: items.length, picked: scored.slice(0, 6).map(function (s) { return s.it; }) };
}

function kirimPenelitianIlmiah() {
  const input = document.getElementById("pertanyaanPenelitian");
  const hasil = document.getElementById("hasilPenelitianIlmiah");
  if (!input || !hasil) return;
  const pertanyaan = input.value.trim();
  if (!pertanyaan) {
    alert("Silakan tuliskan rumusan masalah terlebih dahulu.");
    return;
  }
  const pakaiMaktabah = Boolean(document.getElementById("sumberMaktabah")?.checked);
  const pakaiArtikel = Boolean(document.getElementById("sumberArtikel")?.checked);

  if (pakaiArtikel && !pakaiMaktabah) {
    const pack = mzPnKumpulkanSumberArtikel(pertanyaan);
    if (!pack.picked.length) {
      hasil.innerHTML = '<div style="padding:12px;border-radius:10px;background:#faf4e6;border:1px solid #d4bf99;color:#4e220d;">Belum ada artikel di Perpustakaan Artikel. Tambahkan artikel atau buka PDF terlebih dahulu.</div>';
      return;
    }
    hasil.innerHTML = '<div style="padding:12px;border-radius:10px;background:#faf4e6;border:1px solid #d4bf99;color:#5c240c;">⏳ AI sedang menganalisis <b>' + pack.picked.length + '</b> dari <b>' + pack.total + '</b> artikel di Perpustakaan Artikel beserta rujukan halamannya...</div>';
    const ctx = pack.picked.map(function (a, idx) {
      const cuplikan = (a.isi ? a.isi.slice(0, 2400) : "");
      return "SUMBER " + (idx + 1) + ":\nJudul: " + a.judul + "\nPenulis: " + a.penulis +
        "\nJurnal: " + a.jurnal + " (" + a.tahun + ")" + (a.vol ? " · " + a.vol : "") +
        (a.doi ? "\nDOI: " + a.doi : "") +
        (a.abstrak ? "\nAbstrak: " + a.abstrak.slice(0, 600) : "") +
        (cuplikan ? "\nIsi/Halaman:\n" + cuplikan : "");
    }).join("\n\n---\n\n");
    const prompt = "Anda adalah asisten peneliti akademik. Jawab pertanyaan penelitian di bawah ini HANYA berdasarkan SUMBER PERPUSTAKAAN ARTIKEL yang diberikan. " +
      "WAJIB sertakan sitasi lengkap pada setiap klaim dalam format: (Penulis, Tahun, Judul Jurnal, hlm. X — jika nomor halaman tertulis). " +
      "Akhiri dengan bagian DAFTAR REFERENSI berisi daftar lengkap Judul Artikel, Penulis, Nama Jurnal, Tahun, Vol/Hal, dan halaman yang dirujuk. " +
      "Tulis dengan teks biasa yang rapi TANPA simbol pagar (#), bintang (*), atau markdown.\n\n" +
      "PERTANYAAN PENELITIAN:\n" + pertanyaan + "\n\n" + ctx;
    (window.mzPnCallAiWorker ? window.mzPnCallAiWorker(prompt) : Promise.reject(new Error("Mesin AI belum siap.")))
      .then(function (ans) {
        const clean = mzPnStripMdClean(ans);
        hasil.innerHTML =
          '<div style="padding:14px 16px;border-radius:10px;background:#fffdf8;border:1px solid #d4bf99;color:#2c1810;">' +
            '<div style="font-weight:800;font-size:12.5px;color:#5c240c;margin-bottom:8px;">HASIL ANALISIS PERPUSTAKAAN ARTIKEL (' + pack.picked.length + '/' + pack.total + ' sumber)</div>' +
            '<div style="white-space:pre-wrap;line-height:1.75;font-size:13px;">' + escapeHTML(clean) + '</div>' +
          '</div>';
      })
      .catch(function (err) {
        hasil.innerHTML = '<div style="padding:12px;border-radius:10px;background:#faf4e6;border:1px solid #d4bf99;color:#7a2e0d;">Gagal menganalisis artikel: ' + escapeHTML(err.message || err) + '</div>';
      });
    return;
  }

  hasil.innerHTML = `<p style="color:var(--gold)">Sedang menelusuri sumber penelitian dan menganalisis pertanyaan...</p>`;
  let _artikelHtmlBox = "";
  const _artikelPromise = pakaiArtikel ? (function () {
    const pack = mzPnKumpulkanSumberArtikel(pertanyaan);
    if (!pack.picked.length) return Promise.resolve("");
    const ctx = pack.picked.map(function (a, idx) {
      const cuplikan = (a.isi ? a.isi.slice(0, 1800) : "");
      return "SUMBER " + (idx + 1) + ":\nJudul: " + a.judul + "\nPenulis: " + a.penulis +
        "\nJurnal: " + a.jurnal + " (" + a.tahun + ")" + (a.vol ? " · " + a.vol : "") +
        (a.abstrak ? "\nAbstrak: " + a.abstrak.slice(0, 500) : "") +
        (cuplikan ? "\nIsi/Halaman:\n" + cuplikan : "");
    }).join("\n\n---\n\n");
    const prompt = "Jawab pertanyaan berikut berdasarkan SUMBER PERPUSTAKAAN ARTIKEL di bawah. " +
      "Sertakan sitasi lengkap (Penulis, Tahun, Judul Jurnal, hlm. X jika tersedia) dan akhiri dengan DAFTAR REFERENSI (Judul, Penulis, Jurnal, Tahun, Vol). " +
      "Gunakan teks biasa tanpa simbol pagar (#), bintang (*), atau markdown.\n\nPERTANYAAN:\n" + pertanyaan + "\n\n" + ctx;
    return (window.mzPnCallAiWorker ? window.mzPnCallAiWorker(prompt) : Promise.resolve(""))
      .then(function (ans) {
        if (!ans) return "";
        return '<div style="margin-bottom:14px;padding:14px 16px;border-radius:10px;background:#fffdf8;border:1px solid #d4bf99;color:#2c1810;">' +
          '<div style="font-weight:800;font-size:12.5px;color:#5c240c;margin-bottom:8px;">📚 REFERENSI PERPUSTAKAAN ARTIKEL (' + pack.picked.length + '/' + pack.total + ' sumber)</div>' +
          '<div style="white-space:pre-wrap;line-height:1.75;font-size:13px;">' + escapeHTML(mzPnStripMdClean(ans)) + '</div>' +
        '</div>';
      })
      .catch(function () { return ""; });
  })() : Promise.resolve("");
  _artikelPromise.then(function (h) { _artikelHtmlBox = h; });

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

      hasil.innerHTML = (_artikelHtmlBox || "") + `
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
  let d1ArtIds = null;
  let d1ArtEngine = "";
  let d1ArtLastQ = "";
  let d1ArtTimer = null;

  function mzPnWorkerBase() {
    if (typeof window.mzHfKitabWorkerBase === "function") return window.mzHfKitabWorkerBase();
    const cfg = window.MZ_CONFIG || {};
    return String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").replace(/\/+$/, "");
  }

  function triggerD1ArtikelSearch(rawQ) {
    const q = String(rawQ || "").trim();
    if (d1ArtTimer) { clearTimeout(d1ArtTimer); d1ArtTimer = null; }
    if (!q || q.length < 2) {
      d1ArtIds = null; d1ArtEngine = ""; d1ArtLastQ = "";
      return;
    }
    d1ArtTimer = setTimeout(async function () {
      try {
        const r = await fetch(mzPnWorkerBase() + "/api/d1/unified-search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: q, sources: ["artikel"], limit: 30 })
        });
        const d = await r.json().catch(function () { return {}; });
        if (kataCari.trim() !== q) return;
        if (d && d.ok && Array.isArray(d.artikel)) {
          d1ArtLastQ = q;
          d1ArtEngine = d.engine || "d1-fts5";
          d1ArtIds = new Set(d.artikel.map(function (x) { return String(x.id || ""); }));
          renderBreadcrumb();
          renderArticleList();
        }
      } catch (_) {}
    }, 220);
  }

  window.mzPnSearchD1Artikel = async function (rawQ, limit) {
    const q = String(rawQ || "").trim();
    if (!q) return [];
    try {
      const r = await fetch(mzPnWorkerBase() + "/api/d1/unified-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q, sources: ["artikel"], limit: Number(limit || 12) })
      });
      const d = await r.json().catch(function () { return {}; });
      return (d && d.ok && Array.isArray(d.artikel)) ? d.artikel : [];
    } catch (_) {
      return [];
    }
  };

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
      if (d1ArtIds && d1ArtLastQ === kataCari.trim() && d1ArtIds.has(String(a.id || ""))) return true;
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
    const engSuffix = (kataCari && d1ArtEngine && d1ArtLastQ === kataCari.trim()) ? " · ⚡ D1" : "";
    if (head) head.textContent = "ISI FOLDER · " + (folderAktif === "SEMUA" ? "SEMUA ARTIKEL" : folderAktif.toUpperCase()) + " (" + filtered.length + ")" + engSuffix;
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
          <label>Link PDF / URL Jurnal (tersembunyi di kartu)<input id="mzPnEdPdfUrl" type="url" placeholder="https://.../artikel.pdf" value="${esc(art.pdfUrl || art.url || "")}"></label>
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
    triggerD1ArtikelSearch(kataCari);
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
      if (typeof window.mzPnHapusDariHF === "function") window.mzPnHapusDariHF(art);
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
      pdfUrl: (document.getElementById("mzPnEdPdfUrl")?.value || "").trim(),
      url: (document.getElementById("mzPnEdPdfUrl")?.value || "").trim(),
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
    if (typeof window.mzPnKirimKeHF === "function") {
      const isiArt = String(list[idx].isi || "").trim();
      const halObj = isiArt ? { "1": isiArt } : undefined;
      window.mzPnKirimKeHF(list[idx], halObj);
    }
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
    window.__mzPnPendingJsonArticles = null;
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
          <label>Link PDF / URL Jurnal (tersembunyi di kartu, langsung membuka ruang baca)<input id="mzPnNewPdfUrl" type="url" placeholder="https://.../artikel.pdf"></label>
          <label>Folder<select id="mzPnNewKat">${fOpts}</select></label>
          <label>Kata Kunci<input id="mzPnNewKey" placeholder="fikih, digital, muamalah"></label>
          <label>Abstrak / Ringkasan<textarea id="mzPnNewAbs" rows="3" placeholder="Ringkasan singkat artikel..."></textarea></label>
          <label>Isi Artikel / Hasil Ekstrak PDF<textarea id="mzPnNewIsi" rows="5" placeholder="Tempel teks artikel atau unggah file PDF/TXT/gambar OCR di bawah..."></textarea><small id="mzPnImportFileStatus" style="font-weight:500;opacity:.75;"></small></label>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;">
            <label class="mz-exp-cover-reset-btn" style="cursor:pointer;">
              📄 Ekstrak PDF/TXT
              <input type="file" accept=".pdf,.txt,.md,image/*" style="display:none;" onchange="mzPnImporFileKeForm(this)">
            </label>
            <label class="mz-exp-cover-reset-btn" style="cursor:pointer;">
              🗄️ Upload JSON
              <input type="file" accept=".json,application/json" style="display:none;" onchange="mzPnImporFileKeForm(this)">
            </label>
            <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnIsiOtomatisDenganAI()" title="AI membaca isi/abstrak lalu mengisi Judul, Penulis, Jurnal, Tahun, DOI, Kata Kunci otomatis">🤖 Isi Identitas via AI</button>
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
      if (/\.json$/i.test(file.name) || file.type === "application/json") {
        setSt("⏳ Membaca file JSON...");
        const rawJ = String(await file.text() || "").replace(/^\uFEFF/, "").trim();
        if (!rawJ) throw new Error("File JSON kosong.");
        if (/^<!doctype\s+html|^<html/i.test(rawJ) || rawJ.charAt(0) === "<") {
          throw new Error("File berisi HTML, bukan JSON asli. Unduh Raw JSON atau ubah ekstensi ke .html.");
        }
        const parsed = JSON.parse(rawJ);
        let list = [];
        if (Array.isArray(parsed)) list = parsed;
        else if (parsed && Array.isArray(parsed.dokumen)) list = parsed.dokumen;
        else if (parsed && Array.isArray(parsed.data)) list = parsed.data;
        else if (parsed && typeof parsed === "object") list = [parsed];
        if (!list.length) throw new Error("Tidak ada data artikel di dalam file JSON.");

        const normItem = function(it, idx) {
          let isi = String(it.teksLengkap || it.isi || it.ISI || it.text || it.TEKS || it.ibarat || "").trim();
          if (!isi && Array.isArray(it.halaman) && it.halaman.length) {
            isi = it.halaman.map(function(pg, pi) {
              const no = (pg && (pg.nomor || pg.halaman)) || (pi + 1);
              const tx = typeof pg === "string" ? pg : String((pg && (pg.teks || pg.text || pg.isi)) || "");
              return "--- Halaman " + no + " ---\n" + tx.trim();
            }).join("\n\n");
          }
          return {
            judul: String(it.judul || it.JUDUL || it.judul_kitab || it.kitab || (file.name.replace(/\.[^.]+$/, "") + (list.length > 1 ? " #" + (idx + 1) : ""))).trim(),
            penulis: String(it.penulis || it.pengarang || it.PENGARANG || "Impor JSON").trim(),
            jurnal: String(it.jurnal || it.penerbit || it.sumberFile || "Database JSON").trim(),
            tahun: String(it.tahun || it.TAHUN_TERBIT || new Date().getFullYear()).trim(),
            kataKunci: String(it.kataKunci || it.kategori || it.KATEGORI || "").trim(),
            abstrak: String(it.abstrak || isi.slice(0, 260)).trim(),
            isi: isi
          };
        };
        const normalized = list.map(normItem);
        const first = normalized[0];
        if (jdlEl) jdlEl.value = first.judul;
        const pEl = document.getElementById("mzPnNewPenulis");
        const jrnEl = document.getElementById("mzPnNewJurnal");
        const thEl = document.getElementById("mzPnNewTahun");
        const kEl = document.getElementById("mzPnNewKey");
        const aEl = document.getElementById("mzPnNewAbs");
        if (pEl && (!pEl.value.trim() || first.penulis !== "Impor JSON")) pEl.value = first.penulis;
        if (jrnEl && !jrnEl.value.trim()) jrnEl.value = first.jurnal;
        if (thEl && first.tahun) thEl.value = first.tahun;
        if (kEl && !kEl.value.trim() && first.kataKunci) kEl.value = first.kataKunci;
        if (aEl && !aEl.value.trim() && first.abstrak) aEl.value = first.abstrak;
        if (isiEl) isiEl.value = first.isi;
        window.__mzPnPendingJsonArticles = normalized;
        setSt("✅ JSON terbaca (" + normalized.length + " artikel). Klik Simpan Artikel untuk menambahkan ke daftar & dibaca.");
      } else if (file.type === "text/plain" || /\.(txt|md|csv)$/i.test(file.name)) {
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
        window._mzPnPendingPdfFile = file;
        setSt(txt ? ("✅ PDF berhasil diekstrak (" + txt.length.toLocaleString("id-ID") + " karakter). Tampilan PDF asli ikut tertaut!") : "⚠ PDF tidak berisi teks terbaca (kemungkinan hasil scan gambar).");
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

  function mzPnOpenPdfDb() {
    return new Promise(function (resolve, reject) {
      if (!window.indexedDB) { reject(new Error("IndexedDB tidak tersedia.")); return; }
      const req = window.indexedDB.open("SantriAI_ArticlePDF_DB", 1);
      req.onupgradeneeded = function () {
        if (!req.result.objectStoreNames.contains("pdfs")) req.result.createObjectStore("pdfs");
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
  }
  async function mzPnSavePdfBlob(id, blob) {
    const db = await mzPnOpenPdfDb();
    return new Promise(function (resolve, reject) {
      const tx = db.transaction("pdfs", "readwrite");
      tx.objectStore("pdfs").put(blob, id);
      tx.oncomplete = function () { resolve(true); };
      tx.onerror = function () { reject(tx.error); };
    });
  }
  async function mzPnGetPdfBlob(id) {
    const db = await mzPnOpenPdfDb();
    return new Promise(function (resolve, reject) {
      const tx = db.transaction("pdfs", "readonly");
      const req = tx.objectStore("pdfs").get(id);
      req.onsuccess = function () { resolve(req.result || null); };
      req.onerror = function () { reject(req.error); };
    });
  }

  window.mzPnIsiOtomatisDenganAI = async function () {
    const isi = (document.getElementById("mzPnNewIsi")?.value || "").trim();
    const abs = (document.getElementById("mzPnNewAbs")?.value || "").trim();
    const jdl = (document.getElementById("mzPnNewJudul")?.value || "").trim();
    const stEl = document.getElementById("mzPnImportFileStatus");
    const sumber = (isi || abs || jdl).slice(0, 3800);
    if (!sumber || sumber.length < 15) {
      if (stEl) stEl.textContent = "Tempel teks artikel, hasil ekstrak PDF, atau header jurnal terlebih dahulu.";
      alert("Isi atau unggah teks PDF artikel terlebih dahulu agar AI bisa membaca identitasnya.");
      return;
    }
    if (stEl) stEl.textContent = "⏳ AI sedang membaca & mengisi identitas jurnal otomatis...";
    try {
      // Deteksi cepat format RIS (mis. file *.RIS dari jurnal/Mendeley/OJS)
      if (/^[A-Z][A-Z0-9]\s+-\s+/m.test(isi)) {
        const ris = { judul: "", authors: [], jurnal: "", tahun: "", vol: "", is: "", sp: "", ep: "", doi: "", url: "", kw: [], abs: [] };
        isi.split(/\r?\n/).forEach(function (ln) {
          const m = ln.match(/^([A-Z][A-Z0-9])\s+-\s*(.*)$/);
          if (!m) return;
          const tag = m[1], val = m[2].trim();
          if (!val) return;
          if ((tag === "TI" || tag === "T1") && !ris.judul) ris.judul = val;
          else if (tag === "AU" || tag === "A1") ris.authors.push(val);
          else if ((tag === "JO" || tag === "JF" || tag === "T2") && !ris.jurnal) ris.jurnal = val;
          else if ((tag === "PY" || tag === "Y1") && !ris.tahun) ris.tahun = (val.match(/\d{4}/) || [val])[0];
          else if (tag === "VL" && !ris.vol) ris.vol = val;
          else if (tag === "IS" && !ris.is) ris.is = val;
          else if (tag === "SP" && !ris.sp) ris.sp = val;
          else if (tag === "EP" && !ris.ep) ris.ep = val;
          else if (tag === "DO" && !ris.doi) ris.doi = val;
          else if ((tag === "UR" || tag === "L1") && !ris.url) ris.url = val;
          else if (tag === "KW") ris.kw.push(val);
          else if (tag === "AB" || tag === "N2") ris.abs.push(val);
        });
        if (ris.judul || ris.authors.length || ris.doi) {
          const vp = [];
          if (ris.vol) vp.push("Vol. " + ris.vol);
          if (ris.is) vp.push("No. " + ris.is);
          if (ris.sp) vp.push("hlm. " + ris.sp + (ris.ep ? "-" + ris.ep : ""));
          if (ris.judul && document.getElementById("mzPnNewJudul")) document.getElementById("mzPnNewJudul").value = ris.judul;
          if (ris.authors.length && document.getElementById("mzPnNewPenulis")) document.getElementById("mzPnNewPenulis").value = ris.authors.join(", ");
          if (ris.jurnal && document.getElementById("mzPnNewJurnal")) document.getElementById("mzPnNewJurnal").value = ris.jurnal;
          if (ris.tahun && document.getElementById("mzPnNewTahun")) document.getElementById("mzPnNewTahun").value = ris.tahun;
          if (vp.length && document.getElementById("mzPnNewVol")) document.getElementById("mzPnNewVol").value = vp.join(", ");
          if (ris.doi && document.getElementById("mzPnNewDoi")) document.getElementById("mzPnNewDoi").value = ris.doi;
          if (ris.url && document.getElementById("mzPnNewPdfUrl")) document.getElementById("mzPnNewPdfUrl").value = ris.url;
          if (ris.kw.length && document.getElementById("mzPnNewKey")) document.getElementById("mzPnNewKey").value = ris.kw.join(", ");
          if (ris.abs.length && document.getElementById("mzPnNewAbs") && !abs) document.getElementById("mzPnNewAbs").value = ris.abs.join(" ");
          if (stEl) stEl.textContent = "✅ Identitas berhasil dibaca otomatis dari format RIS!";
          toast("Identitas RIS diisi otomatis!");
          return;
        }
      }
      const prompt = "Ekstrak identitas jurnal akademik dari teks berikut dan jawab HANYA dalam format JSON valid tanpa markdown/backtick dengan kunci persis ini: " +
        '{"judul":"","penulis":"","jurnal":"","tahun":"","vol":"","doi":"","kataKunci":"","abstrak":""}. ' +
        "Jika ada bagian yang tidak tertulis, kosongkan stringnya. Jangan mengarang data.\n\nTEKS:\n" + sumber;
      const raw = await (window.mzPnCallAiWorker ? window.mzPnCallAiWorker(prompt) : Promise.reject(new Error("Mesin AI belum siap, coba muat ulang halaman.")));
      const cleaned = String(raw || "").trim().replace(/^```(?:json)?/i, "").replace(/```$/i, "").trim();
      const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error("Respons AI bukan JSON valid.");
      const meta = JSON.parse(jsonMatch[0]);
      if (meta.judul && document.getElementById("mzPnNewJudul")) document.getElementById("mzPnNewJudul").value = String(meta.judul).trim();
      if (meta.penulis && document.getElementById("mzPnNewPenulis")) document.getElementById("mzPnNewPenulis").value = String(meta.penulis).trim();
      if (meta.jurnal && document.getElementById("mzPnNewJurnal")) document.getElementById("mzPnNewJurnal").value = String(meta.jurnal).trim();
      if (meta.tahun && document.getElementById("mzPnNewTahun")) document.getElementById("mzPnNewTahun").value = String(meta.tahun).trim();
      if (meta.vol && document.getElementById("mzPnNewVol")) document.getElementById("mzPnNewVol").value = String(meta.vol).trim();
      if (meta.doi && document.getElementById("mzPnNewDoi")) document.getElementById("mzPnNewDoi").value = String(meta.doi).trim();
      if (meta.url && document.getElementById("mzPnNewPdfUrl") && !document.getElementById("mzPnNewPdfUrl").value.trim()) document.getElementById("mzPnNewPdfUrl").value = String(meta.url).trim();
      if (meta.kataKunci && document.getElementById("mzPnNewKey")) document.getElementById("mzPnNewKey").value = String(meta.kataKunci).trim();
      if (meta.abstrak && document.getElementById("mzPnNewAbs") && !abs) document.getElementById("mzPnNewAbs").value = String(meta.abstrak).trim();
      if (stEl) stEl.textContent = "✅ Identitas jurnal berhasil diisi otomatis oleh AI! Periksa kembali sebelum menyimpan.";
      toast("Identitas artikel diisi otomatis oleh AI!");
    } catch (err) {
      if (stEl) stEl.textContent = "⚠ Gagal mengisi via AI: " + (err.message || err);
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
      pdfUrl: (document.getElementById("mzPnNewPdfUrl")?.value || "").trim() || (window.mzPnDoiLastState && window.mzPnDoiLastState.pdfUrl) || "",
      url: (document.getElementById("mzPnNewPdfUrl")?.value || "").trim() || (window.mzPnDoiLastState && window.mzPnDoiLastState.pdfUrl) || "",
      hasLocalPdf: Boolean(window._mzPnPendingPdfFile),
      kategori: document.getElementById("mzPnNewKat")?.value || "Metodologi & Umum",
      kataKunci: (document.getElementById("mzPnNewKey")?.value || "").trim(),
      abstrak: (document.getElementById("mzPnNewAbs")?.value || "").trim(),
      isi: document.getElementById("mzPnNewIsi")?.value || ""
    };
    const list = loadArticles();
    list.unshift(item);
    saveArticles(list);
    if (typeof window.mzPnKirimKeHF === "function") {
      const isiArtBaru = String(item.isi || "").trim();
      const halObjBaru = isiArtBaru ? { "1": isiArtBaru } : undefined;
      window.mzPnKirimKeHF(item, halObjBaru);
    }
    if (window._mzPnPendingPdfFile) {
      const pendingBlob = window._mzPnPendingPdfFile;
      window._mzPnPendingPdfFile = null;
      mzPnSavePdfBlob(item.id, pendingBlob).catch(function () {});
    }
    window.mzPnDoiLastState = null;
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
  window.mzPnBukaReader = async function (id) {
    const art = id ? loadArticles().find(function (a) { return a.id === id; }) : getSelectedArticle();
    if (!art) { alert("Pilih artikel jurnal terlebih dahulu."); return; }
    artAktifId = art.id;
    const remotePdf = String(art.pdfUrl || art.url || "").trim();
    if (window.MZPdfStudio && (art.hasLocalPdf || remotePdf)) {
      if (art.hasLocalPdf) {
        const blob = await mzPnGetPdfBlob(art.id).catch(function () { return null; });
        if (blob) {
          window.MZPdfStudio.muatBlob(blob, art.judul + ".pdf", art);
          return;
        }
      }
      if (remotePdf) {
        window.MZPdfStudio.muatUrl(remotePdf, art.judul + ".pdf", art);
        return;
      }
    }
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
        if (/^===\s*.+?\s*===/.test(clean)) return `<h3>${esc(clean.replace(/=/g, "").trim())}</h3>`;
        if (/^\d+\.\s+/.test(clean) && clean.length < 90) return `<h3>${esc(clean)}</h3>`;
        return `<p>${esc(clean).replace(/\n/g, "<br>")}</p>`;
      }).join("");

    ov.innerHTML = `
      <div class="mz-pn-reader-bar">
        <button type="button" class="mz-exp-back-btn" onclick="document.getElementById('mzArtikelReaderOverlay').remove()">← Kembali</button>
        <div class="mz-pn-reader-title">${esc(art.judul)}</div>
        ${(art.hasLocalPdf || art.pdfUrl || art.url) ? `<button type="button" class="mz-exp-cover-edit-btn" id="mzPnBtnOpenPdfMode" title="Buka tampilan PDF asli (bisa blok &amp; kutip langsung)">📕 PDF Asli</button>` : ""}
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

    const pdfBtn = ov.querySelector("#mzPnBtnOpenPdfMode");
    if (pdfBtn) {
      pdfBtn.onclick = async function () {
        if (!window.MZPdfStudio) { alert("Halaman Baca belum termuat."); return; }
        if (art.hasLocalPdf) {
          const blob = await mzPnGetPdfBlob(art.id).catch(function () { return null; });
          if (blob) { window.MZPdfStudio.muatBlob(blob, art.judul + ".pdf"); return; }
        }
        const remotePdf = art.pdfUrl || art.url || "";
        if (remotePdf) {
          window.MZPdfStudio.muatUrl(remotePdf, art.judul + ".pdf");
          return;
        }
        alert("File PDF asli tidak ditemukan untuk artikel ini.");
      };
    }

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
      studio_poster: "mzPnCmdStudio",
      statistik: "mzPnCmdStatistik",
      angket: "mzPnCmdAngket"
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
    if (grid) { grid.classList.add("mz-pn-grid-hidden"); grid.style.setProperty("display", "none", "important"); }
    if (searchBar) searchBar.style.display = "none";
    wrap.style.setProperty("display", "flex", "important"); wrap.scrollTop = 0;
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
    if (wrap) wrap.style.setProperty("display", "none", "important");
    if (grid) { grid.classList.remove("mz-pn-grid-hidden"); grid.style.removeProperty("display"); }
    setActiveCmdBtn("koleksi");
    renderBreadcrumb();
  };

  window.MZAI_MODULES = window.MZAI_MODULES || {};
  window.MZAI_MODULES.penelitian = function (content) {
    setTimeout(function () { if (window.mzPnSyncIndeksDariHF) window.mzPnSyncIndeksDariHF(false); }, 300);
    document.body.classList.add("in-maktabah");
    const btnOuterBack = document.getElementById("btnPageBack");
    if (btnOuterBack) btnOuterBack.style.display = "none";

    folderAktif = "SEMUA";
    kataCari = "";
    const list = loadArticles();
    artAktifId = list.length ? list[0].id : null;

    content.innerHTML = `
      <div class="mz-exp-root mz-pn-lux-root">
        <div class="mz-exp-topbar">
          <div class="mz-exp-title-group">
            <span class="mz-exp-badge">PENELITIAN</span>
            <div>
              <h2>PUSTAKA ARTIKEL &amp; PENELITIAN</h2>
              <p>Perpustakaan Digital Artikel Jurnal &amp; Kajian Ilmiah</p>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
            <button type="button" class="mz-exp-back-btn" id="mzPnBtnAuthHF" onclick="mzPnLoginGoogleHF()" title="Login Google untuk menyumbang &amp; sinkron artikel ke Hugging Face">${(window.mzPnGetUser && window.mzPnGetUser()) ? ("✓ " + String(window.mzPnGetUser().name || window.mzPnGetUser().email).slice(0, 12)) : "☁ Login"}</button>
            <button type="button" class="mz-exp-back-btn" onclick="document.body.classList.remove('in-maktabah');handlePageBack()">← Kembali</button>
          </div>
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
            <button type="button" class="mz-exp-cmd" id="mzPnCmdOcr" onclick="mzPnBukaPanelOcr()" title="OCR / Pembaca Halaman AI (Foto &amp; PDF)">
              <span class="mz-exp-cmd-ico" aria-hidden="true">📷</span>
              <span>OCR</span>
            </button>
            <button type="button" class="mz-exp-cmd" id="mzPnCmdConv" onclick="mzBukaPanelKonverter && mzBukaPanelKonverter('penelitian')" title="Konverter Dokumen (DOCX/PDF/TXT/MD/CSV ↔ JSON Database)">
              <span class="mz-exp-cmd-ico" aria-hidden="true">🔄</span>
              <span>Konverter</span>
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
            <button type="button" class="mz-exp-cmd" id="mzPnCmdPublik" onclick="mzPnBukaV95Panel('publik')" title="Feed Publikasi Ilmiah Komunitas (Open Access)">
              <span class="mz-exp-cmd-ico" aria-hidden="true">🏛</span>
              <span>Publikasi</span>
            </button>
            <button type="button" class="mz-exp-cmd" id="mzPnCmdStudio" onclick="mzPnBukaV95Panel('studio_poster')" title="Studio Poster &amp; Kartu Kutipan Ilmiah (ala Canva)">
              <span class="mz-exp-cmd-ico" aria-hidden="true">🎨</span>
              <span>Studio</span>
            </button>
            <button type="button" class="mz-exp-cmd" id="mzPnCmdStatistik" onclick="mzPnBukaV103Panel('statistik')" title="Lab Statistik Offline (Deskriptif, Uji-t, N-Gain, Korelasi, Cronbach Alpha)">
              <span class="mz-exp-cmd-ico" aria-hidden="true">📐</span>
              <span>Statistik</span>
            </button>
            <button type="button" class="mz-exp-cmd" id="mzPnCmdAngket" onclick="mzPnBukaV103Panel('angket')" title="Pembuat Angket &amp; Validasi Ahli R&amp;D (Skala Likert + Ekspor CSV)">
              <span class="mz-exp-cmd-ico" aria-hidden="true">📋</span>
              <span>Angket</span>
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
              <span id="mzPnPreviewTitle">PRATINJAU ARTIKEL JURNAL</span>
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


