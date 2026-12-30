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
    const token = (function () { try { return ("").trim(); } catch (e) { return ""; } })();
    const activeEng = (typeof window.mzGetActiveEngine === "function") ? window.mzGetActiveEngine() : "gemini";
    const cands = [activeEng, "gemini", "groq", "openrouter"].filter(function (v, i, a) { return v && a.indexOf(v) === i; });
    let lastErr = null;
    for (let i = 0; i < cands.length; i++) {
      const payload = {
        action: "diskusiLanjutanIlmiah",
        args: [{
          pertanyaanAwal: "",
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
        const data = await res.json().catch(function () { return null; });
        if (!res.ok || !data || data.ok === false) {
          throw new Error((data && data.error) || ("HTTP " + res.status));
        }
        const r = ("result" in data) ? data.result : data;
        if (r && typeof r === "object" && r.berhasil === false) {
          throw new Error(r.error || r.jawaban || "Server AI gagal merespons.");
        }
        const txt = r && (typeof r === "string" ? r : (r.jawaban || r.hasil || r.text || r.response));
        if (txt) return String(txt).trim();
      } catch (e) {
        lastErr = e;
      }
    }
    throw new Error((lastErr && lastErr.message) || "Gagal terhubung ke server AI.");
  }
  window.mzPnCallAiWorker = callAiWorker;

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

  /* ---- 2. DOI AUTO-FILL (CrossRef + OpenAlex + DataCite + Daftar Pustaka + PDF Open Access) ---- */
  function reconstructOpenAlexAbstract(inv) {
    if (!inv || typeof inv !== "object") return "";
    const pairs = [];
    Object.keys(inv).forEach(function (word) {
      const positions = inv[word];
      if (Array.isArray(positions)) {
        positions.forEach(function (pos) {
          pairs.push([Number(pos), word]);
        });
      }
    });
    pairs.sort(function (a, b) { return a[0] - b[0]; });
    return pairs.map(function (p) { return p[1]; }).join(" ").replace(/\s+/g, " ").trim();
  }

  function formatCrossRefReferences(refs) {
    if (!Array.isArray(refs) || !refs.length) return "";
    return refs.slice(0, 60).map(function (r, idx) {
      if (r.unstructured) return (idx + 1) + ". " + stripTags(String(r.unstructured)).trim();
      const parts = [];
      if (r.author) parts.push(String(r.author).trim());
      if (r.year) parts.push("(" + String(r.year).trim() + ")");
      if (r["article-title"]) parts.push('"' + stripTags(String(r["article-title"])).trim() + '"');
      if (r["journal-title"]) parts.push(stripTags(String(r["journal-title"])).trim());
      if (r.volume) parts.push("Vol. " + r.volume);
      if (r.issue) parts.push("No. " + r.issue);
      if (r["first-page"]) parts.push("hlm. " + r["first-page"]);
      if (r.DOI) parts.push("https://doi.org/" + String(r.DOI).trim());
      return parts.length ? ((idx + 1) + ". " + parts.join(". ")) : "";
    }).filter(Boolean).join("\n");
  }

  function rapikanStrukturArtikel(rawText, meta, daftarPustaka) {
    let text = String(rawText || "").replace(/\r\n/g, "\n").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
    const headingPatterns = [
      { re: /^\s*(?:\d+\.?\s*|[IVX]+\.\s*)?(PENDAHULUAN|INTRODUCTION|LATAR BELAKANG)\s*$/gim, label: "\n=== PENDAHULUAN ===" },
      { re: /^\s*(?:\d+\.?\s*|[IVX]+\.\s*)?(METODE(?: PENELITIAN)?|METODOLOGI|METHODOLOGY|METHODS?)\s*$/gim, label: "\n=== METODE PENELITIAN ===" },
      { re: /^\s*(?:\d+\.?\s*|[IVX]+\.\s*)?(HASIL(?: DAN| &)? PEMBAHASAN|PEMBAHASAN|RESULTS?(?: AND DISCUSSION)?|DISCUSSION|ANALISIS)\s*$/gim, label: "\n=== PEMBAHASAN ===" },
      { re: /^\s*(?:\d+\.?\s*|[IVX]+\.\s*)?(PENUTUP|KESIMPULAN|SIMPULAN|CONCLUSION(?:S)?)\s*$/gim, label: "\n=== PENUTUP & KESIMPULAN ===" },
      { re: /^\s*(?:\d+\.?\s*|[IVX]+\.\s*)?(DAFTAR PUSTAKA|REFERENSI|BIBLIOGRAFI|REFERENCES)\s*$/gim, label: "\n=== DAFTAR PUSTAKA ===" }
    ];
    headingPatterns.forEach(function (hp) {
      text = text.replace(hp.re, hp.label);
    });
    const headerLines = [];
    if (meta && meta.journal) headerLines.push(meta.journal.toUpperCase() + (meta.vol ? " | " + meta.vol : "") + (meta.year ? " (" + meta.year + ")" : ""));
    if (meta && meta.title) headerLines.push(meta.title);
    if (meta && meta.authors) headerLines.push("Penulis: " + meta.authors);
    if (meta && meta.doi) headerLines.push("DOI: https://doi.org/" + meta.doi);
    const header = headerLines.length ? (headerLines.join("\n") + "\n" + "=".repeat(36) + "\n\n") : "";
    const absSection = (meta && meta.abs && !/ABSTRAK/i.test(text.slice(0, 400)))
      ? ("=== ABSTRAK ===\n" + meta.abs + "\n\n")
      : "";
    const refSection = (daftarPustaka && !/=== DAFTAR PUSTAKA ===/i.test(text))
      ? ("\n\n=== DAFTAR PUSTAKA ===\n" + daftarPustaka)
      : "";
    return (header + absSection + text + refSection).trim();
  }

  window.mzPnDoiLastState = null;

  window.mzPnTarikPdfDariDoi = async function (pdfUrl) {
    const st = document.getElementById("mzPnDoiStatus");
    const isiEl = document.getElementById("mzPnNewIsi");
    if (!pdfUrl) return;
    if (!window.MZEditorTools || typeof window.MZEditorTools.muatDokumenPdf !== "function") {
      if (st) st.textContent = "PDF.js belum siap. Silakan unduh PDF lalu klik Ekstrak PDF/TXT.";
      return;
    }
    if (st) st.textContent = "⏳ Mengunduh PDF Open Access gratis...";
    let blob = null;
    try {
      const rDirect = await fetch(pdfUrl, { redirect: "follow" });
      if (rDirect.ok) {
        const b = await rDirect.blob();
        if (b && b.size > 1024 && (/pdf/i.test(b.type || "") || /\.pdf(\?|$)/i.test(pdfUrl))) {
          blob = b;
        }
      }
    } catch (e) {}

    if (!blob) {
      try {
        if (st) st.textContent = "⏳ Situs jurnal membatasi akses langsung, mencoba lewat Worker...";
        const cfg = window.MZ_CONFIG || {};
        const workerBase = String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").replace(/\/+$/, "");
        const mzToken = (function () { try { return ("").trim(); } catch (e) { return ""; } })();
        const headers = { "Content-Type": "application/json" };
        if (mzToken) headers["X-App-Token"] = mzToken;
        const rProxy = await fetch(workerBase + "/api/fetch-pdf", {
          method: "POST",
          headers: headers,
          body: JSON.stringify({ url: pdfUrl })
        });
        if (!rProxy.ok) {
          const errJson = await rProxy.json().catch(function () { return null; });
          throw new Error((errJson && errJson.error) || ("HTTP " + rProxy.status));
        }
        blob = await rProxy.blob();
      } catch (err) {
        if (st) {
          st.innerHTML = "⚠ Gagal menarik PDF otomatis: " + esc(err.message || err) +
            ' — <a href="' + esc(pdfUrl) + '" target="_blank" rel="noopener" style="color:var(--pk-accent);font-weight:700;">Buka PDF Manual</a> lalu unggah lewat tombol Ekstrak PDF/TXT.';
        }
        return;
      }
    }

    try {
      if (st) st.textContent = "⏳ Membaca & merapikan isi artikel (Pendahuluan, Pembahasan, Penutup, Daftar Pustaka)...";
      const fileObj = new File([blob], "artikel_doi.pdf", { type: "application/pdf" });
      const pdf = await window.MZEditorTools.muatDokumenPdf(fileObj);
      const chunks = [];
      const maxPages = Math.min(pdf.numPages, 40);
      for (let p = 1; p <= maxPages; p++) {
        const page = await pdf.getPage(p);
        const tc = await page.getTextContent();
        const pageTxt = (tc.items || []).map(function (it) { return it.str + (it.hasEOL ? "\n" : " "); }).join("");
        chunks.push(pageTxt.trim());
      }
      const last = window.mzPnDoiLastState || {};
      const formatted = rapikanStrukturArtikel(chunks.join("\n\n"), last.meta || {}, last.refs || "");
      if (isiEl) isiEl.value = formatted;
      if (st) st.textContent = "✓ Berhasil! " + maxPages + " halaman artikel sudah masuk & dirapikan otomatis.";
      toast("Isi artikel Open Access berhasil ditarik!");
    } catch (ePdf) {
      if (st) st.textContent = "⚠ PDF berhasil diunduh tapi gagal dibaca: " + (ePdf.message || ePdf);
    }
  };

  window.mzPnFetchDoiKeForm = async function () {
    const raw = (document.getElementById("mzPnNewDoi")?.value || "").trim();
    const st = document.getElementById("mzPnDoiStatus");
    if (!raw) { if (st) st.textContent = "Tempel nomor DOI terlebih dahulu."; return; }
    // Bersihkan format DOI (hapus URL doi.org, awalan "doi:", spasi, titik/koma di akhir)
    const doiMatch = raw.match(/10\.\d{4,9}\/[^\s"'<>]+/i);
    const doi = (doiMatch ? doiMatch[0] : raw.replace(/^https?:\/\/(dx\.)?doi\.org\//i, "").replace(/^doi:\s*/i, ""))
      .replace(/[.,;)\]]+$/, "")
      .trim();
    if (!/^10\.\d{4,9}\//.test(doi)) {
      if (st) st.textContent = "Format DOI tidak valid. Contoh benar: 10.15642/ahkam.2024.14.1.1-20";
      return;
    }

    const fillForm = function (data, sourceName) {
      if (data.title && document.getElementById("mzPnNewJudul")) document.getElementById("mzPnNewJudul").value = stripTags(data.title);
      if (data.authors && document.getElementById("mzPnNewPenulis")) document.getElementById("mzPnNewPenulis").value = data.authors;
      if (data.journal && document.getElementById("mzPnNewJurnal")) document.getElementById("mzPnNewJurnal").value = data.journal;
      if (data.year && document.getElementById("mzPnNewTahun")) document.getElementById("mzPnNewTahun").value = String(data.year);
      if (data.vol && document.getElementById("mzPnNewVol")) document.getElementById("mzPnNewVol").value = data.vol;
      if (data.keywords && document.getElementById("mzPnNewKey")) document.getElementById("mzPnNewKey").value = data.keywords;
      if (data.abs && document.getElementById("mzPnNewAbs")) document.getElementById("mzPnNewAbs").value = data.abs;
      if (data.pdfUrl && document.getElementById("mzPnNewPdfUrl")) document.getElementById("mzPnNewPdfUrl").value = data.pdfUrl;

      const isiEl = document.getElementById("mzPnNewIsi");
      if (isiEl && (!isiEl.value.trim() || data.refs)) {
        const templateParts = [];
        if (data.journal || data.vol || data.year) {
          templateParts.push((data.journal || "JURNAL ILMIAH").toUpperCase() + (data.vol ? " | " + data.vol : "") + (data.year ? " (" + data.year + ")" : ""));
        }
        if (data.title) templateParts.push(stripTags(data.title));
        if (data.authors) templateParts.push("Penulis: " + data.authors);
        templateParts.push("DOI: https://doi.org/" + doi);
        templateParts.push("====================================");
        if (data.abs) templateParts.push("\n=== ABSTRAK ===\n" + data.abs);
        if (data.refs) templateParts.push("\n=== DAFTAR PUSTAKA ===\n" + data.refs);
        if (!isiEl.value.trim()) {
          isiEl.value = templateParts.join("\n");
        } else if (data.refs && !/DAFTAR PUSTAKA/i.test(isiEl.value)) {
          isiEl.value = isiEl.value.trim() + "\n\n=== DAFTAR PUSTAKA ===\n" + data.refs;
        }
      }

      window.mzPnDoiLastState = {
        meta: Object.assign({}, data, { doi: doi }),
        refs: data.refs || "",
        pdfUrl: data.pdfUrl || ""
      };

      if (st) {
        const extras = [];
        if (data.abs) extras.push("Abstrak");
        if (data.keywords) extras.push("Kata Kunci");
        if (data.refs) extras.push("Daftar Pustaka");
        let msg = "✓ Terisi otomatis dari " + sourceName + (extras.length ? " (termasuk " + extras.join(", ") + ")." : ".");
        if (data.pdfUrl) {
          st.innerHTML = esc(msg) +
            ' <button type="button" class="mz-exp-cover-edit-btn" style="margin-top:6px;display:inline-flex;align-items:center;gap:4px;" onclick="mzPnTarikPdfDariDoi(\'' + esc(data.pdfUrl).replace(/'/g, "&#39;") + '\')">📥 Tarik Isi Artikel Otomatis (Gratis/Open Access)</button>';
        } else {
          st.textContent = msg + " (Isi PDF penuh tidak tersedia gratis via DOI; unggah lewat tombol Ekstrak PDF/TXT bila diperlukan.)";
        }
      }
    };

    if (st) st.textContent = "⏳ Mengambil metadata, abstrak, daftar pustaka, dan cek PDF gratis (" + doi + ")...";
    let merged = { title: "", authors: "", journal: "", year: "", vol: "", abs: "", keywords: "", refs: "", pdfUrl: "" };
    let sources = [];

    // 1. CrossRef (metadata + abstrak + daftar pustaka + link PDF)
    try {
      const res = await fetch("https://api.crossref.org/works/" + encodeURIComponent(doi));
      if (res.ok) {
        const json = await res.json();
        const m = json && json.message ? json.message : {};
        const volParts = [];
        if (m.volume) volParts.push("Vol. " + m.volume);
        if (m.issue) volParts.push("No. " + m.issue);
        if (m.page) volParts.push("hlm. " + m.page);
        merged.title = Array.isArray(m.title) ? m.title[0] : (m.title || "");
        merged.authors = Array.isArray(m.author) ? m.author.map(function (a) { return [a.given, a.family].filter(Boolean).join(" "); }).join(", ") : "";
        merged.journal = Array.isArray(m["container-title"]) ? m["container-title"][0] : "";
        merged.year = (m.issued && m.issued["date-parts"] && m.issued["date-parts"][0] && m.issued["date-parts"][0][0]) || "";
        merged.vol = volParts.join(", ");
        merged.abs = m.abstract ? stripTags(m.abstract) : "";
        if (Array.isArray(m.subject) && m.subject.length) merged.keywords = m.subject.slice(0, 6).join(", ");
        if (Array.isArray(m.reference) && m.reference.length) merged.refs = formatCrossRefReferences(m.reference);
        if (Array.isArray(m.link)) {
          const pdfLinkObj = m.link.find(function (l) { return /pdf/i.test(String(l["content-type"] || "")) && l.URL; });
          if (pdfLinkObj) merged.pdfUrl = pdfLinkObj.URL;
        }
        sources.push("CrossRef");
      }
    } catch (e) {}

    // 2. OpenAlex (lengkapi abstrak inverted index, kata kunci, dan tautan PDF Open Access!)
    try {
      const resOA = await fetch("https://api.openalex.org/works/https://doi.org/" + encodeURIComponent(doi));
      if (resOA.ok) {
        const w = await resOA.json();
        if (!merged.title) merged.title = w.title || w.display_name || "";
        if (!merged.authors && Array.isArray(w.authorships)) {
          merged.authors = w.authorships.map(function (a) { return a && a.author && a.author.display_name; }).filter(Boolean).join(", ");
        }
        if (!merged.journal) merged.journal = (w.primary_location && w.primary_location.source && w.primary_location.source.display_name) || "";
        if (!merged.year) merged.year = w.publication_year || "";
        if (!merged.vol) {
          const bib = w.biblio || {};
          const volParts = [];
          if (bib.volume) volParts.push("Vol. " + bib.volume);
          if (bib.issue) volParts.push("No. " + bib.issue);
          if (bib.first_page) volParts.push("hlm. " + bib.first_page + (bib.last_page ? "-" + bib.last_page : ""));
          merged.vol = volParts.join(", ");
        }
        if (!merged.abs && w.abstract_inverted_index) {
          merged.abs = reconstructOpenAlexAbstract(w.abstract_inverted_index);
        }
        if (!merged.keywords && Array.isArray(w.keywords) && w.keywords.length) {
          merged.keywords = w.keywords.slice(0, 6).map(function (k) { return k.display_name; }).filter(Boolean).join(", ");
        }
        const oaPdf = (w.best_oa_location && w.best_oa_location.pdf_url) ||
          (w.primary_location && w.primary_location.is_oa && w.primary_location.pdf_url) ||
          (w.open_access && w.open_access.oa_url && /\.pdf(\?|$)/i.test(w.open_access.oa_url) ? w.open_access.oa_url : "");
        if (oaPdf) merged.pdfUrl = oaPdf;
        sources.push("OpenAlex");
      }
    } catch (e) {}

    if (sources.length) {
      fillForm(merged, sources.join(" + "));
      return;
    }

    // 3. Fallback DataCite (Zenodo, repositori kampus, dll.)
    try {
      const resDC = await fetch("https://api.datacite.org/dois/" + encodeURIComponent(doi));
      if (resDC.ok) {
        const dc = await resDC.json();
        const attr = (dc && dc.data && dc.data.attributes) || {};
        const desc = Array.isArray(attr.descriptions) && attr.descriptions[0] ? attr.descriptions[0].description : "";
        fillForm({
          title: Array.isArray(attr.titles) && attr.titles[0] ? attr.titles[0].title : "",
          authors: Array.isArray(attr.creators) ? attr.creators.map(function (c) { return c.name; }).filter(Boolean).join(", ") : "",
          journal: attr.publisher || "",
          year: attr.publicationYear || "",
          vol: "",
          keywords: Array.isArray(attr.subjects) ? attr.subjects.slice(0, 6).map(function (s) { return s.subject; }).filter(Boolean).join(", ") : "",
          abs: desc ? stripTags(desc) : "",
          refs: "",
          pdfUrl: ""
        }, "DataCite");
        return;
      }
    } catch (e) {}

    if (st) st.textContent = "DOI tidak ditemukan di CrossRef, OpenAlex, maupun DataCite. Cek kembali nomor DOI atau isi metadata manual.";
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

    if (grid) { grid.classList.add("mz-pn-grid-hidden"); grid.style.setProperty("display", "none", "important"); }
    if (searchBar) searchBar.style.display = "none";
    wrap.style.setProperty("display", "flex", "important"); wrap.scrollTop = 0;

    ["mzPnCmdKoleksi","mzPnCmdPusat","mzPnCmdLab","mzPnCmdRef","mzPnCmdPustaka","mzPnCmdDraf","mzPnCmdMatriks","mzPnCmdOnline","mzPnCmdBackup","mzPnCmdMulti","mzPnCmdPeta","mzPnCmdPublik","mzPnCmdStudio","mzPnCmdStatistik","mzPnCmdAngket"].forEach(function (id) {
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

  /* ===== KATALOG 120+ TEMPLATE JURNAL & KARYA ILMIAH ===== */
  const DRAF_TEMPLATE_KATALOG = (function () {
    const list = [];
    const add = function (id, nama, kat, desk, labels) {
      list.push({ id: id, nama: nama, kat: kat, desk: desk, labels: labels });
    };

    const lblImrad = [
      "1. Introduction — Latar Belakang, Gap & Tujuan",
      "2. Literature Review — Tinjauan Pustaka & Teori",
      "3. Methodology — Metode, Sampel & Instrumen",
      "4. Results & Discussion — Temuan & Diskusi Kritis",
      "5. Conclusion — Simpulan, Keterbatasan & Implikasi",
      "6. References — Daftar Pustaka"
    ];
    const lblMakalah = [
      "1. Bab I — Latar Belakang & Rumusan Masalah",
      "2. Bab II — Landasan Teori & Tinjauan Pustaka",
      "3. Bab III — Pendekatan & Kerangka Kajian",
      "4. Bab IV — Pembahasan & Analisis",
      "5. Bab V — Penutup (Simpulan & Saran)",
      "6. Daftar Pustaka"
    ];
    const lblSkripsi = [
      "1. Bab I — Latar Belakang, Rumusan & Tujuan Penelitian",
      "2. Bab II — Kajian Pustaka, Penelitian Terdahulu & Teori",
      "3. Bab III — Metodologi, Sumber Data & Teknik Analisis",
      "4. Bab IV — Hasil Penelitian & Pembahasan",
      "5. Bab V — Kesimpulan, Implikasi & Saran",
      "6. Daftar Pustaka"
    ];
    const lblReview = [
      "1. Background & Review Objective",
      "2. Search Strategy & Eligibility Criteria",
      "3. Study Selection & Quality Appraisal (PRISMA)",
      "4. Synthesis of Findings & Comparative Matrix",
      "5. Research Gaps & Future Directions",
      "6. References"
    ];
    const lblCase = [
      "1. Pendahuluan & Konteks Kasus",
      "2. Tinjauan Literatur Terkait",
      "3. Desain Studi Kasus & Pengumpulan Data",
      "4. Deskripsi Temuan & Analisis Kasus",
      "5. Pelajaran Kunci & Rekomendasi",
      "6. Daftar Pustaka"
    ];
    const lblTurats = [
      "1. Muqaddimah — Isu Kontemporer & Signifikansi Kajian",
      "2. Ibarat Kitab Turats & Qawaid Fiqhiyyah Terkait",
      "3. Manhaj Istinbath & Metode Takhrij/Tarjih",
      "4. Munaqasyah — Perbandingan Mazhab & Analisis Hukum",
      "5. Natijah / Keputusan Hukum & Rekomendasi",
      "6. Maraji' / Daftar Pustaka Kitab & Jurnal"
    ];
    const lblHukum = [
      "1. Latar Belakang & Rumusan Isu Hukum",
      "2. Kerangka Teori, Asas & Dasar Peraturan",
      "3. Metode Penelitian Hukum (Normatif / Empiris)",
      "4. Pembahasan, Putusan & Analisis Yuridis",
      "5. Kesimpulan & Rekomendasi Kebijakan",
      "6. Daftar Pustaka & Bahan Hukum"
    ];
    const lblTafsir = [
      "1. Pendahuluan & Fokus Ayat / Hadis",
      "2. Kajian Tafsir/Syarah Klasik & Kontemporer",
      "3. Metode (Tahlili / Maudhu'i / Takhrij Sanad)",
      "4. Analisis Kontekstual & Makna Lintas Era",
      "5. Simpulan & Relevansi Praktis",
      "6. Daftar Pustaka"
    ];
    const lblEkonomi = [
      "1. Latar Belakang & Isu Ekonomi/Keuangan",
      "2. Landasan Teori & Kerangka Konseptual",
      "3. Data, Variabel & Model Analisis",
      "4. Hasil Estimasi & Pembahasan Empiris",
      "5. Simpulan & Implikasi Kebijakan/Industri",
      "6. Daftar Pustaka"
    ];

    // 3 Template Utama (tetap kompatibel dengan kode lama)
    add("imrad", "Artikel Jurnal Nasional (IMRAD / SINTA)", "Jurnal Nasional (Umum)", "Format standar jurnal ilmiah nasional OJS / SINTA (Pendahuluan–Metode–Hasil–Simpulan).", lblImrad);
    add("makalah", "Makalah Akademik", "Akademik & Skripsi", "Struktur Bab I–V untuk makalah kuliah, seminar, atau diskusi ilmiah.", lblMakalah);
    add("skripsi", "Proposal Skripsi (Bab I–III + Kerangka)", "Akademik & Skripsi", "Format baku proposal skripsi perguruan tinggi Indonesia.", lblSkripsi);

    // Kategori 1: Jurnal Keislaman & Pesantren (36 template)
    const islamNames = [
      "Jurnal Fikih Klasik & Turats", "Jurnal Fikih Kontemporer (Waqi'iyyah)", "Jurnal Ushul Fikih & Maqasid Syariah",
      "Jurnal Bahtsul Masail Ilmiah", "Jurnal Perbandingan Mazhab (Muqaran)", "Jurnal Qawaid Fiqhiyyah",
      "Jurnal Fatwa & Lembaga Ifta'", "Jurnal Hukum Keluarga Islam (Ahwal Syakhshiyyah)", "Jurnal Zakat, Infaq & Wakaf",
      "Jurnal Fikih Muamalah Maliyah", "Jurnal Fikih Siyasah & Tata Negara", "Jurnal Fikih Jinayah & Pidana Islam",
      "Jurnal Fikih Lingkungan (Fiqh al-Bi'ah)", "Jurnal Fikih Medis & Bioetika Islam", "Jurnal Fikih Digital & AI",
      "Jurnal Ilmu Falak & Hisab Rukyat", "Jurnal Filologi & Manuskrip Pesantren", "Jurnal Tradisi & Kurikulum Pesantren",
      "Jurnal Pemikiran Islam Nusantara", "Jurnal Kiai, Sanad & Jaringan Ulama", "Jurnal Studi Islam Interdisipliner",
      "Jurnal Moderasi Beragama", "Jurnal Peradaban & Sejarah Islam", "Jurnal Tasawuf & Psikoterapi Islam",
      "Jurnal Akhlak & Pendidikan Karakter Islami", "Jurnal Aqidah & Ilmu Kalam", "Jurnal Filsafat Islam",
      "Jurnal Dakwah & Komunikasi Islam", "Jurnal Manajemen Dakwah", "Jurnal Bimbingan Konseling Islam",
      "Jurnal Pengembangan Masyarakat Islam", "Jurnal Pariwisata Halal", "Jurnal Industri & Sertifikasi Halal",
      "Jurnal Wakaf Produktif & Filantropi", "Jurnal Kajian Gender dalam Islam", "Jurnal Hukum Positif & Syariah"
    ];
    islamNames.forEach(function (n, i) {
      add("isl_" + (i + 1), n, "Keislaman & Pesantren", "Template jurnal studi keislaman & turats terstruktur 6 bagian.", lblTurats);
    });

    // Kategori 2: Tafsir, Hadis & Bahasa Arab (20 template)
    const tafsirNames = [
      "Jurnal Ilmu Al-Qur'an & Tafsir", "Jurnal Tafsir Maudhu'i (Tematik)", "Jurnal Tafsir Tahlili & Muqaran",
      "Jurnal Living Qur'an", "Jurnal Qira'at & Rasm Utsmani", "Jurnal Ulumul Qur'an",
      "Jurnal Ilmu Hadis & Musthalah", "Jurnal Takhrij & Naqd al-Sanad", "Jurnal Syarah Hadis Kontemporer",
      "Jurnal Living Hadis", "Jurnal Studi Sunnah & Sirah Nabawiyah", "Jurnal Nahwu & Shorof",
      "Jurnal Balaghah & Stilistika Arab", "Jurnal Sastra Arab Klasik & Modern", "Jurnal Pendidikan Bahasa Arab (PBA)",
      "Jurnal Leksikografi & Kamus Arab", "Jurnal Penerjemahan Arab–Indonesia", "Jurnal Semantik Al-Qur'an",
      "Jurnal Hermeneutika Teks Keagamaan", "Jurnal Linguistik Terapan Arab"
    ];
    tafsirNames.forEach(function (n, i) {
      add("tfh_" + (i + 1), n, "Tafsir, Hadis & Arab", "Struktur analisis teks ayat, hadis, sanad, atau bahasa Arab.", lblTafsir);
    });

    // Kategori 3A: Format Jurnal Nasional PTN & Umum Indonesia (36 template)
    const ptnNames = [
      "Universitas Indonesia (UI) — Jurnal Nasional OJS",
      "Universitas Gadjah Mada (UGM) — Jurnal Nasional OJS",
      "Institut Teknologi Bandung (ITB) — Jurnal Nasional",
      "IPB University — Jurnal Nasional OJS",
      "Universitas Airlangga (UNAIR) — Jurnal Nasional",
      "Universitas Diponegoro (UNDIP) — Jurnal Nasional",
      "Universitas Padjadjaran (UNPAD) — Jurnal Nasional",
      "Institut Teknologi Sepuluh Nopember (ITS) — Jurnal",
      "Universitas Brawijaya (UB) — Jurnal Nasional",
      "Universitas Sebelas Maret (UNS) — Jurnal Nasional",
      "Universitas Hasanuddin (UNHAS) — Jurnal Nasional",
      "Universitas Sumatera Utara (USU) — Jurnal Nasional",
      "Universitas Andalas (UNAND) — Jurnal Nasional",
      "Universitas Pendidikan Indonesia (UPI) — Jurnal",
      "Universitas Negeri Yogyakarta (UNY) — Jurnal",
      "Universitas Negeri Malang (UM) — Jurnal Nasional",
      "Universitas Negeri Semarang (UNNES) — Jurnal",
      "Universitas Negeri Surabaya (UNESA) — Jurnal",
      "Universitas Negeri Jakarta (UNJ) — Jurnal",
      "Universitas Negeri Medan (UNIMED) — Jurnal",
      "Universitas Negeri Padang (UNP) — Jurnal",
      "Universitas Negeri Makassar (UNM) — Jurnal",
      "Universitas Lampung (UNILA) — Jurnal Nasional",
      "Universitas Riau (UNRI) — Jurnal Nasional",
      "Universitas Sriwijaya (UNSRI) — Jurnal Nasional",
      "Universitas Bengkulu (UNIB) — Jurnal Nasional",
      "Universitas Jambi (UNJA) — Jurnal Nasional",
      "Universitas Syiah Kuala (USK Aceh) — Jurnal",
      "Universitas Jenderal Soedirman (UNSOED) — Jurnal",
      "Universitas Jember (UNEJ) — Jurnal Nasional",
      "Universitas Udayana (UNUD Bali) — Jurnal",
      "Universitas Mataram (UNRAM) — Jurnal Nasional",
      "Universitas Mulawarman (UNMUL) — Jurnal",
      "Universitas Lambung Mangkurat (ULM) — Jurnal",
      "Universitas Tanjungpura (UNTAN) — Jurnal",
      "Universitas Halu Oleo (UHO) — Jurnal Nasional"
    ];
    ptnNames.forEach(function (n, i) {
      add("ptn_" + (i + 1), n, "Kampus PTN Indonesia", "Template artikel jurnal OJS/SINTA standar PTN Indonesia.", lblImrad);
    });

    // Kategori 3B: Jurnal PTKIN (UIN, IAIN & STAIN Seluruh Indonesia) (42 template)
    const ptkinNames = [
      "UIN Syarif Hidayatullah Jakarta — Jurnal",
      "UIN Sunan Kalijaga Yogyakarta — Jurnal",
      "UIN Maulana Malik Ibrahim Malang — Jurnal",
      "UIN Sunan Ampel Surabaya — Jurnal",
      "UIN Sunan Gunung Djati Bandung — Jurnal",
      "UIN Walisongo Semarang — Jurnal",
      "UIN Raden Intan Lampung — Jurnal",
      "UIN Alauddin Makassar — Jurnal",
      "UIN Imam Bonjol Padang — Jurnal",
      "UIN Ar-Raniry Banda Aceh — Jurnal",
      "UIN Antasari Banjarmasin — Jurnal",
      "UIN Raden Fatah Palembang — Jurnal",
      "UIN Sumatera Utara Medan — Jurnal",
      "UIN Sultan Syarif Kasim Riau — Jurnal",
      "UIN Mataram — Jurnal Keislaman",
      "UIN Datokarama Palu — Jurnal",
      "UIN Prof. K.H. Saifuddin Zuhri Purwokerto — Jurnal",
      "UIN K.H. Abdurrahman Wahid Pekalongan — Jurnal",
      "UIN Raden Mas Said Surakarta — Jurnal",
      "UIN Salatiga — Jurnal Keislaman",
      "UIN Sayyid Ali Rahmatullah Tulungagung — Jurnal",
      "UIN KHAS Jember — Jurnal Keislaman",
      "UIN Fatmawati Sukarno Bengkulu — Jurnal",
      "UIN Sulthan Thaha Saifuddin Jambi — Jurnal",
      "UIN Mahmud Yunus Batusangkar — Jurnal",
      "UIN Sjech M. Djamil Djambek Bukittinggi — Jurnal",
      "UIN Syekh Ali Hasan Ahmad Addary Padangsidimpuan",
      "UIN Sultan Maulana Hasanuddin Banten — Jurnal",
      "UIN Sultan Aji Muhammad Idris Samarinda — Jurnal",
      "IAIN Kudus — Jurnal Keislaman & Pesantren",
      "IAIN Kediri — Jurnal Keislaman",
      "IAIN Madura — Jurnal Keislaman",
      "IAIN Ponorogo — Jurnal Keislaman",
      "IAIN Syekh Nurjati Cirebon — Jurnal",
      "IAIN Metro Lampung — Jurnal",
      "IAIN Parepare — Jurnal Keislaman",
      "IAIN Kendari — Jurnal Keislaman",
      "IAIN Manado — Jurnal Keislaman",
      "IAIN Ambon — Jurnal Keislaman",
      "IAIN Ternate — Jurnal Keislaman",
      "IAIN Bone — Jurnal Keislaman",
      "IAIN Lhokseumawe & Langsa — Jurnal"
    ];
    ptkinNames.forEach(function (n, i) {
      add("ptkin_" + (i + 1), n, "Kampus PTKIN (UIN/IAIN)", "Template jurnal OJS/SINTA PTKIN dengan struktur kajian keislaman & turats.", lblTurats);
    });

    // Kategori 3C: Jurnal PTS, Muhammadiyah, NU & Pesantren Indonesia (28 template)
    const ptsNames = [
      "Universitas Islam Indonesia (UII) — Jurnal",
      "Universitas Muhammadiyah Yogyakarta (UMY) — Jurnal",
      "Universitas Muhammadiyah Surakarta (UMS) — Jurnal",
      "Universitas Muhammadiyah Malang (UMM) — Jurnal",
      "Universitas Ahmad Dahlan (UAD) — Jurnal",
      "Universitas Muhammadiyah Prof. Dr. HAMKA (UHAMKA)",
      "Universitas Muhammadiyah Sumatera Utara (UMSU)",
      "Universitas Muhammadiyah Purwokerto (UMP)",
      "Universitas Islam Sultan Agung (UNISSULA)",
      "Universitas Islam Malang (UNISMA) — Jurnal",
      "Universitas Wahid Hasyim (UNWAHAS Semarang)",
      "Universitas Nahdlatul Ulama Surabaya (UNUSA)",
      "Universitas Nahdlatul Ulama Indonesia (UNUSIA)",
      "Universitas Sains Al-Qur'an (UNSIQ Wonosobo)",
      "Universitas Darussalam Gontor (UNIDA) — Jurnal",
      "Universitas Hasyim Asy'ari (UNHASY Tebuireng)",
      "Universitas Nurul Jadid (UNUJA Probolinggo)",
      "Universitas Ibrahimy (UNIB Sukorejo Situbondo)",
      "Universitas Islam Nusantara (UNINUS Bandung)",
      "Universitas Islam Bandung (UNISBA) — Jurnal",
      "Universitas Islam Riau (UIR) — Jurnal",
      "Universitas Muslim Indonesia (UMI Makassar)",
      "STAI Al-Anwar Sarang Rembang — Jurnal Turats",
      "IAI Darussalam Blokagung Banyuwangi — Jurnal",
      "Institut Pesantren Mathali'ul Falah (IPMAFA Pati)",
      "Binus University — Jurnal Nasional OJS",
      "Telkom University — Jurnal Nasional OJS",
      "Universitas Gunadarma / Trisakti / Atma Jaya"
    ];
    ptsNames.forEach(function (n, i) {
      add("pts_" + (i + 1), n, "Kampus PTS & Pesantren", "Template jurnal nasional OJS/SINTA perguruan tinggi swasta & pesantren.", lblImrad);
    });

    // Kategori 3D: Format Nasional Khusus (SINTA / Prosiding / Kebijakan) (10 template)
    const nasSpec = [
      ["Tinjauan Pustaka Sistematis (SLR Nasional)", lblReview],
      ["Analisis Bibliometrik Nasional (VOSviewer)", lblReview],
      ["Studi Kasus Nasional", lblCase],
      ["Prosiding Seminar Nasional", lblImrad],
      ["Ringkasan Kebijakan (Policy Brief Nasional)", lblHukum],
      ["Resensi Buku Akademik Nasional", lblMakalah],
      ["Artikel Konseptual / Gagasan Ilmiah", lblMakalah],
      ["Penelitian Tindakan Kelas (PTK Nasional)", lblCase],
      ["Artikel Pengabdian Masyarakat (PkM Nasional)", lblCase],
      ["Catatan Penelitian Nasional (Research Note)", lblImrad]
    ];
    nasSpec.forEach(function (sp, i) {
      add("nas_" + (i + 1), sp[0], "Jurnal Nasional (Umum)", "Format khusus artikel jurnal & prosiding ilmiah nasional Indonesia.", sp[1]);
    });

    // Kategori 4: Pendidikan, Skripsi, Tesis & Disertasi (20 template)
    const akadNames = [
      "Skripsi Kuantitatif (Survei / Regresi)", "Skripsi Kualitatif (Deskriptif / Studi Kasus)", "Skripsi R&D (Pengembangan Media/Modul)",
      "Skripsi PTK (Penelitian Tindakan Kelas)", "Skripsi Mixed Methods", "Tesis Magister (Standar Bab I–V)",
      "Proposal Tesis Pascasarjana", "Disertasi Doktoral (Novelty & Kontribusi)", "Jurnal Pendidikan Agama Islam (PAI)",
      "Jurnal Manajemen Pendidikan Islam (MPI)", "Jurnal Pendidikan Guru MI/SD", "Jurnal Pendidikan Anak Usia Dini Islam",
      "Jurnal Kurikulum & Teknologi Pendidikan", "Jurnal Evaluasi & Asesmen Pembelajaran", "Jurnal Literasi Digital Pendidikan",
      "Jurnal Psikologi Pendidikan", "Jurnal Kepemimpinan Sekolah & Madrasah", "Laporan Pengabdian Masyarakat (PkM)",
      "Artikel Hasil KKN Tematik", "Jurnal Inovasi Pembelajaran Pesantren"
    ];
    akadNames.forEach(function (n, i) {
      add("akd_" + (i + 1), n, "Akademik & Skripsi", "Struktur penulisan tugas akhir, jurnal pendidikan, & pengabdian.", lblSkripsi);
    });

    // Kategori 5: Hukum, Ekonomi Syariah & Sosial (20 template)
    const ecoNames = [
      ["Jurnal Ekonomi Syariah & Makro Islam", lblEkonomi],
      ["Jurnal Perbankan Syariah", lblEkonomi],
      ["Jurnal Pasar Modal Syariah & Sukuk", lblEkonomi],
      ["Jurnal Akuntansi & Audit Syariah", lblEkonomi],
      ["Jurnal Asuransi Syariah (Takaful)", lblEkonomi],
      ["Jurnal Fintech & Ekonomi Digital Islam", lblEkonomi],
      ["Jurnal Kewirausahaan & UMKM", lblEkonomi],
      ["Jurnal Manajemen Bisnis & SDM", lblEkonomi],
      ["Jurnal Hukum Tata Negara", lblHukum],
      ["Jurnal Hukum Pidana & Kriminologi", lblHukum],
      ["Jurnal Hukum Perdata & Bisnis", lblHukum],
      ["Jurnal Hukum Internasional & HAM", lblHukum],
      ["Jurnal Kebijakan Publik & Administrasi", lblHukum],
      ["Jurnal Sosiologi & Antropologi", lblImrad],
      ["Jurnal Ilmu Komunikasi & Media", lblImrad],
      ["Jurnal Psikologi Sosial & Klinis", lblImrad],
      ["Jurnal Kesehatan Masyarakat & Gizi", lblImrad],
      ["Jurnal Sains, Informatika & AI", lblImrad],
      ["Jurnal Lingkungan & Keberlanjutan (SDGs)", lblImrad],
      ["Jurnal Agraria & Pembangunan Desa", lblCase]
    ];
    ecoNames.forEach(function (sp, i) {
      add("eco_" + (i + 1), sp[0], "Hukum, Ekonomi & Sosial", "Struktur riset hukum, ekonomi syariah, manajemen, & sosial.", sp[1]);
    });

    return list;
  })();
  window.MZ_DRAF_TEMPLATES = DRAF_TEMPLATE_KATALOG;

  /* ===== JENIS PENELITIAN & PENDEKATAN (menyesuaikan struktur Bagian 1–6 otomatis) ===== */
  const DRAF_JENIS_PENELITIAN = {
    otomatis: {
      nama: "Otomatis (Ikut Template Jurnal)",
      pendekatan: [["umum", "Standar Template"]],
      labels: null,
      placeholders: null
    },
    kualitatif: {
      nama: "Kualitatif",
      pendekatan: [
        ["studi_kasus", "Studi Kasus"],
        ["fenomenologi", "Fenomenologi"],
        ["etnografi", "Etnografi / Lapangan"],
        ["grounded", "Grounded Theory"],
        ["deskriptif_kual", "Deskriptif Kualitatif"],
        ["naratif", "Naratif / Biografis"]
      ],
      labels: [
        "1. Pendahuluan — Konteks Sosial, Fokus & Rumusan Masalah",
        "2. Kajian Pustaka — Perspektif Teoretis & Penelitian Terdahulu",
        "3. Metode Kualitatif — Lokasi, Informan, Wawancara/Observasi & Triangulasi",
        "4. Temuan & Pembahasan — Paparan Data, Kutipan Informan & Tema",
        "5. Kesimpulan — Makna Temuan, Implikasi & Saran",
        "6. Daftar Pustaka"
      ],
      placeholders: [
        "Jelaskan fenomena lapangan, fokus penelitian, dan pertanyaan penelitian...",
        "Uraikan teori kunci dan studi terdahulu yang relevan...",
        "Tuliskan teknik sampling (purposive/snowball), informan, pengumpulan & keabsahan data...",
        "Sajikan tema utama hasil wawancara/observasi beserta analisis mendalam...",
        "Rangkum jawaban atas fokus penelitian dan implikasi praktisnya...",
        "Daftar pustaka (otomatis terisi lewat tombol Tarik Pustaka)..."
      ]
    },
    kuantitatif: {
      nama: "Kuantitatif",
      pendekatan: [
        ["survei", "Survei"],
        ["eksperimen", "Eksperimen / Kuasi-Eksperimen"],
        ["korelasional", "Korelasional / Regresi"],
        ["komparatif", "Komparatif (Uji Beda)"],
        ["exp_post", "Ex Post Facto"]
      ],
      labels: [
        "1. Pendahuluan — Latar Belakang, Gap, Rumusan & Tujuan",
        "2. Tinjauan Pustaka — Kerangka Berpikir & Hipotesis (H1/H0)",
        "3. Metode Kuantitatif — Populasi, Sampel, Variabel, Instrumen & Uji Statistik",
        "4. Hasil & Pembahasan — Deskriptif, Uji Asumsi, Uji Hipotesis & Interpretasi",
        "5. Kesimpulan — Jawaban Hipotesis, Keterbatasan & Rekomendasi",
        "6. Daftar Pustaka"
      ],
      placeholders: [
        "Jelaskan masalah terukur, urgensi data, dan rumusan masalah kuantitatif...",
        "Rumuskan hubungan antarvariabel X→Y dan daftar hipotesis penelitian...",
        "Cantumkan populasi, teknik sampling, skala pengukuran, validitas/reliabilitas & software uji...",
        "Sajikan tabel/ringkasan statistik (mean, r, t, F, p-value, R²) dan maknanya...",
        "Nyatakan hipotesis diterima/ditolak beserta implikasi praktis & riset lanjutan...",
        "Daftar pustaka (otomatis terisi lewat tombol Tarik Pustaka)..."
      ]
    },
    rnd: {
      nama: "R&D (Pengembangan)",
      pendekatan: [
        ["addie", "ADDIE"],
        ["four_d", "4D (Define-Design-Develop-Disseminate)"],
        ["borg_gall", "Borg & Gall"],
        ["dbr", "Design-Based Research (DBR)"]
      ],
      labels: [
        "1. Pendahuluan — Analisis Kebutuhan & Spesifikasi Produk",
        "2. Kajian Pustaka — Teori Pengembangan & Produk Sejenis",
        "3. Metode R&D — Tahapan Model, Validasi Ahli & Desain Uji Coba",
        "4. Hasil Pengembangan — Prototipe, Revisi Ahli & Hasil Uji Efektivitas",
        "5. Kesimpulan — Kelayakan Produk & Rencana Diseminasi",
        "6. Daftar Pustaka"
      ],
      placeholders: [
        "Jelaskan masalah di lapangan dan produk apa (modul/aplikasi/media) yang dikembangkan...",
        "Tinjau teori dasar produk dan perbandingan dengan solusi yang sudah ada...",
        "Rinci langkah model (mis. ADDIE/4D), kisi-kisi validasi ahli, dan subjek uji coba...",
        "Sajikan skor validasi ahli, revisi prototipe, serta hasil pre-test/post-test atau respon...",
        "Simpulkan kelayakan produk dan saran implementasi/pengembangan lanjutan...",
        "Daftar pustaka (otomatis terisi lewat tombol Tarik Pustaka)..."
      ]
    },
    ptk: {
      nama: "PTK (Tindakan Kelas)",
      pendekatan: [
        ["kemmis", "Kemmis & McTaggart (Siklus)"],
        ["lewin", "Kurt Lewin"],
        ["stringer", "Stringer"]
      ],
      labels: [
        "1. Pendahuluan — Masalah Kelas, Diagnosis & Indikator Keberhasilan",
        "2. Kajian Pustaka — Strategi/Model Pembelajaran & Kerangka Tindakan",
        "3. Metode PTK — Setting Kelas, Prosedur Siklus I–II & Instrumen Observasi",
        "4. Hasil & Pembahasan — Pelaksanaan Siklus I, Refleksi & Peningkatan Siklus II",
        "5. Kesimpulan — Efektivitas Tindakan & Saran Guru",
        "6. Daftar Pustaka"
      ],
      placeholders: [
        "Jelaskan kondisi awal belajar siswa/santri dan target ketuntasan...",
        "Uraikan metode/media pembelajaran yang diterapkan untuk mengatasi masalah...",
        "Tuliskan subjek kelas, tahapan Perencanaan–Tindakan–Observasi–Refleksi...",
        "Bandingkan nilai/keaktifan pra-siklus, Siklus I, dan Siklus II...",
        "Simpulkan keberhasilan peningkatan dan catatan reflektif...",
        "Daftar pustaka (otomatis terisi lewat tombol Tarik Pustaka)..."
      ]
    },
    mixed: {
      nama: "Mixed Methods (Campuran)",
      pendekatan: [
        ["sequential_exp", "Sequential Explanatory (Kuant → Kual)"],
        ["sequential_expl", "Sequential Exploratory (Kual → Kuant)"],
        ["concurrent", "Concurrent Triangulation"]
      ],
      labels: [
        "1. Pendahuluan — Masalah Kompleks & Alasan Metode Campuran",
        "2. Kajian Pustaka — Landasan Teori & Kerangka Integrasi",
        "3. Metode Mixed Methods — Desain, Fase Kuantitatif & Kualitatif, Integrasi Data",
        "4. Hasil & Pembahasan — Temuan Statistik, Penjelasan Kualitatif & Sintesis",
        "5. Kesimpulan — Meta-Inferensi & Implikasi Praktis",
        "6. Daftar Pustaka"
      ],
      placeholders: [
        "Jelaskan mengapa satu pendekatan saja tidak cukup...",
        "Sintesiskan teori kuantitatif dan kualitatif yang mendasari studi...",
        "Rinci urutan fase pengumpulan data dan cara menggabungkan hasilnya...",
        "Paparkan angka utama diikuti kutipan kualitatif yang menjelaskan angka tersebut...",
        "Simpulkan temuan terpadu (meta-inferensi)...",
        "Daftar pustaka..."
      ]
    },
    pustaka_turats: {
      nama: "Studi Pustaka / Turats",
      pendekatan: [
        ["muqaran", "Perbandingan Mazhab (Muqaran)"],
        ["maqasid", "Maqasid Syariah"],
        ["filologi", "Filologi / Kritik Manuskrip"],
        ["tahlili", "Tahlili / Maudhu'i"],
        ["ushuli", "Ushul Fikih & Qawaid"]
      ],
      labels: [
        "1. Muqaddimah — Isu Kajian, Signifikansi & Rumusan Masalah",
        "2. Ibarat Kitab Turats & Literatur Primer/Sekunder",
        "3. Manhaj Kajian — Metode Istinbath, Takhrij & Teknik Analisis Teks",
        "4. Munaqasyah — Analisis Ibarat, Perbandingan Pendapat & Tarjih",
        "5. Natijah — Keputusan/Kesimpulan & Rekomendasi",
        "6. Maraji' / Daftar Pustaka Kitab & Jurnal"
      ],
      placeholders: [
        "Rumuskan persoalan fikih/turats atau teks klasik yang dikaji...",
        "Cantumkan ibarat kitab mu'tabarah, ayat, hadis, atau kajian terdahulu...",
        "Jelaskan pendekatan (mis. perbandingan mazhab, maqasid, filologi) dan sumber primer...",
        "Uraikan titik sepakat/khilaf, dalil, qaid/syarat, serta argumentasi tarjih...",
        "Tuliskan kesimpulan hukum atau temuan teks secara tegas...",
        "Daftar kitab klasik (judul, muallif, penerbit, juz/hal) & jurnal..."
      ]
    },
    hukum: {
      nama: "Hukum (Normatif / Empiris)",
      pendekatan: [
        ["normatif", "Yuridis Normatif (Perundang-undangan)"],
        ["empiris", "Yuridis Empiris (Sosiologis Hukum)"],
        ["komparatif_hk", "Perbandingan Hukum"],
        ["kasus_hk", "Pendekatan Kasus / Putusan"]
      ],
      labels: [
        "1. Pendahuluan — Latar Belakang & Rumusan Isu Hukum",
        "2. Kerangka Teori, Asas Hukum & Bahan Hukum Primer/Sekunder",
        "3. Metode Penelitian Hukum — Sifat, Pendekatan & Teknik Analisis",
        "4. Pembahasan — Analisis Norma, Putusan & Implikasi Yuridis",
        "5. Kesimpulan & Rekomendasi Kebijakan",
        "6. Daftar Pustaka & Peraturan Perundang-undangan"
      ],
      placeholders: [
        "Identifikasi kekosongan/konflik/kaburnya norma hukum yang diteliti...",
        "Cantumkan UU, PP, fatwa, putusan pengadilan, dan doktrin ahli...",
        "Jelaskan sifat penelitian (normatif/empiris) dan sumber bahan hukum...",
        "Analisis isu hukum menggunakan aturan, asas, dan fakta/putusan...",
        "Rumuskan simpulan yuridis dan saran perbaikan regulasi...",
        "Daftar buku, jurnal, dan peraturan perundang-undangan..."
      ]
    },
    slr: {
      nama: "SLR / Bibliometrik",
      pendekatan: [
        ["prisma", "SLR (Protokol PRISMA)"],
        ["scoping", "Scoping Review"],
        ["bibliometrik", "Analisis Bibliometrik (VOSviewer)"]
      ],
      labels: [
        "1. Background — Rasional & Pertanyaan Review (RQ)",
        "2. Search Strategy — Basis Data, Kata Kunci & Kriteria Inklusi/Eksklusi",
        "3. Selection & Appraisal — Penyaringan Artikel & Penilaian Kualitas",
        "4. Synthesis — Tren Publikasi, Matriks Temuan & Klaster Topik",
        "5. Research Gaps — Celah Riset & Agenda Penelitian Masa Depan",
        "6. References — Daftar Artikel Terpilih"
      ],
      placeholders: [
        "Tuliskan urgensi tinjauan literatur dan pertanyaan review (RQ1, RQ2)...",
        "Cantumkan database (SINTA, Garuda, DOAJ, OpenAlex), rentang tahun, dan string kata kunci...",
        "Tuliskan jumlah artikel awal, tereliminasi duplikat, hingga artikel final...",
        "Sajikan pola temuan, metode dominan, atau klaster bibliometrik...",
        "Rangkum celah riset yang belum banyak dikaji...",
        "Daftar artikel yang masuk dalam sintesis..."
      ]
    }
  };

  /* ===== RIWAYAT UNDO / REDO DRAF KARYA (hingga 60 langkah) ===== */
  const DRAF_UNDO_STACK = [];
  const DRAF_REDO_STACK = [];
  let _drafUndoTimer = null;
  let _drafLastSnap = "";

  function readDrafField(id) {
    const el = document.getElementById(id);
    if (!el) return "";
    if (el.isContentEditable) return el.innerHTML || "";
    return el.value || "";
  }
  function writeDrafField(id, val) {
    const el = document.getElementById(id);
    if (!el) return;
    if (el.isContentEditable) {
      const s = String(val || "");
      el.innerHTML = /<[a-z][\s\S]*>/i.test(s) ? s : esc(s).replace(/\n/g, "<br>");
    } else {
      el.value = String(val || "");
    }
  }
  function drafPlainText(val) {
    const s = String(val || "");
    if (!/<[a-z][\s\S]*>/i.test(s)) return s;
    const tmp = document.createElement("div");
    tmp.innerHTML = s;
    return tmp.textContent || tmp.innerText || "";
  }
  function drafCaptureObj() {
    return {
      template: document.getElementById("mzPnDrafTpl")?.value || "imrad",
      jenis: document.getElementById("mzPnDrafJenis")?.value || "otomatis",
      pendekatan: document.getElementById("mzPnDrafPendekatan")?.value || "umum",
      judul: readDrafField("mzPnDrafJudul"),
      penulis: readDrafField("mzPnDrafPenulis"),
      s1: readDrafField("mzPnDrafS1"),
      s2: readDrafField("mzPnDrafS2"),
      s3: readDrafField("mzPnDrafS3"),
      s4: readDrafField("mzPnDrafS4"),
      s5: readDrafField("mzPnDrafS5"),
      s6: readDrafField("mzPnDrafS6"),
      labels: {
        s1: document.getElementById("mzPnLblS1")?.textContent || "",
        s2: document.getElementById("mzPnLblS2")?.textContent || "",
        s3: document.getElementById("mzPnLblS3")?.textContent || "",
        s4: document.getElementById("mzPnLblS4")?.textContent || "",
        s5: document.getElementById("mzPnLblS5")?.textContent || "",
        s6: document.getElementById("mzPnLblS6")?.textContent || ""
      }
    };
  }

  function drafApplyObj(d) {
    if (!d) return;
    const set = function (id, val) { const el = document.getElementById(id); if (el) el.value = val || ""; };
    set("mzPnDrafTpl", d.template || "imrad");
    set("mzPnDrafJenis", d.jenis || "otomatis");
    if (typeof window.mzPnSyncPendekatanOptions === "function") window.mzPnSyncPendekatanOptions(d.pendekatan || "");
    set("mzPnDrafJudul", d.judul || "");
    set("mzPnDrafPenulis", d.penulis || "");
    set("mzPnDrafS1", d.s1 || "");
    set("mzPnDrafS2", d.s2 || "");
    set("mzPnDrafS3", d.s3 || "");
    set("mzPnDrafS4", d.s4 || "");
    set("mzPnDrafS5", d.s5 || "");
    set("mzPnDrafS6", d.s6 || "");
    if (typeof window.mzPnApplyDrafLabels === "function") window.mzPnApplyDrafLabels();
    if (d.labels && typeof d.labels === "object") { [1,2,3,4,5,6].forEach(function (n) { const el = document.getElementById("mzPnLblS" + n); if (el && d.labels["s" + n]) el.textContent = d.labels["s" + n]; }); }
    saveJson(KUNCI_DRAF, d);
  }

  function drafUpdateUndoButtons() {
    const bu = document.getElementById("mzPnBtnUndo");
    const br = document.getElementById("mzPnBtnRedo");
    if (bu) bu.disabled = DRAF_UNDO_STACK.length <= 1;
    if (br) br.disabled = DRAF_REDO_STACK.length === 0;
  }

  function drafPushHistory(force) {
    const cur = JSON.stringify(drafCaptureObj());
    if (cur === _drafLastSnap && !force) return;
    if (DRAF_UNDO_STACK.length && DRAF_UNDO_STACK[DRAF_UNDO_STACK.length - 1] === cur) return;
    DRAF_UNDO_STACK.push(cur);
    if (DRAF_UNDO_STACK.length > 60) DRAF_UNDO_STACK.shift();
    DRAF_REDO_STACK.length = 0;
    _drafLastSnap = cur;
    drafUpdateUndoButtons();
  }

  window.mzPnDrafUndo = function () {
    if (DRAF_UNDO_STACK.length <= 1) {
      if (typeof toast === "function") toast("Tidak ada perubahan sebelumnya untuk di-undo.");
      return;
    }
    const cur = DRAF_UNDO_STACK.pop();
    DRAF_REDO_STACK.push(cur);
    const prev = DRAF_UNDO_STACK[DRAF_UNDO_STACK.length - 1];
    _drafLastSnap = prev;
    drafApplyObj(JSON.parse(prev));
    if (typeof window.mzPnRenderDrafPreview === "function") window.mzPnRenderDrafPreview();
    if (typeof window.mzPnApplyDrafFmt === "function") window.mzPnApplyDrafFmt();
    drafUpdateUndoButtons();
    const st = document.getElementById("mzPnDrafStatus");
    if (st) st.textContent = "↶ Undo berhasil (" + (DRAF_UNDO_STACK.length - 1) + " langkah tersisa).";
  };

  window.mzPnDrafRedo = function () {
    if (!DRAF_REDO_STACK.length) {
      if (typeof toast === "function") toast("Tidak ada perubahan untuk di-redo.");
      return;
    }
    const next = DRAF_REDO_STACK.pop();
    DRAF_UNDO_STACK.push(next);
    _drafLastSnap = next;
    drafApplyObj(JSON.parse(next));
    if (typeof window.mzPnRenderDrafPreview === "function") window.mzPnRenderDrafPreview();
    drafUpdateUndoButtons();
    const st = document.getElementById("mzPnDrafStatus");
    if (st) st.textContent = "↷ Redo berhasil.";
  };

  window.mzPnBukaPemilihTemplate = function () {
    const old = document.getElementById("mzPnTplModal");
    if (old) old.remove();
    const curTpl = document.getElementById("mzPnDrafTpl")?.value || "imrad";
    const cats = ["SEMUA"];
    DRAF_TEMPLATE_KATALOG.forEach(function (t) { if (cats.indexOf(t.kat) === -1) cats.push(t.kat); });

    const modal = document.createElement("div");
    modal.id = "mzPnTplModal";
    modal.className = "mz-pn-tpl-backdrop";
    modal.innerHTML =
      '<div class="mz-pn-tpl-card">' +
        '<div class="mz-pn-tpl-head">' +
          '<div><div class="mz-pn-tpl-title">📚 Pilih Template Jurnal &amp; Karya Ilmiah</div>' +
          '<div class="mz-pn-tpl-sub">' + DRAF_TEMPLATE_KATALOG.length + ' template siap pakai lintas bidang. Memilih template hanya mengubah struktur judul bagian (isi tulisan aman).</div></div>' +
          `<button type="button" class="mz-pn-tpl-close" onclick="document.getElementById('mzPnTplModal')?.remove()">✕</button>` +
        '</div>' +
        '<div class="mz-pn-tpl-filter">' +
          '<input type="search" id="mzPnTplSearch" placeholder="Cari kampus / jurnal (mis. UIN, IAIN, UI, UGM, UNWAHAS, Fikih, Tafsir, Skripsi)..." autocomplete="off">' +
          '<select id="mzPnTplCat">' + cats.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c === "SEMUA" ? "Semua Kategori (" + DRAF_TEMPLATE_KATALOG.length + ")" : c) + '</option>'; }).join("") + '</select>' +
        '</div>' +
        '<div id="mzPnTplGrid" class="mz-pn-tpl-grid"></div>' +
      '</div>';
    modal.addEventListener("click", function (ev) { if (ev.target === modal) modal.remove(); });
    document.body.appendChild(modal);

    const renderList = function () {
      const q = (document.getElementById("mzPnTplSearch")?.value || "").toLowerCase().trim();
      const cat = document.getElementById("mzPnTplCat")?.value || "SEMUA";
      const grid = document.getElementById("mzPnTplGrid");
      if (!grid) return;
      const items = DRAF_TEMPLATE_KATALOG.filter(function (t) {
        if (cat !== "SEMUA" && t.kat !== cat) return false;
        if (q && (t.nama + " " + t.kat + " " + t.desk).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      if (!items.length) {
        grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:24px;opacity:.75;">Template tidak ditemukan untuk kata kunci tersebut.</div>';
        return;
      }
      grid.innerHTML = items.map(function (t) {
        const active = t.id === curTpl ? " is-active" : "";
        return `<button type="button" class="mz-pn-tpl-item${active}" onclick="mzPnPilihTemplate('${esc(t.id)}')">` +
          '<span class="mz-pn-tpl-badge">' + esc(t.kat) + '</span>' +
          '<strong>' + esc(t.nama) + '</strong>' +
          '<small>' + esc(t.desk) + '</small>' +
        '</button>';
      }).join("");
    };

    document.getElementById("mzPnTplSearch")?.addEventListener("input", renderList);
    document.getElementById("mzPnTplCat")?.addEventListener("change", renderList);
    renderList();
  };

  window.mzPnPilihTemplate = function (tplId) {
    const found = DRAF_TEMPLATE_KATALOG.find(function (t) { return t.id === tplId; });
    if (!found) return;
    const sel = document.getElementById("mzPnDrafTpl");
    if (sel) {
      if (sel.tagName === "SELECT" && sel.options) {
        let opt = Array.from(sel.options).find(function (o) { return o.value === tplId; });
        if (!opt) {
          opt = document.createElement("option");
          opt.value = found.id;
          opt.textContent = found.nama;
          sel.appendChild(opt);
        }
      }
      sel.value = tplId;
    }
    window.mzPnApplyDrafLabels();
    window.mzPnSaveDraf();
    drafPushHistory(true);
    const lbl = document.getElementById("mzPnTplActiveName");
    if (lbl) lbl.textContent = found.nama;
    const qs = document.getElementById("mzPnTplQuickSearch");
    if (qs) qs.value = "";
    const bx = document.getElementById("mzPnTplInlineResults");
    if (bx) { bx.style.display = "none"; bx.innerHTML = ""; }
    document.getElementById("mzPnTplModal")?.remove();
    const st = document.getElementById("mzPnDrafStatus");
    if (st) st.textContent = "✓ Template diterapkan: " + found.nama;
    if (typeof toast === "function") toast("Template aktif: " + found.nama);
  };

  window.mzPnSyncPendekatanOptions = function (keepVal) {
    const jSel = document.getElementById("mzPnDrafJenis");
    const pSel = document.getElementById("mzPnDrafPendekatan");
    if (!jSel || !pSel) return;
    const spec = DRAF_JENIS_PENELITIAN[jSel.value] || DRAF_JENIS_PENELITIAN.otomatis;
    const prev = keepVal || pSel.value || "";
    pSel.innerHTML = spec.pendekatan.map(function (pair) {
      return '<option value="' + esc(pair[0]) + '">' + esc(pair[1]) + '</option>';
    }).join("");
    if (prev && spec.pendekatan.some(function (pair) { return pair[0] === prev; })) {
      pSel.value = prev;
    }
  };

  window.mzPnGantiJenisPenelitian = function () {
    window.mzPnSyncPendekatanOptions("");
    window.mzPnApplyDrafLabels();
    window.mzPnSaveDraf();
    drafPushHistory(true);
  };

  window.mzPnFilterInlineTemplate = function (q) {
    const box = document.getElementById("mzPnTplInlineResults");
    if (!box) return;
    const query = String(q || "").toLowerCase().trim();
    if (!query) { box.style.display = "none"; box.innerHTML = ""; return; }
    const hits = DRAF_TEMPLATE_KATALOG.filter(function (t) {
      return (t.nama + " " + t.kat).toLowerCase().indexOf(query) !== -1;
    }).slice(0, 8);
    if (!hits.length) {
      box.innerHTML = '<div class="mz-pn-tpl-dd-empty">Template tidak ditemukan.</div>';
      box.style.display = "block";
      return;
    }
    box.innerHTML = hits.map(function (t) {
      return `<div role="option" tabindex="0" class="mz-pn-tpl-dd-item" onclick="mzPnPilihTemplate('${esc(t.id)}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();mzPnPilihTemplate('${esc(t.id)}');}"><strong>${esc(t.nama)}</strong><small>${esc(t.kat)}</small></div>`;
    }).join("");
    box.style.display = "block";
  };

  function renderDrafPanel(bodyEl) {
    const d = loadJson(KUNCI_DRAF, {
      judul: "", penulis: "", template: "imrad", jenis: "otomatis", pendekatan: "umum",
      s1: "", s2: "", s3: "", s4: "", s5: "", s6: ""
    });
    const foundTpl = DRAF_TEMPLATE_KATALOG.find(function (t) { return t.id === d.template; }) || DRAF_TEMPLATE_KATALOG[0];
    const jenisVal = DRAF_JENIS_PENELITIAN[d.jenis] ? d.jenis : "otomatis";
    const jenisOpts = Object.keys(DRAF_JENIS_PENELITIAN).map(function (k) {
      return '<option value="' + esc(k) + '"' + (k === jenisVal ? " selected" : "") + '>' + esc(DRAF_JENIS_PENELITIAN[k].nama) + '</option>';
    }).join("");

    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card mz-pn-draf-shell">
        <input type="hidden" id="mzPnDrafTpl" value="${esc(foundTpl.id)}">

        <!-- Baris 1: Pencarian Template Kampus + Jenis Penelitian + Pendekatan -->
        <div class="mz-pn-draf-setup">
          <div class="mz-pn-draf-field mz-pn-draf-searchwrap">
            <label for="mzPnTplQuickSearch">Template Jurnal (${DRAF_TEMPLATE_KATALOG.length} Nasional)</label>
            <div class="mz-pn-draf-searchrow">
              <input type="search" id="mzPnTplQuickSearch" placeholder="Ketik kampus / bidang (UIN, UI, Fikih...)" autocomplete="off" oninput="mzPnFilterInlineTemplate(this.value)">
              <button type="button" class="mz-pn-act-btn is-primary" onclick="mzPnBukaPemilihTemplate()" title="Buka katalog lengkap ${DRAF_TEMPLATE_KATALOG.length} template jurnal nasional">Katalog</button>
            </div>
            <div id="mzPnTplInlineResults" class="mz-pn-tpl-dd" style="display:none;"></div>
            <div class="mz-pn-draf-active-chip">Aktif: <strong id="mzPnTplActiveName">${esc(foundTpl.nama)}</strong></div>
          </div>

          <div class="mz-pn-draf-field">
            <label for="mzPnDrafJenis">Jenis Penelitian</label>
            <select id="mzPnDrafJenis" onchange="mzPnGantiJenisPenelitian()" title="Ubah struktur label &amp; panduan Bab 1–6 sesuai jenis penelitian">${jenisOpts}</select>
          </div>

          <div class="mz-pn-draf-field">
            <label for="mzPnDrafPendekatan">Pendekatan</label>
            <select id="mzPnDrafPendekatan" onchange="mzPnApplyDrafLabels();mzPnSaveDraf();drafPushHistory(true);" title="Pilih pendekatan metodologis"></select>
          </div>
        </div>

        <!-- Baris 2: Toolbar Aksi Datar, Seragam & Elegan -->
        <div class="mz-pn-draf-bar">
          <div class="mz-pn-bar-group mz-pn-mode-group" role="tablist" aria-label="Mode tampilan draf">
            <button type="button" id="mzPnModeEdit" class="mz-pn-act-btn" onclick="mzPnSetDrafViewMode('edit')" title="Fokus mengetik naskah">Edit</button>
            <button type="button" id="mzPnModeSplit" class="mz-pn-act-btn is-primary" onclick="mzPnSetDrafViewMode('split')" title="Tulis sambil lihat pratinjau artikel secara langsung">Split</button>
            <button type="button" id="mzPnModeRead" class="mz-pn-act-btn" onclick="mzPnSetDrafViewMode('read')" title="Pratinjau penuh menyerupai artikel jurnal siap cetak">Baca</button>
          </div>
          <div class="mz-pn-bar-group">
            <button type="button" id="mzPnBtnUndo" class="mz-pn-act-btn" onclick="mzPnDrafUndo()" title="Batalkan perubahan terakhir (Ctrl+Z)">↶ Undo</button>
            <button type="button" id="mzPnBtnRedo" class="mz-pn-act-btn" onclick="mzPnDrafRedo()" title="Ulangi perubahan yang dibatalkan (Ctrl+Y)">↷ Redo</button>
          </div>
          <div class="mz-pn-bar-group">
            <button type="button" class="mz-pn-act-btn" onclick="mzPnTarikPustakaKeDraf()" title="Tarik otomatis daftar pustaka dari koleksi artikel ke Bagian 6">↺ Pustaka</button>
            <button type="button" class="mz-pn-act-btn" onclick="mzPnTambahFootnoteDraf()" title="Sisipkan penomoran catatan kaki (footnote) otomatis">⁺¹ Footnote</button>
            <button type="button" class="mz-pn-act-btn" onclick="mzPnPolesBahasaDraf()" title="Rapikan ejaan dan gaya bahasa akademik dengan AI">✦ Poles AI</button>
          </div>
          <div class="mz-pn-bar-group">
            <button type="button" class="mz-pn-act-btn" onclick="mzPnCekKesamaanDraf()" title="Cek potensi kemiripan/plagiarisme dengan artikel di pustaka">Cek Mirip</button>
            <button type="button" class="mz-pn-act-btn" onclick="mzPnCekSiapJurnal()" title="Periksa kelengkapan struktur sebelum kirim ke jurnal">Cek Jurnal</button>
            <button type="button" class="mz-pn-act-btn" onclick="mzPnCekSikapSitasiAI()" title="Analisis sikap sitasi (mendukung / mengkritisi)">Sikap Sitasi</button>
            <button type="button" class="mz-pn-act-btn" onclick="mzPnSimpanSnapshot()" title="Simpan versi cadangan draf saat ini">Snapshot</button>
          </div>
          <div class="mz-pn-bar-group">
            <button type="button" class="mz-pn-act-btn is-primary" onclick="mzPnEksporDraf('pdf')" title="Cetak atau simpan sebagai PDF">PDF</button>
            <button type="button" class="mz-pn-act-btn is-primary" onclick="mzPnEksporDraf('word')" title="Unduh sebagai dokumen Word (.doc)">Word</button>
            <button type="button" class="mz-pn-act-btn" onclick="mzPnEksporSkripsiWord()" title="Ekspor Word format margin skripsi 4-3-3-3 cm">Skripsi</button>
            <button type="button" class="mz-pn-act-btn" onclick="mzPnBukaSlideSidang()" title="Buat kerangka slide presentasi sidang">Slide</button>
            <button type="button" class="mz-pn-act-btn" onclick="mzPnEksporLatex()" title="Ekspor kode sumber LaTeX (.tex)">LaTeX</button>
            <button type="button" class="mz-pn-act-btn is-danger" onclick="mzPnResetDraf()" title="Kosongkan seluruh isi draf">Reset</button>
          </div>
        </div>

        <!-- Toolbar Format & Sisip Draf Karya (Font rapi, input manual, seleksi aman) -->
        <div class="mz-pn-draf-ribbon">
          <div class="mz-pn-ribbon-body">
            <select id="mzPnFmtFont" class="mz-pn-fmt-select" title="Terapkan font ke teks yang diblok" onmousedown="event.stopPropagation()" onchange="mzPnUpdateDrafFmt('font')">
              <option value='"Times New Roman", "Amiri", Georgia, serif'>Times New Roman</option>
              <option value='Georgia, "Amiri", serif'>Georgia</option>
              <option value='"Garamond", "Amiri", serif'>Garamond</option>
              <option value='"Amiri", "Traditional Arabic", serif'>Amiri (Arab)</option>
              <option value='Arial, "Plus Jakarta Sans", sans-serif'>Arial</option>
              <option value='Calibri, "Plus Jakarta Sans", sans-serif'>Calibri</option>
              <option value='"Plus Jakarta Sans", system-ui, sans-serif'>Plus Jakarta Sans</option>
            </select>
            <label class="mz-pn-fmt-num" title="Ketik ukuran font (pt) lalu tekan Enter">
              <span>pt</span>
              <input id="mzPnFmtSize" type="number" min="6" max="48" step="0.5" value="12" list="mzPnSizeList" onchange="mzPnUpdateDrafFmt('size')" onkeydown="if(event.key==='Enter'){event.preventDefault();mzPnUpdateDrafFmt('size');}">
            </label>
            <datalist id="mzPnSizeList"><option value="10"><option value="11"><option value="12"><option value="13"><option value="14"><option value="16"></datalist>

            <label class="mz-pn-fmt-num" title="Ketik spasi baris (mis. 1, 1.15, 1.5, 2) lalu tekan Enter">
              <span>Spasi</span>
              <input id="mzPnFmtSpace" type="number" min="1" max="4" step="0.05" value="1.5" list="mzPnSpaceList" onchange="mzPnUpdateDrafFmt('space')" onkeydown="if(event.key==='Enter'){event.preventDefault();mzPnUpdateDrafFmt('space');}">
            </label>
            <datalist id="mzPnSpaceList"><option value="1"><option value="1.15"><option value="1.5"><option value="2"></datalist>

            <label class="mz-pn-fmt-num" title="Ketik indentasi awal paragraf (cm) lalu tekan Enter">
              <span>Indent</span>
              <input id="mzPnFmtIndent" type="number" min="0" max="5" step="0.25" value="0" list="mzPnIndentList" onchange="mzPnUpdateDrafFmt('indent')" onkeydown="if(event.key==='Enter'){event.preventDefault();mzPnUpdateDrafFmt('indent');}">
            </label>
            <datalist id="mzPnIndentList"><option value="0"><option value="0.5"><option value="1"><option value="1.25"><option value="1.5"></datalist>

            <button type="button" class="mz-pn-act-btn mz-pn-sq-btn" onmousedown="event.preventDefault()" title="Rata Kiri" onclick="mzPnSetDrafAlign('left')">≡L</button>
            <button type="button" class="mz-pn-act-btn mz-pn-sq-btn" onmousedown="event.preventDefault()" title="Rata Tengah" onclick="mzPnSetDrafAlign('center')">≡C</button>
            <button type="button" class="mz-pn-act-btn mz-pn-sq-btn" onmousedown="event.preventDefault()" title="Rata Kanan" onclick="mzPnSetDrafAlign('right')">≡R</button>
            <button type="button" class="mz-pn-act-btn mz-pn-sq-btn" onmousedown="event.preventDefault()" title="Rata Kiri-Kanan (Justify)" onclick="mzPnSetDrafAlign('justify')">≡J</button>
            <button type="button" id="mzPnFmtRtlBtn" class="mz-pn-act-btn mz-pn-sq-btn" onmousedown="event.preventDefault()" title="Ubah arah teks LTR / RTL (untuk Arab)" onclick="mzPnToggleDrafRtl()">RTL</button>
            <button type="button" class="mz-pn-act-btn mz-pn-sq-btn" onmousedown="event.preventDefault()" title="Tebalkan teks terpilih (**teks**)" onclick="mzPnRichCmd('bold')"><b>B</b></button>
            <button type="button" class="mz-pn-act-btn mz-pn-sq-btn" onmousedown="event.preventDefault()" title="Miringkan teks terpilih (*teks*)" onclick="mzPnRichCmd('italic')"><i>I</i></button>
            <button type="button" class="mz-pn-act-btn mz-pn-sq-btn" onmousedown="event.preventDefault()" title="Garis bawah teks terpilih" onclick="mzPnRichCmd('underline')"><u>U</u></button>
            <button type="button" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Sisipkan Kutipan Blok" onclick="mzPnRichInsert('quote')">❝ Kutipan</button>
            <button type="button" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Sisipkan Daftar Poin (Bullet)" onclick="mzPnRichInsert('ul')">• Bullet</button>
            <button type="button" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Sisipkan Daftar Bernomor (Numbering)" onclick="mzPnRichInsert('ol')">1. Nomor</button>
            <button type="button" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Sisipkan Tabel Sederhana" onclick="mzPnRichInsert('table')">⊞ Tabel</button>
            <button type="button" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Sisipkan Subjudul Baru" onclick="mzPnRichInsert('h3')">¶ Subjudul</button>
            <button type="button" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Sisipkan Garis Pemisah" onclick="mzPnRichInsert('hr')">― Garis</button>
          </div>
        </div>

        <div id="mzPnDrafWorkspace" class="mz-pn-draf-workspace mode-split">
        <div class="mz-pn-edit-form mz-pn-draf-editor-pane">
          <div id="mzPnDrafGuideCard" class="mz-pn-draf-guide"></div>
          <div style="display:grid;grid-template-columns:2fr 1fr;gap:8px;">
            <label>Judul Karya Ilmiah<input id="mzPnDrafJudul" value="${esc(d.judul)}" placeholder="Judul makalah / artikel / skripsi..." oninput="mzPnSaveDraf()"></label>
            <label>Penulis / Penyusun<input id="mzPnDrafPenulis" value="${esc(d.penulis)}" placeholder="Nama penyusun..." oninput="mzPnSaveDraf()"></label>
          </div>
          <div class="mz-pn-rich-field"><div class="mz-pn-rich-lbl" id="mzPnLblS1" contenteditable="true" title="Klik untuk mengubah judul bagian ini" oninput="mzPnSaveDraf()">1. Pendahuluan</div><div id="mzPnDrafS1" class="mz-pn-rich-ed" contenteditable="true" data-ph="Tulis latar belakang, rumusan masalah &amp; tujuan..." oninput="mzPnSaveDraf()"></div></div>
          <div class="mz-pn-rich-field"><div class="mz-pn-rich-lbl" id="mzPnLblS2" contenteditable="true" title="Klik untuk mengubah judul bagian ini" oninput="mzPnSaveDraf()">2. Tinjauan Pustaka</div><div id="mzPnDrafS2" class="mz-pn-rich-ed" contenteditable="true" data-ph="Tulis kajian teori &amp; penelitian terdahulu..." oninput="mzPnSaveDraf()"></div></div>
          <div class="mz-pn-rich-field"><div class="mz-pn-rich-lbl" id="mzPnLblS3" contenteditable="true" title="Klik untuk mengubah judul bagian ini" oninput="mzPnSaveDraf()">3. Metodologi Penelitian</div><div id="mzPnDrafS3" class="mz-pn-rich-ed" contenteditable="true" data-ph="Jelaskan pendekatan, subjek &amp; teknik analisis..." oninput="mzPnSaveDraf()"></div></div>
          <div class="mz-pn-rich-field"><div class="mz-pn-rich-lbl" id="mzPnLblS4" contenteditable="true" title="Klik untuk mengubah judul bagian ini" oninput="mzPnSaveDraf()">4. Hasil &amp; Pembahasan</div><div id="mzPnDrafS4" class="mz-pn-rich-ed" contenteditable="true" data-ph="Paparkan temuan &amp; analisis mendalam..." oninput="mzPnSaveDraf()"></div></div>
          <div class="mz-pn-rich-field"><div class="mz-pn-rich-lbl" id="mzPnLblS5" contenteditable="true" title="Klik untuk mengubah judul bagian ini" oninput="mzPnSaveDraf()">5. Kesimpulan &amp; Saran</div><div id="mzPnDrafS5" class="mz-pn-rich-ed" contenteditable="true" data-ph="Rangkum kesimpulan utama &amp; saran lanjutan..." oninput="mzPnSaveDraf()"></div></div>
          <div class="mz-pn-rich-field"><div class="mz-pn-rich-lbl" id="mzPnLblS6" contenteditable="true" title="Klik untuk mengubah judul bagian ini" oninput="mzPnSaveDraf()">6. Daftar Pustaka</div><div id="mzPnDrafS6" class="mz-pn-rich-ed" contenteditable="true" data-ph="Daftar rujukan (bisa tarik otomatis dari tombol Pustaka)..." oninput="mzPnSaveDraf()"></div></div>
        </div>
        <article id="mzPnDrafPreviewPane" class="mz-pn-draf-paper" aria-label="Pratinjau Artikel"></article>
        </div>
        <div id="mzPnDrafStatus" style="margin-top:8px;font-size:11.5px;color:var(--pk-accent);font-weight:700;">✓ Tersimpan otomatis · Gunakan Ctrl+Z / Ctrl+Y untuk Undo/Redo.</div>
        <div id="mzPnDrafSnaps" style="margin-top:8px;"></div>
        <div id="mzPnDrafAuditOut" style="margin-top:10px;display:none;"></div>
      </div>
    `;
    [1,2,3,4,5,6].forEach(function (n) { writeDrafField("mzPnDrafS" + n, d["s" + n] || ""); });
    window.mzPnSyncPendekatanOptions(d.pendekatan || "");
    DRAF_UNDO_STACK.length = 0;
    DRAF_REDO_STACK.length = 0;
    _drafLastSnap = "";
    drafPushHistory(true);
    if (typeof window.mzPnApplyDrafLabels === "function") window.mzPnApplyDrafLabels();
    if (typeof window.mzPnRenderDrafPreview === "function") window.mzPnRenderDrafPreview();
    if (typeof window.mzPnSetDrafViewMode === "function") {
      let savedMode = "split";
      try { savedMode = localStorage.getItem("mz_draf_view_mode") || "split"; } catch (e) {}
      if (window.innerWidth < 860 && savedMode === "split") savedMode = "edit";
      window.mzPnSetDrafViewMode(savedMode);
    }
    if (typeof window.mzPnRenderSnaps === "function") window.mzPnRenderSnaps();
  }

  let _drafLastTaId = "mzPnDrafS1";
  let _drafLastRange = null;

  function syncDrafFmtBtnStates() {
    try {
      const b = document.querySelector("button[onclick*=\"mzPnRichCmd('bold')\"]");
      const i = document.querySelector("button[onclick*=\"mzPnRichCmd('italic')\"]");
      const u = document.querySelector("button[onclick*=\"mzPnRichCmd('underline')\"]");
      if (b) { const on = document.queryCommandState("bold"); b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", on ? "true" : "false"); }
      if (i) { const on = document.queryCommandState("italic"); i.classList.toggle("is-active", on); i.setAttribute("aria-pressed", on ? "true" : "false"); }
      if (u) { const on = document.queryCommandState("underline"); u.classList.toggle("is-active", on); u.setAttribute("aria-pressed", on ? "true" : "false"); }
    } catch (e) {}
    try {
      const sel = window.getSelection ? window.getSelection() : null;
      const node = (sel && sel.rangeCount) ? sel.getRangeAt(0).commonAncestorContainer : null;
      const el = node ? (node.nodeType === 1 ? node : node.parentElement) : null;
      const blk = el && el.closest ? el.closest("div.mz-rich-blk, blockquote, p") : null;
      const ta = blk ? String(blk.style.textAlign || "").toLowerCase() : "";
      const isRtl = !!(blk && blk.getAttribute("dir") === "rtl");
      [["left","≡L"],["center","≡C"],["right","≡R"],["justify","≡J"]].forEach(function (pair) {
        const btn = document.querySelector("button[onclick*=\"mzPnSetDrafAlign('" + pair[0] + "')\"]");
        if (btn) { const on = ta === pair[0]; btn.classList.toggle("is-active", on); btn.setAttribute("aria-pressed", on ? "true" : "false"); }
      });
      const rtlBtn = document.getElementById("mzPnFmtRtlBtn");
      if (rtlBtn) { rtlBtn.classList.toggle("is-active", isRtl); rtlBtn.setAttribute("aria-pressed", isRtl ? "true" : "false"); }
    } catch (e) {}
  }

  function saveDrafRange() {
    const sel = window.getSelection ? window.getSelection() : null;
    if (!sel || !sel.rangeCount) return;
    const rng = sel.getRangeAt(0);
    const node = rng.commonAncestorContainer;
    const el = node.nodeType === 1 ? node : node.parentElement;
    const ed = el && el.closest ? el.closest(".mz-pn-rich-ed, .mz-pn-rich-lbl") : null;
    if (ed) {
      _drafLastTaId = ed.id;
      _drafLastRange = rng.cloneRange();
      syncDrafFmtBtnStates();
    }
  }
  ["mouseup", "keyup", "focusin", "touchend"].forEach(function (evName) {
    document.addEventListener(evName, saveDrafRange);
  });

  function restoreDrafRange(requireText) {
    const sel = window.getSelection ? window.getSelection() : null;
    if (!sel) return null;
    if (_drafLastRange) {
      sel.removeAllRanges();
      sel.addRange(_drafLastRange.cloneRange());
    } else {
      const ed = document.getElementById(_drafLastTaId) || document.getElementById("mzPnDrafS1");
      if (!ed) return null;
      ed.focus();
      const r = document.createRange();
      r.selectNodeContents(ed);
      r.collapse(false);
      sel.removeAllRanges();
      sel.addRange(r);
    }
    if (requireText && sel.isCollapsed) {
      if (typeof toast === "function") toast("Blok teks terlebih dahulu di kolom Edit untuk memformat bagian tersebut.");
      return null;
    }
    return sel;
  }

  function applyInlineStyleToSelection(prop, val) {
    const sel = restoreDrafRange(true);
    if (!sel || !sel.rangeCount) return;
    const rng = sel.getRangeAt(0);
    const span = document.createElement("span");
    span.style[prop] = val;
    try {
      rng.surroundContents(span);
    } catch (e) {
      const frag = rng.extractContents();
      span.appendChild(frag);
      rng.insertNode(span);
    }
    const edHost = span.closest ? span.closest(".mz-pn-rich-ed, .mz-pn-rich-lbl") : null;
    if (edHost && typeof edHost.focus === "function") { try { edHost.focus({ preventScroll: true }); } catch (e) {} }
    sel.removeAllRanges();
    const nextR = document.createRange();
    nextR.selectNodeContents(span);
    sel.addRange(nextR);
    _drafLastRange = nextR.cloneRange();
    if (typeof syncDrafFmtBtnStates === "function") syncDrafFmtBtnStates();
    window.mzPnSaveDraf();
  }

  function applyBlockStyleToSelection(fn) {
    const sel = restoreDrafRange(true);
    if (!sel || !sel.rangeCount) return;
    const rng = sel.getRangeAt(0);
    const node = rng.commonAncestorContainer;
    const el = node.nodeType === 1 ? node : node.parentElement;
    const existing = el && el.closest ? el.closest("div.mz-rich-blk, blockquote, p") : null;
    const ed = el && el.closest ? el.closest(".mz-pn-rich-ed, .mz-pn-rich-lbl") : null;
    if (existing && ed && ed.contains(existing) && existing !== ed) {
      fn(existing);
    } else {
      const wrap = document.createElement("div");
      wrap.className = "mz-rich-blk";
      fn(wrap);
      const frag = rng.extractContents();
      wrap.appendChild(frag);
      rng.insertNode(wrap);
      const nextR = document.createRange();
      nextR.selectNodeContents(wrap);
      sel.removeAllRanges();
      sel.addRange(nextR);
      _drafLastRange = nextR.cloneRange();
    }
    window.mzPnSaveDraf();
  }

  window.mzPnRichCmd = function (cmd) {
    if (!restoreDrafRange(true)) return;
    try { document.execCommand(cmd, false, null); } catch (e) {}
    saveDrafRange();
    syncDrafFmtBtnStates();
    window.mzPnSaveDraf();
  };

  window.mzPnRichInsert = function (kind) {
    const sel = restoreDrafRange(false);
    if (!sel) return;
    if (kind === "ul") { try { document.execCommand("insertUnorderedList", false, null); } catch (e) {} }
    else if (kind === "ol") { try { document.execCommand("insertOrderedList", false, null); } catch (e) {} }
    else if (kind === "hr") { try { document.execCommand("insertHorizontalRule", false, null); } catch (e) {} }
    else if (kind === "quote") {
      try { document.execCommand("insertHTML", false, "<blockquote>Kutipan penting dari sumber...</blockquote>"); } catch (e) {}
    } else if (kind === "h3") {
      try { document.execCommand("insertHTML", false, "<h3>Subjudul Baru</h3>"); } catch (e) {}
    } else if (kind === "table") {
      try { document.execCommand("insertHTML", false, '<table class="mz-pn-paper-tbl"><thead><tr><th>Kolom 1</th><th>Kolom 2</th><th>Kolom 3</th></tr></thead><tbody><tr><td>Isi A</td><td>Isi B</td><td>Isi C</td></tr></tbody></table><p></p>'); } catch (e) {}
    }
    saveDrafRange();
    window.mzPnSaveDraf();
  };

  window.mzPnApplyDrafFmt = function () {};

  window.mzPnUpdateDrafFmt = function (kind) {
    if (kind === "font") {
      const val = document.getElementById("mzPnFmtFont")?.value || "";
      if (!val) return;
      applyInlineStyleToSelection("fontFamily", val);
    } else if (kind === "size") {
      const raw = parseFloat(document.getElementById("mzPnFmtSize")?.value);
      if (isNaN(raw)) return;
      applyInlineStyleToSelection("fontSize", Math.min(48, Math.max(6, raw)) + "pt");
    } else if (kind === "space") {
      const raw = parseFloat(document.getElementById("mzPnFmtSpace")?.value);
      if (isNaN(raw)) return;
      applyBlockStyleToSelection(function (b) { b.style.lineHeight = String(Math.min(4, Math.max(1, raw))); });
    } else if (kind === "indent") {
      const raw = parseFloat(document.getElementById("mzPnFmtIndent")?.value);
      if (isNaN(raw)) return;
      applyBlockStyleToSelection(function (b) { b.style.textIndent = Math.min(5, Math.max(0, raw)) + "cm"; });
    }
  };

  window.mzPnSetDrafAlign = function (al) {
    if (["left", "center", "right", "justify"].indexOf(al) === -1) return;
    applyBlockStyleToSelection(function (b) { b.style.textAlign = al; });
  };

  window.mzPnToggleDrafRtl = function () {
    applyBlockStyleToSelection(function (b) {
      const isRtl = b.getAttribute("dir") === "rtl";
      b.setAttribute("dir", isRtl ? "ltr" : "rtl");
      b.style.textAlign = isRtl ? "left" : "right";
    });
  };

  window.mzPnSetDrafViewMode = function (mode) {
    const m = (mode === "edit" || mode === "read" || mode === "split") ? mode : "split";
    const ws = document.getElementById("mzPnDrafWorkspace");
    if (ws) ws.className = "mz-pn-draf-workspace mode-" + m;
    ["Edit", "Split", "Read"].forEach(function (lbl) {
      const btn = document.getElementById("mzPnMode" + lbl);
      if (btn) btn.classList.toggle("is-primary", lbl.toLowerCase() === m);
    });
    try { localStorage.setItem("mz_draf_view_mode", m); } catch (e) {}
    if (m !== "edit" && typeof window.mzPnRenderDrafPreview === "function") {
      window.mzPnRenderDrafPreview();
    }
  };

  function mzPnGetAturanTemplate(tplObj, jenisKey) {
    const kat = String((tplObj && tplObj.kat) || "");
    if (/Skripsi|Akademik/i.test(kat) && /skripsi|tesis|disertasi/i.test(String((tplObj && tplObj.nama) || ""))) {
      return {
        font: "Times New Roman 12 pt (Arab: Traditional Arabic 14–16 pt)",
        spasi: "1,5 spasi · Margin Kiri 4 cm, Atas 4 cm, Kanan 3 cm, Bawah 3 cm",
        abstrak: "200–250 kata, 1 paragraf, spasi 1,0, 3–5 kata kunci",
        sitasi: "APA 7th / Chicago / Footnote Turabian (sesuai pedoman kampus)",
        panjang: "Skripsi: 60–100 hlm · Tesis: 80–150 hlm",
        catatan: "Judul maks. 14–18 kata; setiap tabel & gambar diberi nomor urut dan sumber."
      };
    }
    if (/PTKIN|Keislaman|Tafsir/i.test(kat) || jenisKey === "pustaka_turats") {
      return {
        font: "Times New Roman / Garamond 11–12 pt (Arab: Traditional Arabic / Amiri 14 pt)",
        spasi: "1,15–1,5 spasi · Margin A4: 2,5–3 cm",
        abstrak: "150–250 kata (Indonesia & Inggris), spasi 1,0, 3–5 kata kunci",
        sitasi: "Footnote Turabian / Chicago (catatan kaki) + Daftar Pustaka alfabetis",
        panjang: "4.000–7.000 kata (±12–20 halaman A4)",
        catatan: "Sertakan transliterasi Arab-Latin baku (SKB 2 Menteri) dan rujukan kitab primer (juz/hlm)."
      };
    }
    if (/Hukum|Ekonomi/i.test(kat) || jenisKey === "hukum") {
      return {
        font: "Times New Roman / Cambria 11–12 pt",
        spasi: "1,15 spasi · Kertas A4 · Margin 2,5–3 cm",
        abstrak: "150–250 kata (latar belakang, metode, hasil utama), 3–5 kata kunci",
        sitasi: "APA 7th / Footnote Hukum (cantumkan pasal, ayat & nomor UU/putusan)",
        panjang: "3.500–6.000 kata (±10–18 halaman)",
        catatan: "Pastikan dasar hukum terbaru masih berlaku; tabel/grafik ekonomi disertai sumber tahun."
      };
    }
    return {
      font: "Times New Roman 11–12 pt / Calibri 11 pt (judul 14 pt bold)",
      spasi: "1,15–1,5 spasi · Kertas A4 · Margin 2,5–3 cm",
      abstrak: "150–250 kata, 1 paragraf padat, spasi 1,0, 3–5 kata kunci",
      sitasi: "APA 7th Edition / IEEE / Mendeley & Zotero (konsisten)",
      panjang: "3.500–6.000 kata (±8–15 halaman OJS)",
      catatan: "Umum untuk jurnal SINTA/OJS nasional. Cek Author Guidelines resmi kampus tujuan sebelum submit."
    };
  }

  window.mzPnRenderDrafGuide = function () {
    const el = document.getElementById("mzPnDrafGuideCard");
    if (!el) return;
    const tplId = document.getElementById("mzPnDrafTpl")?.value || "imrad";
    const jenisKey = document.getElementById("mzPnDrafJenis")?.value || "otomatis";
    const tplObj = DRAF_TEMPLATE_KATALOG.find(function (t) { return t.id === tplId; }) || DRAF_TEMPLATE_KATALOG[0];
    const r = mzPnGetAturanTemplate(tplObj, jenisKey);
    el.innerHTML =
      '<div class="mz-pn-guide-title">📋 Aturan Umum Penulisan — ' + esc(tplObj.nama) + '</div>' +
      '<div class="mz-pn-guide-grid">' +
        '<div><span>Font &amp; Ukuran</span><strong>' + esc(r.font) + '</strong></div>' +
        '<div><span>Spasi &amp; Margin</span><strong>' + esc(r.spasi) + '</strong></div>' +
        '<div><span>Abstrak</span><strong>' + esc(r.abstrak) + '</strong></div>' +
        '<div><span>Gaya Sitasi</span><strong>' + esc(r.sitasi) + '</strong></div>' +
        '<div><span>Target Panjang</span><strong>' + esc(r.panjang) + '</strong></div>' +
        '<div><span>Catatan</span><strong>' + esc(r.catatan) + '</strong></div>' +
      '</div>';
  };

  window.mzPnRenderDrafPreview = function () {
    const pane = document.getElementById("mzPnDrafPreviewPane");
    if (!pane) return;
    const d = drafCaptureObj();
    const tplName = document.getElementById("mzPnTplActiveName")?.textContent || "Artikel Jurnal Nasional";
    const jSel = document.getElementById("mzPnDrafJenis");
    const jText = (jSel && jSel.selectedIndex >= 0 && jSel.value !== "otomatis") ? jSel.options[jSel.selectedIndex].text : "";
    const pSel = document.getElementById("mzPnDrafPendekatan");
    const pText = (pSel && pSel.selectedIndex >= 0 && jText) ? pSel.options[pSel.selectedIndex].text : "";

    const fmtInline = function (raw) {
      let s = esc(raw);
      s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
      s = s.replace(/(^|[^\*])\*([^*\n]+)\*/g, "$1<em>$2</em>");
      s = s.replace(/&lt;u&gt;([\s\S]+?)&lt;\/u&gt;/gi, "<u>$1</u>");
      s = s.replace(/&lt;span style=&quot;((?:font-family|font-size):[^&<>]+?)&quot;&gt;/gi, function (_, st) {
        return '<span style="' + st.replace(/&#39;/g, "'") + '">';
      });
      s = s.replace(/&lt;\/span&gt;/gi, "</span>");
      s = s.replace(/&lt;div( dir=&quot;(?:rtl|ltr)&quot;)? style=&quot;((?:line-height|text-indent|text-align):[^&<>]+?)&quot;&gt;/gi, function (_, dAttr, st) {
        const dir = dAttr ? dAttr.replace(/&quot;/g, '"') : "";
        return '<div' + dir + ' style="' + st + '">';
      });
      s = s.replace(/&lt;\/div&gt;/gi, "</div>");
      return s;
    };
    const fmtParas = function (txt) {
      const clean = String(txt || "").trim();
      if (!clean) return '<p class="mz-pn-paper-empty"><em>Belum ada isi di bagian ini. Mulai menulis di panel Edit...</em></p>';
      if (/<[a-z][\s\S]*>/i.test(clean)) {
        return '<div class="mz-pn-paper-rich">' + clean + '</div>';
      }
      return clean.split(/\n\s*\n/).map(function (blk) {
        const lines = blk.split("\n");
        if (blk.trim() === "---") return '<hr class="mz-pn-paper-hr">';
        if (/^###\s+/.test(blk.trim()) && lines.length === 1) {
          return '<h3>' + fmtInline(blk.trim().replace(/^###\s+/, "")) + '</h3>';
        }
        if (lines.every(function (ln) { return /^>\s?/.test(ln.trim()); })) {
          return '<blockquote>' + lines.map(function (ln) { return fmtInline(ln.trim().replace(/^>\s?/, "")); }).join("<br>") + '</blockquote>';
        }
        if (lines.every(function (ln) { return /^[-•]\s+/.test(ln.trim()); })) {
          return '<ul>' + lines.map(function (ln) { return '<li>' + fmtInline(ln.trim().replace(/^[-•]\s+/, "")) + '</li>'; }).join("") + '</ul>';
        }
        if (lines.every(function (ln) { return /^\d+\.\s+/.test(ln.trim()); })) {
          return '<ol>' + lines.map(function (ln) { return '<li>' + fmtInline(ln.trim().replace(/^\d+\.\s+/, "")) + '</li>'; }).join("") + '</ol>';
        }
        if (lines.length >= 2 && /^\|/.test(lines[0].trim()) && /^\|[\s\-:|]+\|?$/.test(lines[1].trim())) {
          const splitRow = function (r) { return r.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(function (c) { return fmtInline(c.trim()); }); };
          const hdr = '<tr>' + splitRow(lines[0]).map(function (c) { return '<th>' + c + '</th>'; }).join("") + '</tr>';
          const body = lines.slice(2).map(function (r) {
            return '<tr>' + splitRow(r).map(function (c) { return '<td>' + c + '</td>'; }).join("") + '</tr>';
          }).join("");
          return '<table class="mz-pn-paper-tbl"><thead>' + hdr + '</thead><tbody>' + body + '</tbody></table>';
        }
        return '<p>' + fmtInline(blk).replace(/\n/g, "<br>") + '</p>';
      }).join("");
    };

    const sections = [1, 2, 3, 4, 5, 6].map(function (n) {
      const head = document.getElementById("mzPnLblS" + n)?.textContent || ("Bagian " + n);
      const val = d["s" + n] || "";
      const cls = n === 6 ? ' class="mz-pn-paper-refs"' : '';
      return '<section' + cls + '><h2>' + esc(head) + '</h2>' + fmtParas(val) + '</section>';
    }).join("");

    const wordCount = [d.s1, d.s2, d.s3, d.s4, d.s5].map(drafPlainText).join(" ").trim().split(/\s+/).filter(Boolean).length;
    const metaTags = [tplName, jText, pText, wordCount + " kata"].filter(Boolean).map(function (t) {
      return '<span>' + esc(t) + '</span>';
    }).join(" · ");

    pane.innerHTML =
      '<div class="mz-pn-paper-head">' +
        '<div class="mz-pn-paper-kicker">' + metaTags + '</div>' +
        '<h1>' + esc(d.judul || "Judul Karya Ilmiah Anda") + '</h1>' +
        '<div class="mz-pn-paper-author">' + esc(d.penulis || "Nama Penulis / Penyusun") + '</div>' +
      '</div>' +
      '<div class="mz-pn-paper-body">' + sections + '</div>';
  };

  window.mzPnApplyDrafLabels = function () {
    const tpl = document.getElementById("mzPnDrafTpl")?.value || "imrad";
    const jenisKey = document.getElementById("mzPnDrafJenis")?.value || "otomatis";
    const pSel = document.getElementById("mzPnDrafPendekatan");
    const pText = (pSel && pSel.options && pSel.selectedIndex >= 0) ? pSel.options[pSel.selectedIndex].text : "";
    const jenisSpec = DRAF_JENIS_PENELITIAN[jenisKey];
    const foundTpl = DRAF_TEMPLATE_KATALOG.find(function (t) { return t.id === tpl; }) || DRAF_TEMPLATE_KATALOG[0];

    const labels = (jenisSpec && jenisSpec.labels) ? jenisSpec.labels : ((foundTpl && foundTpl.labels) ? foundTpl.labels : []);
    const phs = (jenisSpec && jenisSpec.placeholders) ? jenisSpec.placeholders : null;

    labels.forEach(function (t, i) {
      const el = document.getElementById("mzPnLblS" + (i + 1));
      if (el) {
        const suffix = (i === 2 && jenisKey !== "otomatis" && pText) ? (" — [" + pText + "]") : "";
        el.textContent = t + suffix;
      }
      const ta = document.getElementById("mzPnDrafS" + (i + 1));
      if (ta && phs && phs[i]) ta.placeholder = phs[i];
      else if (ta) ta.placeholder = "";
    });
    if (typeof window.mzPnRenderDrafGuide === "function") window.mzPnRenderDrafGuide();
    if (typeof window.mzPnRenderDrafPreview === "function") window.mzPnRenderDrafPreview();
  };

  window.mzPnSaveDraf = function () {
    const d = drafCaptureObj();
    saveJson(KUNCI_DRAF, d);
    if (typeof window.mzPnRenderDrafPreview === "function") window.mzPnRenderDrafPreview();
    if (_drafUndoTimer) clearTimeout(_drafUndoTimer);
    _drafUndoTimer = setTimeout(function () { drafPushHistory(false); }, 450);
  };

  // Tutup dropdown pencarian template saat klik di luar
  document.addEventListener("click", function (ev) {
    const wrap = ev.target && ev.target.closest ? ev.target.closest(".mz-pn-draf-searchwrap") : null;
    if (!wrap) {
      const box = document.getElementById("mzPnTplInlineResults");
      if (box) box.style.display = "none";
    }
  });

  // Pintasan keyboard Ctrl+Z / Ctrl+Y untuk Undo/Redo Draf Karya
  document.addEventListener("keydown", function (ev) {
    const t = ev.target;
    if (!t || !/^mzPnDraf(Judul|Penulis|S[1-6])$/.test(t.id || "")) return;
    if ((ev.ctrlKey || ev.metaKey) && !ev.altKey) {
      const k = String(ev.key || "").toLowerCase();
      if (k === "z" && !ev.shiftKey) {
        ev.preventDefault();
        window.mzPnDrafUndo();
      } else if (k === "y" || (k === "z" && ev.shiftKey)) {
        ev.preventDefault();
        window.mzPnDrafRedo();
      }
    }
  });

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
    if (mode !== "online" && typeof window.mzPnHideNativePortal === "function") window.mzPnHideNativePortal();
    const grid = document.querySelector(".mz-exp-root .mz-exp-grid");
    const searchBar = document.getElementById("mzPnSearchBar");
    const wrap = document.getElementById("mzPnInlineToolWrap");
    const titleEl = document.getElementById("mzPnInlineToolTitle");
    const statusEl = document.getElementById("statusPenelitian");
    const bodyEl = document.getElementById("isiModulPenelitian");
    const bc = document.getElementById("mzPnBreadcrumb");
    if (!wrap || !bodyEl) return;

    if (grid) { grid.classList.add("mz-pn-grid-hidden"); grid.style.setProperty("display", "none", "important"); }
    if (searchBar) searchBar.style.display = "none";
    wrap.style.setProperty("display", "flex", "important"); wrap.scrollTop = 0;

    ["mzPnCmdKoleksi","mzPnCmdPusat","mzPnCmdLab","mzPnCmdRef","mzPnCmdPustaka","mzPnCmdDraf","mzPnCmdMatriks","mzPnCmdOnline","mzPnCmdBackup","mzPnCmdMulti","mzPnCmdPeta","mzPnCmdPublik","mzPnCmdStudio","mzPnCmdStatistik","mzPnCmdAngket"].forEach(function (id) {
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
      if (titleEl) titleEl.textContent = "SUPER PUSTAKA GLOBAL & GARUDA KEMDIKTISAINTEK";
      if (statusEl) statusEl.textContent = "OPENALEX · CROSSREF · DOAJ OPEN ACCESS · TAUTAN RESMI GARUDA INDONESIA";
      if (bc) bc.innerHTML = `<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Super Pustaka Global &amp; Garuda</strong>`;
      renderCariOnline(bodyEl);
    } else if (mode === "backup") {
      if (titleEl) titleEl.textContent = "BACKUP, RESTORE & STATISTIK PUSTAKA";
      if (statusEl) statusEl.textContent = "AMANKAN SELURUH ARTIKEL, KUTIPAN, DRAF & MATRIKS DALAM 1 FILE JSON";
      if (bc) bc.innerHTML = `<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Backup &amp; Statistik</strong>`;
      renderBackupPanel(bodyEl);
    }
  };

  const KUNCI_MATRIKS_META = "mzai_penelitian_matriks_meta_v1";
  const MX_DEFAULT_COLS = [
    { key: "tujuan", label: "Tujuan / Rumusan", ph: "Fokus / rumusan masalah penelitian...", req: true },
    { key: "teori", label: "Teori / Kerangka", ph: "Teori, konsep, atau pisau analisis...", req: false },
    { key: "metode", label: "Metode & Sampel", ph: "Kualitatif / Kuantitatif / R&D, subjek...", req: true },
    { key: "temuan", label: "Temuan Utama", ph: "Hasil & kesimpulan inti...", req: true },
    { key: "kelebihan", label: "Kelebihan / Kontribusi", ph: "Kekuatan & kontribusi ilmiah...", req: false },
    { key: "celah", label: "Celah / Kritik (Gap)", ph: "Keterbatasan / peluang riset lanjutan...", req: true },
    { key: "relevansi", label: "Skor Relevansi", ph: "1–5", type: "rating", req: false }
  ];

  function loadMxMeta() {
    const m = loadJson(KUNCI_MATRIKS_META, {});
    return {
      customCols: Array.isArray(m.customCols) ? m.customCols : [],
      hiddenCols: Array.isArray(m.hiddenCols) ? m.hiddenCols : [],
      manualRows: Array.isArray(m.manualRows) ? m.manualRows : [],
      excludedIds: Array.isArray(m.excludedIds) ? m.excludedIds : [],
      selectedIds: Array.isArray(m.selectedIds) ? m.selectedIds : [],
      view: (m.view === "compare") ? "compare" : "table",
      sort: m.sort || "default",
      filter: m.filter || "all",
      query: m.query || ""
    };
  }
  function saveMxMeta(meta) { saveJson(KUNCI_MATRIKS_META, meta); }

  function getMxAllCols(meta) {
    return MX_DEFAULT_COLS.concat(meta.customCols.map(function (c) {
      return { key: c.key, label: c.label, ph: c.ph || "Isi catatan...", custom: true };
    }));
  }
  function getMxVisibleCols(meta) {
    return getMxAllCols(meta).filter(function (c) { return meta.hiddenCols.indexOf(c.key) === -1; });
  }
  function getMxAllRows(meta) {
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const out = [];
    arts.forEach(function (a) {
      if (meta.excludedIds.indexOf(a.id) !== -1) return;
      out.push({
        id: a.id,
        judul: a.judul || "(Tanpa judul)",
        penulis: a.penulis || "-",
        tahun: String(a.tahun || "-"),
        sumber: a.jurnal || a.sumber || "",
        sourceType: "pustaka",
        abstrak: a.abstrak || a.isi || ""
      });
    });
    meta.manualRows.forEach(function (r) {
      out.push({
        id: r.id,
        judul: r.judul || "(Entri manual)",
        penulis: r.penulis || "-",
        tahun: String(r.tahun || "-"),
        sumber: r.sumber || "",
        sourceType: "manual",
        abstrak: ""
      });
    });
    return out;
  }

  function mxIsRowComplete(n, cols) {
    const checkCols = cols.filter(function (c) { return c.key !== "relevansi"; });
    if (!checkCols.length) return false;
    let filled = 0;
    checkCols.forEach(function (c) { if (String((n && n[c.key]) || "").trim()) filled++; });
    return filled >= Math.min(3, checkCols.length);
  }

  function mxFilterAndSort(rows, notes, meta, visCols) {
    const q = String(meta.query || "").toLowerCase().trim();
    const list = rows.filter(function (r) {
      const n = notes[r.id] || {};
      if (meta.filter === "complete" && !mxIsRowComplete(n, visCols)) return false;
      if (meta.filter === "incomplete" && mxIsRowComplete(n, visCols)) return false;
      if (meta.filter === "manual" && r.sourceType !== "manual") return false;
      if (meta.filter === "pustaka" && r.sourceType !== "pustaka") return false;
      if (q) {
        const hay = [r.judul, r.penulis, r.tahun, r.sumber].concat(
          visCols.map(function (c) { return String(n[c.key] || ""); })
        ).join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    const yr = function (x) { const m = String(x.tahun || "").match(/\d{4}/); return m ? Number(m[0]) : 0; };
    if (meta.sort === "year_desc") list.sort(function (a, b) { return yr(b) - yr(a); });
    else if (meta.sort === "year_asc") list.sort(function (a, b) { return yr(a) - yr(b); });
    else if (meta.sort === "title_asc") list.sort(function (a, b) { return a.judul.localeCompare(b.judul); });
    else if (meta.sort === "score_desc") {
      list.sort(function (a, b) {
        return (Number((notes[b.id] || {}).relevansi) || 0) - (Number((notes[a.id] || {}).relevansi) || 0);
      });
    } else if (meta.sort === "complete_desc") {
      list.sort(function (a, b) {
        const ca = visCols.filter(function (c) { return String((notes[a.id] || {})[c.key] || "").trim(); }).length;
        const cb = visCols.filter(function (c) { return String((notes[b.id] || {})[c.key] || "").trim(); }).length;
        return cb - ca;
      });
    }
    return list;
  }

  function renderMatriks(bodyEl) {
    const meta = loadMxMeta();
    const notes = loadJson(KUNCI_MATRIKS, {});
    const allCols = getMxAllCols(meta);
    const visCols = getMxVisibleCols(meta);
    const allRows = getMxAllRows(meta);
    const shownRows = mxFilterAndSort(allRows, notes, meta, visCols);

    // Hitung statistik KPI
    let totalCells = allRows.length * Math.max(1, visCols.length);
    let filledCells = 0;
    let gapCount = 0;
    const years = [];
    allRows.forEach(function (r) {
      const n = notes[r.id] || {};
      visCols.forEach(function (c) {
        if (String(n[c.key] || "").trim()) filledCells++;
      });
      if (String(n.celah || "").trim()) gapCount++;
      const ym = String(r.tahun || "").match(/\d{4}/);
      if (ym) years.push(Number(ym[0]));
    });
    const pct = totalCells > 0 ? Math.round((filledCells / totalCells) * 100) : 0;
    const yrRange = years.length ? (Math.min.apply(null, years) + "–" + Math.max.apply(null, years)) : "—";
    const selCount = meta.selectedIds.filter(function (id) { return allRows.some(function (r) { return r.id === id; }); }).length;

    let mainHtml = "";
    if (meta.view === "compare") {
      const compRows = allRows.filter(function (r) { return meta.selectedIds.indexOf(r.id) !== -1; }).slice(0, 4);
      if (compRows.length < 2) {
        mainHtml = '<div class="mz-pn-mx-empty">Centang minimal <b>2–4 entri</b> pada mode <b>Tabel</b> terlebih dahulu untuk membandingkan aspek penelitian secara berdampingan.</div>';
      } else {
        const thead = '<tr><th class="mz-pn-mx-aspect">Aspek Perbandingan</th>' + compRows.map(function (r) {
          return '<th class="mz-pn-mx-comp-head"><div>' + esc(r.judul) + '</div><small>' + esc(r.penulis) + ' (' + esc(r.tahun) + ')</small></th>';
        }).join("") + '</tr>';
        const tbody = visCols.map(function (c) {
          return '<tr><td class="mz-pn-mx-aspect"><strong>' + esc(c.label) + '</strong></td>' + compRows.map(function (r) {
            const val = String((notes[r.id] || {})[c.key] || "").trim();
            if (c.type === "rating") {
              const num = Number(val) || 0;
              return '<td class="mz-pn-mx-comp-cell">' + (num ? ("★".repeat(num) + "☆".repeat(Math.max(0, 5 - num)) + " (" + num + "/5)") : '<span class="mz-pn-mx-muted">Belum dinilai</span>') + '</td>';
            }
            return '<td class="mz-pn-mx-comp-cell">' + (val ? esc(val).replace(/\n/g, "<br>") : '<span class="mz-pn-mx-muted">— Belum diisi —</span>') + '</td>';
          }).join("") + '</tr>';
        }).join("");
        mainHtml = '<div class="mz-pn-mx-table-wrap"><table class="mz-pn-mx-table mz-pn-mx-compare-table"><thead>' + thead + '</thead><tbody>' + tbody + '</tbody></table></div>';
      }
    } else {
      const thead = '<tr>' +
        '<th class="mz-pn-mx-chk-col"><input type="checkbox" id="mzPnMxChkAll" title="Pilih semua baris yang tampil" onchange="mzPnMxToggleAll(this.checked)"></th>' +
        '<th class="mz-pn-mx-src-col">Artikel / Sumber</th>' +
        visCols.map(function (c) {
          const rm = c.custom ? ' <button type="button" class="mz-pn-mx-col-del" title="Hapus kolom kustom ini" onclick="mzPnMxHapusKolom(\'' + esc(c.key) + '\')">×</button>' : '';
          return '<th>' + esc(c.label) + rm + '</th>';
        }).join("") +
        '<th class="mz-pn-mx-act-col">Aksi</th>' +
      '</tr>';

      const rowsHtml = shownRows.map(function (r) {
        const n = notes[r.id] || {};
        const checked = meta.selectedIds.indexOf(r.id) !== -1 ? " checked" : "";
        const badge = r.sourceType === "manual"
          ? '<span class="mz-pn-mx-badge is-manual">Manual</span>'
          : '<span class="mz-pn-mx-badge">Pustaka</span>';
        const cells = visCols.map(function (c) {
          const val = String(n[c.key] || "");
          if (c.type === "rating") {
            const opts = ["", "1", "2", "3", "4", "5"].map(function (v) {
              return '<option value="' + v + '"' + (String(val) === v ? " selected" : "") + '>' + (v ? v + "/5 ★" : "—") + '</option>';
            }).join("");
            return '<td><select class="mz-pn-mx-in mz-pn-mx-rating" data-id="' + esc(r.id) + '" data-f="' + esc(c.key) + '">' + opts + '</select></td>';
          }
          return '<td><textarea class="mz-pn-mx-in" data-id="' + esc(r.id) + '" data-f="' + esc(c.key) + '" rows="2" placeholder="' + esc(c.ph || "...") + '">' + esc(val) + '</textarea></td>';
        }).join("");
        const editBtn = r.sourceType === "manual"
          ? '<button type="button" class="mz-pn-mx-row-btn" title="Edit metadata baris manual" onclick="mzPnMxEditBarisManual(\'' + esc(r.id) + '\')">✎</button>'
          : '';
        return '<tr>' +
          '<td class="mz-pn-mx-chk-col"><input type="checkbox" class="mz-pn-mx-row-chk" value="' + esc(r.id) + '"' + checked + ' onchange="mzPnMxToggleRow(\'' + esc(r.id) + '\',this.checked)"></td>' +
          '<td class="mz-pn-mx-src-col"><div class="mz-pn-mx-title">' + esc(r.judul) + '</div><div class="mz-pn-mx-meta">' + badge + ' ' + esc(r.penulis) + ' (' + esc(r.tahun) + ')' + (r.sumber ? ' · ' + esc(r.sumber) : '') + '</div></td>' +
          cells +
          '<td class="mz-pn-mx-act-col"><div class="mz-pn-mx-row-acts">' + editBtn +
            '<button type="button" class="mz-pn-mx-row-btn is-danger" title="' + (r.sourceType === "manual" ? "Hapus baris manual" : "Hapus dari matriks (tetap aman di Pustaka)") + '" onclick="mzPnMxHapusBaris(\'' + esc(r.id) + '\',\'' + r.sourceType + '\')">🗑</button>' +
          '</div></td>' +
        '</tr>';
      }).join("") || '<tr><td colspan="' + (visCols.length + 3) + '" class="mz-pn-mx-empty">Tidak ada baris yang cocok. Tambahkan baris manual atau klik <b>Pulihkan Pustaka</b>.</td></tr>';

      mainHtml = '<div class="mz-pn-mx-table-wrap"><table class="mz-pn-mx-table"><thead>' + thead + '</thead><tbody>' + rowsHtml + '</tbody></table></div>';
    }

    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card mz-pn-mx-shell">
        <div class="mz-pn-mx-kpi-strip">
          <div class="mz-pn-mx-kpi"><span>Total Entri</span><strong>${allRows.length}</strong></div>
          <div class="mz-pn-mx-kpi"><span>Kolom Aktif</span><strong>${visCols.length} / ${allCols.length}</strong></div>
          <div class="mz-pn-mx-kpi"><span>Kelengkapan</span><strong>${pct}%</strong></div>
          <div class="mz-pn-mx-kpi"><span>Celah (Gap)</span><strong>${gapCount}</strong></div>
          <div class="mz-pn-mx-kpi"><span>Rentang Tahun</span><strong>${esc(yrRange)}</strong></div>
        </div>

        <div class="mz-pn-mx-toolbar">
          <div class="mz-pn-mx-grp">
            <button type="button" class="mz-pn-mx-btn${meta.view === "table" ? " is-active" : ""}" onclick="mzPnMxSetView('table')">Tabel</button>
            <button type="button" class="mz-pn-mx-btn${meta.view === "compare" ? " is-active" : ""}" onclick="mzPnMxSetView('compare')">Bandingkan (${selCount})</button>
          </div>
          <div class="mz-pn-mx-grp">
            <button type="button" class="mz-pn-mx-btn is-primary" onclick="mzPnMxBukaKoleksiModal()" title="Pilih artikel dari Koleksi Artikel (atau tambah manual) untuk dibandingkan">+ Baris</button>
            <button type="button" class="mz-pn-mx-btn" onclick="mzPnMxTambahKolom()" title="Tambah kolom perbandingan kustom">+ Kolom</button>
            <button type="button" class="mz-pn-mx-btn" onclick="mzPnMxAturKolom()" title="Tampilkan atau sembunyikan kolom">Atur Kolom</button>
            ${meta.excludedIds.length ? `<button type="button" class="mz-pn-mx-btn" onclick="mzPnMxPulihkanPustaka()" title="Pulihkan ${meta.excludedIds.length} artikel Pustaka yang sempat disembunyikan">Pulihkan (${meta.excludedIds.length})</button>` : ""}
          </div>
          <div class="mz-pn-mx-grp">
            <button type="button" class="mz-pn-mx-btn is-primary" onclick="mzPnAutoIsiMatriksAI()" title="Isi otomatis kolom kosong dari abstrak/isi artikel">✦ Isi AI</button>
            <button type="button" class="mz-pn-mx-btn" onclick="mzPnAnalisisPerbandinganAI()" title="Buat ringkasan perbandingan, persamaan, perbedaan &amp; research gap">✦ Sintesis AI</button>
          </div>
          <div class="mz-pn-mx-grp">
            <button type="button" class="mz-pn-mx-btn" onclick="mzPnEksporMatriks('csv')" title="Unduh CSV rapi (langsung terbuka di Excel)">CSV/Excel</button>
            <button type="button" class="mz-pn-mx-btn" onclick="mzPnEksporMatriks('word')" title="Unduh dokumen Word (.doc)">Word</button>
            <button type="button" class="mz-pn-mx-btn" onclick="mzPnEksporMatriks('pdf')" title="Cetak / simpan PDF landscape">PDF</button>
            <button type="button" class="mz-pn-mx-btn" onclick="mzPnSimpanMatriks();toast('Matriks tersimpan.');" title="Simpan perubahan saat ini">Simpan</button>
            <button type="button" class="mz-pn-mx-btn is-danger" onclick="mzPnMxReset()" title="Kosongkan catatan matriks (artikel Pustaka tetap aman)">Reset</button>
          </div>
        </div>

        <div class="mz-pn-mx-filterbar">
          <input type="search" id="mzPnMxSearch" value="${esc(meta.query)}" placeholder="Cari judul, penulis, metode, temuan, atau celah..." oninput="mzPnMxUpdateFilter('query',this.value)">
          <select id="mzPnMxFilter" onchange="mzPnMxUpdateFilter('filter',this.value)">
            <option value="all"${meta.filter === "all" ? " selected" : ""}>Semua Entri</option>
            <option value="complete"${meta.filter === "complete" ? " selected" : ""}>Sudah Lengkap</option>
            <option value="incomplete"${meta.filter === "incomplete" ? " selected" : ""}>Belum Lengkap</option>
            <option value="pustaka"${meta.filter === "pustaka" ? " selected" : ""}>Dari Pustaka</option>
            <option value="manual"${meta.filter === "manual" ? " selected" : ""}>Baris Manual</option>
          </select>
          <select id="mzPnMxSort" onchange="mzPnMxUpdateFilter('sort',this.value)">
            <option value="default"${meta.sort === "default" ? " selected" : ""}>Urutan Default</option>
            <option value="year_desc"${meta.sort === "year_desc" ? " selected" : ""}>Tahun Terbaru</option>
            <option value="year_asc"${meta.sort === "year_asc" ? " selected" : ""}>Tahun Terlama</option>
            <option value="title_asc"${meta.sort === "title_asc" ? " selected" : ""}>Judul A–Z</option>
            <option value="score_desc"${meta.sort === "score_desc" ? " selected" : ""}>Relevansi Tertinggi</option>
            <option value="complete_desc"${meta.sort === "complete_desc" ? " selected" : ""}>Paling Lengkap</option>
          </select>
        </div>

        <div id="mzPnMxStatus" class="mz-pn-mx-status">Menampilkan ${shownRows.length} dari ${allRows.length} entri · Perubahan tersimpan otomatis.</div>
        ${mainHtml}
        <div id="mzPnMxAiOut" class="mz-pn-mx-ai-out" style="display:none;"></div>
      </div>
    `;

    bodyEl.querySelectorAll(".mz-pn-mx-in").forEach(function (el) {
      el.addEventListener(el.tagName === "SELECT" ? "change" : "input", window.mzPnSimpanMatriks);
    });
  }

  function mxRerender() {
    const bodyEl = document.getElementById("mzPnMegaBody") || document.querySelector(".mz-pn-mx-shell")?.parentElement;
    if (bodyEl) renderMatriks(bodyEl);
  }

  window.mzPnSimpanMatriks = function () {
    const notes = loadJson(KUNCI_MATRIKS, {});
    document.querySelectorAll(".mz-pn-mx-in").forEach(function (el) {
      const id = el.dataset.id;
      const f = el.dataset.f;
      if (!id || !f) return;
      notes[id] = notes[id] || {};
      notes[id][f] = el.value;
    });
    saveJson(KUNCI_MATRIKS, notes);
  };

  window.mzPnMxSetView = function (v) {
    window.mzPnSimpanMatriks();
    const meta = loadMxMeta();
    meta.view = (v === "compare") ? "compare" : "table";
    saveMxMeta(meta);
    mxRerender();
  };

  window.mzPnMxUpdateFilter = function (key, val) {
    window.mzPnSimpanMatriks();
    const meta = loadMxMeta();
    meta[key] = val;
    saveMxMeta(meta);
    const bodyEl = document.getElementById("mzPnMegaBody") || document.querySelector(".mz-pn-mx-shell")?.parentElement;
    if (!bodyEl) return;
    if (key === "query") {
      const pos = document.getElementById("mzPnMxSearch")?.selectionStart;
      renderMatriks(bodyEl);
      const inp = document.getElementById("mzPnMxSearch");
      if (inp) { inp.focus(); if (typeof pos === "number") inp.setSelectionRange(pos, pos); }
    } else {
      renderMatriks(bodyEl);
    }
  };

  window.mzPnMxToggleRow = function (id, checked) {
    const meta = loadMxMeta();
    const idx = meta.selectedIds.indexOf(id);
    if (checked && idx === -1) meta.selectedIds.push(id);
    if (!checked && idx !== -1) meta.selectedIds.splice(idx, 1);
    saveMxMeta(meta);
    const btn = document.querySelector(".mz-pn-mx-toolbar .mz-pn-mx-btn[onclick*='compare']");
    if (btn) btn.textContent = "Bandingkan (" + meta.selectedIds.length + ")";
  };

  window.mzPnMxToggleAll = function (checked) {
    const meta = loadMxMeta();
    document.querySelectorAll(".mz-pn-mx-row-chk").forEach(function (chk) {
      chk.checked = checked;
      const idx = meta.selectedIds.indexOf(chk.value);
      if (checked && idx === -1) meta.selectedIds.push(chk.value);
      if (!checked && idx !== -1) meta.selectedIds.splice(idx, 1);
    });
    saveMxMeta(meta);
    const btn = document.querySelector(".mz-pn-mx-toolbar .mz-pn-mx-btn[onclick*='compare']");
    if (btn) btn.textContent = "Bandingkan (" + meta.selectedIds.length + ")";
  };

  window.mzPnMxBukaKoleksiModal = function () {
    const old = document.getElementById("mzPnMxKoleksiModal");
    if (old) old.remove();
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const meta = loadMxMeta();
    const customFolders = loadJson(KUNCI_FOLDER, []);
    const folderSet = [];
    const pushFolder = function (nm) {
      const s = String(nm || "").trim();
      if (s && folderSet.indexOf(s) === -1) folderSet.push(s);
    };
    (Array.isArray(customFolders) ? customFolders : []).forEach(pushFolder);
    arts.forEach(function (a) { pushFolder(a.kategori || "Metodologi & Umum"); });
    folderSet.sort(function (a, b) { return a.localeCompare(b); });

    const folderOpts = '<option value="SEMUA">📁 Semua Folder (' + arts.length + ')</option>' +
      folderSet.map(function (fl) {
        const cnt = arts.filter(function (a) { return (a.kategori || "Metodologi & Umum") === fl; }).length;
        return '<option value="' + esc(fl) + '">📁 ' + esc(fl) + ' (' + cnt + ')</option>';
      }).join("");

    const modal = document.createElement("div");
    modal.id = "mzPnMxKoleksiModal";
    modal.className = "mz-pn-tpl-backdrop";
    modal.innerHTML =
      '<div class="mz-pn-tpl-card" style="max-width:680px;max-height:86vh;display:flex;flex-direction:column;">' +
        '<div class="mz-pn-tpl-head">' +
          '<div><div class="mz-pn-tpl-title">📚 Pilih Artikel dari Folder &amp; Koleksi</div>' +
          '<div class="mz-pn-tpl-sub">Pilih folder koleksi atau cari judul/penulis, lalu centang artikel yang ingin dibandingkan di Matriks (' + arts.length + ' artikel).</div></div>' +
          '<button type="button" class="mz-pn-tpl-close" onclick="document.getElementById(\'mzPnMxKoleksiModal\')?.remove()">✕</button>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:minmax(160px,1.2fr) minmax(140px,1fr) minmax(130px,0.9fr);gap:8px;margin:10px 0 8px;">' +
          '<input type="search" id="mzPnMxKolQ" placeholder="Cari judul, penulis, folder..." autocomplete="off">' +
          '<select id="mzPnMxKolFolder">' + folderOpts + '</select>' +
          '<select id="mzPnMxKolF">' +
            '<option value="all">Semua Status</option>' +
            '<option value="out">Belum di Matriks</option>' +
            '<option value="in">Sudah di Matriks</option>' +
          '</select>' +
        '</div>' +
        '<div id="mzPnMxKolList" class="mz-pn-mx-kol-list"></div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding-top:10px;border-top:1px solid var(--pk-border);margin-top:8px;">' +
          '<button type="button" class="mz-pn-mx-btn" onclick="document.getElementById(\'mzPnMxKoleksiModal\')?.remove();mzPnMxTambahBarisManual();">+ Referensi Manual (Non-Pustaka)</button>' +
          '<div style="display:flex;gap:6px;">' +
            '<button type="button" class="mz-pn-mx-btn" onclick="document.getElementById(\'mzPnMxKoleksiModal\')?.remove()">Batal</button>' +
            '<button type="button" class="mz-pn-mx-btn is-primary" onclick="mzPnMxTerapkanKoleksi()">Terapkan ke Matriks</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    modal.addEventListener("click", function (ev) { if (ev.target === modal) modal.remove(); });
    document.body.appendChild(modal);

    const renderList = function () {
      const q = (document.getElementById("mzPnMxKolQ")?.value || "").toLowerCase().trim();
      const fl = document.getElementById("mzPnMxKolFolder")?.value || "SEMUA";
      const f = document.getElementById("mzPnMxKolF")?.value || "all";
      const box = document.getElementById("mzPnMxKolList");
      if (!box) return;
      const list = arts.filter(function (a) {
        const kat = a.kategori || "Metodologi & Umum";
        const isIn = meta.excludedIds.indexOf(a.id) === -1;
        if (fl !== "SEMUA" && kat !== fl) return false;
        if (f === "in" && !isIn) return false;
        if (f === "out" && isIn) return false;
        if (q && ((a.judul || "") + " " + (a.penulis || "") + " " + (a.tahun || "") + " " + kat + " " + (a.jurnal || a.sumber || "")).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      if (!list.length) {
        box.innerHTML = '<div class="mz-pn-mx-empty">Tidak ada artikel yang cocok di folder/pencarian ini.</div>';
        return;
      }
      box.innerHTML = list.map(function (a) {
        const kat = a.kategori || "Metodologi & Umum";
        const isIn = meta.excludedIds.indexOf(a.id) === -1;
        return '<label class="mz-pn-mx-kol-item">' +
          '<input type="checkbox" class="mz-pn-mx-kol-chk" value="' + esc(a.id) + '"' + (isIn ? " checked" : "") + '>' +
          '<div><strong>' + esc(a.judul || "(Tanpa judul)") + '</strong>' +
          '<small>📁 ' + esc(kat) + ' · ' + esc(a.penulis || "-") + ' (' + esc(a.tahun || "-") + ')' + (a.jurnal ? ' · ' + esc(a.jurnal) : '') + '</small></div>' +
        '</label>';
      }).join("");
    };
    document.getElementById("mzPnMxKolQ")?.addEventListener("input", renderList);
    document.getElementById("mzPnMxKolFolder")?.addEventListener("change", renderList);
    document.getElementById("mzPnMxKolF")?.addEventListener("change", renderList);
    renderList();
  };

  window.mzPnMxTerapkanKoleksi = function () {
    const meta = loadMxMeta();
    const checkedMap = {};
    let touched = 0;
    document.querySelectorAll(".mz-pn-mx-kol-chk").forEach(function (chk) {
      checkedMap[chk.value] = chk.checked;
      touched++;
    });
    if (touched > 0) {
      const nextExcl = meta.excludedIds.filter(function (id) { return !(id in checkedMap); });
      Object.keys(checkedMap).forEach(function (id) {
        if (!checkedMap[id] && nextExcl.indexOf(id) === -1) nextExcl.push(id);
      });
      meta.excludedIds = nextExcl;
      saveMxMeta(meta);
    }
    document.getElementById("mzPnMxKoleksiModal")?.remove();
    mxRerender();
    toast("Daftar artikel di Matriks diperbarui.");
  };

  window.mzPnMxTambahBarisManual = function () {
    const judul = prompt("Judul referensi / kitab / buku / sumber:");
    if (!judul || !judul.trim()) return;
    const penulis = prompt("Nama penulis / penyusun:", "") || "-";
    const tahun = prompt("Tahun terbit:", String(new Date().getFullYear())) || "-";
    const sumber = prompt("Nama jurnal / penerbit / kitab:", "") || "";
    const meta = loadMxMeta();
    meta.manualRows.push({
      id: "mx_man_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
      judul: judul.trim(),
      penulis: penulis.trim() || "-",
      tahun: tahun.trim() || "-",
      sumber: sumber.trim()
    });
    saveMxMeta(meta);
    mxRerender();
    toast("Baris manual ditambahkan.");
  };

  window.mzPnMxEditBarisManual = function (id) {
    const meta = loadMxMeta();
    const row = meta.manualRows.find(function (r) { return r.id === id; });
    if (!row) return;
    const judul = prompt("Ubah judul referensi:", row.judul);
    if (judul === null || !judul.trim()) return;
    const penulis = prompt("Ubah penulis:", row.penulis);
    const tahun = prompt("Ubah tahun:", row.tahun);
    const sumber = prompt("Ubah jurnal / penerbit:", row.sumber || "");
    row.judul = judul.trim();
    if (penulis !== null) row.penulis = penulis.trim() || "-";
    if (tahun !== null) row.tahun = tahun.trim() || "-";
    if (sumber !== null) row.sumber = sumber.trim();
    saveMxMeta(meta);
    mxRerender();
    toast("Baris manual diperbarui.");
  };

  window.mzPnMxHapusBaris = function (id, sourceType) {
    const msg = sourceType === "manual"
      ? "Hapus baris manual ini beserta seluruh catatannya dari matriks?"
      : "Keluarkan artikel ini dari matriks? (Koleksi di menu Pustaka tetap aman & bisa dipulihkan kapan saja.)";
    if (!confirm(msg)) return;
    const meta = loadMxMeta();
    const notes = loadJson(KUNCI_MATRIKS, {});
    if (sourceType === "manual") {
      meta.manualRows = meta.manualRows.filter(function (r) { return r.id !== id; });
      delete notes[id];
      saveJson(KUNCI_MATRIKS, notes);
    } else if (meta.excludedIds.indexOf(id) === -1) {
      meta.excludedIds.push(id);
    }
    meta.selectedIds = meta.selectedIds.filter(function (x) { return x !== id; });
    saveMxMeta(meta);
    mxRerender();
    toast(sourceType === "manual" ? "Baris manual dihapus." : "Artikel dikeluarkan dari matriks.");
  };

  window.mzPnMxPulihkanPustaka = function () {
    const meta = loadMxMeta();
    meta.excludedIds = [];
    saveMxMeta(meta);
    mxRerender();
    toast("Seluruh artikel Pustaka dipulihkan ke matriks.");
  };

  window.mzPnMxTambahKolom = function () {
    const label = prompt("Nama kolom perbandingan baru (mis. Lokasi Studi, Variabel, Dalil Utama, Instrumen):");
    if (!label || !label.trim()) return;
    const key = "c_" + label.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 24) + "_" + (Date.now() % 1000);
    const meta = loadMxMeta();
    meta.customCols.push({ key: key, label: label.trim(), ph: "Isi " + label.trim().toLowerCase() + "..." });
    saveMxMeta(meta);
    mxRerender();
    toast("Kolom '" + label.trim() + "' ditambahkan.");
  };

  window.mzPnMxHapusKolom = function (key) {
    if (!confirm("Hapus kolom kustom ini dari tabel matriks?")) return;
    const meta = loadMxMeta();
    meta.customCols = meta.customCols.filter(function (c) { return c.key !== key; });
    meta.hiddenCols = meta.hiddenCols.filter(function (k) { return k !== key; });
    saveMxMeta(meta);
    mxRerender();
    toast("Kolom kustom dihapus.");
  };

  window.mzPnMxAturKolom = function () {
    const old = document.getElementById("mzPnMxColModal");
    if (old) old.remove();
    const meta = loadMxMeta();
    const allCols = getMxAllCols(meta);
    const modal = document.createElement("div");
    modal.id = "mzPnMxColModal";
    modal.className = "mz-pn-tpl-backdrop";
    modal.innerHTML =
      '<div class="mz-pn-tpl-card" style="max-width:460px;">' +
        '<div class="mz-pn-tpl-head"><div><div class="mz-pn-tpl-title">Atur Kolom Perbandingan</div>' +
        '<div class="mz-pn-tpl-sub">Centang kolom yang ingin ditampilkan pada tabel dan ekspor.</div></div>' +
        '<button type="button" class="mz-pn-tpl-close" onclick="document.getElementById(\'mzPnMxColModal\')?.remove()">✕</button></div>' +
        '<div style="display:flex;flex-direction:column;gap:8px;padding:12px 0;">' +
          allCols.map(function (c) {
            const chk = meta.hiddenCols.indexOf(c.key) === -1 ? " checked" : "";
            return '<label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;">' +
              '<input type="checkbox" class="mz-pn-mx-col-chk" value="' + esc(c.key) + '"' + chk + '> ' +
              '<span>' + esc(c.label) + (c.custom ? ' <small style="opacity:.65;">(Kustom)</small>' : '') + '</span></label>';
          }).join("") +
        '</div>' +
        '<div style="display:flex;justify-content:flex-end;gap:8px;">' +
          '<button type="button" class="mz-pn-mx-btn" onclick="document.getElementById(\'mzPnMxColModal\')?.remove()">Batal</button>' +
          '<button type="button" class="mz-pn-mx-btn is-primary" onclick="mzPnMxSimpanAturKolom()">Terapkan</button>' +
        '</div>' +
      '</div>';
    modal.addEventListener("click", function (ev) { if (ev.target === modal) modal.remove(); });
    document.body.appendChild(modal);
  };

  window.mzPnMxSimpanAturKolom = function () {
    const meta = loadMxMeta();
    const hidden = [];
    document.querySelectorAll(".mz-pn-mx-col-chk").forEach(function (chk) {
      if (!chk.checked) hidden.push(chk.value);
    });
    meta.hiddenCols = hidden;
    saveMxMeta(meta);
    document.getElementById("mzPnMxColModal")?.remove();
    mxRerender();
  };

  window.mzPnMxReset = function () {
    if (!confirm("Kosongkan seluruh catatan matriks? Artikel di menu Pustaka tidak akan terhapus.")) return;
    saveJson(KUNCI_MATRIKS, {});
    const meta = loadMxMeta();
    meta.selectedIds = [];
    meta.excludedIds = [];
    saveMxMeta(meta);
    mxRerender();
    toast("Catatan matriks direset.");
  };

  window.mzPnAnalisisPerbandinganAI = async function () {
    window.mzPnSimpanMatriks();
    const meta = loadMxMeta();
    const notes = loadJson(KUNCI_MATRIKS, {});
    const visCols = getMxVisibleCols(meta);
    const rows = getMxAllRows(meta);
    const out = document.getElementById("mzPnMxAiOut");
    const st = document.getElementById("mzPnMxStatus");
    if (rows.length < 2) { toast("Minimal butuh 2 entri untuk analisis perbandingan."); return; }
    if (st) st.textContent = "⏳ AI menyusun sintesis & perbandingan...";
    if (out) { out.style.display = "block"; out.innerHTML = "<em>Sedang menganalisis seluruh baris matriks...</em>"; }

    const summaryData = rows.slice(0, 15).map(function (r, idx) {
      const n = notes[r.id] || {};
      const fields = visCols.map(function (c) { return c.label + ": " + (n[c.key] || "-"); }).join(" | ");
      return (idx + 1) + ". " + r.judul + " (" + r.penulis + ", " + r.tahun + ") => " + fields;
    }).join("\n");

    const prompt = "Anda adalah dosen pembimbing penelitian & reviewer jurnal bereputasi. Berdasarkan matriks literatur berikut, buat analisis sintesis berbahasa Indonesia yang terstruktur dengan 5 bagian singkat dan tajam:\n" +
      "1. **Persamaan & Benang Merah Utama**\n" +
      "2. **Perbedaan Pendekatan, Teori & Metode**\n" +
      "3. **Kontradiksi / Perdebatan Temuan**\n" +
      "4. **Research Gap (Celah Penelitian Terkuat)**\n" +
      "5. **Rekomendasi Posisi & Kebaruan Penelitian Baru**\n\nDATA MATRIKS:\n" + summaryData;
    try {
      const raw = await askAi(prompt);
      if (out) {
        out.innerHTML = '<div class="mz-pn-mx-ai-head"><strong>✦ Ringkasan Sintesis &amp; Perbandingan AI</strong><button type="button" class="mz-pn-mx-btn" onclick="this.closest(\'.mz-pn-mx-ai-out\').style.display=\'none\'">Tutup</button></div>' +
          '<div class="mz-pn-mx-ai-body markdown-output">' + (window.mzRenderMd ? window.mzRenderMd(raw) : esc(raw).replace(/\n/g, "<br>")) + '</div>';
      }
      if (st) st.textContent = "✓ Analisis sintesis AI selesai.";
    } catch (e) {
      if (out) out.innerHTML = '<span style="color:#c62828;">Gagal membuat sintesis: ' + esc(e.message || e) + '</span>';
      if (st) st.textContent = "Gagal membuat sintesis AI.";
    }
  };

  window.mzPnEksporMatriks = function (kind) {
    window.mzPnSimpanMatriks();
    const meta = loadMxMeta();
    const notes = loadJson(KUNCI_MATRIKS, {});
    const visCols = getMxVisibleCols(meta);
    const rows = mxFilterAndSort(getMxAllRows(meta), notes, meta, visCols);
    if (kind === "csv") {
      const qCsv = function (s) { return '"' + String(s || "").replace(/"/g, '""').replace(/\r?\n/g, " ") + '"'; };
      const header = ["Judul", "Penulis", "Tahun", "Sumber", "Tipe"].concat(visCols.map(function (c) { return c.label; })).map(qCsv).join(",");
      const lines = rows.map(function (r) {
        const n = notes[r.id] || {};
        return [r.judul, r.penulis, r.tahun, r.sumber, r.sourceType].concat(visCols.map(function (c) { return n[c.key] || ""; })).map(qCsv).join(",");
      });
      const csv = "\uFEFF" + [header].concat(lines).join("\r\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "matriks-sintesis-literatur.csv";
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
      toast("File CSV/Excel diunduh.");
      return;
    }
    const ths = '<th style="border:1px solid #999;padding:6px;">Artikel / Sumber</th>' + visCols.map(function (c) {
      return '<th style="border:1px solid #999;padding:6px;">' + esc(c.label) + '</th>';
    }).join("");
    const tr = rows.map(function (r) {
      const n = notes[r.id] || {};
      return '<tr><td style="border:1px solid #bbb;padding:6px;"><b>' + esc(r.judul) + '</b><br>' + esc(r.penulis) + ' (' + esc(r.tahun) + ')' + (r.sumber ? '<br><i>' + esc(r.sumber) + '</i>' : '') + '</td>' +
        visCols.map(function (c) { return '<td style="border:1px solid #bbb;padding:6px;">' + esc(n[c.key] || "-").replace(/\n/g, "<br>") + '</td>'; }).join("") +
        '</tr>';
    }).join("");
    const html = '<table style="width:100%;border-collapse:collapse;font-size:9.5pt;"><thead><tr style="background:#eee;">' + ths + '</tr></thead><tbody>' + tr + '</tbody></table>';
    if (kind === "pdf") window.MZEditorTools && window.MZEditorTools.eksporCetakPDF("Matriks Sintesis & Perbandingan Literatur", html, { isHtml: true });
    else window.MZEditorTools && window.MZEditorTools.eksporWordDoc("Matriks Sintesis & Perbandingan Literatur", html);
  };

  /* ---- Pencarian Jurnal Online (CrossRef) ---- */
  const MZ_PORTAL_JURNAL = [
    { group: "🇮🇩 Indonesia & Kemenag", items: [
      { id: "garuda", name: "Garuda Kemdiktisaintek", base: "https://garuda.kemdiktisaintek.go.id/", search: "https://garuda.kemdiktisaintek.go.id/documents?q=", iframe: true },
      { id: "sinta", name: "SINTA Kemdiktisaintek", base: "https://sinta.kemdiktisaintek.go.id/", search: "https://sinta.kemdiktisaintek.go.id/journals?q=", iframe: false },
      { id: "moraref", name: "Moraref Kemenag RI", base: "https://moraref.kemenag.go.id/", search: "https://moraref.kemenag.go.id/archives/search?q=", iframe: true },
      { id: "litapdimas", name: "Litapdimas Kemenag RI", base: "https://litapdimas.kemenag.go.id/", search: "https://litapdimas.kemenag.go.id/", iframe: false },
      { id: "onesearch", name: "Indonesia OneSearch (Perpusnas)", base: "https://onesearch.id/", search: "https://onesearch.id/Search/Results?lookfor=", iframe: true },
      { id: "neliti", name: "Neliti (Repositori Nasional)", base: "https://www.neliti.com/", search: "https://www.neliti.com/id/search?q=", iframe: false },
      { id: "perpusnas", name: "e-Resources Perpusnas RI", base: "https://e-resources.perpusnas.go.id/", search: "https://e-resources.perpusnas.go.id/", iframe: false },
      { id: "rama", name: "RAMA Repository (Skripsi/Tesis)", base: "https://rama.kemdiktisaintek.go.id/", search: "https://rama.kemdiktisaintek.go.id/search?q=", iframe: false }
    ]},
    { group: "🌐 Global Terbuka & Mesin Akademik", items: [
      { id: "scholar", name: "Google Scholar", base: "https://scholar.google.com/", search: "https://scholar.google.com/scholar?q=", iframe: false },
      { id: "semantic", name: "Semantic Scholar", base: "https://www.semanticscholar.org/", search: "https://www.semanticscholar.org/search?q=", iframe: false },
      { id: "openalex", name: "OpenAlex", base: "https://openalex.org/", search: "https://openalex.org/works?page=1&filter=default.search%3A", iframe: true },
      { id: "doaj", name: "DOAJ (Open Access)", base: "https://doaj.org/", search: "https://doaj.org/search/articles?source=%7B%22query%22%3A%7B%22query_string%22%3A%7B%22query%22%3A%22", searchEnd: "%22%7D%7D%7D", iframe: true },
      { id: "crossref", name: "Crossref Metadata", base: "https://search.crossref.org/", search: "https://search.crossref.org/?q=", iframe: true },
      { id: "core", name: "CORE (Open Access)", base: "https://core.ac.uk/", search: "https://core.ac.uk/search?q=", iframe: false },
      { id: "base", name: "BASE (Bielefeld Academic)", base: "https://www.base-search.net/", search: "https://www.base-search.net/Search/Results?lookfor=", iframe: false },
      { id: "dimensions", name: "Dimensions AI", base: "https://app.dimensions.ai/", search: "https://app.dimensions.ai/discover/publication?search_text=", iframe: false },
      { id: "lens", name: "The Lens.org", base: "https://www.lens.org/", search: "https://www.lens.org/lens/search/scholar/list?q=", iframe: false },
      { id: "connected", name: "Connected Papers", base: "https://www.connectedpapers.com/", search: "https://www.connectedpapers.com/search?q=", iframe: false },
      { id: "researchrabbit", name: "ResearchRabbit", base: "https://www.researchrabbit.ai/", search: "https://www.researchrabbit.ai/", iframe: false }
    ]},
    { group: "🔬 Bidang Khusus & Preprint", items: [
      { id: "pubmed", name: "PubMed (Medis/Kesehatan)", base: "https://pubmed.ncbi.nlm.nih.gov/", search: "https://pubmed.ncbi.nlm.nih.gov/?term=", iframe: false },
      { id: "eric", name: "ERIC (Pendidikan)", base: "https://eric.ed.gov/", search: "https://eric.ed.gov/?q=", iframe: true },
      { id: "arxiv", name: "arXiv (Sains/CS/Matematika)", base: "https://arxiv.org/", search: "https://arxiv.org/search/?query=", searchEnd: "&searchtype=all", iframe: false },
      { id: "ssrn", name: "SSRN (Sosial/Hukum/Ekonomi)", base: "https://www.ssrn.com/", search: "https://papers.ssrn.com/sol3/results.cfm?txtKey_Words=", iframe: false },
      { id: "zenodo", name: "Zenodo (Open Data & Paper)", base: "https://zenodo.org/", search: "https://zenodo.org/search?q=", iframe: false }
    ]},
    { group: "📚 Dokumen, Buku & Publisher", items: [
      { id: "scribd", name: "Scribd (Dokumen & Buku)", base: "https://www.scribd.com/", search: "https://www.scribd.com/search?query=", iframe: false },
      { id: "researchgate", name: "ResearchGate", base: "https://www.researchgate.net/", search: "https://www.researchgate.net/search/publication?q=", iframe: false },
      { id: "academia", name: "Academia.edu", base: "https://www.academia.edu/", search: "https://www.academia.edu/search?q=", iframe: false },
      { id: "springer", name: "SpringerLink", base: "https://link.springer.com/", search: "https://link.springer.com/search?query=", iframe: false },
      { id: "sciencedirect", name: "ScienceDirect (Elsevier)", base: "https://www.sciencedirect.com/", search: "https://www.sciencedirect.com/search?qs=", iframe: false },
      { id: "tandf", name: "Taylor & Francis Online", base: "https://www.tandfonline.com/", search: "https://www.tandfonline.com/action/doSearch?AllField=", iframe: false },
      { id: "wiley", name: "Wiley Online Library", base: "https://onlinelibrary.wiley.com/", search: "https://onlinelibrary.wiley.com/action/doSearch?AllField=", iframe: false },
      { id: "ieee", name: "IEEE Xplore", base: "https://ieeexplore.ieee.org/", search: "https://ieeexplore.ieee.org/search/searchresult.jsp?queryText=", iframe: false }
    ]}
  ];

  function findPortalById(pid) {
    for (let i = 0; i < MZ_PORTAL_JURNAL.length; i++) {
      const f = MZ_PORTAL_JURNAL[i].items.find(function (x) { return x.id === pid; });
      if (f) return f;
    }
    return MZ_PORTAL_JURNAL[0].items[0];
  }

  function buildPortalUrl(portal, q) {
    const query = String(q || "").trim();
    if (!query) return portal.base;
    if (portal.id === "garuda") {
      const mode = (document.getElementById("mzPnGarudaMode")?.value || "").trim();
      return mode
        ? "https://garuda.kemdiktisaintek.go.id/documents?select=" + encodeURIComponent(mode) + "&q=" + encodeURIComponent(query)
        : "https://garuda.kemdiktisaintek.go.id/documents?q=" + encodeURIComponent(query);
    }
    return portal.search + encodeURIComponent(query) + (portal.searchEnd || "");
  }

  let _mzPortalLastUrl = "https://garuda.kemdiktisaintek.go.id/";
  let _mzPortalRaf = 0;

  function hasNativePortalBrowser() {
    return !!(window.AndroidLauncher && typeof window.AndroidLauncher.showEmbeddedAiForKey === "function");
  }

  let _mzPortalWatchTimer = 0;
  let _mzPortalIsShown = false;

  function stopPortalWatcher() {
    if (_mzPortalWatchTimer) { clearInterval(_mzPortalWatchTimer); _mzPortalWatchTimer = 0; }
  }

  function startPortalWatcher() {
    stopPortalWatcher();
    _mzPortalWatchTimer = setInterval(function () {
      const host = document.getElementById("mzPnPortalStage");
      const visible = !!(host && host.isConnected && host.offsetParent !== null);
      if (!visible) {
        window.mzPnHideNativePortal();
        return;
      }
      const r = host.getBoundingClientRect();
      if (r.width < 40 || r.height < 40 || r.bottom <= 0 || r.top >= (window.innerHeight || 768)) {
        window.mzPnHideNativePortal();
      }
    }, 200);
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) window.mzPnHideNativePortal();
  });
  window.addEventListener("pagehide", function () { window.mzPnHideNativePortal(); });
  document.addEventListener("click", function (ev) {
    if (!_mzPortalIsShown) return;
    const btn = ev.target && ev.target.closest ? ev.target.closest(".mz-exp-cmd, [onclick*='Kembali'], [onclick*='kembali'], .mz-nav-btn, #mzBtnHome") : null;
    if (btn && btn.id !== "mzPnCmdOnline") {
      window.mzPnHideNativePortal();
    }
  }, true);

  window.mzPnHideNativePortal = function () {
    _mzPortalIsShown = false;
    stopPortalWatcher();
    if (window.AndroidLauncher && typeof window.AndroidLauncher.hideEmbeddedAi === "function") {
      try { window.AndroidLauncher.hideEmbeddedAi(); } catch (e) {}
    }
  };

  function syncNativePortalRect(forceLoad) {
    if (!hasNativePortalBrowser()) return;
    const host = document.getElementById("mzPnPortalStage");
    if (!host || !host.isConnected) {
      window.mzPnHideNativePortal();
      return;
    }
    const r = host.getBoundingClientRect();
    if (r.width < 40 || r.height < 40 || r.bottom <= 0 || r.top >= (window.innerHeight || 768)) {
      window.mzPnHideNativePortal();
      return;
    }
    try {
      window.AndroidLauncher.showEmbeddedAiForKey(
        "portal_jurnal",
        _mzPortalLastUrl,
        r.left, r.top, r.width, r.height,
        window.innerWidth || 1024,
        window.innerHeight || 768
      );
      _mzPortalIsShown = true;
      startPortalWatcher();
      if (forceLoad && typeof window.AndroidLauncher.loadEmbeddedAiUrl === "function") {
        window.AndroidLauncher.loadEmbeddedAiUrl("portal_jurnal", _mzPortalLastUrl);
      }
    } catch (e) {}
  }

  function schedulePortalRectSync() {
    if (_mzPortalRaf || !hasNativePortalBrowser()) return;
    _mzPortalRaf = requestAnimationFrame(function () {
      _mzPortalRaf = 0;
      if (document.getElementById("mzPnPortalStage")) {
        syncNativePortalRect(false);
      }
    });
  }
  window.addEventListener("resize", schedulePortalRectSync);
  window.addEventListener("scroll", schedulePortalRectSync, true);

  window.mzPnPortalBack = function () {
    if (hasNativePortalBrowser() && typeof window.AndroidLauncher.embeddedAiGoBack === "function") {
      try { window.AndroidLauncher.embeddedAiGoBack(); } catch (e) {}
    }
  };
  window.mzPnPortalReload = function () {
    if (hasNativePortalBrowser() && typeof window.AndroidLauncher.reloadEmbeddedAi === "function") {
      try { window.AndroidLauncher.reloadEmbeddedAi(); } catch (e) {}
      return;
    }
    window.mzPnPortalLoad("reload");
  };

  window.mzPnPortalLoad = function (action) {
    const pid = document.getElementById("mzPnPortalSelect")?.value || "garuda";
    const q = (document.getElementById("mzPnOnlineQ")?.value || "").trim();
    const portal = findPortalById(pid);
    const url = buildPortalUrl(portal, q);
    _mzPortalLastUrl = url;
    const urlEl = document.getElementById("mzPnPortalUrlLbl");
    if (urlEl) urlEl.textContent = url;

    if (action === "float") {
      window.mzPnHideNativePortal();
      bukaDiBrowserMengambang(url);
      return;
    }

    const host = document.getElementById("mzPnPortalStage");
    if (!host) return;

    // MODE APK ANDROID: Tempel native WebView tepat di kotak split kanan (seperti AI Hub)!
    // Mendukung SEMUA portal termasuk Garuda/Scholar/SINTA/Scribd + download PDF langsung.
    if (hasNativePortalBrowser()) {
      host.innerHTML =
        '<div class="mz-pn-portal-dock-bg">' +
          '<div style="font-weight:700;color:var(--pk-accent);">' + esc(portal.name) + '</div>' +
          '<div style="font-size:11px;opacity:.75;">Menampilkan browser langsung di kotak ini (mendukung unduh PDF)...</div>' +
        '</div>';
      syncNativePortalRect(action !== "card");
      return;
    }

    // MODE WEB BROWSER: Hanya embed iframe jika portal mengizinkan (hindari ERR_BLOCKED_BY_RESPONSE)
    if (portal.iframe && action !== "card") {
      host.innerHTML = '<iframe class="mz-pn-portal-frame" title="' + esc(portal.name) + '" src="' + esc(url) + '" referrerpolicy="no-referrer-when-downgrade"></iframe>';
      return;
    }

    const desc = q
      ? 'Kata kunci "' + esc(q) + '" sudah disiapkan untuk ' + esc(portal.name) + '.'
      : 'Di APK Android, halaman ini langsung menempel &amp; mendukung unduh PDF di kotak ini seperti AI Hub. Di browser web, situs ini membatasi penempelan frame (<code>X-Frame-Options</code>).';

    host.innerHTML =
      '<div class="mz-pn-portal-card">' +
        '<div class="mz-pn-portal-card-title">' + esc(portal.name) + '</div>' +
        '<p class="mz-pn-portal-card-desc">' + desc + '</p>' +
        '<button type="button" class="mz-pn-act-btn is-primary" onclick="mzPnPortalLoad(\'float\')">🌐 Buka di Browser Mengambang</button>' +
      '</div>';
  };

  function renderCariOnline(bodyEl) {
    const portalOpts = MZ_PORTAL_JURNAL.map(function (g) {
      return '<optgroup label="' + esc(g.group) + '">' + g.items.map(function (it) {
        return '<option value="' + esc(it.id) + '">' + esc(it.name) + '</option>';
      }).join("") + '</optgroup>';
    }).join("");

    bodyEl.innerHTML = `
      <div class="mz-pn-online-split">
        <!-- Split Kiri: Pencarian Topik Global & Hasil -->
        <div class="mz-pn-pro-card mz-pn-online-left">
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <input id="mzPnOnlineQ" type="search" placeholder="Cari topik jurnal, judul, penulis, atau DOI..." style="flex:1;min-width:170px;" onkeydown="if(event.key==='Enter'){mzPnCariCrossRef();mzPnPortalLoad();}" oninput="mzPnPortalLoad('card')">
            <button type="button" class="is-gold" onclick="mzPnCariCrossRef()">🌐 Cari Global</button>
            <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnImporOaiOjs()" title="Impor metadata artikel dari endpoint OAI-PMH jurnal OJS kampus/pesantren">🏛 OJS</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px;font-size:11.5px;">
            <label style="display:inline-flex;align-items:center;gap:5px;">
              <span>Sumber:</span>
              <select id="mzPnOnlineSrc" style="width:auto;padding:4px 8px;border-radius:8px;font-size:11.5px;">
                <option value="all">Semua (OpenAlex + CrossRef + DOAJ)</option>
                <option value="openalex">OpenAlex (Global + Indonesia)</option>
                <option value="crossref">CrossRef (Registry DOI)</option>
                <option value="doaj">DOAJ (Open Access)</option>
              </select>
            </label>
            <label style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;">
              <input type="checkbox" id="mzPnOnlineIndo">
              <span>🇮🇩 Afiliasi Indonesia</span>
            </label>
            <label style="display:inline-flex;align-items:center;gap:5px;">
              <span>Mode Garuda:</span>
              <select id="mzPnGarudaMode" style="width:auto;padding:4px 8px;border-radius:8px;font-size:11.5px;" onchange="mzPnPortalLoad()">
                <option value="">Umum</option>
                <option value="title">Judul</option>
                <option value="abstract">Abstrak</option>
                <option value="author">Penulis</option>
                <option value="doi">DOI</option>
              </select>
            </label>
          </div>
          <div id="mzPnOnlineStats" style="font-size:11px;opacity:.82;margin-bottom:8px;">
            Terhubung ke <b>OpenAlex</b>, <b>CrossRef</b>, dan <b>DOAJ</b>. Pilih portal jurnal nasional maupun internasional di panel kanan.
          </div>
          <div id="mzPnOnlineResults" style="font-size:12.5px;opacity:.92;max-height:58vh;overflow-y:auto;">Masukkan kata kunci lalu tekan <b>Cari Global</b> untuk mencari jutaan artikel ilmiah dunia &amp; Indonesia.</div>
        </div>

        <!-- Split Kanan: Browser Portal Jurnal Menempel (seperti AI Hub) -->
        <div class="mz-pn-pro-card mz-pn-online-right">
          <div class="mz-pn-portal-bar">
            <label for="mzPnPortalSelect" class="mz-pn-portal-lbl">Portal Jurnal &amp; Referensi Ilmiah (32 Nasional &amp; Global)</label>
            <div class="mz-pn-portal-row">
              <select id="mzPnPortalSelect" onfocus="mzPnHideNativePortal()" onblur="setTimeout(function(){if(document.getElementById('mzPnPortalStage'))mzPnPortalLoad('card');},180)" onchange="mzPnPortalLoad()" title="Pilih situs portal jurnal yang ingin dikunjungi">${portalOpts}</select>
              <button type="button" class="mz-pn-act-btn mz-pn-sq-btn" onclick="mzPnPortalBack()" title="Kembali">←</button>
              <button type="button" class="mz-pn-act-btn mz-pn-sq-btn" onclick="mzPnPortalReload()" title="Muat ulang">↻</button>
              <button type="button" class="mz-pn-act-btn is-primary" onclick="mzPnPortalLoad()" title="Muat halaman portal di kotak kanan">Muat</button>
            </div>
          </div>
          <div id="mzPnPortalUrlLbl" class="mz-pn-portal-url">https://garuda.kemdiktisaintek.go.id/</div>
          <div id="mzPnPortalStage" class="mz-pn-portal-stage"></div>
        </div>
      </div>
    `;
    setTimeout(function () { window.mzPnPortalLoad(); }, 180);
  }

  function bukaDiBrowserMengambang(url) {
    if (!url) return;
    if (window.AndroidLauncher && typeof window.AndroidLauncher.openOwnBrowser === "function") {
      window.AndroidLauncher.openOwnBrowser(url);
      return;
    }
    window.open(url, "_blank", "noopener");
  }
  window.mzPnBukaBrowserMengambang = bukaDiBrowserMengambang;

  window.mzPnBukaScholar = function () {
    const q = (document.getElementById("mzPnOnlineQ")?.value || "").trim();
    const url = q
      ? "https://scholar.google.com/scholar?q=" + encodeURIComponent(q)
      : "https://scholar.google.com/";
    bukaDiBrowserMengambang(url);
  };

  window.mzPnBukaSemantic = function () {
    const q = (document.getElementById("mzPnOnlineQ")?.value || "").trim();
    const url = q
      ? "https://www.semanticscholar.org/search?q=" + encodeURIComponent(q)
      : "https://www.semanticscholar.org/";
    bukaDiBrowserMengambang(url);
  };

  window.mzPnBukaGaruda = function () {
    const q = (document.getElementById("mzPnOnlineQ")?.value || "").trim();
    const mode = (document.getElementById("mzPnGarudaMode")?.value || "").trim();
    if (!q) {
      bukaDiBrowserMengambang("https://garuda.kemdiktisaintek.go.id/");
      return;
    }
    const url = mode
      ? "https://garuda.kemdiktisaintek.go.id/documents?select=" + encodeURIComponent(mode) + "&q=" + encodeURIComponent(q)
      : "https://garuda.kemdiktisaintek.go.id/documents?q=" + encodeURIComponent(q);
    bukaDiBrowserMengambang(url);
  };

  function rebuildOpenAlexAbstract(inv) {
    if (!inv || typeof inv !== "object") return "";
    const words = [];
    Object.keys(inv).forEach(function (w) {
      const posList = inv[w];
      if (Array.isArray(posList)) {
        posList.forEach(function (p) { words[p] = w; });
      }
    });
    return words.filter(Boolean).join(" ").trim();
  }

  function normDoi(d) {
    return String(d || "").trim().replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, "").toLowerCase();
  }

  async function fetchOpenAlex(q, indoOnly) {
    let url = "https://api.openalex.org/works?per-page=10&search=" + encodeURIComponent(q);
    if (indoOnly) url += "&filter=authorships.institutions.country_code:ID";
    const res = await fetch(url);
    if (!res.ok) throw new Error("OpenAlex HTTP " + res.status);
    const data = await res.json();
    const total = (data.meta && typeof data.meta.count === "number") ? data.meta.count : 0;
    const hits = (data.results || []).map(function (w) {
      const srcObj = (w.primary_location && w.primary_location.source) || {};
      const oaUrl = (w.best_oa_location && (w.best_oa_location.pdf_url || w.best_oa_location.landing_page_url))
        || (w.open_access && w.open_access.oa_url)
        || (w.primary_location && w.primary_location.landing_page_url)
        || "";
      const authors = (w.authorships || []).map(function (a) { return a.author && a.author.display_name; }).filter(Boolean).join(", ");
      const bib = w.biblio || {};
      const vp = [];
      if (bib.volume) vp.push("Vol. " + bib.volume);
      if (bib.issue) vp.push("No. " + bib.issue);
      if (bib.first_page) vp.push("hlm. " + bib.first_page + (bib.last_page ? "-" + bib.last_page : ""));
      return {
        sumberApi: "OpenAlex",
        judul: stripTags(w.title || w.display_name || "Tanpa Judul"),
        penulis: authors || "Penulis",
        jurnal: srcObj.display_name || "-",
        tahun: w.publication_year || "-",
        volHal: vp.join(", "),
        doi: normDoi(w.doi),
        url: oaUrl || (w.doi ? "https://doi.org/" + normDoi(w.doi) : ""),
        abstrak: rebuildOpenAlexAbstract(w.abstract_inverted_index),
        sitasi: typeof w.cited_by_count === "number" ? w.cited_by_count : null
      };
    });
    return { source: "OpenAlex", total: total, hits: hits };
  }

  async function fetchCrossRef(q) {
    const res = await fetch("https://api.crossref.org/works?rows=10&query=" + encodeURIComponent(q));
    if (!res.ok) throw new Error("CrossRef HTTP " + res.status);
    const data = await res.json();
    const total = (data.message && typeof data.message["total-results"] === "number") ? data.message["total-results"] : 0;
    const hits = ((data.message && data.message.items) || []).map(function (m) {
      const vp = [];
      if (m.volume) vp.push("Vol. " + m.volume);
      if (m.issue) vp.push("No. " + m.issue);
      if (m.page) vp.push("hlm. " + m.page);
      const yr = (m.issued && m.issued["date-parts"] && m.issued["date-parts"][0] && m.issued["date-parts"][0][0]) || "-";
      const auth = Array.isArray(m.author) ? m.author.map(function (a) { return [a.given, a.family].filter(Boolean).join(" "); }).filter(Boolean).join(", ") : "";
      const pdfLink = Array.isArray(m.link) ? (m.link.find(function (l) { return /pdf/i.test(l["content-type"] || ""); }) || {}).URL : "";
      return {
        sumberApi: "CrossRef",
        judul: Array.isArray(m.title) ? stripTags(m.title[0]) : "Tanpa Judul",
        penulis: auth || "Penulis",
        jurnal: Array.isArray(m["container-title"]) ? m["container-title"][0] : "-",
        tahun: yr,
        volHal: vp.join(", "),
        doi: normDoi(m.DOI),
        url: pdfLink || (m.URL || (m.DOI ? "https://doi.org/" + normDoi(m.DOI) : "")),
        abstrak: stripTags(m.abstract || ""),
        sitasi: typeof m["is-referenced-by-count"] === "number" ? m["is-referenced-by-count"] : null
      };
    });
    return { source: "CrossRef", total: total, hits: hits };
  }

  async function fetchDOAJ(q) {
    const res = await fetch("https://doaj.org/api/search/articles/" + encodeURIComponent(q) + "?pageSize=10");
    if (!res.ok) throw new Error("DOAJ HTTP " + res.status);
    const data = await res.json();
    const total = typeof data.total === "number" ? data.total : 0;
    const hits = (data.results || []).map(function (r) {
      const b = r.bibjson || {};
      const j = b.journal || {};
      const ids = Array.isArray(b.identifier) ? b.identifier : [];
      const doiObj = ids.find(function (x) { return String(x.type || "").toLowerCase() === "doi"; });
      const links = Array.isArray(b.link) ? b.link : [];
      const ft = links.find(function (l) { return l.type === "fulltext"; }) || links[0] || {};
      const vp = [];
      if (j.volume) vp.push("Vol. " + j.volume);
      if (j.number) vp.push("No. " + j.number);
      if (b.start_page) vp.push("hlm. " + b.start_page + (b.end_page ? "-" + b.end_page : ""));
      return {
        sumberApi: "DOAJ",
        judul: stripTags(b.title || "Tanpa Judul"),
        penulis: Array.isArray(b.author) ? b.author.map(function (a) { return a.name; }).filter(Boolean).join(", ") : "Penulis",
        jurnal: j.title || "-",
        tahun: b.year || "-",
        volHal: vp.join(", "),
        doi: normDoi(doiObj ? doiObj.id : ""),
        url: ft.url || (doiObj ? "https://doi.org/" + normDoi(doiObj.id) : ""),
        abstrak: stripTags(b.abstract || ""),
        sitasi: null
      };
    });
    return { source: "DOAJ", total: total, hits: hits };
  }

  window.mzPnCariCrossRef = async function () {
    const q = (document.getElementById("mzPnOnlineQ")?.value || "").trim();
    const srcMode = (document.getElementById("mzPnOnlineSrc")?.value || "all");
    const indoOnly = Boolean(document.getElementById("mzPnOnlineIndo")?.checked);
    const out = document.getElementById("mzPnOnlineResults");
    const statsEl = document.getElementById("mzPnOnlineStats");
    if (!q || !out) return;
    out.innerHTML = "⏳ Mencari lintas database global &amp; Indonesia...";

    const tasks = [];
    if (srcMode === "all" || srcMode === "openalex") tasks.push(fetchOpenAlex(q, indoOnly));
    if (srcMode === "all" || srcMode === "crossref") tasks.push(fetchCrossRef(q));
    if (srcMode === "all" || srcMode === "doaj") tasks.push(fetchDOAJ(q));

    const settled = await Promise.allSettled(tasks);
    const combined = [];
    const seen = new Set();
    const summary = [];
    let failedCount = 0;

    settled.forEach(function (st) {
      if (st.status === "fulfilled") {
        const val = st.value;
        summary.push("<b>" + esc(val.source) + "</b>: " + Number(val.total || 0).toLocaleString("id-ID") + " cocok");
        val.hits.forEach(function (h) {
          const key = h.doi || h.judul.toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 64);
          if (!key || seen.has(key)) return;
          seen.add(key);
          combined.push(h);
        });
      } else {
        failedCount++;
      }
    });

    if (statsEl) {
      statsEl.innerHTML = (summary.length ? summary.join(" · ") : "Koneksi sumber gagal")
        + (failedCount ? " · <span style='opacity:.75;'>" + failedCount + " sumber tidak terjangkau</span>" : "")
        + " · Menampilkan <b>" + combined.length + "</b> hasil unik (bebas duplikat DOI).";
    }

    window.__mzPnOnlineHits = combined;
    if (!combined.length) {
      out.innerHTML = `Tidak ditemukan hasil online. Coba kata kunci lain atau tekan <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnBukaGaruda()">🦅 Cari di Garuda</button>.`;
      return;
    }

    out.innerHTML = combined.map(function (h, i) {
      const absShort = h.abstrak ? (h.abstrak.length > 220 ? h.abstrak.slice(0, 220) + "…" : h.abstrak) : "";
      return `
        <div class="mz-pn-online-card" style="padding:11px 12px;margin-bottom:9px;border-radius:12px;border:1px solid var(--mz-lux-edge,rgba(201,161,72,.28));background:var(--mz-lux-card,rgba(0,0,0,.18));">
          <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;flex-wrap:wrap;margin-bottom:3px;">
            <span style="font-size:10px;font-weight:800;letter-spacing:.06em;padding:2px 7px;border-radius:99px;border:1px solid var(--mz-lux-accent,#c9a148);color:var(--mz-lux-accent,#e0b85a);">${esc(h.sumberApi.toUpperCase())}</span>
            ${h.sitasi !== null ? `<span style="font-size:10.5px;opacity:.82;">💬 ${Number(h.sitasi).toLocaleString("id-ID")} sitasi</span>` : ""}
          </div>
          <div style="font-weight:800;font-size:13.5px;line-height:1.35;">${esc(h.judul)}</div>
          <div style="font-size:11.5px;opacity:.84;margin:3px 0;">${esc(h.penulis)} · <b>${esc(h.jurnal)}</b> (${esc(h.tahun)})${h.volHal ? " · " + esc(h.volHal) : ""}</div>
          ${absShort ? `<div style="font-size:11.5px;opacity:.78;line-height:1.45;margin:4px 0 6px;">${esc(absShort)}</div>` : ""}
          ${h.doi ? `<div style="font-size:10.5px;opacity:.75;margin-bottom:6px;">DOI: ${esc(h.doi)}</div>` : ""}
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="mz-exp-cover-edit-btn" onclick="mzPnSimpanOnlineHit(${i})">＋ Simpan ke Pustaka</button>
            ${h.url ? `<button type="button" class="mz-exp-cover-reset-btn" style="display:inline-flex;align-items:center;padding:5px 10px;font-size:11.5px;" onclick="mzPnBukaBrowserMengambang((window.__mzPnOnlineHits[${i}]||{}).url)">📄 Buka PDF / Sumber</button>` : ""}
            ${h.doi ? `<button type="button" class="mz-exp-cover-reset-btn" style="display:inline-flex;align-items:center;padding:5px 10px;font-size:11.5px;" onclick="mzPnBukaBrowserMengambang('https://garuda.kemdiktisaintek.go.id/documents?select=doi&q=' + encodeURIComponent((window.__mzPnOnlineHits[${i}]||{}).doi||''))">🦅 Cek di Garuda</button>` : ""}
            ${h.doi ? `<button type="button" class="mz-exp-cover-reset-btn" style="padding:5px 10px;font-size:11.5px;" onclick="mzPnCariSerupaS2('${esc(h.doi)}')">🔗 Paper Serupa</button>` : ""}
          </div>
        </div>
      `;
    }).join("");
  };

  window.mzPnSimpanOnlineHit = function (idx) {
    const h = (window.__mzPnOnlineHits || [])[idx];
    if (!h) return;
    const list = loadJson(KUNCI_ARTIKEL, []);
    const rawUrl = String(h.url || "");
    const directPdf = h.pdfUrl || (/\.pdf(\?|$)/i.test(rawUrl) ? rawUrl : "");
    const targetFolder = (typeof folderAktif === "string" && folderAktif && folderAktif !== "__ALL__" && folderAktif !== "Semua Artikel")
      ? folderAktif
      : "Metodologi & Umum";
    const item = {
      id: "art_gl_" + Date.now() + "_" + idx,
      judul: h.judul || "Tanpa Judul",
      penulis: h.penulis || "Penulis",
      jurnal: h.jurnal || "-",
      tahun: String(h.tahun || ""),
      vol: h.volHal || "",
      volHal: h.volHal || "",
      doi: h.doi || "",
      url: rawUrl,
      pdfUrl: directPdf,
      kategori: targetFolder,
      kataKunci: h.sumberApi || "global",
      abstrak: h.abstrak || "Diimpor dari " + (h.sumberApi || "Pencarian Global") + (rawUrl ? " (" + rawUrl + ")" : ""),
      isi: h.abstrak || ("Sumber artikel: " + (rawUrl || (h.doi ? "https://doi.org/" + h.doi : "-")) + "\n\nKlik tombol 'PDF Asli' di ruang baca bila tersedia Open Access, atau unggah PDF lokal."),
      dibuatPada: new Date().toISOString()
    };
    list.unshift(item);
    saveJson(KUNCI_ARTIKEL, list);
    if (typeof window.mzPnSyncIDB === "function") window.mzPnSyncIDB();
    if (typeof window.mzPnKirimKeHF === "function") {
      const isiGl = String(item.isi || "").trim();
      window.mzPnKirimKeHF(item, isiGl ? { "1": isiGl } : undefined);
    }
    toast("Tersimpan ke folder " + targetFolder + " (" + (h.sumberApi || "Global") + "): " + item.judul);

    // Lengkapi tautan PDF Open Access & abstrak otomatis di latar belakang lewat OpenAlex bila ada DOI
    if (item.doi && (!item.pdfUrl || !h.abstrak)) {
      fetch("https://api.openalex.org/works/https://doi.org/" + encodeURIComponent(item.doi))
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (w) {
          if (!w) return;
          const oaPdf = (w.best_oa_location && w.best_oa_location.pdf_url) ||
            (w.primary_location && w.primary_location.is_oa && w.primary_location.pdf_url) || "";
          const absText = (!h.abstrak && w.abstract_inverted_index && typeof reconstructOpenAlexAbstract === "function")
            ? reconstructOpenAlexAbstract(w.abstract_inverted_index)
            : "";
          if (!oaPdf && !absText) return;
          const cur = loadJson(KUNCI_ARTIKEL, []);
          const found = cur.find(function (a) { return a.id === item.id; });
          if (!found) return;
          if (oaPdf && !found.pdfUrl) found.pdfUrl = oaPdf;
          if (absText) { found.abstrak = absText; if (!found.isi || found.isi.indexOf("Sumber artikel:") === 0) found.isi = absText; }
          saveJson(KUNCI_ARTIKEL, cur);
          if (typeof window.mzPnSyncIDB === "function") window.mzPnSyncIDB();
          if (typeof window.mzPnKirimKeHF === "function") {
            const isiEnr = String(found.isi || "").trim();
            window.mzPnKirimKeHF(found, isiEnr ? { "1": isiEnr } : undefined);
          }
        })
        .catch(function () {});
    }
  };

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
    const token = (function () { try { return ("").trim(); } catch (e) { return ""; } })();
    const activeEng = (typeof window.mzGetActiveEngine === "function") ? window.mzGetActiveEngine() : "gemini";
    const payload = {
      action: "diskusiLanjutanIlmiah",
      args: [{
        pertanyaanAwal: "", jawabanAwal: "", referensi: [], riwayat: [],
        pertanyaanDiskusi: promptText, aiConfig: { style: "ringkas", modelUtama: activeEng }
      }]
    };
    if (token) payload.token = token;
    const res = await fetch(workerUrl, {
      method: "POST", redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    const data = await res.json().catch(function () { return null; });
    if (!res.ok || !data || data.ok === false) {
      throw new Error((data && data.error) || ("HTTP " + res.status));
    }
    const r = ("result" in data) ? data.result : data;
    if (r && typeof r === "object" && r.berhasil === false) {
      throw new Error(r.error || r.jawaban || "Server AI gagal merespons.");
    }
    return String((r && (typeof r === "string" ? r : (r.jawaban || r.hasil || r.text || r.response))) || "").trim();
  }

  /* ---- 1. Isi Otomatis Matriks dengan AI ---- */
  window.mzPnAutoIsiMatriksAI = async function () {
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const notes = loadJson(KUNCI_MATRIKS, {});
    const st = document.getElementById("mzPnMxStatus");
    if (!arts.length) { toast("Belum ada artikel Pustaka untuk diisi AI."); return; }

    let done = 0;
    for (let i = 0; i < arts.length; i++) {
      const a = arts[i];
      const cur = notes[a.id] || {};
      if (cur.tujuan && cur.teori && cur.metode && cur.temuan && cur.kelebihan && cur.celah && cur.relevansi) continue;
      if (st) st.textContent = "⏳ AI mengisi " + (i + 1) + "/" + arts.length + ": " + String(a.judul || "").slice(0, 28) + "...";
      const teks = String(a.abstrak || a.isi || "").slice(0, 2800);
      try {
        const prompt = "Kembalikan HANYA objek JSON valid tanpa markdown dengan 7 kunci singkat (maks 1 kalimat tiap kunci, kecuali relevansi angka 1-5): " +
          "{\"tujuan\":\"...\",\"teori\":\"...\",\"metode\":\"...\",\"temuan\":\"...\",\"kelebihan\":\"...\",\"celah\":\"...\",\"relevansi\":\"4\"}.\n\n" +
          "JUDUL: " + a.judul + "\nPENULIS: " + (a.penulis || "-") + "\nTEKS:\n" + teks;
        const raw = await askAi(prompt);
        const m = raw.match(/\{[\s\S]*\}/);
        let obj = null;
        if (m) { try { obj = JSON.parse(m[0]); } catch (e) {} }
        if (obj) {
          const rv = String(obj.relevansi || "").match(/[1-5]/);
          notes[a.id] = Object.assign({}, cur, {
            tujuan: cur.tujuan || String(obj.tujuan || "").trim(),
            teori: cur.teori || String(obj.teori || "").trim(),
            metode: cur.metode || String(obj.metode || "").trim(),
            temuan: cur.temuan || String(obj.temuan || "").trim(),
            kelebihan: cur.kelebihan || String(obj.kelebihan || "").trim(),
            celah: cur.celah || String(obj.celah || "").trim(),
            relevansi: cur.relevansi || (rv ? rv[0] : "")
          });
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
    const _allArts = loadJson(KUNCI_ARTIKEL, []);
    const _delArt = _allArts.find(function (a) { return a.id === id; });
    saveJson(KUNCI_ARTIKEL, _allArts.filter(function (a) { return a.id !== id; }));
    if (_delArt && typeof window.mzPnHapusDariHF === "function") window.mzPnHapusDariHF(_delArt);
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
    const token = (function () { try { return ("").trim(); } catch (e) { return ""; } })();
    const activeEng = (typeof window.mzGetActiveEngine === "function") ? window.mzGetActiveEngine() : "gemini";
    const payload = {
      action: "diskusiLanjutanIlmiah",
      args: [{
        pertanyaanAwal: "", jawabanAwal: "", referensi: [], riwayat: [],
        pertanyaanDiskusi: promptText, aiConfig: { style: "ringkas", modelUtama: activeEng }
      }]
    };
    if (token) payload.token = token;
    const res = await fetch(workerUrl, {
      method: "POST", redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    const data = await res.json().catch(function () { return null; });
    if (!res.ok || !data || data.ok === false) {
      throw new Error((data && data.error) || ("HTTP " + res.status));
    }
    const r = ("result" in data) ? data.result : data;
    if (r && typeof r === "object" && r.berhasil === false) {
      throw new Error(r.error || r.jawaban || "Server AI gagal merespons.");
    }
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
    if (typeof window.mzPnKirimKeHF === "function" && window.mzPnGetUser && window.mzPnGetUser()) {
      added.slice(0, 5).forEach(function (ea) {
        const isiEa = String(ea.isi || "").trim();
        window.mzPnKirimKeHF(ea, isiEa ? { "1": isiEa } : undefined);
      });
    }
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

    if (grid) { grid.classList.add("mz-pn-grid-hidden"); grid.style.setProperty("display", "none", "important"); }
    if (searchBar) searchBar.style.display = "none";
    wrap.style.setProperty("display", "flex", "important"); wrap.scrollTop = 0;

    ["mzPnCmdKoleksi","mzPnCmdPusat","mzPnCmdLab","mzPnCmdRef","mzPnCmdPustaka","mzPnCmdDraf","mzPnCmdMatriks","mzPnCmdOnline","mzPnCmdBackup","mzPnCmdMulti","mzPnCmdPeta","mzPnCmdPublik","mzPnCmdStudio","mzPnCmdStatistik","mzPnCmdAngket"].forEach(function (id) {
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
    const token = (function () { try { return ("").trim(); } catch (e) { return ""; } })();
    const prompt = "ATURAN: Jawab singkat, tajam, tanpa simbol # atau *.\n" +
      "Lakukan AUDIT ILMIAH terhadap artikel berikut dalam 4 poin:\n" +
      "1. Kekuatan Bukti & Metodologi (Kuat / Sedang / Terbatas + alasan)\n" +
      "2. Posisi Kajian (Mendukung arus utama / Alternatif / Mengkritisi)\n" +
      "3. Potensi Bias / Keterbatasan\n" +
      "4. 1 Kalimat Siap Kutip untuk Bab II / IV\n\n" +
      "JUDUL: " + art.judul + "\nPENULIS: " + (art.penulis || "-") + " (" + (art.tahun || "-") + ")\n" +
      "TEKS: " + String(art.abstrak || art.isi || "").slice(0, 3200);
    try {
      const activeEng = (typeof window.mzGetActiveEngine === "function") ? window.mzGetActiveEngine() : "gemini";
      const payload = {
        action: "diskusiLanjutanIlmiah",
        args: [{ pertanyaanAwal: "", jawabanAwal: "", referensi: [], riwayat: [], pertanyaanDiskusi: prompt, aiConfig: { style: "ringkas", modelUtama: activeEng } }]
      };
      if (token) payload.token = token;
      const res = await fetch(workerUrl, { method: "POST", redirect: "follow", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
      const data = await res.json().catch(function () { return null; });
      if (!res.ok || !data || data.ok === false) {
        throw new Error((data && data.error) || ("HTTP " + res.status));
      }
      const r = ("result" in data) ? data.result : data;
      if (r && typeof r === "object" && r.berhasil === false) {
        throw new Error(r.error || r.jawaban || "Server AI gagal merespons.");
      }
      const txt = String((r && (typeof r === "string" ? r : (r.jawaban || r.hasil || r.text || r.response))) || "").trim();
      if (!txt) throw new Error("Respons AI kosong.");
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

    if (grid) { grid.classList.add("mz-pn-grid-hidden"); grid.style.setProperty("display", "none", "important"); }
    if (searchBar) searchBar.style.display = "none";
    wrap.style.setProperty("display", "flex", "important"); wrap.scrollTop = 0;

    ["mzPnCmdKoleksi","mzPnCmdPusat","mzPnCmdLab","mzPnCmdRef","mzPnCmdPustaka","mzPnCmdDraf","mzPnCmdMatriks","mzPnCmdOnline","mzPnCmdBackup","mzPnCmdMulti","mzPnCmdPeta","mzPnCmdPublik","mzPnCmdStudio","mzPnCmdStatistik","mzPnCmdAngket"].forEach(function (id) {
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
  const MZ_STUDIO_THEMES = (function () {
    const names = [
      // 1-20: Pesantren & Klasik Islami
      ["emerald_gold", "Emerald Gold"], ["zamrud_madinah", "Zamrud Madinah"], ["parchment_turats", "Turats Parchment"], ["khat_andalus", "Khat Andalus"],
      ["hijau_pesantren", "Hijau Pesantren"], ["sutra_hijaz", "Sutra Hijaz"], ["emas_nabawi", "Emas Nabawi"], ["marmer_nabawi", "Marmer Nabawi"],
      ["kubah_aqsa", "Kubah Aqsa"], ["tint_qalam", "Tinta Qalam"], ["safran_fustat", "Safran Fustat"], ["zaitun_syam", "Zaitun Syam"],
      ["kurma_madinah", "Kurma Madinah"], ["pualam_cordoba", "Pualam Cordoba"], ["nilam_baghdad", "Nilam Baghdad"], ["langit_fajar", "Langit Fajar"],
      ["rembang_maghrib", "Rembang Maghrib"], ["malam_qiyam", "Malam Qiyam"], ["firdaus_sage", "Firdaus Sage"], ["manuskrip_kuno", "Manuskrip Kuno"],
      // 21-40: Akademik & Jurnal Elegan
      ["royal_navy", "Royal Navy"], ["oxford_blue", "Oxford Blue"], ["cambridge_teal", "Cambridge Teal"], ["harvard_crimson", "Harvard Crimson"],
      ["slate_scholar", "Slate Scholar"], ["ivory_thesis", "Ivory Thesis"], ["charcoal_paper", "Charcoal Paper"], ["graphite_ink", "Graphite Ink"],
      ["library_oak", "Library Oak"], ["burgundy_folio", "Burgundy Folio"], ["prussian_desk", "Prussian Desk"], ["sepia_archive", "Sepia Archive"],
      ["academic_plum", "Academic Plum"], ["sage_journal", "Sage Journal"], ["cobalt_review", "Cobalt Review"], ["stone_monograph", "Stone Monograph"],
      ["linen_abstract", "Linen Abstract"], ["steel_citation", "Steel Citation"], ["indigo_campus", "Indigo Campus"], ["amber_library", "Amber Library"],
      // 41-60: Nusantara & Alam
      ["sogan_jawa", "Sogan Jawa"], ["batik_parang", "Batik Parang"], ["jati_jepara", "Jati Jepara"], ["merapi_mist", "Merapi Mist"],
      ["rimba_borneo", "Rimba Borneo"], ["samudra_nusa", "Samudra Nusa"], ["senja_bali", "Senja Bali"], ["kabut_bromo", "Kabut Bromo"],
      ["padi_menguning", "Padi Menguning"], ["daun_kelor", "Daun Kelor"], ["tanah_liat", "Tanah Liat"], ["cendana_timur", "Cendana Timur"],
      ["kopi_gayo", "Kopi Gayo"], ["teh_preanger", "Teh Preanger"], ["kayu_manis", "Kayu Manis"], ["pandan_wangi", "Pandan Wangi"],
      ["terumbu_karimun", "Terumbu Karimun"], ["ombak_parangtritis", "Ombak Parangtritis"], ["mentari_pagi", "Mentari Pagi"], ["gerimis_senja", "Gerimis Senja"],
      // 61-80: Pastel & Minimalis Lembut
      ["cream_minimal", "Cream Minimal"], ["blush_soft", "Blush Soft"], ["lavender_mist", "Lavender Mist"], ["sky_breeze", "Sky Breeze"],
      ["mint_whisper", "Mint Whisper"], ["peach_paper", "Peach Paper"], ["sand_dune", "Sand Dune"], ["rose_quartz", "Rose Quartz"],
      ["lilac_cloud", "Lilac Cloud"], ["butter_silk", "Butter Silk"], ["ice_porcelain", "Ice Porcelain"], ["pearl_gray", "Pearl Gray"],
      ["apricot_glow", "Apricot Glow"], ["pistachio_light", "Pistachio Light"], ["periwinkle_soft", "Periwinkle Soft"], ["cotton_candy", "Cotton Candy"],
      ["oat_milk", "Oat Milk"], ["warm_alabaster", "Warm Alabaster"], ["dusty_rose", "Dusty Rose"], ["seafoam_calm", "Seafoam Calm"],
      // 81-100: Modern, Mewah & Tegas
      ["minimal_midnight", "Minimal Midnight"], ["obsidian_gold", "Obsidian Gold"], ["cyber_teal", "Cyber Teal"], ["aurora_violet", "Aurora Violet"],
      ["sunset_coral", "Sunset Coral"], ["electric_indigo", "Electric Indigo"], ["emerald_noir", "Emerald Noir"], ["ruby_velvet", "Ruby Velvet"],
      ["copper_bronze", "Copper Bronze"], ["silver_frost", "Silver Frost"], ["nordic_fjord", "Nordic Fjord"], ["tokyo_sakura", "Tokyo Sakura"],
      ["kyoto_moss", "Kyoto Moss"], ["graphite_lime", "Graphite Lime"], ["velvet_wine", "Velvet Wine"], ["ocean_abyss", "Ocean Abyss"],
      ["solar_amber", "Solar Amber"], ["metro_carbon", "Metro Carbon"], ["plum_aurora", "Plum Aurora"], ["pure_monochrome", "Pure Monochrome"]
    ];
    function hslToHex(h, s, l) {
      h = ((h % 360) + 360) % 360; s /= 100; l /= 100;
      const a = s * Math.min(l, 1 - l);
      const f = function (n) {
        const k = (n + h / 30) % 12;
        const c = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * c).toString(16).padStart(2, "0");
      };
      return "#" + f(0) + f(8) + f(4);
    }
    const baseHue = [
      158,152,38,24,142,165,42,35,44,210,36,88,28,32,225,205,18,238,118,34,
      216,220,182,350,210,40,220,215,28,345,208,32,290,135,218,35,36,204,232,38,
      28,22,26,195,148,200,14,22,48,132,16,32,20,120,24,145,188,204,34,212,
      38,348,265,200,152,22,36,342,272,48,195,210,24,98,228,332,38,36,345,168,
      224,42,182,268,12,235,160,348,24,212,196,344,128,88,336,206,36,220,292,0
    ];
    const obj = {};
    names.forEach(function (pair, idx) {
      const id = pair[0], label = pair[1];
      const h = baseHue[idx] || ((idx * 37) % 360);
      const isLight = (idx >= 60 && idx < 80) || [2, 7, 13, 25, 31, 36, 48].indexOf(idx) !== -1;
      const isMono = idx === 99;
      if (isMono) {
        obj[id] = { label: label, bg1: "#141414", bg2: "#2d2d2d", accent: "#e5e5e5", text: "#ffffff", sub: "#d4d4d4" };
      } else if (isLight) {
        obj[id] = {
          label: label,
          bg1: hslToHex(h, 38, 95),
          bg2: hslToHex(h + 10, 32, 87),
          accent: hslToHex(h, 58, 30),
          text: hslToHex(h, 30, 14),
          sub: hslToHex(h, 20, 28)
        };
      } else {
        obj[id] = {
          label: label,
          bg1: hslToHex(h, 46, 13),
          bg2: hslToHex(h + 14, 48, 23),
          accent: hslToHex((h + 38) % 360, 72, 66),
          text: "#f8f6f0",
          sub: hslToHex(h, 18, 84)
        };
      }
    });
    // Tetap pertahankan 4 warna favorit klasik persis
    obj.emerald_gold = { label: "Emerald Gold", bg1: "#0d281f", bg2: "#1b4d3e", accent: "#e0be68", text: "#f7f3e8", sub: "#cbd5d0" };
    obj.royal_navy = { label: "Royal Navy", bg1: "#0f1e36", bg2: "#1d3557", accent: "#eab308", text: "#f8fafc", sub: "#cbd5e1" };
    obj.parchment_turats = { label: "Turats Parchment", bg1: "#f5ebd6", bg2: "#e8d6b3", accent: "#7c5319", text: "#261e12", sub: "#5a4628" };
    obj.minimal_midnight = { label: "Minimal Midnight", bg1: "#0b0d12", bg2: "#1c2029", accent: "#d4af37", text: "#f5f5f4", sub: "#a8a29e" };
    return obj;
  })();

  let _mzStAlign = "center";
  let _mzStLastId = "mzPnStBody";
  let _mzStLastRange = null;
  let _mzStLineH = 1.45;
  let _mzStBaseColor = "";

  function saveStRange() {
    const sel = window.getSelection ? window.getSelection() : null;
    if (!sel || !sel.rangeCount) return;
    const rng = sel.getRangeAt(0);
    const node = rng.commonAncestorContainer;
    const el = node.nodeType === 1 ? node : node.parentElement;
    const ed = el && el.closest ? el.closest(".mz-st-rich-ed") : null;
    if (ed) {
      _mzStLastId = ed.id;
      _mzStLastRange = rng.cloneRange();
      syncStFmtBtns();
    }
  }
  ["mouseup", "keyup", "focusin", "touchend", "input", "selectionchange"].forEach(function (evName) {
    document.addEventListener(evName, saveStRange);
  });

  function syncStFmtBtns() {
    try {
      const b = document.getElementById("mzStBtnB");
      const i = document.getElementById("mzStBtnI");
      const u = document.getElementById("mzStBtnU");
      const setBtn = function (btn, on) {
        if (!btn) return;
        btn.classList.toggle("is-active", !!on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      };
      const sel = window.getSelection ? window.getSelection() : null;
      let inStudio = false;
      if (sel && sel.rangeCount) {
        const n = sel.getRangeAt(0).commonAncestorContainer;
        const el = n.nodeType === 1 ? n : n.parentElement;
        inStudio = !!(el && el.closest && el.closest(".mz-st-rich-ed"));
      }
      if (!inStudio && !document.activeElement?.closest?.(".mz-st-rich-ed")) return;
      setBtn(b, document.queryCommandState("bold"));
      setBtn(i, document.queryCommandState("italic"));
      setBtn(u, document.queryCommandState("underline"));
      ["Left","Center","Right","Justify"].forEach(function (k) {
        setBtn(document.getElementById("mzStAl" + k), k.toLowerCase() === _mzStAlign);
      });
    } catch (e) {}
  }

  function restoreStRange(requireSel) {
    const sel = window.getSelection ? window.getSelection() : null;
    if (!sel) return null;
    const ed = document.getElementById(_mzStLastId) || document.getElementById("mzPnStBody");
    if (_mzStLastRange) {
      try {
        sel.removeAllRanges();
        sel.addRange(_mzStLastRange.cloneRange());
      } catch (e) {}
    } else if (ed) {
      ed.focus();
      const r = document.createRange();
      r.selectNodeContents(ed);
      r.collapse(false);
      sel.removeAllRanges();
      sel.addRange(r);
    }
    if (requireSel && sel.isCollapsed) {
      return sel; // Tetap izinkan toggle format aktif untuk ketikan berikutnya
    }
    return sel;
  }

  window.mzPnStudioSetAlign = function (al) {
    _mzStAlign = al;
    ["Left","Center","Right","Justify"].forEach(function (k) {
      const b = document.getElementById("mzStAl" + k);
      const on = k.toLowerCase() === al;
      if (b) { b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", on ? "true" : "false"); }
    });
    window.mzPnStudioDraw();
  };

  window.mzPnStudioCmd = function (cmd) {
    const ed = document.getElementById(_mzStLastId) || document.getElementById("mzPnStBody");
    if (ed) ed.focus();
    restoreStRange(false);
    try { document.execCommand(cmd, false, null); } catch (e) {}
    saveStRange();
    syncStFmtBtns();
    setTimeout(syncStFmtBtns, 0);
    setTimeout(syncStFmtBtns, 45);
    window.mzPnStudioDraw();
  };

  window.mzPnStudioStyleSel = function (prop, val) {
    const ed = document.getElementById(_mzStLastId) || document.getElementById("mzPnStBody");
    if (ed) ed.focus();
    const sel = restoreStRange(true);
    if (!sel || !sel.rangeCount) return;
    if (sel.isCollapsed) {
      if (prop === "color") {
        _mzStBaseColor = val;
        if (ed) ed.style.color = val;
        window.mzPnStudioDraw();
        if (typeof toast === "function") toast("Warna diterapkan ke seluruh kolom aktif (atau blok sebagian teks dulu).");
      } else {
        if (typeof toast === "function") toast("Blok teks dulu di Judul / Kutipan / Penulis untuk memformat bagian itu saja.");
      }
      return;
    }
    const rng = sel.getRangeAt(0);
    const sp = document.createElement("span");
    sp.style[prop] = val;
    try { rng.surroundContents(sp); } catch (e) { sp.appendChild(rng.extractContents()); rng.insertNode(sp); }
    if (ed && typeof ed.focus === "function") { try { ed.focus({ preventScroll: true }); } catch (e) {} }
    sel.removeAllRanges();
    const nr = document.createRange();
    nr.selectNodeContents(sp);
    sel.addRange(nr);
    _mzStLastRange = nr.cloneRange();
    setTimeout(function () {
      try {
        if (ed) ed.focus({ preventScroll: true });
        const s2 = window.getSelection();
        if (s2 && _mzStLastRange) { s2.removeAllRanges(); s2.addRange(_mzStLastRange.cloneRange()); }
      } catch (e) {}
      syncStFmtBtns();
    }, 10);
    syncStFmtBtns();
    window.mzPnStudioDraw();
  };

  window.mzPnStudioSetLineH = function (val) {
    const n = parseFloat(val);
    if (!isNaN(n) && n >= 0.9 && n <= 3.0) {
      _mzStLineH = n;
      document.querySelectorAll(".mz-st-rich-ed").forEach(function (el) {
        el.style.lineHeight = String(n);
      });
      window.mzPnStudioDraw();
    }
  };

  function renderStudioPanel(bodyEl) {
    const arts = loadJson(KUNCI_ARTIKEL, []);
    const first = arts[0] || { judul: "Integrasi Maqashid al-Syariah dalam Fatwa Modern", penulis: "Dr. H. Ahmad Fauzi", jurnal: "Jurnal Al-Ahkam", tahun: "2024", abstrak: "Prinsip maqashid al-syariah diterapkan secara proporsional tanpa meninggalkan kaidah ushul fikih klasik." };
    const opts = arts.map(function (a, i) {
      return `<option value="${i}">${esc((a.judul || "").slice(0, 60))}</option>`;
    }).join("");
    const themeKeys = Object.keys(MZ_STUDIO_THEMES);
    const themeOpts = themeKeys.map(function (k, idx) {
      return `<option value="${k}">${idx + 1}. ${esc(MZ_STUDIO_THEMES[k].label)}</option>`;
    }).join("");

    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card">
        <div class="mz-pn-studio-grid">
          <div class="mz-pn-edit-form">
            <label>Tarik dari Pustaka Artikel<select id="mzPnStPick" onchange="mzPnStudioLoadArt(this.value)"><option value="">— Pilih artikel —</option>${opts}</select></label>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <label>Tema Poster (${themeKeys.length} Tema)<select id="mzPnStTheme" onchange="mzPnStudioDraw()">${themeOpts}</select></label>
              <label>Ukuran Kanvas<select id="mzPnStRatio" onchange="mzPnStudioDraw()">
                <option value="1:1">1:1 (Feed IG / WA)</option>
                <option value="4:5">4:5 (Portrait)</option>
                <option value="9:16">9:16 (Story)</option>
              </select></label>
            </div>

            <!-- Toolbar Edit Poster 2 Baris Rapi & Seragam (Berlaku per teks yang diblok!) -->
            <div class="mz-st-toolbar">
              <div class="mz-st-tb-row1">
                <select id="mzPnStFont" class="mz-pn-fmt-select" onmousedown="event.stopPropagation()" onchange="mzPnStudioStyleSel('fontFamily',this.value)" title="Terapkan font ke teks yang diblok">
                  <option value='Georgia, "Amiri", serif'>Georgia</option>
                  <option value='"Times New Roman", "Amiri", serif'>Times New Roman</option>
                  <option value='"Amiri", Georgia, serif'>Amiri (Arab)</option>
                  <option value='"Garamond", serif'>Garamond</option>
                  <option value='Arial, sans-serif'>Arial</option>
                  <option value='"Plus Jakarta Sans", sans-serif'>Plus Jakarta Sans</option>
                  <option value='"Courier New", monospace'>Courier New</option>
                </select>
                <label class="mz-pn-fmt-num" title="Ukuran font teks yang diblok (px) + Enter">
                  <span>px</span>
                  <input id="mzPnStSelSize" type="number" min="12" max="76" step="1" value="28" onchange="mzPnStudioStyleSel('fontSize',this.value+'px')" onkeydown="if(event.key==='Enter'){event.preventDefault();mzPnStudioStyleSel('fontSize',this.value+'px');}">
                </label>
                <label class="mz-pn-fmt-num" title="Spasi antarbaris poster (1.0–2.6)">
                  <span>Spasi</span>
                  <input id="mzPnStLineH" type="number" min="0.9" max="3.0" step="0.05" value="1.45" oninput="mzPnStudioSetLineH(this.value)" onchange="mzPnStudioSetLineH(this.value)">
                </label>
                <label class="mz-st-color-wrap" title="Warna font (untuk teks yang diblok atau kolom aktif)">
                  <span>A</span>
                  <input id="mzPnStColor" type="color" value="#1e1610" onmousedown="event.stopPropagation()" onchange="mzPnStudioStyleSel('color',this.value)">
                </label>
              </div>
              <div class="mz-st-tb-row2">
                <button type="button" id="mzStAlLeft" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Rata Kiri" onclick="mzPnStudioSetAlign('left')">≡L</button>
                <button type="button" id="mzStAlCenter" class="mz-pn-act-btn is-active" aria-pressed="true" onmousedown="event.preventDefault()" title="Rata Tengah" onclick="mzPnStudioSetAlign('center')">≡C</button>
                <button type="button" id="mzStAlRight" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Rata Kanan" onclick="mzPnStudioSetAlign('right')">≡R</button>
                <button type="button" id="mzStAlJustify" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Rata Kiri-Kanan (Justify)" onclick="mzPnStudioSetAlign('justify')">≡J</button>
                <button type="button" id="mzStBtnB" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Tebalkan teks yang diblok" onclick="mzPnStudioCmd('bold')"><b>B</b></button>
                <button type="button" id="mzStBtnI" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Miringkan teks yang diblok" onclick="mzPnStudioCmd('italic')"><i>I</i></button>
                <button type="button" id="mzStBtnU" class="mz-pn-act-btn" onmousedown="event.preventDefault()" title="Garis bawah teks yang diblok" onclick="mzPnStudioCmd('underline')"><u>U</u></button>
              </div>
            </div>

            <div class="mz-pn-rich-field"><div class="mz-pn-rich-lbl">Judul Poster (bisa blok &amp; format sebagian teks)</div><div id="mzPnStTitle" class="mz-st-rich-ed" contenteditable="true" oninput="mzPnStudioDraw()">${esc(first.judul)}</div></div>
            <div class="mz-pn-rich-field"><div class="mz-pn-rich-lbl">Kutipan / Intisari (bisa blok &amp; format sebagian teks)</div><div id="mzPnStBody" class="mz-st-rich-ed is-body" contenteditable="true" oninput="mzPnStudioDraw()">${esc(first.abstrak || first.isi || "")}</div></div>
            <div class="mz-pn-rich-field"><div class="mz-pn-rich-lbl">Penulis · Jurnal · Tahun (bisa blok &amp; format sebagian teks)</div><div id="mzPnStMeta" class="mz-st-rich-ed" contenteditable="true" oninput="mzPnStudioDraw()">${esc((first.penulis || "-") + " · " + (first.jurnal || "") + " (" + (first.tahun || "") + ")")}</div></div>
            <button type="button" class="is-gold" style="margin-top:4px;" onclick="mzPnStudioDownload()">⬇ Unduh Poster PNG</button>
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
    const tEl = document.getElementById("mzPnStTitle");
    const bEl = document.getElementById("mzPnStBody");
    const mEl = document.getElementById("mzPnStMeta");
    if (tEl) tEl.textContent = a.judul || "";
    if (bEl) bEl.textContent = (a.abstrak || a.isi || "").slice(0, 320);
    if (mEl) mEl.textContent = (a.penulis || "-") + " · " + (a.jurnal || "") + " (" + (a.tahun || "") + ")";
    window.mzPnStudioDraw();
  };

  // Parse contenteditable HTML menjadi token kata berformat (bold, italic, underline, font, size)
  function extractRichTokens(el, baseFont, baseSize, baseBold, baseItalic) {
    const tokens = [];
    if (!el) return tokens;
    const walk = function (node, st) {
      if (node.nodeType === 3) {
        const parts = node.textContent.replace(/\r/g, "").split(/(\s+)/);
        parts.forEach(function (p) {
          if (!p) return;
          if (p.indexOf("\n") !== -1) {
            p.split("\n").forEach(function (sub, idx) {
              if (idx > 0) tokens.push({ br: true });
              if (sub.trim()) tokens.push(Object.assign({ text: sub }, st));
            });
          } else if (/^\s+$/.test(p)) {
            if (tokens.length && !tokens[tokens.length - 1].br) tokens.push(Object.assign({ text: " ", space: true }, st));
          } else {
            tokens.push(Object.assign({ text: p }, st));
          }
        });
        return;
      }
      if (node.nodeType !== 1) return;
      const tag = node.tagName.toUpperCase();
      if (tag === "BR") { tokens.push({ br: true }); return; }
      const next = Object.assign({}, st);
      if (tag === "B" || tag === "STRONG") next.bold = true;
      if (tag === "I" || tag === "EM") next.italic = true;
      if (tag === "U") next.underline = true;
      if (node.style) {
        if (node.style.fontWeight === "bold" || Number(node.style.fontWeight) >= 600) next.bold = true;
        if (node.style.fontStyle === "italic") next.italic = true;
        if (node.style.textDecoration && node.style.textDecoration.indexOf("underline") !== -1) next.underline = true;
        if (node.style.fontFamily) next.font = node.style.fontFamily;
        if (node.style.fontSize) {
          const px = parseFloat(node.style.fontSize);
          if (!isNaN(px) && px >= 10) next.size = px;
        }
        if (node.style.color) next.color = node.style.color;
      }
      if (tag === "FONT" && node.getAttribute("color")) next.color = node.getAttribute("color");
      const isBlock = (tag === "DIV" || tag === "P");
      if (isBlock && tokens.length && !tokens[tokens.length - 1].br) tokens.push({ br: true });
      node.childNodes.forEach(function (ch) { walk(ch, next); });
      if (isBlock && tokens.length && !tokens[tokens.length - 1].br) tokens.push({ br: true });
    };
    walk(el, { font: baseFont, size: baseSize, bold: baseBold, italic: baseItalic, underline: false });
    return tokens;
  }

  function layoutRichLines(ctx, tokens, maxW) {
    const lines = [];
    let cur = [], curW = 0;
    const setFont = function (tk) {
      ctx.font = (tk.italic ? "italic " : "") + (tk.bold ? "bold " : "") + Math.round(tk.size) + "px " + tk.font;
    };
    tokens.forEach(function (tk) {
      if (tk.br) {
        lines.push({ items: cur, w: curW, isParaEnd: true });
        cur = []; curW = 0;
        return;
      }
      setFont(tk);
      const tw = ctx.measureText(tk.text).width;
      if (tk.space && !cur.length) return;
      if (!tk.space && cur.length && curW + tw > maxW) {
        // Trim trailing space
        while (cur.length && cur[cur.length - 1].space) { curW -= cur.pop().w; }
        lines.push({ items: cur, w: curW, isParaEnd: false });
        cur = []; curW = 0;
      }
      cur.push(Object.assign({ w: tw }, tk));
      curW += tw;
    });
    if (cur.length) {
      while (cur.length && cur[cur.length - 1].space) { curW -= cur.pop().w; }
      lines.push({ items: cur, w: curW, isParaEnd: true });
    }
    return lines;
  }

  function drawRichBlock(ctx, lines, xLeft, maxW, startY, lineH, align, color) {
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.textAlign = "left";
    let y = startY;
    lines.forEach(function (ln) {
      if (!ln.items.length) { y += Math.round(lineH * 0.55); return; }
      const wordsOnly = ln.items.filter(function (it) { return !it.space; });
      const spaceCount = ln.items.filter(function (it) { return it.space; }).length;
      const useJustify = (align === "justify" && !ln.isParaEnd && wordsOnly.length > 1 && spaceCount > 0);
      const extraGap = useJustify ? Math.max(0, (maxW - ln.w) / spaceCount) : 0;
      let x = xLeft;
      if (align === "center") x = xLeft + (maxW - ln.w) / 2;
      else if (align === "right") x = xLeft + (maxW - ln.w);
      ln.items.forEach(function (it) {
        const tkColor = it.color || color;
        ctx.fillStyle = tkColor;
        ctx.strokeStyle = tkColor;
        ctx.font = (it.italic ? "italic " : "") + (it.bold ? "bold " : "") + Math.round(it.size) + "px " + it.font;
        if (!it.space) {
          ctx.fillText(it.text, x, y);
          if (it.underline) {
            ctx.lineWidth = Math.max(1.2, it.size / 18);
            ctx.beginPath();
            ctx.moveTo(x, y + 3);
            ctx.lineTo(x + it.w, y + 3);
            ctx.stroke();
          }
        }
        x += it.w + (it.space ? extraGap : 0);
      });
      y += lineH;
    });
    return y;
  }

  window.mzPnStudioDraw = function () {
    const c = document.getElementById("mzPnStudioCanvas");
    if (!c) return;
    const ratio = document.getElementById("mzPnStRatio")?.value || "1:1";
    const theme = document.getElementById("mzPnStTheme")?.value || "emerald_gold";
    const baseFont = 'Georgia, "Amiri", serif';

    const w = 720;
    const h = ratio === "4:5" ? 900 : (ratio === "9:16" ? 1280 : 720);
    c.width = w; c.height = h;
    const ctx = c.getContext("2d");

    const palettes = MZ_STUDIO_THEMES[theme] || MZ_STUDIO_THEMES.emerald_gold;
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, palettes.bg1);
    grad.addColorStop(1, palettes.bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Bingkai ganda + ornamen sudut tipis elegan
    const bx = 34, by = 34, bw = w - 68, bh = h - 78;
    ctx.strokeStyle = palettes.accent;
    ctx.lineWidth = 3;
    ctx.strokeRect(bx, by, bw, bh);
    ctx.lineWidth = 1;
    ctx.strokeRect(bx + 10, by + 10, bw - 20, bh - 20);
    const cm = 14;
    ctx.fillStyle = palettes.accent;
    ctx.fillRect(bx - 3, by - 3, cm, 3); ctx.fillRect(bx - 3, by - 3, 3, cm);
    ctx.fillRect(bx + bw - cm + 3, by - 3, cm, 3); ctx.fillRect(bx + bw, by - 3, 3, cm);
    ctx.fillRect(bx - 3, by + bh, cm, 3); ctx.fillRect(bx - 3, by + bh - cm + 3, 3, cm);
    ctx.fillRect(bx + bw - cm + 3, by + bh, cm, 3); ctx.fillRect(bx + bw, by + bh - cm + 3, 3, cm);

    const padX = 76;
    const maxW = w - padX * 2;

    const tLines = layoutRichLines(ctx, extractRichTokens(document.getElementById("mzPnStTitle"), baseFont, 36, true, false), maxW);
    const bLines = layoutRichLines(ctx, extractRichTokens(document.getElementById("mzPnStBody"), baseFont, 23, false, false), maxW);
    const mLines = layoutRichLines(ctx, extractRichTokens(document.getElementById("mzPnStMeta"), "sans-serif", 19, true, false), maxW);

    const lhScale = (parseFloat(document.getElementById('mzPnStLineH')?.value) || _mzStLineH || 1.45) / 1.45;
    const tLH = Math.round(46 * lhScale), bLH = Math.round(35 * lhScale), mLH = Math.round(26 * lhScale);
    const totalH = tLines.length * tLH + 22 + 3 + 34 + bLines.length * bLH;
    const usableTop = by + 44;
    const usableBot = (by + bh) - mLines.length * mLH - 36;
    let y = Math.max(usableTop + 34, usableTop + ((usableBot - usableTop) - totalH) / 2 + 30);

    y = drawRichBlock(ctx, tLines, padX, maxW, y, tLH, _mzStAlign === "justify" ? "center" : _mzStAlign, palettes.text);
    ctx.fillStyle = palettes.accent;
    const divX = _mzStAlign === "left" ? padX : (_mzStAlign === "right" ? (padX + maxW - 104) : (w / 2 - 52));
    ctx.fillRect(divX, y - tLH + 40, 104, 2.5);
    y += 30;
    drawRichBlock(ctx, bLines, padX, maxW, y, bLH, _mzStAlign, palettes.sub);

    const fy = (by + bh) - 20 - (mLines.length - 1) * mLH;
    drawRichBlock(ctx, mLines, padX, maxW, fy, mLH, _mzStAlign === "justify" ? "center" : _mzStAlign, palettes.accent);

    // Watermark kecil & sederhana di pojok kiri bawah DI LUAR border/bingkai
    ctx.save();
    ctx.globalAlpha = 0.68;
    ctx.fillStyle = palettes.sub;
    ctx.font = "500 12px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("Santri AI · Maktabah Zuhry", 36, h - 18);
    ctx.restore();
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


/* =========================================================
   PENELITIAN v103: LAB STATISTIK OFFLINE & ANGKET R&D
   1. Lab Statistik (Deskriptif, Uji-t Paired/Independen, N-Gain,
      Korelasi Pearson + Regresi Linear, Cronbach's Alpha, Grafik Canvas)
   2. Pembuat Angket & Validasi Ahli R&D (Skala Likert 1-4 / 1-5,
      multi-responden offline, persentase kelayakan, ekspor CSV,
      kirim matriks skor langsung ke Cronbach's Alpha)
========================================================= */
(function initPenelitianV103() {
  const KUNCI_ANGKET = "mzai_penelitian_angket_v103";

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
  function fmt(n, d) {
    if (!Number.isFinite(n)) return "-";
    return n.toFixed(d == null ? 3 : d);
  }
  function parseNums(txt) {
    return String(txt || "")
      .replace(/;/g, ",")
      .split(/[\s,]+/)
      .map(function (s) { return s.trim().replace(",", "."); })
      .filter(Boolean)
      .map(Number)
      .filter(Number.isFinite);
  }
  function mean(arr) {
    if (!arr.length) return NaN;
    return arr.reduce(function (a, b) { return a + b; }, 0) / arr.length;
  }
  function variance(arr, sample) {
    if (arr.length < (sample ? 2 : 1)) return NaN;
    const m = mean(arr);
    const ss = arr.reduce(function (s, x) { return s + (x - m) * (x - m); }, 0);
    return ss / (sample ? arr.length - 1 : arr.length);
  }
  function std(arr, sample) {
    return Math.sqrt(variance(arr, sample !== false));
  }
  function median(arr) {
    if (!arr.length) return NaN;
    const s = arr.slice().sort(function (a, b) { return a - b; });
    const mid = Math.floor(s.length / 2);
    return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
  }
  function modes(arr) {
    if (!arr.length) return "-";
    const cnt = {};
    let best = 0;
    arr.forEach(function (x) {
      const k = String(x);
      cnt[k] = (cnt[k] || 0) + 1;
      if (cnt[k] > best) best = cnt[k];
    });
    if (best <= 1) return "Tidak ada";
    return Object.keys(cnt).filter(function (k) { return cnt[k] === best; }).slice(0, 4).join(", ");
  }

  // Regularized incomplete beta approximation for two-tailed Student-t p-value
  function lnGamma(z) {
    const p = [676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7];
    if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lnGamma(1 - z);
    z -= 1;
    let x = 0.99999999999980993;
    for (let i = 0; i < p.length; i++) x += p[i] / (z + i + 1);
    const t = z + p.length - 0.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  }
  function betaCF(x, a, b) {
    let c = 1, d = 1 - (a + b) * x / (a + 1);
    if (Math.abs(d) < 1e-30) d = 1e-30;
    d = 1 / d;
    let h = d;
    for (let m = 1; m <= 120; m++) {
      let m2 = 2 * m;
      let aa = m * (b - m) * x / ((a - 1 + m2) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30;
      c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30;
      d = 1 / d; h *= d * c;
      aa = -(a + m) * (a + b + m) * x / ((a + m2) * (a + 1 + m2));
      d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30;
      c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30;
      d = 1 / d;
      const del = d * c;
      h *= del;
      if (Math.abs(del - 1) < 1e-10) break;
    }
    return h;
  }
  function regBeta(x, a, b) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    const bt = Math.exp(lnGamma(a + b) - lnGamma(a) - lnGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    if (x < (a + 1) / (a + b + 2)) return bt * betaCF(x, a, b) / a;
    return 1 - bt * betaCF(1 - x, b, a) / b;
  }
  function tPValue2Tailed(tVal, df) {
    if (!Number.isFinite(tVal) || !Number.isFinite(df) || df <= 0) return NaN;
    const x = df / (df + tVal * tVal);
    return Math.max(0, Math.min(1, regBeta(x, df / 2, 0.5)));
  }

  function clearAllCmdActive(activeId) {
    [
      "mzPnCmdKoleksi","mzPnCmdPusat","mzPnCmdLab","mzPnCmdRef",
      "mzPnCmdPustaka","mzPnCmdDraf","mzPnCmdMatriks","mzPnCmdOnline",
      "mzPnCmdBackup","mzPnCmdMulti","mzPnCmdPeta","mzPnCmdPublik",
      "mzPnCmdStudio","mzPnCmdStatistik","mzPnCmdAngket"
    ].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.classList.toggle("is-active", id === activeId);
    });
  }

  window.mzPnBukaV103Panel = function (mode) {
    const grid = document.querySelector(".mz-exp-root .mz-exp-grid");
    const searchBar = document.getElementById("mzPnSearchBar");
    const wrap = document.getElementById("mzPnInlineToolWrap");
    const titleEl = document.getElementById("mzPnInlineToolTitle");
    const statusEl = document.getElementById("statusPenelitian");
    const bodyEl = document.getElementById("isiModulPenelitian");
    const bc = document.getElementById("mzPnBreadcrumb");
    if (!wrap || !bodyEl) return;

    if (grid) { grid.classList.add("mz-pn-grid-hidden"); grid.style.setProperty("display", "none", "important"); }
    if (searchBar) searchBar.style.display = "none";
    wrap.style.setProperty("display", "flex", "important");
    wrap.scrollTop = 0;

    if (mode === "statistik") {
      clearAllCmdActive("mzPnCmdStatistik");
      if (titleEl) titleEl.textContent = "LAB STATISTIK OFFLINE (JAMOVI LITE)";
      if (statusEl) statusEl.textContent = "DESKRIPTIF · UJI-T · N-GAIN R&D · KORELASI & REGRESI · CRONBACH ALPHA";
      if (bc) bc.innerHTML = '<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Lab Statistik</strong>';
      renderStatistikPanel(bodyEl);
    } else if (mode === "angket") {
      clearAllCmdActive("mzPnCmdAngket");
      if (titleEl) titleEl.textContent = "PEMBUAT ANGKET & VALIDASI AHLI R&D";
      if (statusEl) statusEl.textContent = "SKALA LIKERT 1-4 / 1-5 · REKAP KELAYAKAN OTOMATIS · EKSPOR CSV";
      if (bc) bc.innerHTML = '<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Angket &amp; Validasi R&amp;D</strong>';
      renderAngketPanel(bodyEl);
    }
  };

  /* -------------------- 1. LAB STATISTIK -------------------- */
  function renderStatistikPanel(bodyEl) {
    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card">
        <div class="mz-pn-pro-toolbar" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
          <select id="mzStatMode" onchange="mzPnStatSwitchMode()" style="max-width:260px;padding:6px 10px;border-radius:9px;">
            <option value="deskriptif">1. Statistik Deskriptif (1 Kelompok)</option>
            <option value="paired">2. Uji-t Berpasangan (Pre-test vs Post-test)</option>
            <option value="indep">3. Uji-t Independen (Kontrol vs Eksperimen)</option>
            <option value="ngain">4. N-Gain Score (Efektivitas R&amp;D)</option>
            <option value="korelasi">5. Korelasi Pearson &amp; Regresi Linear</option>
            <option value="alpha">6. Reliabilitas Cronbach's Alpha (Matriks CSV)</option>
            <option value="anova">7. One-Way ANOVA (2+ Kelompok, pisah baris kosong)</option>
            <option value="validitas">8. Validitas Butir (r-hitung vs r-tabel, Matriks CSV)</option>
            <option value="normalitas">9. Uji Normalitas (Skewness, Kurtosis &amp; Jarque-Bera)</option>
            <option value="mannwhitney">10. Uji Mann-Whitney U (Non-Parametrik 2 Kelompok)</option>
            <option value="chisquare">11. Uji Chi-Square (χ² Tabel Kontingensi)</option>
            <option value="wilcoxon">12. Uji Wilcoxon Signed-Rank (Berpasangan)</option>
            <option value="kruskal">13. Uji Kruskal-Wallis H (2+ Kelompok)</option>
            <option value="spearman">14. Korelasi Rank Spearman (ρ, Non-Parametrik)</option>
            <option value="regmulti">15. Regresi Linear Berganda (X1, X2... → Y)</option>
            <option value="levene">16. Uji Homogenitas Levene (2+ Kelompok)</option>
            <option value="asumsi">17. Uji Asumsi Klasik (VIF, Tolerance &amp; Durbin-Watson)</option>
          </select>
          <label class="mz-exp-cover-reset-btn" style="cursor:pointer;padding:6px 10px;font-size:11.5px;">
            📂 Impor CSV
            <input type="file" accept=".csv,.txt" style="display:none;" onchange="mzPnStatImportCsv(this)">
          </label>
          <button type="button" class="is-gold" onclick="mzPnStatHitung()">⚡ Hitung &amp; Grafik</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnStatSalinHasil()">📋 Salin Tabel</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnStatUnduhGrafik()">🖼 Unduh Grafik</button>
          <button type="button" class="mz-pn-act-btn is-primary" onclick="mzPnStatAutoUjiAI()" title="AI mendeteksi data, memilih uji paling tepat, menghitung &amp; menyusun Narasi Bab IV lengkap">✦ Uji Otomatis AI</button>
          <select id="mzStatScriptLang" onchange="if(this.value){mzPnStatBuatSkrip(this.value);this.value='';}" title="Hasilkan skrip 100% eksak untuk uji lanjutan di SPSS, R, atau Python/Colab" style="width:auto;padding:5px 8px;border-radius:8px;font-size:11.5px;"><option value="">⚙ Skrip Eksak…</option><option value="spss">SPSS Syntax (.sps)</option><option value="python">Python / Colab (.py)</option><option value="r">R Script (.R)</option></select>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;margin-bottom:10px;">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;">
            <strong id="mzStatLblA">Data A / Pre-test / Nilai (pisahkan spasi, koma, atau enter)</strong>
            <textarea id="mzStatA" rows="5" placeholder="Contoh: 60 65 70 68 72 64 58 75"></textarea>
          </label>
          <label id="mzStatWrapB" style="display:none;flex-direction:column;gap:4px;font-size:12px;">
            <strong id="mzStatLblB">Data B / Post-test / Kelompok 2</strong>
            <textarea id="mzStatB" rows="5" placeholder="Contoh: 82 86 90 85 88 80 78 92"></textarea>
          </label>
          <label id="mzStatWrapMax" style="display:none;flex-direction:column;gap:4px;font-size:12px;max-width:200px;">
            <strong>Skor Ideal / Maksimum</strong>
            <input id="mzStatMax" type="number" value="100" min="1" step="any">
          </label>
        </div>

        <div style="margin-bottom:8px;">
          <input id="mzStatTujuan" type="text" placeholder="Tujuan penelitian (opsional untuk Uji AI, mis. 'Apakah metode talaqqi meningkatkan hafalan?')" style="width:100%;padding:7px 10px;border-radius:8px;font-size:12px;">
        </div>
        <div id="mzStatOut" style="margin-top:8px;"></div>
        <div id="mzStatAiOut" style="margin-top:10px;display:none;"></div>
        <div style="margin-top:12px;overflow-x:auto;">
          <canvas id="mzStatCanvas" width="640" height="240" style="width:100%;max-width:680px;border-radius:12px;border:1px solid var(--mz-lux-edge,rgba(201,161,72,.28));background:#0c1c17;display:none;"></canvas>
        </div>
      </div>
    `;
    window.mzPnStatSwitchMode();
  }

  window.mzPnStatSwitchMode = function () {
    const mode = (document.getElementById("mzStatMode") || {}).value || "deskriptif";
    const lblA = document.getElementById("mzStatLblA");
    const lblB = document.getElementById("mzStatLblB");
    const wrapB = document.getElementById("mzStatWrapB");
    const wrapMax = document.getElementById("mzStatWrapMax");
    if (mode === "deskriptif") {
      if (lblA) lblA.textContent = "Data Nilai (pisahkan spasi, koma, atau enter)";
      if (wrapB) wrapB.style.display = "none";
      if (wrapMax) wrapMax.style.display = "none";
    } else if (mode === "paired") {
      if (lblA) lblA.textContent = "Data Pre-test (X1)";
      if (lblB) lblB.textContent = "Data Post-test (X2)";
      if (wrapB) wrapB.style.display = "flex";
      if (wrapMax) wrapMax.style.display = "none";
    } else if (mode === "indep") {
      if (lblA) lblA.textContent = "Kelompok 1 (Kontrol)";
      if (lblB) lblB.textContent = "Kelompok 2 (Eksperimen)";
      if (wrapB) wrapB.style.display = "flex";
      if (wrapMax) wrapMax.style.display = "none";
    } else if (mode === "ngain") {
      if (lblA) lblA.textContent = "Data Pre-test";
      if (lblB) lblB.textContent = "Data Post-test";
      if (wrapB) wrapB.style.display = "flex";
      if (wrapMax) wrapMax.style.display = "flex";
    } else if (mode === "korelasi") {
      if (lblA) lblA.textContent = "Variabel Bebas (X)";
      if (lblB) lblB.textContent = "Variabel Terikat (Y)";
      if (wrapB) wrapB.style.display = "flex";
      if (wrapMax) wrapMax.style.display = "none";
    } else if (mode === "alpha") {
      if (lblA) lblA.textContent = "Matriks Skor Responden × Butir (1 baris = 1 responden, pisah koma/tab/spasi)";
      if (wrapB) wrapB.style.display = "none";
      if (wrapMax) wrapMax.style.display = "none";
    }
  };

  window.mzPnStatImportCsv = async function (inputEl) {
    const file = inputEl && inputEl.files && inputEl.files[0];
    if (!file) return;
    const text = await file.text();
    const lines = text.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    const mode = (document.getElementById("mzStatMode") || {}).value || "deskriptif";
    const elA = document.getElementById("mzStatA");
    const elB = document.getElementById("mzStatB");
    if (mode === "alpha") {
      if (elA) elA.value = lines.join("\n");
      toast("CSV matriks dimuat (" + lines.length + " baris).");
    } else {
      const colA = [], colB = [];
      lines.forEach(function (line) {
        const parts = line.split(/[,;\t]+/).map(function (s) { return s.trim(); });
        const n1 = Number((parts[0] || "").replace(",", "."));
        if (Number.isFinite(n1)) colA.push(n1);
        if (parts.length > 1) {
          const n2 = Number((parts[1] || "").replace(",", "."));
          if (Number.isFinite(n2)) colB.push(n2);
        }
      });
      if (elA) elA.value = colA.join(" ");
      if (elB && colB.length) elB.value = colB.join(" ");
      toast("CSV dimuat: Kolom A=" + colA.length + (colB.length ? ", Kolom B=" + colB.length : "") + " data.");
    }
    inputEl.value = "";
  };

  function drawBarChart(labels, values, title) {
    const c = document.getElementById("mzStatCanvas");
    if (!c) return;
    c.style.display = "block";
    const ctx = c.getContext("2d");
    const W = c.width, H = c.height;
    ctx.fillStyle = "#0c1c17";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#e8c97a";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText(title, 20, 26);

    const maxV = Math.max.apply(null, values.map(function (v) { return Math.abs(v); }).concat([1]));
    const padL = 48, padR = 24, padT = 46, padB = 38;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    ctx.strokeStyle = "rgba(232,201,122,0.35)";
    ctx.beginPath();
    ctx.moveTo(padL, padT + plotH);
    ctx.lineTo(W - padR, padT + plotH);
    ctx.stroke();

    const step = plotW / Math.max(1, values.length);
    const barW = Math.min(64, step * 0.62);
    values.forEach(function (v, i) {
      const h = (Math.max(0, v) / maxV) * plotH;
      const x = padL + i * step + (step - barW) / 2;
      const y = padT + plotH - h;
      const grad = ctx.createLinearGradient(0, y, 0, padT + plotH);
      grad.addColorStop(0, "#e8c97a");
      grad.addColorStop(1, "#2a7f62");
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, barW, h);
      ctx.fillStyle = "#f4f1e6";
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(fmt(v, 2), x + barW / 2, Math.max(padT - 4, y - 5));
      ctx.fillStyle = "rgba(244,241,230,0.8)";
      ctx.font = "11px sans-serif";
      ctx.fillText(labels[i], x + barW / 2, H - 14);
    });
    ctx.textAlign = "left";
  }

  function renderResultTable(title, rows, interp) {
    const tr = rows.map(function (r) {
      return `<tr><td style="padding:7px 10px;border-bottom:1px solid rgba(255,255,255,.12);"><b>${esc(r[0])}</b></td><td style="padding:7px 10px;border-bottom:1px solid rgba(255,255,255,.12);">${esc(r[1])}</td></tr>`;
    }).join("");
    window.__mzStatPlainText = title + "\n" + rows.map(function (r) { return r[0] + ": " + r[1]; }).join("\n") + (interp ? "\nInterpretasi: " + interp : "");
    return `
      <div style="border-radius:12px;border:1px solid var(--mz-lux-edge,rgba(201,161,72,.3));padding:12px;background:var(--mz-lux-card,rgba(0,0,0,.2));">
        <div style="font-weight:800;color:var(--mz-lux-accent,#e0b85a);margin-bottom:8px;">${esc(title)}</div>
        <table style="width:100%;border-collapse:collapse;font-size:12.5px;">${tr}</table>
        ${interp ? `<div style="margin-top:8px;font-size:12px;line-height:1.45;opacity:.9;"><b>Interpretasi:</b> ${esc(interp)}</div>` : ""}
      </div>
    `;
  }

  window.mzPnStatHitung = function () {
    const mode = (document.getElementById("mzStatMode") || {}).value || "deskriptif";
    const out = document.getElementById("mzStatOut");
    const rawA = (document.getElementById("mzStatA") || {}).value || "";
    const rawB = (document.getElementById("mzStatB") || {}).value || "";
    if (!out) return;

    if (mode === "deskriptif") {
      const a = parseNums(rawA);
      if (a.length < 2) { out.innerHTML = "Masukkan minimal 2 angka valid."; return; }
      const m = mean(a), sd = std(a, true), v = variance(a, true);
      const minV = Math.min.apply(null, a), maxV = Math.max.apply(null, a);
      out.innerHTML = renderResultTable("Hasil Statistik Deskriptif", [
        ["Jumlah Data (N)", a.length],
        ["Mean (Rata-rata)", fmt(m, 3)],
        ["Median", fmt(median(a), 3)],
        ["Modus", modes(a)],
        ["Minimum / Maksimum", fmt(minV, 2) + " / " + fmt(maxV, 2)],
        ["Rentang (Range)", fmt(maxV - minV, 2)],
        ["Variansi Sampel (s²)", fmt(v, 3)],
        ["Standar Deviasi (SD)", fmt(sd, 3)],
        ["Standard Error (SE)", fmt(sd / Math.sqrt(a.length), 3)]
      ], "Rata-rata data sebesar " + fmt(m, 2) + " dengan sebaran SD = " + fmt(sd, 2) + ".");
      drawBarChart(["Min", "Median", "Mean", "Max", "SD"], [minV, median(a), m, maxV, sd], "Ringkasan Statistik Deskriptif");
    } else if (mode === "paired") {
      const a = parseNums(rawA), b = parseNums(rawB);
      if (a.length < 2 || a.length !== b.length) {
        out.innerHTML = "Data Pre-test dan Post-test harus berpasangan (jumlah sama, minimal 2 data).";
        return;
      }
      const d = b.map(function (v, i) { return v - a[i]; });
      const md = mean(d), sd = std(d, true), se = sd / Math.sqrt(d.length);
      const tVal = se === 0 ? 0 : md / se;
      const df = d.length - 1;
      const pVal = tPValue2Tailed(tVal, df);
      const cohenD = sd === 0 ? 0 : md / sd;
      const sig = pVal < 0.05 ? "Signifikan (p < 0,05): terdapat perbedaan bermakna antara Pre-test dan Post-test." : "Tidak signifikan (p ≥ 0,05).";
      out.innerHTML = renderResultTable("Hasil Uji-t Berpasangan (Paired Sample t-test)", [
        ["N Pasangan", d.length],
        ["Mean Pre-test", fmt(mean(a), 3)],
        ["Mean Post-test", fmt(mean(b), 3)],
        ["Selisih Rata-rata (Post - Pre)", fmt(md, 3)],
        ["SD Selisih", fmt(sd, 3)],
        ["Nilai t (df=" + df + ")", fmt(tVal, 3)],
        ["p-value (2-tailed)", fmt(pVal, 4)],
        ["Ukuran Efek (Cohen's d)", fmt(cohenD, 3)]
      ], sig);
      drawBarChart(["Pre-test", "Post-test", "Selisih"], [mean(a), mean(b), Math.max(0, md)], "Perbandingan Mean Pre-test vs Post-test");
    } else if (mode === "indep") {
      const a = parseNums(rawA), b = parseNums(rawB);
      if (a.length < 2 || b.length < 2) { out.innerHTML = "Masing-masing kelompok minimal 2 data."; return; }
      const m1 = mean(a), m2 = mean(b), v1 = variance(a, true), v2 = variance(b, true);
      const n1 = a.length, n2 = b.length;
      const se = Math.sqrt(v1 / n1 + v2 / n2);
      const tVal = se === 0 ? 0 : (m2 - m1) / se;
      const num = Math.pow(v1 / n1 + v2 / n2, 2);
      const den = Math.pow(v1 / n1, 2) / (n1 - 1) + Math.pow(v2 / n2, 2) / (n2 - 1);
      const df = den === 0 ? (n1 + n2 - 2) : num / den;
      const pVal = tPValue2Tailed(tVal, df);
      const sp = Math.sqrt(((n1 - 1) * v1 + (n2 - 1) * v2) / (n1 + n2 - 2));
      const d = sp === 0 ? 0 : (m2 - m1) / sp;
      const sig = pVal < 0.05 ? "Signifikan (p < 0,05): rata-rata kedua kelompok berbeda bermakna." : "Tidak signifikan (p ≥ 0,05).";
      out.innerHTML = renderResultTable("Hasil Uji-t Independen (Welch's t-test)", [
        ["N Kelompok 1 / 2", n1 + " / " + n2],
        ["Mean Kelompok 1 (SD)", fmt(m1, 3) + " (" + fmt(Math.sqrt(v1), 2) + ")"],
        ["Mean Kelompok 2 (SD)", fmt(m2, 3) + " (" + fmt(Math.sqrt(v2), 2) + ")"],
        ["Selisih Mean (K2 - K1)", fmt(m2 - m1, 3)],
        ["Nilai t (df=" + fmt(df, 1) + ")", fmt(tVal, 3)],
        ["p-value (2-tailed)", fmt(pVal, 4)],
        ["Cohen's d", fmt(d, 3)]
      ], sig);
      drawBarChart(["Kelompok 1", "Kelompok 2"], [m1, m2], "Perbandingan Mean Dua Kelompok");
    } else if (mode === "ngain") {
      const pre = parseNums(rawA), post = parseNums(rawB);
      const maxS = Number((document.getElementById("mzStatMax") || {}).value || 100);
      if (pre.length < 1 || pre.length !== post.length || !Number.isFinite(maxS)) {
        out.innerHTML = "Pre-test dan Post-test harus memiliki jumlah data sama dan Skor Ideal valid.";
        return;
      }
      const gains = pre.map(function (p, i) {
        const den = maxS - p;
        return den <= 0 ? 0 : (post[i] - p) / den;
      });
      const mg = mean(gains);
      const pct = mg * 100;
      const kat = mg >= 0.7 ? "Tinggi" : (mg >= 0.3 ? "Sedang" : "Rendah");
      const efekt = pct > 76 ? "Efektif" : (pct >= 56 ? "Cukup Efektif" : (pct >= 40 ? "Kurang Efektif" : "Tidak Efektif"));
      out.innerHTML = renderResultTable("Hasil N-Gain Score (Standar R&D)", [
        ["Jumlah Sampel (N)", gains.length],
        ["Skor Ideal Maksimum", maxS],
        ["Mean Pre-test / Post-test", fmt(mean(pre), 2) + " / " + fmt(mean(post), 2)],
        ["Rata-rata N-Gain (g)", fmt(mg, 3)],
        ["Kategori Peningkatan", kat],
        ["Persentase N-Gain (%)", fmt(pct, 1) + "%"],
        ["Tafsiran Efektivitas", efekt]
      ], "Peningkatan belajar masuk kategori " + kat + " (" + efekt + ").");
      drawBarChart(["Pre-test", "Post-test", "N-Gain %"], [mean(pre), mean(post), Math.max(0, pct)], "Grafik Pre-test, Post-test & N-Gain (%)");
    } else if (mode === "korelasi") {
      const x = parseNums(rawA), y = parseNums(rawB);
      if (x.length < 3 || x.length !== y.length) { out.innerHTML = "Masukkan minimal 3 pasangan data X dan Y dengan jumlah sama."; return; }
      const n = x.length, mx = mean(x), my = mean(y);
      let sxy = 0, sxx = 0, syy = 0;
      for (let i = 0; i < n; i++) {
        const dx = x[i] - mx, dy = y[i] - my;
        sxy += dx * dy; sxx += dx * dx; syy += dy * dy;
      }
      const r = (sxx === 0 || syy === 0) ? 0 : sxy / Math.sqrt(sxx * syy);
      const r2 = r * r;
      const b = sxx === 0 ? 0 : sxy / sxx;
      const a = my - b * mx;
      const df = n - 2;
      const tVal = Math.abs(r) >= 1 ? 999 : r * Math.sqrt(df / (1 - r2));
      const pVal = tPValue2Tailed(tVal, df);
      const ar = Math.abs(r);
      const kuat = ar >= 0.8 ? "Sangat Kuat" : (ar >= 0.6 ? "Kuat" : (ar >= 0.4 ? "Sedang" : (ar >= 0.2 ? "Rendah" : "Sangat Rendah")));
      out.innerHTML = renderResultTable("Korelasi Pearson & Regresi Linear Sederhana", [
        ["N Pasangan", n],
        ["Koefisien Korelasi (r)", fmt(r, 3) + " (" + kuat + ")"],
        ["Koefisien Determinasi (R²)", fmt(r2, 3) + " (" + fmt(r2 * 100, 1) + "%)"],
        ["Nilai t (df=" + df + ")", fmt(tVal, 3)],
        ["p-value (2-tailed)", fmt(pVal, 4)],
        ["Persamaan Regresi", "Y = " + fmt(a, 3) + " + " + fmt(b, 3) + "X"]
      ], pVal < 0.05 ? "Terdapat hubungan signifikan (" + kuat + ") antara X dan Y." : "Hubungan belum signifikan secara statistik (p ≥ 0,05).");
      drawBarChart(["|r|", "R²", "Mean X", "Mean Y"], [Math.abs(r), r2, mx, my], "Ringkasan Korelasi & Mean");
    } else if (mode === "alpha") {
      const lines = rawA.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
      const mat = lines.map(function (l) { return parseNums(l); }).filter(function (r) { return r.length >= 2; });
      if (mat.length < 2) { out.innerHTML = "Masukkan minimal 2 responden dan 2 butir per baris (contoh: 4 5 4 3)."; return; }
      const k = mat[0].length;
      const clean = mat.filter(function (r) { return r.length === k; });
      if (clean.length < 2) { out.innerHTML = "Setiap baris responden harus memiliki jumlah butir yang sama (" + k + " butir)."; return; }
      let sumItemVar = 0;
      const itemMeans = [], itemLabels = [];
      for (let j = 0; j < k; j++) {
        const col = clean.map(function (r) { return r[j]; });
        sumItemVar += variance(col, true);
        itemMeans.push(mean(col));
        itemLabels.push("B" + (j + 1));
      }
      const totals = clean.map(function (r) { return r.reduce(function (a, b) { return a + b; }, 0); });
      const totalVar = variance(totals, true);
      const alpha = totalVar === 0 ? 0 : (k / (k - 1)) * (1 - sumItemVar / totalVar);
      const kat = alpha >= 0.9 ? "Sangat Tinggi (Sangat Reliabel)" : (alpha >= 0.7 ? "Tinggi (Reliabel)" : (alpha >= 0.6 ? "Cukup Reliabel" : "Rendah (Perlu Revisi Butir)"));
      out.innerHTML = renderResultTable("Uji Reliabilitas Cronbach's Alpha", [
        ["Jumlah Responden (N)", clean.length],
        ["Jumlah Butir (k)", k],
        ["Jumlah Variansi Butir", fmt(sumItemVar, 3)],
        ["Variansi Skor Total", fmt(totalVar, 3)],
        ["Cronbach's Alpha (α)", fmt(alpha, 3)],
        ["Kategori Reliabilitas", kat]
      ], "Nilai α = " + fmt(alpha, 3) + " — instrumen " + (alpha >= 0.6 ? "layak diandalkan." : "perlu diperbaiki/direvisi."));
      drawBarChart(itemLabels.slice(0, 12), itemMeans.slice(0, 12), "Rata-rata Skor per Butir (Maks 12 Butir)");
    }
  };

  window.mzPnStatSalinHasil = function () {
    const txt = window.__mzStatPlainText || "";
    if (!txt) { toast("Hitung statistik terlebih dahulu."); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { toast("Tabel hasil disalin!"); });
    } else {
      prompt("Salin tabel hasil:", txt);
    }
  };

  window.mzPnStatUnduhGrafik = function () {
    const c = document.getElementById("mzStatCanvas");
    if (!c || c.style.display === "none") { toast("Buat grafik terlebih dahulu."); return; }
    const a = document.createElement("a");
    a.download = "grafik-statistik-santri-ai.png";
    a.href = c.toDataURL("image/png");
    a.click();
  };

  /* -------------------- 2. ANGKET & VALIDASI AHLI R&D -------------------- */
  function getAngketList() {
    const arr = loadJson(KUNCI_ANGKET, null);
    if (Array.isArray(arr)) return arr;
    const def = [{
      id: "ang_default_1",
      judul: "Validasi Ahli Media (Contoh R&D)",
      skala: 4,
      butir: [
        "Tampilan antarmuka rapi, jelas, dan mudah dibaca.",
        "Navigasi antar fitur intuitif dan responsif.",
        "Desain visual mendukung fokus dan kenyamanan belajar."
      ],
      respons: []
    }];
    saveJson(KUNCI_ANGKET, def);
    return def;
  }

  let angketAktifIdx = 0;
  let angketPrevMode = "card";   // "card" | "scroll"
  let angketPrevWidth = "phone"; // "phone" | "full"
  let angketPrevDark = false;
  let angketPrevStep = 0;

  function getAngketWorkerBase() {
    try {
      const cfg = window.MZ_APP_CONFIG || {};
      const u = String(cfg.workerUrl || localStorage.getItem("mz_worker_url") || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").trim();
      return u.replace(/\/+$/, "");
    } catch (_) {
      return "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev";
    }
  }

  function normAngketButir(b, idx) {
    if (typeof b === "string") {
      return { teks: b, tipe: "likert", wajib: true, opsi: ["Sangat Baik", "Baik", "Cukup", "Kurang"] };
    }
    return {
      teks: (b && b.teks) ? String(b.teks) : ("Pernyataan " + (idx + 1)),
      tipe: (b && b.tipe) ? String(b.tipe) : "likert",
      wajib: b ? b.wajib !== false : true,
      opsi: (b && Array.isArray(b.opsi) && b.opsi.length) ? b.opsi.map(String) : ["Pilihan 1", "Pilihan 2", "Pilihan 3"]
    };
  }

  function ensureAngketObj(cur) {
    if (!cur) return null;
    if (!cur.id) cur.id = "ang_" + Date.now();
    if (!cur.deskripsi) cur.deskripsi = "";
    if (!cur.tema) cur.tema = "jawa";
    if (!cur.skala) cur.skala = 4;
    if (!Array.isArray(cur.respons)) cur.respons = [];
    if (!Array.isArray(cur.butir)) cur.butir = [];
    return cur;
  }

  function angketButirTeks(b) {
    return typeof b === "string" ? b : ((b && b.teks) || "");
  }

  function buildAngketPreviewHtml(cur) {
    if (!cur) return '<div style="padding:20px;text-align:center;opacity:.7;">Pilih atau buat instrumen angket.</div>';
    const tema = cur.tema || "jawa";
    const palettes = {
      jawa:   { bg: "#f4ece0", card: "#fffdf8", ink: "#2b1b12", muted: "#6c5240", acc: "#7c3e17", accFg: "#fff8ee", bd: "rgba(124,62,23,.22)", soft: "rgba(124,62,23,.09)" },
      arab:   { bg: "#eef5f0", card: "#fbfffc", ink: "#10291c", muted: "#3c614d", acc: "#0e6b43", accFg: "#f7fff9", bd: "rgba(14,107,67,.22)", soft: "rgba(14,107,67,.09)" },
      jarvis: { bg: "#edf4fb", card: "#ffffff", ink: "#0d2138", muted: "#425f7c", acc: "#0b66c3", accFg: "#f5fbff", bd: "rgba(11,102,195,.22)", soft: "rgba(11,102,195,.09)" },
      kutub:  { bg: "#f0f4f8", card: "#fcfeff", ink: "#142230", muted: "#4d6173", acc: "#2b4c6f", accFg: "#f7fbff", bd: "rgba(43,76,111,.22)", soft: "rgba(43,76,111,.09)" }
    };
    const darkPalettes = {
      jawa:   { bg: "#140f0c", card: "#1f1814", ink: "#f5ece1", muted: "#c7b29e", acc: "#d99a52", accFg: "#1a1008", bd: "rgba(217,154,82,.26)", soft: "rgba(217,154,82,.14)" },
      arab:   { bg: "#0b1510", card: "#14241c", ink: "#ecf7f0", muted: "#9ec1ad", acc: "#34c381", accFg: "#081c12", bd: "rgba(52,195,129,.26)", soft: "rgba(52,195,129,.14)" },
      jarvis: { bg: "#08121d", card: "#112236", ink: "#eaf4ff", muted: "#96b4d2", acc: "#38a3ff", accFg: "#061726", bd: "rgba(56,163,255,.26)", soft: "rgba(56,163,255,.14)" },
      kutub:  { bg: "#0d141b", card: "#182430", ink: "#eef4f9", muted: "#a4b7c7", acc: "#82b1d9", accFg: "#0d1a26", bd: "rgba(130,177,217,.26)", soft: "rgba(130,177,217,.14)" }
    };
    const p = (angketPrevDark ? darkPalettes : palettes)[tema] || palettes.jawa;
    const items = cur.butir.map(normAngketButir);
    const skala = Number(cur.skala) || 4;
    const scLbls = {
      4: ["STS", "TS", "S", "SS"],
      5: ["STS", "TS", "N", "S", "SS"],
      7: ["1", "2", "3", "4", "5", "6", "7"]
    }[skala] || Array.from({ length: skala }, (_, i) => String(i + 1));

    const renderQ = function (q, i) {
      let ctrl = "";
      if (q.tipe === "likert") {
        ctrl = `<div style="display:grid;grid-template-columns:repeat(${Math.min(skala,7)},1fr);gap:5px;">` +
          Array.from({ length: skala }, (_, k) =>
            `<div style="border:1.5px solid ${k === skala - 1 ? p.acc : p.bd};background:${k === skala - 1 ? p.acc : p.bg};color:${k === skala - 1 ? p.accFg : p.ink};border-radius:9px;padding:7px 2px;text-align:center;font-size:11px;font-weight:700;">${k + 1}<div style="font-size:9px;font-weight:500;opacity:.85;">${esc(scLbls[k] || "")}</div></div>`
          ).join("") + `</div>`;
      } else if (q.tipe === "radio" || q.tipe === "checkbox") {
        const ico = q.tipe === "radio" ? "○" : "☐";
        ctrl = `<div style="display:flex;flex-direction:column;gap:5px;">` +
          (q.opsi || []).map((o, oi) =>
            `<div style="border:1.2px solid ${oi === 0 ? p.acc : p.bd};background:${oi === 0 ? p.soft : p.bg};border-radius:9px;padding:7px 10px;font-size:11.5px;display:flex;align-items:center;gap:7px;"><span>${oi === 0 ? (q.tipe === "radio" ? "◉" : "☑") : ico}</span><span>${esc(o)}</span></div>`
          ).join("") + `</div>`;
      } else if (q.tipe === "textarea") {
        ctrl = `<div style="border:1.2px solid ${p.bd};background:${p.bg};border-radius:9px;padding:8px 10px;font-size:11px;color:${p.muted};min-height:48px;">Tulis jawaban panjang...</div>`;
      } else {
        ctrl = `<div style="border:1.2px solid ${p.bd};background:${p.bg};border-radius:9px;padding:8px 10px;font-size:11px;color:${p.muted};">Tulis jawaban singkat...</div>`;
      }
      return `<div style="background:${p.card};border:1.3px solid ${p.bd};border-radius:13px;padding:12px;margin-bottom:9px;box-shadow:0 6px 18px rgba(0,0,0,.07);">
        <div style="font-size:9.5px;font-weight:800;color:${p.acc};text-transform:uppercase;letter-spacing:.5px;margin-bottom:3px;">Pertanyaan ${i + 1}</div>
        <div style="font-size:12.5px;font-weight:700;line-height:1.45;margin-bottom:8px;">${esc(q.teks)}${q.wajib ? '<span style="color:#d13b3b;"> *</span>' : ''}</div>
        ${ctrl}
      </div>`;
    };

    let bodyHtml = "";
    const pct = items.length ? Math.round((Math.min(angketPrevStep, items.length) / Math.max(1, items.length)) * 100) : 100;
    if (angketPrevMode === "card" && items.length) {
      if (angketPrevStep > items.length) angketPrevStep = 0;
      if (angketPrevStep === 0) {
        bodyHtml = `<div style="background:${p.card};border:1.3px solid ${p.bd};border-top:4px solid ${p.acc};border-radius:14px;padding:16px;box-shadow:0 10px 24px rgba(0,0,0,.09);">
          <div style="font-size:16px;font-weight:800;line-height:1.3;margin-bottom:6px;">${esc(cur.judul || "Judul Angket")}</div>
          <div style="font-size:11.5px;color:${p.muted};line-height:1.5;margin-bottom:12px;white-space:pre-line;">${esc(cur.deskripsi || "Pengantar singkat untuk responden penelitian Anda.")}</div>
          <div style="font-size:10.5px;font-weight:700;margin-bottom:4px;">Nama / Inisial Responden</div>
          <div style="border:1.2px solid ${p.bd};background:${p.bg};border-radius:9px;padding:8px 10px;font-size:11px;color:${p.muted};margin-bottom:12px;">mis. Ahmad / Siswa 01</div>
          <div style="text-align:right;"><button type="button" onclick="mzPnAngketPrevStep(1)" style="border:none;border-radius:10px;padding:8px 14px;background:${p.acc};color:${p.accFg};font-size:11.5px;font-weight:700;cursor:pointer;">Mulai Mengisi →</button></div>
        </div>`;
      } else {
        const qi = angketPrevStep - 1;
        bodyHtml = renderQ(items[qi], qi) +
          `<div style="display:flex;justify-content:space-between;gap:8px;margin-top:8px;">
            <button type="button" onclick="mzPnAngketPrevStep(${angketPrevStep - 1})" style="border:1.2px solid ${p.bd};background:${p.card};color:${p.ink};border-radius:9px;padding:6px 11px;font-size:11px;font-weight:700;cursor:pointer;">← Kembali</button>
            <button type="button" onclick="mzPnAngketPrevStep(${angketPrevStep < items.length ? angketPrevStep + 1 : 0})" style="border:none;background:${p.acc};color:${p.accFg};border-radius:9px;padding:6px 12px;font-size:11px;font-weight:700;cursor:pointer;">${angketPrevStep < items.length ? "Lanjut →" : "Kirim ✓"}</button>
          </div>`;
      }
    } else {
      bodyHtml = `<div style="background:${p.card};border:1.3px solid ${p.bd};border-top:4px solid ${p.acc};border-radius:14px;padding:14px;margin-bottom:10px;">
        <div style="font-size:15px;font-weight:800;margin-bottom:4px;">${esc(cur.judul || "Judul Angket")}</div>
        <div style="font-size:11px;color:${p.muted};line-height:1.45;white-space:pre-line;">${esc(cur.deskripsi || "Pengantar singkat untuk responden penelitian Anda.")}</div>
      </div>` + (items.length ? items.map(renderQ).join("") : `<div style="font-size:11.5px;color:${p.muted};text-align:center;padding:18px;">Belum ada butir pertanyaan.</div>`) +
      `<div style="text-align:right;margin-top:8px;"><span style="display:inline-block;border-radius:10px;padding:7px 14px;background:${p.acc};color:${p.accFg};font-size:11.5px;font-weight:700;">Kirim Jawaban ✓</span></div>`;
    }

    return `<div style="background:${p.bg};color:${p.ink};border-radius:16px;padding:14px;min-height:360px;border:1.5px solid ${p.bd};transition:all .2s;${angketPrevWidth === "phone" ? "max-width:360px;margin:0 auto;" : "width:100%;"}">
      <div style="display:flex;align-items:center;justify-content:space-between;font-size:10px;font-weight:700;color:${p.muted};margin-bottom:8px;">
        <span>● Santri AI · Angket Online</span>
        <span>${items.length} butir · ${tema}</span>
      </div>
      <div style="height:5px;background:${p.soft};border-radius:99px;overflow:hidden;margin-bottom:12px;">
        <div style="height:100%;width:${Math.max(10, angketPrevMode === "card" ? pct : 65)}%;background:${p.acc};border-radius:99px;transition:width .25s;"></div>
      </div>
      ${bodyHtml}
      <div style="text-align:center;font-size:9.5px;color:${p.muted};margin-top:12px;opacity:.8;">Pratinjau Live · Tampilan asli untuk responden</div>
    </div>`;
  }

  function refreshAngketPreview() {
    const pv = document.getElementById("mzAngPreviewBody");
    if (!pv) return;
    const cur = ensureAngketObj(getAngketList()[angketAktifIdx]);
    pv.innerHTML = buildAngketPreviewHtml(cur);
  }

  function renderAngketPanel(bodyEl) {
    const list = getAngketList();
    if (angketAktifIdx >= list.length) angketAktifIdx = 0;
    const cur = ensureAngketObj(list[angketAktifIdx]);
    const opts = list.map(function (a, i) {
      return `<option value="${i}"${i === angketAktifIdx ? " selected" : ""}>${esc(a.judul)} (${(a.respons || []).length} resp)</option>`;
    }).join("");

    const butirRows = cur ? cur.butir.map(function (raw, bi) {
      const q = normAngketButir(raw, bi);
      const vals = (cur.respons || []).map(function (r) { return r.skor ? Number(r.skor[bi]) : NaN; }).filter(Number.isFinite).filter(function (n) { return n > 0; });
      const avg = vals.length ? mean(vals) : 0;
      const pct = vals.length ? (avg / cur.skala) * 100 : 0;
      const showOpsi = q.tipe === "radio" || q.tipe === "checkbox";
      return `
        <div class="mz-ang-item-card">
          <div class="mz-ang-item-head">
            <span class="mz-ang-item-num">${bi + 1}</span>
            <input type="text" class="mz-ang-item-txt" value="${esc(q.teks)}" placeholder="Tulis pertanyaan / pernyataan..." oninput="mzPnAngketEditButir(${bi},'teks',this.value)">
            <button type="button" class="mz-ang-mini-btn" title="Naik" onclick="mzPnAngketMoveButir(${bi},-1)">↑</button>
            <button type="button" class="mz-ang-mini-btn" title="Turun" onclick="mzPnAngketMoveButir(${bi},1)">↓</button>
            <button type="button" class="mz-ang-mini-btn is-del" title="Hapus" onclick="mzPnAngketHapusButir(${bi})">✕</button>
          </div>
          <div class="mz-ang-item-meta">
            <select onchange="mzPnAngketEditButir(${bi},'tipe',this.value)" title="Tipe soal">
              <option value="likert"${q.tipe === "likert" ? " selected" : ""}>Likert (1–${cur.skala})</option>
              <option value="radio"${q.tipe === "radio" ? " selected" : ""}>Pilihan Ganda</option>
              <option value="checkbox"${q.tipe === "checkbox" ? " selected" : ""}>Checkbox</option>
              <option value="text"${q.tipe === "text" ? " selected" : ""}>Isian Singkat</option>
              <option value="textarea"${q.tipe === "textarea" ? " selected" : ""}>Isian Panjang</option>
            </select>
            <label class="mz-ang-wajib"><input type="checkbox"${q.wajib ? " checked" : ""} onchange="mzPnAngketEditButir(${bi},'wajib',this.checked)"> Wajib</label>
            <span class="mz-ang-stat">${q.tipe === "likert" && vals.length ? ("Rata: <b>" + fmt(avg, 2) + "</b> (" + fmt(pct, 1) + "%)") : ""}</span>
          </div>
          ${showOpsi ? `<div class="mz-ang-opsi-wrap"><label>Opsi pilihan (pisahkan dengan tanda koma):</label><input type="text" value="${esc((q.opsi || []).join(", "))}" placeholder="Pilihan 1, Pilihan 2, Pilihan 3" oninput="mzPnAngketEditButir(${bi},'opsi',this.value)"></div>` : ""}
        </div>
      `;
    }).join("") : "";

    let rekapHtml = "";
    if (cur && cur.respons.length && cur.butir.length) {
      const likertIdxs = cur.butir.map((b, i) => normAngketButir(b, i).tipe === "likert" ? i : -1).filter((i) => i >= 0);
      if (likertIdxs.length) {
        let sum = 0, cnt = 0;
        cur.respons.forEach(function (r) {
          likertIdxs.forEach(function (i) {
            const v = Number((r.skor || [])[i] || 0);
            if (v > 0) { sum += v; cnt++; }
          });
        });
        const maxTotal = cnt * cur.skala;
        const pct = maxTotal ? (sum / maxTotal) * 100 : 0;
        const kat = pct >= 81 ? "Sangat Layak" : (pct >= 61 ? "Layak" : (pct >= 41 ? "Cukup Layak" : "Kurang Layak"));
        rekapHtml = `
          <div class="mz-ang-rekap">
            <b>Rekap Kelayakan R&amp;D:</b> ${sum} / ${maxTotal} = <b>${fmt(pct, 1)}%</b> — <b>${kat}</b>
            <span style="opacity:.85;">(${cur.respons.length} responden · ${cur.butir.length} butir · skala 1–${cur.skala})</span>
          </div>
        `;
      }
    }

    const linkBanner = (cur && cur.onlineUrl) ? `
      <div class="mz-ang-link-box">
        <div class="mz-ang-link-url">🔗 <a href="${esc(cur.onlineUrl)}" target="_blank" rel="noopener">${esc(cur.onlineUrl)}</a></div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;">
          <button type="button" class="mz-ang-mini-btn" onclick="mzPnAngketSalinLink()">Salin</button>
          <button type="button" class="mz-ang-mini-btn" onclick="mzPnAngketBagikanWa()">WhatsApp</button>
          <button type="button" class="mz-ang-mini-btn" onclick="mzPnAngketBukaLink()">↗ Buka</button>
        </div>
      </div>
    ` : "";

    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card">
        <div class="mz-pn-pro-toolbar" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;align-items:center;">
          <select id="mzAngSel" onchange="mzPnAngketPilih(this.value)" style="max-width:230px;padding:6px 10px;border-radius:9px;">${opts}</select>
          <button type="button" class="is-gold" onclick="mzPnAngketBaru()">＋ Baru</button>
          <button type="button" class="mz-exp-cover-edit-btn" onclick="mzPnAngketPublikasiOnline()">🔗 Publikasikan Link</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnAngketTarikOnline()">🔄 Tarik Respons</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnAngketIsiModal()">✍ Isi Manual</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnAngketKirimStatistik()">📐 Uji Alpha</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnAngketEksporCsv()">⬇ CSV</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnAngketEksporHtml()">📤 File HTML</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnAngketImporKode()">📥 Impor Kode</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnAngketNarasiBab4()">✦ Narasi Bab IV</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnAngketHapus()">🗑 Hapus</button>
        </div>

        <div class="mz-ang-split">
          <!-- SPLIT KIRI: EDITOR -->
          <div class="mz-ang-left">
            <div class="mz-ang-meta-card">
              <div style="display:flex;flex-direction:column;gap:7px;">
                <label class="mz-ang-lbl">Judul Angket
                  <input type="text" value="${esc(cur ? cur.judul : "")}" placeholder="mis. Angket Respons Siswa" oninput="mzPnAngketEditMeta('judul',this.value)">
                </label>
                <label class="mz-ang-lbl">Deskripsi / Pengantar Responden
                  <textarea rows="2" placeholder="Mohon isi pertanyaan berikut dengan jujur sesuai pengalaman Anda..." oninput="mzPnAngketEditMeta('deskripsi',this.value)">${esc(cur ? cur.deskripsi : "")}</textarea>
                </label>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                  <label class="mz-ang-lbl">Skala Likert
                    <select onchange="mzPnAngketEditMeta('skala',Number(this.value))">
                      <option value="4"${cur && cur.skala == 4 ? " selected" : ""}>1 – 4 (STS–SS)</option>
                      <option value="5"${cur && cur.skala == 5 ? " selected" : ""}>1 – 5 (STS–SS)</option>
                      <option value="7"${cur && cur.skala == 7 ? " selected" : ""}>1 – 7</option>
                    </select>
                  </label>
                  <label class="mz-ang-lbl">Tema Tampilan Web
                    <select onchange="mzPnAngketEditMeta('tema',this.value)">
                      <option value="jawa"${cur && cur.tema === "jawa" ? " selected" : ""}>Jawa (Klasik)</option>
                      <option value="arab"${cur && cur.tema === "arab" ? " selected" : ""}>Arab (Zamrud)</option>
                      <option value="jarvis"${cur && cur.tema === "jarvis" ? " selected" : ""}>Jarvis (Biru)</option>
                      <option value="kutub"${cur && cur.tema === "kutub" ? " selected" : ""}>Kutub (Elegan)</option>
                    </select>
                  </label>
                </div>
              </div>
              ${linkBanner}
            </div>

            ${rekapHtml}

            <div style="display:flex;align-items:center;justify-content:space-between;margin:10px 0 6px;">
              <div style="font-size:12px;font-weight:800;color:var(--mz-lux-accent,#7c3e17);">Daftar Butir Pertanyaan (${cur ? cur.butir.length : 0})</div>
              <button type="button" class="mz-ang-mini-btn" onclick="mzPnAngketTambahButir()">＋ Tambah Butir</button>
            </div>
            ${butirRows || '<div style="font-size:12px;opacity:.75;padding:12px;text-align:center;">Belum ada butir pertanyaan.</div>'}
          </div>

          <!-- SPLIT KANAN: LIVE PREVIEW -->
          <div class="mz-ang-right">
            <div class="mz-ang-prev-bar">
              <div style="font-size:11.5px;font-weight:800;">👁 Pratinjau Tampilan Angket</div>
              <div style="display:flex;gap:4px;flex-wrap:wrap;">
                <button type="button" class="mz-ang-mini-btn${angketPrevMode === "card" ? " is-active" : ""}" onclick="mzPnAngketPrevToggle('mode','card')">Kartu</button>
                <button type="button" class="mz-ang-mini-btn${angketPrevMode === "scroll" ? " is-active" : ""}" onclick="mzPnAngketPrevToggle('mode','scroll')">Gulir</button>
                <button type="button" class="mz-ang-mini-btn${angketPrevWidth === "phone" ? " is-active" : ""}" onclick="mzPnAngketPrevToggle('width','phone')">HP</button>
                <button type="button" class="mz-ang-mini-btn${angketPrevWidth === "full" ? " is-active" : ""}" onclick="mzPnAngketPrevToggle('width','full')">Penuh</button>
                <button type="button" class="mz-ang-mini-btn${angketPrevDark ? " is-active" : ""}" onclick="mzPnAngketPrevToggle('dark')">${angketPrevDark ? "☀" : "🌙"}</button>
              </div>
            </div>
            <div id="mzAngPreviewBody" class="mz-ang-prev-body">
              ${buildAngketPreviewHtml(cur)}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  window.mzPnAngketPrevStep = function (st) {
    angketPrevStep = Math.max(0, Number(st) || 0);
    refreshAngketPreview();
  };
  window.mzPnAngketPrevToggle = function (kind, val) {
    if (kind === "mode") angketPrevMode = val;
    else if (kind === "width") angketPrevWidth = val;
    else if (kind === "dark") angketPrevDark = !angketPrevDark;
    const b = document.getElementById("isiModulPenelitian");
    if (b) renderAngketPanel(b);
  };
  window.mzPnAngketEditMeta = function (field, val) {
    const list = getAngketList();
    const cur = ensureAngketObj(list[angketAktifIdx]);
    if (!cur) return;
    cur[field] = val;
    saveJson(KUNCI_ANGKET, list);
    if (field === "skala" || field === "tema") {
      const b = document.getElementById("isiModulPenelitian");
      if (b) renderAngketPanel(b);
    } else {
      refreshAngketPreview();
    }
  };
  window.mzPnAngketEditButir = function (bi, field, val) {
    const list = getAngketList();
    const cur = ensureAngketObj(list[angketAktifIdx]);
    if (!cur || bi < 0 || bi >= cur.butir.length) return;
    const q = normAngketButir(cur.butir[bi], bi);
    if (field === "opsi") {
      q.opsi = String(val || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
      if (!q.opsi.length) q.opsi = ["Pilihan 1"];
    } else {
      q[field] = val;
    }
    cur.butir[bi] = q;
    saveJson(KUNCI_ANGKET, list);
    if (field === "tipe") {
      const b = document.getElementById("isiModulPenelitian");
      if (b) renderAngketPanel(b);
    } else {
      refreshAngketPreview();
    }
  };
  window.mzPnAngketMoveButir = function (bi, dir) {
    const list = getAngketList();
    const cur = ensureAngketObj(list[angketAktifIdx]);
    if (!cur) return;
    const ni = bi + dir;
    if (ni < 0 || ni >= cur.butir.length) return;
    const tmp = cur.butir[bi]; cur.butir[bi] = cur.butir[ni]; cur.butir[ni] = tmp;
    cur.respons.forEach(function (r) {
      if (Array.isArray(r.skor)) { const t = r.skor[bi]; r.skor[bi] = r.skor[ni]; r.skor[ni] = t; }
    });
    saveJson(KUNCI_ANGKET, list);
    renderAngketPanel(document.getElementById("isiModulPenelitian"));
  };
  window.mzPnAngketPilih = function (idx) {
    angketAktifIdx = Number(idx) || 0;
    angketPrevStep = 0;
    const b = document.getElementById("isiModulPenelitian");
    if (b) renderAngketPanel(b);
  };
  window.mzPnAngketBaru = function () {
    const judul = (prompt("Judul Instrumen (mis. Angket Respons Siswa / Validasi Ahli Materi):") || "").trim();
    if (!judul) return;
    const sk = (prompt("Skala Likert maksimum (4, 5, atau 7):", "4") || "4").trim();
    const skala = sk === "5" ? 5 : (sk === "7" ? 7 : 4);
    const list = getAngketList();
    list.unshift({
      id: "ang_" + Date.now().toString(36),
      judul: judul,
      deskripsi: "Mohon isi pertanyaan berikut sesuai pengalaman Anda.",
      tema: "jawa",
      skala: skala,
      butir: [{ teks: "Pernyataan 1", tipe: "likert", wajib: true, opsi: [] }],
      respons: []
    });
    saveJson(KUNCI_ANGKET, list);
    angketAktifIdx = 0;
    angketPrevStep = 0;
    renderAngketPanel(document.getElementById("isiModulPenelitian"));
  };
  window.mzPnAngketTambahButir = function () {
    const list = getAngketList();
    const cur = ensureAngketObj(list[angketAktifIdx]);
    if (!cur) return;
    cur.butir.push({ teks: "Pertanyaan " + (cur.butir.length + 1), tipe: "likert", wajib: true, opsi: ["Pilihan 1", "Pilihan 2", "Pilihan 3"] });
    saveJson(KUNCI_ANGKET, list);
    renderAngketPanel(document.getElementById("isiModulPenelitian"));
  };
  window.mzPnAngketHapusButir = function (bi) {
    const list = getAngketList();
    const cur = ensureAngketObj(list[angketAktifIdx]);
    if (!cur) return;
    cur.butir.splice(bi, 1);
    cur.respons.forEach(function (r) { if (Array.isArray(r.skor)) r.skor.splice(bi, 1); });
    saveJson(KUNCI_ANGKET, list);
    renderAngketPanel(document.getElementById("isiModulPenelitian"));
  };
  window.mzPnAngketHapus = function () {
    const list = getAngketList();
    if (!list[angketAktifIdx] || !confirm("Hapus instrumen ini beserta seluruh respons?")) return;
    list.splice(angketAktifIdx, 1);
    if (!list.length) {
      list.push({ id: "ang_" + Date.now().toString(36), judul: "Instrumen Baru", deskripsi: "", tema: "jawa", skala: 4, butir: [{ teks: "Pernyataan 1", tipe: "likert", wajib: true }], respons: [] });
    }
    saveJson(KUNCI_ANGKET, list);
    angketAktifIdx = 0;
    renderAngketPanel(document.getElementById("isiModulPenelitian"));
  };

  window.mzPnAngketPublikasiOnline = async function () {
    const list = getAngketList();
    const cur = ensureAngketObj(list[angketAktifIdx]);
    if (!cur || !cur.butir.length) { toast("Tambahkan minimal 1 butir sebelum publikasi."); return; }
    toast("Menerbitkan tautan online gratis...");
    try {
      const base = getAngketWorkerBase();
      const payload = {
        id: cur.onlineId || cur.id,
        judul: cur.judul,
        deskripsi: cur.deskripsi || "",
        tema: cur.tema || "jawa",
        skala: Number(cur.skala) || 4,
        butir: cur.butir.map(normAngketButir)
      };
      const usr = (typeof window.mzPnGetUser === "function") ? window.mzPnGetUser() : null;
      const hdrs = { "Content-Type": "application/json" };
      if (usr && usr.token) hdrs["Authorization"] = "Bearer " + usr.token;
      const r = await fetch(base + "/api/angket/publish", {
        method: "POST",
        headers: hdrs,
        body: JSON.stringify(payload)
      });
      const d = await r.json().catch(function () { return {}; });
      if (r.status === 401 && typeof window.mzPnHandleAuth401 === "function") {
        window.mzPnHandleAuth401(d.error || "Sesi Google berakhir. Login ulang untuk publikasi angket.");
      }
      if (!r.ok || !d.ok) throw new Error(d.error || ("HTTP " + r.status));
      cur.onlineId = d.id;
      cur.onlineUrl = d.url;
      cur.onlinePublishedAt = new Date().toISOString();
      saveJson(KUNCI_ANGKET, list);
      renderAngketPanel(document.getElementById("isiModulPenelitian"));
      try { if (navigator.clipboard) navigator.clipboard.writeText(d.url); } catch (_) {}
      toast("Link aktif & disalin: " + d.url);
    } catch (e) {
      toast("Gagal publikasi: " + e.message + " (pastikan worker.js terbaru sudah di-deploy).");
    }
  };

  window.mzPnAngketTarikOnline = async function () {
    const list = getAngketList();
    const cur = ensureAngketObj(list[angketAktifIdx]);
    if (!cur) return;
    const id = cur.onlineId || cur.id;
    toast("Menarik respons online...");
    try {
      const base = getAngketWorkerBase();
      const usr = (typeof window.mzPnGetUser === "function") ? window.mzPnGetUser() : null;
      const hdrs = {};
      if (usr && usr.token) hdrs["Authorization"] = "Bearer " + usr.token;
      const r = await fetch(base + "/api/angket/responses/" + encodeURIComponent(id) + "?t=" + Date.now(), { headers: hdrs });
      const d = await r.json().catch(function () { return {}; });
      if (r.status === 401 && typeof window.mzPnHandleAuth401 === "function") {
        window.mzPnHandleAuth401(d.error || "Sesi Google berakhir. Login ulang untuk menarik respons angket.");
      }
      if (!r.ok || !d.ok) throw new Error(d.error || ("HTTP " + r.status));
      const existing = new Set((cur.respons || []).map(function (x) { return x.rid || (x.nama + "|" + x.waktu); }));
      let added = 0;
      (d.responses || []).forEach(function (item) {
        const key = item.rid || (item.nama + "|" + item.waktu);
        if (!existing.has(key)) {
          cur.respons.push(item);
          existing.add(key);
          added++;
        }
      });
      saveJson(KUNCI_ANGKET, list);
      renderAngketPanel(document.getElementById("isiModulPenelitian"));
      toast(added ? (added + " respons baru berhasil ditarik!") : ("Sudah sinkron (total " + (d.total || 0) + " respons online)."));
    } catch (e) {
      toast("Gagal menarik respons: " + e.message);
    }
  };

  window.mzPnAngketSalinLink = function () {
    const cur = getAngketList()[angketAktifIdx];
    if (!cur || !cur.onlineUrl) return;
    try { navigator.clipboard.writeText(cur.onlineUrl); toast("Link disalin!"); }
    catch (_) { prompt("Salin tautan angket:", cur.onlineUrl); }
  };
  window.mzPnAngketBagikanWa = function () {
    const cur = getAngketList()[angketAktifIdx];
    if (!cur || !cur.onlineUrl) return;
    const txt = "Assalamu'alaikum. Mohon kesediaannya mengisi angket *" + cur.judul + "* melalui tautan berikut:\n" + cur.onlineUrl;
    window.open("https://wa.me/?text=" + encodeURIComponent(txt), "_blank");
  };
  window.mzPnAngketBukaLink = function () {
    const cur = getAngketList()[angketAktifIdx];
    if (!cur || !cur.onlineUrl) return;
    try {
      if (window.AndroidLauncher && typeof window.AndroidLauncher.openExternal === "function") {
        window.AndroidLauncher.openExternal(cur.onlineUrl);
        return;
      }
    } catch (_) {}
    window.open(cur.onlineUrl, "_blank");
  };

  window.mzPnAngketIsiModal = function () {
    const list = getAngketList();
    const cur = ensureAngketObj(list[angketAktifIdx]);
    if (!cur || !cur.butir.length) { toast("Tambahkan butir terlebih dahulu."); return; }
    const old = document.getElementById("mzPnAngketModal");
    if (old) old.remove();
    const rows = cur.butir.map(function (raw, bi) {
      const q = normAngketButir(raw, bi);
      let opts = "";
      if (q.tipe === "likert") {
        for (let s = 1; s <= cur.skala; s++) {
          opts += `<label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;font-size:12px;"><input type="radio" name="mzAngQ${bi}" value="${s}"${s === cur.skala ? " checked" : ""}> ${s}</label>`;
        }
      } else if (q.tipe === "radio") {
        opts = (q.opsi || []).map(function (o, oi) {
          return `<label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;font-size:12px;"><input type="radio" name="mzAngQ${bi}" value="${esc(o)}"${oi === 0 ? " checked" : ""}> ${esc(o)}</label>`;
        }).join("");
      } else {
        opts = `<input type="text" id="mzAngQTxt${bi}" placeholder="Jawaban..." style="width:100%;padding:6px 8px;border-radius:7px;">`;
      }
      return `<div style="padding:8px;border:1px solid var(--mz-border,rgba(128,128,128,.25));border-radius:9px;">
        <div style="font-size:12.5px;margin-bottom:5px;"><b>${bi + 1}.</b> ${esc(q.teks)}</div>
        <div style="display:flex;gap:14px;flex-wrap:wrap;">${opts}</div>
      </div>`;
    }).join("");
    const modal = document.createElement("div");
    modal.id = "mzPnAngketModal";
    modal.className = "mz-exp-modal-bg";
    modal.innerHTML = `<div class="mz-exp-modal" style="max-width:540px;width:94vw;">
      <div class="mz-exp-modal-head"><strong>✍ Isi Respons: ${esc(cur.judul)}</strong><button type="button" class="mz-exp-close-x" onclick="document.getElementById('mzPnAngketModal')?.remove()">✕</button></div>
      <div class="mz-exp-modal-body" style="display:flex;flex-direction:column;gap:8px;max-height:70vh;overflow-y:auto;">
        <label>Nama / Kode Responden<input id="mzAngRespNama" placeholder="mis. Validator 1 / Siswa 01"></label>
        ${rows}
        <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:6px;">
          <button type="button" class="mz-exp-cover-reset-btn" onclick="document.getElementById('mzPnAngketModal')?.remove()">Batal</button>
          <button type="button" class="mz-exp-cover-edit-btn" onclick="mzPnAngketSimpanRespons()">💾 Simpan Respons</button>
        </div>
      </div>
    </div>`;
    modal.addEventListener("click", function (ev) { if (ev.target === modal) modal.remove(); });
    document.body.appendChild(modal);
  };
  window.mzPnAngketSimpanRespons = function () {
    const list = getAngketList();
    const cur = ensureAngketObj(list[angketAktifIdx]);
    if (!cur) return;
    const nama = ((document.getElementById("mzAngRespNama") || {}).value || ("Responden " + (cur.respons.length + 1))).trim();
    const skor = [];
    const jawaban = cur.butir.map(function (raw, bi) {
      const q = normAngketButir(raw, bi);
      if (q.tipe === "likert") {
        const checked = document.querySelector('input[name="mzAngQ' + bi + '"]:checked');
        const v = checked ? Number(checked.value) : cur.skala;
        skor.push(v);
        return { teks: q.teks, tipe: q.tipe, nilai: v };
      }
      skor.push(null);
      if (q.tipe === "radio") {
        const checked = document.querySelector('input[name="mzAngQ' + bi + '"]:checked');
        return { teks: q.teks, tipe: q.tipe, nilai: checked ? checked.value : "" };
      }
      const el = document.getElementById("mzAngQTxt" + bi);
      return { teks: q.teks, tipe: q.tipe, nilai: el ? el.value : "" };
    });
    cur.respons.push({ nama: nama, skor: skor, jawaban: jawaban, waktu: new Date().toISOString() });
    saveJson(KUNCI_ANGKET, list);
    document.getElementById("mzPnAngketModal")?.remove();
    renderAngketPanel(document.getElementById("isiModulPenelitian"));
    toast("Respons tersimpan (" + nama + ").");
  };
  window.mzPnAngketEksporCsv = function () {
    const cur = ensureAngketObj(getAngketList()[angketAktifIdx]);
    if (!cur || !cur.respons.length) { toast("Belum ada respons untuk diekspor."); return; }
    const header = ["Responden", "Waktu"].concat(cur.butir.map(function (b, i) { return "B" + (i + 1) + "_" + angketButirTeks(b).slice(0, 20).replace(/[",\n]/g, " "); }));
    const lines = [header.join(",")].concat(cur.respons.map(function (r) {
      const cols = cur.butir.map(function (_, i) {
        if (r.jawaban && r.jawaban[i] !== undefined) {
          const v = r.jawaban[i].nilai;
          return '"' + String(Array.isArray(v) ? v.join("; ") : (v ?? "")).replace(/"/g, '""') + '"';
        }
        return r.skor && r.skor[i] != null ? r.skor[i] : "";
      });
      return ['"' + String(r.nama || "").replace(/"/g, '""') + '"', '"' + String(r.waktu || "") + '"'].concat(cols).join(",");
    }));
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "angket-" + cur.judul.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 32) + ".csv";
    a.click();
  };
  window.mzPnAngketKirimStatistik = function () {
    const cur = ensureAngketObj(getAngketList()[angketAktifIdx]);
    if (!cur || cur.respons.length < 2) {
      toast("Minimal butuh 2 responden untuk uji Cronbach's Alpha.");
      return;
    }
    const likertIdxs = cur.butir.map(function (b, i) { return normAngketButir(b, i).tipe === "likert" ? i : -1; }).filter(function (i) { return i >= 0; });
    if (likertIdxs.length < 2) {
      toast("Minimal butuh 2 butir bertipe Likert untuk uji Cronbach's Alpha.");
      return;
    }
    const matrix = cur.respons.map(function (r) {
      return likertIdxs.map(function (i) { return (r.skor && Number(r.skor[i]) > 0) ? r.skor[i] : ""; }).join(" ");
    }).join("\n");
    window.mzPnBukaV103Panel("statistik");
    const sel = document.getElementById("mzStatMode");
    const elA = document.getElementById("mzStatA");
    if (sel) sel.value = "alpha";
    window.mzPnStatSwitchMode();
    if (elA) elA.value = matrix;
    window.mzPnStatHitung();
    toast("Data angket dikirim ke Uji Reliabilitas Cronbach's Alpha!");
  };
})();


/* =========================================================
   PENELITIAN v104:
   - Semantic Scholar Related Papers (Paper Serupa)
   - Scite-style Sikap Sitasi AI (Mendukung/Netral/Menyanggah)
   - Ekspor LaTeX (.tex) Siap Overleaf
   - One-Way ANOVA & Validitas Butir (r-hitung vs r-tabel)
   - Generator Narasi Bab IV (Statistik & Angket R&D)
========================================================= */
(function initPenelitianV104() {
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function texEsc(s) {
    return String(s == null ? "" : s)
      .replace(/\\/g, "\\textbackslash{}")
      .replace(/([&%$#_{}])/g, "\\$1")
      .replace(/~/g, "\\textasciitilde{}")
      .replace(/\^/g, "\\textasciicircum{}");
  }
  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; }
  }
  function toast(m) {
    if (typeof mzShowToast === "function") mzShowToast(m);
    else alert(m);
  }
  function fmt(n, d) {
    return Number.isFinite(n) ? n.toFixed(d == null ? 3 : d) : "-";
  }
  function parseNums(txt) {
    return String(txt || "").replace(/;/g, ",").split(/[\s,]+/).map(function (s) {
      return s.trim().replace(",", ".");
    }).filter(Boolean).map(Number).filter(Number.isFinite);
  }
  function mean(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : NaN; }
  function lnGamma(z) {
    const p = [676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7];
    if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lnGamma(1 - z);
    z -= 1; let x = 0.99999999999980993;
    for (let i = 0; i < p.length; i++) x += p[i] / (z + i + 1);
    const t = z + p.length - 0.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  }
  function betaCF(x, a, b) {
    let c = 1, d = 1 - (a + b) * x / (a + 1);
    if (Math.abs(d) < 1e-30) d = 1e-30; d = 1 / d; let h = d;
    for (let m = 1; m <= 120; m++) {
      let m2 = 2 * m, aa = m * (b - m) * x / ((a - 1 + m2) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30;
      c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30;
      d = 1 / d; h *= d * c;
      aa = -(a + m) * (a + b + m) * x / ((a + m2) * (a + 1 + m2));
      d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30;
      c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30;
      d = 1 / d; const del = d * c; h *= del;
      if (Math.abs(del - 1) < 1e-10) break;
    }
    return h;
  }
  function regBeta(x, a, b) {
    if (x <= 0) return 0; if (x >= 1) return 1;
    const bt = Math.exp(lnGamma(a + b) - lnGamma(a) - lnGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    return x < (a + 1) / (a + b + 2) ? bt * betaCF(x, a, b) / a : 1 - bt * betaCF(1 - x, b, a) / b;
  }
  function fPValue(F, d1, d2) {
    if (!Number.isFinite(F) || F < 0 || d1 <= 0 || d2 <= 0) return NaN;
    const x = d2 / (d2 + d1 * F);
    return Math.max(0, Math.min(1, regBeta(x, d2 / 2, d1 / 2)));
  }

  // Approximate critical r (two-tailed, alpha = 0.05) using t_crit ~ 1.96 + ...
  function rCrit05(n) {
    const df = n - 2;
    if (df <= 1) return 0.997;
    if (df === 2) return 0.950;
    if (df === 3) return 0.878;
    if (df === 4) return 0.811;
    if (df === 5) return 0.754;
    const tCrit = 1.96 + 2.37 / df + 2.82 / (df * df);
    return tCrit / Math.sqrt(tCrit * tCrit + df);
  }

  /* ---- 1. Semantic Scholar Related Papers ---- */
  window.mzPnCariSerupaS2 = async function (doi) {
    const out = document.getElementById("mzPnOnlineResults");
    if (!doi || !out) return;
    toast("Mencari paper serupa di Semantic Scholar...");
    try {
      const url = "https://api.semanticscholar.org/graph/v1/paper/DOI:" + encodeURIComponent(doi) + "/recommendations?limit=8&fields=title,authors,year,venue,citationCount,externalIds,openAccessPdf,abstract";
      const res = await fetch(url);
      if (!res.ok) throw new Error("Semantic Scholar HTTP " + res.status);
      const data = await res.json();
      const papers = data.recommendedPapers || [];
      if (!papers.length) { toast("Belum ada rekomendasi paper serupa untuk DOI ini."); return; }
      const hits = papers.map(function (p) {
        const d = (p.externalIds && p.externalIds.DOI) ? String(p.externalIds.DOI).toLowerCase() : "";
        return {
          sumberApi: "Semantic Scholar",
          judul: p.title || "Tanpa Judul",
          penulis: (p.authors || []).map(function (a) { return a.name; }).filter(Boolean).join(", ") || "Penulis",
          jurnal: p.venue || "-",
          tahun: p.year || "-",
          volHal: "",
          doi: d,
          url: (p.openAccessPdf && p.openAccessPdf.url) || (d ? "https://doi.org/" + d : ""),
          abstrak: p.abstract || "",
          sitasi: typeof p.citationCount === "number" ? p.citationCount : null
        };
      });
      window.__mzPnOnlineHits = hits;
      const statsEl = document.getElementById("mzPnOnlineStats");
      if (statsEl) statsEl.innerHTML = "🔗 <b>Semantic Scholar</b>: " + hits.length + " paper serupa untuk DOI <code>" + esc(doi) + "</code>";
      out.innerHTML = hits.map(function (h, i) {
        return `<div class="mz-pn-online-card" style="padding:11px 12px;margin-bottom:9px;border-radius:12px;border:1px solid var(--mz-lux-edge,rgba(201,161,72,.28));background:var(--mz-lux-card,rgba(0,0,0,.18));">
          <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:3px;">
            <span style="font-size:10px;font-weight:800;padding:2px 7px;border-radius:99px;border:1px solid var(--mz-lux-accent,#c9a148);color:var(--mz-lux-accent,#e0b85a);">SEMANTIC SCHOLAR</span>
            ${h.sitasi !== null ? `<span style="font-size:10.5px;opacity:.82;">💬 ${Number(h.sitasi).toLocaleString("id-ID")} sitasi</span>` : ""}
          </div>
          <div style="font-weight:800;font-size:13.5px;">${esc(h.judul)}</div>
          <div style="font-size:11.5px;opacity:.84;margin:3px 0;">${esc(h.penulis)} · <b>${esc(h.jurnal)}</b> (${esc(h.tahun)})</div>
          ${h.doi ? `<div style="font-size:10.5px;opacity:.75;margin-bottom:6px;">DOI: ${esc(h.doi)}</div>` : ""}
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="mz-exp-cover-edit-btn" onclick="mzPnSimpanOnlineHit(${i})">＋ Simpan ke Pustaka</button>
            ${h.url ? `<a href="${esc(h.url)}" target="_blank" rel="noopener" class="mz-exp-cover-reset-btn" style="text-decoration:none;display:inline-flex;align-items:center;padding:5px 10px;font-size:11.5px;">📄 Buka PDF / Sumber</a>` : ""}
          </div>
        </div>`;
      }).join("");
    } catch (e) {
      toast("Gagal memuat Semantic Scholar: " + (e.message || e));
    }
  };

  /* ---- 2. Scite-style Sikap Sitasi AI ---- */
  window.mzPnCekSikapSitasiAI = async function () {
    const klaim = (prompt("Tulis klaim / argumen penelitian Anda:") || "").trim();
    if (!klaim) return;
    const kutipan = (prompt("Tempel kutipan / temuan dari jurnal rujukan:") || "").trim();
    if (!kutipan) return;
    const promptAI = "Anda adalah pemeriksa sitasi ilmiah (gaya Scite.ai). Bandingkan KLAIM PENELITIAN dengan KUTIPAN RUJUKAN.\n"
      + "Jawab ringkas dalam bahasa Indonesia:\n"
      + "1. STATUS: pilih satu — [MENDUKUNG], [NETRAL], atau [MENYANGGAH]\n"
      + "2. ALASAN: 2 kalimat singkat yang jelas.\n"
      + "3. SARAN PENULISAN: 1 kalimat sitasi siap pakai.\n\n"
      + "KLAIM: " + klaim + "\nKUTIPAN: " + kutipan;
    if (window.MZAIHub && typeof window.MZAIHub.ask === "function") {
      toast("Menganalisis sikap sitasi...");
      try {
        const res = await window.MZAIHub.ask(promptAI);
        alert("⚖️ ANALISIS SIKAP SITASI (SCITE LITE)\n\n" + res);
      } catch (e) {
        alert("Gagal analisis AI: " + (e.message || e));
      }
    } else {
      alert("Mesin AI belum aktif. Pastikan koneksi AI di Pengaturan sudah siap.");
    }
  };

  /* ---- 3. Ekspor LaTeX (.tex) Siap Overleaf ---- */
  window.mzPnEksporLatex = function () {
    const d = loadJson("mzai_penelitian_draf_v1", {});
    const arts = loadJson("mzai_artikel_jurnal_v1", []);
    const title = (d.judul || "Judul Artikel Ilmiah").trim();
    const author = (d.penulis || "Peneliti Maktabah Zuhry").trim();
    const secs = [
      ["Pendahuluan", d.s1],
      ["Kajian Pustaka", d.s2],
      ["Metodologi Penelitian", d.s3],
      ["Hasil dan Pembahasan", d.s4],
      ["Kesimpulan", d.s5]
    ].filter(function (s) { return s[1] && String(s[1]).trim(); }).map(function (s) {
      return "\\section{" + texEsc(s[0]) + "}\n" + texEsc(s[1]) + "\n";
    }).join("\n");

    const refs = arts.slice(0, 20).map(function (a, i) {
      return "\\bibitem{ref" + (i + 1) + "} " + texEsc(a.penulis || "Penulis") + " (" + texEsc(a.tahun || "-") + "). \\textit{" + texEsc(a.judul) + "}. " + texEsc(a.jurnal || "") + (a.doi ? ". DOI: " + texEsc(a.doi) : "") + ".";
    }).join("\n");

    const tex = [
      "\\documentclass[12pt,a4paper]{article}",
      "\\usepackage[utf8]{inputenc}",
      "\\usepackage[margin=2.5cm]{geometry}",
      "\\usepackage{hyperref}",
      "\\title{" + texEsc(title) + "}",
      "\\author{" + texEsc(author) + "}",
      "\\date{\\today}",
      "\\begin{document}",
      "\\maketitle",
      d.abstrak ? ("\\begin{abstract}\n" + texEsc(d.abstrak) + "\n\\end{abstract}") : "",
      secs || "\\section{Pendahuluan}\nTulis isi artikel di sini.\n",
      "\\begin{thebibliography}{99}",
      refs || "\\bibitem{ref1} Tambahkan referensi dari pustaka Santri AI.",
      "\\end{thebibliography}",
      "\\end{document}"
    ].filter(Boolean).join("\n\n");

    const blob = new Blob([tex], { type: "application/x-tex;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40) + ".tex";
    a.click();
    toast("File LaTeX (.tex) siap diunggah ke Overleaf!");
  };

  /* ---- 4. Extend Statistik: One-Way ANOVA & Validitas Butir ---- */
  const origSwitch = window.mzPnStatSwitchMode;
  window.mzPnStatSwitchMode = function () {
    if (typeof origSwitch === "function") origSwitch();
    const mode = (document.getElementById("mzStatMode") || {}).value || "";
    const lblA = document.getElementById("mzStatLblA");
    const wrapB = document.getElementById("mzStatWrapB");
    const wrapMax = document.getElementById("mzStatWrapMax");
    if (mode === "anova") {
      if (lblA) lblA.textContent = "Masukkan 2+ kelompok (pisahkan tiap kelompok dengan baris kosong atau '|')";
      if (wrapB) wrapB.style.display = "none";
      if (wrapMax) wrapMax.style.display = "none";
    } else if (mode === "validitas") {
      if (lblA) lblA.textContent = "Matriks Skor Responden × Butir (1 baris = 1 responden, pisah spasi/koma)";
      if (wrapB) wrapB.style.display = "none";
      if (wrapMax) wrapMax.style.display = "none";
    }
  };

  const origHitung = window.mzPnStatHitung;
  window.mzPnStatHitung = function () {
    const mode = (document.getElementById("mzStatMode") || {}).value || "";
    const out = document.getElementById("mzStatOut");
    const rawA = (document.getElementById("mzStatA") || {}).value || "";
    if (mode === "anova" && out) {
      const groups = rawA.split(/\n\s*\n|\|/).map(function (g) { return parseNums(g); }).filter(function (g) { return g.length >= 2; });
      if (groups.length < 2) { out.innerHTML = "Masukkan minimal 2 kelompok (masing-masing minimal 2 angka), pisahkan dengan baris kosong atau tanda '|'."; return; }
      const all = [].concat.apply([], groups);
      const gm = mean(all), N = all.length, k = groups.length;
      let ssB = 0, ssW = 0;
      groups.forEach(function (g) {
        const m = mean(g);
        ssB += g.length * Math.pow(m - gm, 2);
        g.forEach(function (v) { ssW += Math.pow(v - m, 2); });
      });
      const dfB = k - 1, dfW = N - k;
      const msB = ssB / dfB, msW = ssW / dfW;
      const F = msW === 0 ? 0 : msB / msW;
      const pVal = fPValue(F, dfB, dfW);
      const txt = "One-Way ANOVA\nKelompok (k): " + k + " | Total N: " + N + "\nSS Between: " + fmt(ssB, 3) + " (df=" + dfB + ", MS=" + fmt(msB, 3) + ")\nSS Within: " + fmt(ssW, 3) + " (df=" + dfW + ", MS=" + fmt(msW, 3) + ")\nNilai F: " + fmt(F, 3) + "\np-value: " + fmt(pVal, 4);
      window.__mzStatPlainText = txt;
      out.innerHTML = `<div style="border-radius:12px;border:1px solid var(--mz-lux-edge,rgba(201,161,72,.3));padding:12px;background:var(--mz-lux-card,rgba(0,0,0,.2));font-size:12.5px;">
        <div style="font-weight:800;color:var(--mz-lux-accent,#e0b85a);margin-bottom:6px;">Hasil One-Way ANOVA</div>
        <div>Jumlah Kelompok: <b>${k}</b> · Total N: <b>${N}</b></div>
        <div>SS Between: <b>${fmt(ssB, 3)}</b> (df=${dfB}, MS=${fmt(msB, 3)})</div>
        <div>SS Within: <b>${fmt(ssW, 3)}</b> (df=${dfW}, MS=${fmt(msW, 3)})</div>
        <div>Nilai F: <b>${fmt(F, 3)}</b> · p-value: <b>${fmt(pVal, 4)}</b></div>
        <div style="margin-top:6px;"><b>Interpretasi:</b> ${pVal < 0.05 ? "Signifikan (p < 0,05): terdapat perbedaan bermakna antar kelompok." : "Tidak signifikan (p ≥ 0,05)."}</div>
      </div>`;
      return;
    }
    if (mode === "validitas" && out) {
      const mat = rawA.split(/\r?\n/).map(function (l) { return parseNums(l); }).filter(function (r) { return r.length >= 2; });
      if (mat.length < 3) { out.innerHTML = "Masukkan minimal 3 responden dengan minimal 2 butir per baris."; return; }
      const k = mat[0].length;
      const clean = mat.filter(function (r) { return r.length === k; });
      const n = clean.length;
      if (n < 3) { out.innerHTML = "Jumlah butir tiap responden harus sama (" + k + " butir)."; return; }
      const totals = clean.map(function (r) { return r.reduce(function (a, b) { return a + b; }, 0); });
      const mt = mean(totals);
      const rc = rCrit05(n);
      const rows = [];
      let validCount = 0;
      for (let j = 0; j < k; j++) {
        const col = clean.map(function (r) { return r[j]; });
        const mc = mean(col);
        let sxy = 0, sxx = 0, syy = 0;
        for (let i = 0; i < n; i++) {
          const dx = col[i] - mc, dy = totals[i] - mt;
          sxy += dx * dy; sxx += dx * dx; syy += dy * dy;
        }
        const r = (sxx === 0 || syy === 0) ? 0 : sxy / Math.sqrt(sxx * syy);
        const ok = r > rc;
        if (ok) validCount++;
        rows.push([j + 1, r, ok]);
      }
      window.__mzStatPlainText = "Validitas Butir (N=" + n + ", r-tabel=" + fmt(rc, 3) + ")\n" + rows.map(function (x) { return "Butir " + x[0] + ": r=" + fmt(x[1], 3) + " (" + (x[2] ? "VALID" : "REVISI") + ")"; }).join("\n");
      out.innerHTML = `<div style="border-radius:12px;border:1px solid var(--mz-lux-edge,rgba(201,161,72,.3));padding:12px;background:var(--mz-lux-card,rgba(0,0,0,.2));font-size:12.5px;">
        <div style="font-weight:800;color:var(--mz-lux-accent,#e0b85a);margin-bottom:6px;">Validitas Butir (r-hitung vs r-tabel α=0,05)</div>
        <div style="margin-bottom:6px;">N = <b>${n}</b> · r-tabel ≈ <b>${fmt(rc, 3)}</b> · Valid: <b>${validCount}/${k}</b> butir</div>
        ${rows.map(function (x) {
          return `<div style="margin:2px 0;">Butir ${x[0]}: r = <b>${fmt(x[1], 3)}</b> — <b style="color:${x[2] ? "#16a34a" : "#f59e0b"};">${x[2] ? "VALID" : "REVISI"}</b></div>`;
        }).join("")}
      </div>`;
      return;
    }
    if (typeof origHitung === "function") origHitung();
  };

  /* ---- 5. Generator Narasi Bab IV (Statistik & Angket R&D) ---- */
  async function generateNarasi(dataRingkas) {
    const fallback = "Berdasarkan hasil pengolahan data penelitian (" + dataRingkas.replace(/\n/g, "; ") + "), temuan ini menunjukkan kecenderungan hasil yang dapat dijadikan dasar pembahasan empiris dan pengambilan kesimpulan penelitian.";
    if (window.MZAIHub && typeof window.MZAIHub.ask === "function") {
      try {
        toast("Menyusun draf narasi Bab IV...");
        const p = "Tuliskan 1–2 paragraf narasi formal Bahasa Indonesia akademik untuk BAB IV (Hasil & Pembahasan) artikel jurnal / skripsi berdasarkan data berikut. Gunakan gaya lugas, objektif, dan jangan mengarang angka tambahan.\n\n" + dataRingkas;
        const res = await window.MZAIHub.ask(p);
        alert("📝 DRAF NARASI BAB IV\n\n" + res);
        return;
      } catch (e) {}
    }
    alert("📝 DRAF NARASI BAB IV (Mode Offline)\n\n" + fallback);
  }

  window.mzPnStatNarasiBab4 = function () {
    const txt = window.__mzStatPlainText || "";
    if (!txt) { toast("Jalankan 'Hitung & Grafik' terlebih dahulu."); return; }
    generateNarasi(txt);
  };

  window.mzPnAngketNarasiBab4 = function () {
    const list = loadJson("mzai_penelitian_angket_v103", []);
    const sel = document.getElementById("mzAngSel");
    const idx = sel ? (Number(sel.value) || 0) : 0;
    const cur = list[idx];
    if (!cur || !cur.respons.length) { toast("Isi minimal 1 respons angket terlebih dahulu."); return; }
    let sum = 0, maxTotal = cur.respons.length * cur.butir.length * cur.skala;
    cur.respons.forEach(function (r) { for (let i = 0; i < cur.butir.length; i++) sum += Number(r.skor[i] || 0); });
    const pct = maxTotal ? ((sum / maxTotal) * 100).toFixed(1) : "0.0";
    const kat = Number(pct) >= 81 ? "Sangat Layak" : (Number(pct) >= 61 ? "Layak" : (Number(pct) >= 41 ? "Cukup Layak" : "Kurang Layak"));
    generateNarasi("Instrumen: " + cur.judul + "\nResponden: " + cur.respons.length + "\nJumlah Butir: " + cur.butir.length + "\nSkala Likert: 1-" + cur.skala + "\nSkor Total: " + sum + "/" + maxTotal + " (" + pct + "%)\nKategori: " + kat);
  };
})();


/* =========================================================
   PENELITIAN v105:
   - Impor Jurnal OJS Lokal via OAI-PMH (XML oai_dc)
   - Uji Normalitas (Skewness, Kurtosis, Jarque-Bera)
   - Uji Non-Parametrik Mann-Whitney U (U, z, p-value)
   - Ekspor File Angket HTML Mandiri + Impor Kode Respons MZA1
   - Fix safe-guard & konsistensi tombol di seluruh panel
========================================================= */
(function initPenelitianV105() {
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
  function fmt(n, d) {
    return Number.isFinite(n) ? n.toFixed(d == null ? 3 : d) : "-";
  }
  function parseNums(txt) {
    return String(txt || "").replace(/;/g, ",").split(/[\s,]+/).map(function (s) {
      return s.trim().replace(",", ".");
    }).filter(Boolean).map(Number).filter(Number.isFinite);
  }
  function mean(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : NaN; }
  function stdPop(a) {
    const m = mean(a);
    return Math.sqrt(a.reduce(function (s, x) { return s + (x - m) * (x - m); }, 0) / a.length);
  }
  // Standard normal CDF approximation (Abramowitz & Stegun 26.2.17)
  function normCdf(z) {
    const x = Math.abs(z);
    const t = 1 / (1 + 0.2316419 * x);
    const d = 0.3989422804014327 * Math.exp(-0.5 * x * x);
    const p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return z >= 0 ? 1 - p : p;
  }

  /* ---- 1. Impor Jurnal OJS Lokal via OAI-PMH ---- */
  window.mzPnImporOaiOjs = async function () {
    const base = (prompt("Masukkan URL OAI-PMH jurnal OJS (contoh: https://ejournal.kampus.ac.id/index.php/namajurnal/oai):") || "").trim();
    if (!base) return;
    if (!/^https?:\/\//i.test(base)) { toast("URL harus diawali http:// atau https://"); return; }
    const out = document.getElementById("mzPnOnlineResults");
    const statsEl = document.getElementById("mzPnOnlineStats");
    if (out) out.innerHTML = "⏳ Menarik metadata XML dari endpoint OAI-PMH...";
    try {
      const sep = base.indexOf("?") === -1 ? "?" : "&";
      const url = base + sep + "verb=ListRecords&metadataPrefix=oai_dc";
      const res = await fetch(url);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const xmlText = await res.text();
      const parser = new DOMParser();
      const xml = parser.parseFromString(xmlText, "application/xml");
      const recs = Array.from(xml.getElementsByTagName("record"));
      if (!recs.length) {
        if (out) out.innerHTML = "Tidak ditemukan entri artikel pada endpoint OAI-PMH tersebut (pastikan oai = On dan CORS terbuka).";
        return;
      }
      const getTags = function (el, local) {
        const list = Array.from(el.getElementsByTagName("dc:" + local));
        if (list.length) return list.map(function (x) { return (x.textContent || "").trim(); }).filter(Boolean);
        return Array.from(el.getElementsByTagNameNS("*", local)).map(function (x) { return (x.textContent || "").trim(); }).filter(Boolean);
      };
      const hits = recs.slice(0, 15).map(function (r) {
        const titles = getTags(r, "title");
        const creators = getTags(r, "creator");
        const dates = getTags(r, "date");
        const descs = getTags(r, "description");
        const ids = getTags(r, "identifier");
        const sources = getTags(r, "source");
        const doiRaw = ids.find(function (x) { return /^10\.|doi\.org/i.test(x); }) || "";
        const doi = doiRaw.replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, "").trim().toLowerCase();
        const urlLink = ids.find(function (x) { return /^https?:\/\//i.test(x); }) || "";
        const yrMatch = (dates[0] || "").match(/\b(19|20)\d{2}\b/);
        return {
          sumberApi: "OAI-PMH OJS",
          judul: titles[0] || "Tanpa Judul",
          penulis: creators.join(", ") || "Penulis",
          jurnal: sources[0] || base.replace(/^https?:\/\//i, "").split("/")[0],
          tahun: yrMatch ? yrMatch[0] : (dates[0] || "-"),
          volHal: "",
          doi: doi,
          url: urlLink,
          abstrak: descs[0] || "",
          sitasi: null
        };
      });
      window.__mzPnOnlineHits = hits;
      if (statsEl) statsEl.innerHTML = "🏛 <b>OAI-PMH OJS</b>: Berhasil menarik <b>" + hits.length + "</b> artikel dari jurnal lokal.";
      if (out) {
        out.innerHTML = hits.map(function (h, i) {
          return `<div class="mz-pn-online-card" style="padding:11px 12px;margin-bottom:9px;border-radius:12px;border:1px solid var(--mz-lux-edge,rgba(201,161,72,.28));background:var(--mz-lux-card,rgba(0,0,0,.18));">
            <span style="font-size:10px;font-weight:800;padding:2px 7px;border-radius:99px;border:1px solid var(--mz-lux-accent,#c9a148);color:var(--mz-lux-accent,#e0b85a);">OAI-PMH OJS</span>
            <div style="font-weight:800;font-size:13.5px;margin-top:4px;">${esc(h.judul)}</div>
            <div style="font-size:11.5px;opacity:.84;margin:3px 0;">${esc(h.penulis)} · <b>${esc(h.jurnal)}</b> (${esc(h.tahun)})</div>
            ${h.doi ? `<div style="font-size:10.5px;opacity:.75;margin-bottom:6px;">DOI: ${esc(h.doi)}</div>` : ""}
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="mz-exp-cover-edit-btn" onclick="mzPnSimpanOnlineHit(${i})">＋ Simpan ke Pustaka</button>
              ${h.url ? `<a href="${esc(h.url)}" target="_blank" rel="noopener" class="mz-exp-cover-reset-btn" style="text-decoration:none;display:inline-flex;align-items:center;padding:5px 10px;font-size:11.5px;">📄 Buka Artikel</a>` : ""}
            </div>
          </div>`;
        }).join("");
      }
    } catch (e) {
      if (out) out.innerHTML = "Gagal menarik OAI-PMH (" + esc(e.message || e) + "). Umumnya karena server jurnal memblokir CORS browser; gunakan <b>Cari Global</b> atau <b>Garuda</b> sebagai alternatif.";
    }
  };

  /* ---- 2. Extend Statistik: Normalitas & Mann-Whitney U ---- */
  const prevSwitch = window.mzPnStatSwitchMode;
  window.mzPnStatSwitchMode = function () {
    if (typeof prevSwitch === "function") prevSwitch();
    const mode = (document.getElementById("mzStatMode") || {}).value || "";
    const lblA = document.getElementById("mzStatLblA");
    const lblB = document.getElementById("mzStatLblB");
    const wrapB = document.getElementById("mzStatWrapB");
    const wrapMax = document.getElementById("mzStatWrapMax");
    if (mode === "normalitas") {
      if (lblA) lblA.textContent = "Data Nilai Sampel (minimal 4 angka, pisah spasi/koma)";
      if (wrapB) wrapB.style.display = "none";
      if (wrapMax) wrapMax.style.display = "none";
    } else if (mode === "mannwhitney") {
      if (lblA) lblA.textContent = "Kelompok 1 (Kontrol)";
      if (lblB) lblB.textContent = "Kelompok 2 (Eksperimen)";
      if (wrapB) wrapB.style.display = "flex";
      if (wrapMax) wrapMax.style.display = "none";
    }
  };

  const _prevStatSwitch2 = window.mzPnStatSwitchMode;
  window.mzPnStatSwitchMode = function () {
    if (typeof _prevStatSwitch2 === "function") _prevStatSwitch2();
    const mode = (document.getElementById("mzStatMode") || {}).value || "";
    const lblA = document.getElementById("mzStatLblA");
    const lblB = document.getElementById("mzStatLblB");
    const wrapB = document.getElementById("mzStatWrapB");
    const wrapMax = document.getElementById("mzStatWrapMax");
    if (mode === "chisquare") {
      if (lblA) lblA.textContent = "Tabel Kontingensi (1 baris = 1 kategori baris, kolom dipisah spasi/koma/tab)";
      if (wrapB) wrapB.style.display = "none";
      if (wrapMax) wrapMax.style.display = "none";
    } else if (mode === "wilcoxon") {
      if (lblA) lblA.textContent = "Data Pre-test / Sebelum";
      if (lblB) lblB.textContent = "Data Post-test / Sesudah";
      if (wrapB) wrapB.style.display = "flex";
      if (wrapMax) wrapMax.style.display = "none";
    } else if (mode === "kruskal" || mode === "levene") {
      if (lblA) lblA.textContent = "Data Kelompok (tiap kelompok dipisah 1 baris kosong)";
      if (wrapB) wrapB.style.display = "none";
      if (wrapMax) wrapMax.style.display = "none";
    } else if (mode === "spearman") {
      if (lblA) lblA.textContent = "Variabel X (pisahkan spasi, koma, atau enter)";
      if (lblB) lblB.textContent = "Variabel Y (jumlah sama dengan X)";
      if (wrapB) wrapB.style.display = "flex";
      if (wrapMax) wrapMax.style.display = "none";
    } else if (mode === "regmulti" || mode === "asumsi") {
      if (lblA) lblA.textContent = "Matriks Data (tiap baris: X1 X2 ... Y, kolom terakhir = Y)";
      if (wrapB) wrapB.style.display = "none";
      if (wrapMax) wrapMax.style.display = "none";
    }
  };

  function mzGammaLn(z) {
    const c = [76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,0.1208650973866179e-2,-0.5395239384953e-5];
    let x = z, y = z, tmp = x + 5.5;
    tmp -= (x + 0.5) * Math.log(tmp);
    let ser = 1.000000000190015;
    for (let j = 0; j <= 5; j++) ser += c[j] / ++y;
    return -tmp + Math.log(2.5066282746310005 * ser / x);
  }
  function mzChiSqP(x, df) {
    if (x <= 0 || df <= 0) return 1;
    // Regularized upper incomplete gamma via series/continued fraction
    const a = df / 2, xx = x / 2;
    if (xx < a + 1) {
      let sum = 1 / a, del = sum, ap = a;
      for (let n = 1; n <= 200; n++) {
        ap++; del *= xx / ap; sum += del;
        if (Math.abs(del) < Math.abs(sum) * 1e-10) break;
      }
      return Math.max(0, Math.min(1, 1 - sum * Math.exp(-xx + a * Math.log(xx) - mzGammaLn(a))));
    }
    let b = xx + 1 - a, c = 1 / 1e-30, d = 1 / b, h = d;
    for (let i = 1; i <= 200; i++) {
      const an = -i * (i - a);
      b += 2;
      d = an * d + b; if (Math.abs(d) < 1e-30) d = 1e-30;
      c = b + an / c; if (Math.abs(c) < 1e-30) c = 1e-30;
      d = 1 / d;
      const del = d * c; h *= del;
      if (Math.abs(del - 1) < 1e-10) break;
    }
    return Math.max(0, Math.min(1, Math.exp(-xx + a * Math.log(xx) - mzGammaLn(a)) * h));
  }
  function mzAssignRanks(vals) {
    const idx = vals.map(function (v, i) { return { v: v, i: i }; }).sort(function (a, b) { return a.v - b.v; });
    const ranks = new Array(vals.length);
    let i = 0;
    while (i < idx.length) {
      let j = i;
      while (j + 1 < idx.length && idx[j + 1].v === idx[i].v) j++;
      const avg = (i + j + 2) / 2;
      for (let k = i; k <= j; k++) ranks[idx[k].i] = avg;
      i = j + 1;
    }
    return ranks;
  }
  function mzSplitGroups(raw) {
    return String(raw || "").trim().split(/\n\s*\n+/).map(function (blk) {
      return parseNums(blk);
    }).filter(function (g) { return g.length > 0; });
  }
  function mzInvertMatrix(M) {
    const n = M.length;
    const A = M.map(function (row, i) {
      return row.slice().concat(M.map(function (_, j) { return i === j ? 1 : 0; }));
    });
    for (let i = 0; i < n; i++) {
      let piv = i;
      for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[piv][i])) piv = r;
      if (Math.abs(A[piv][i]) < 1e-12) return null;
      const tmp = A[i]; A[i] = A[piv]; A[piv] = tmp;
      const div = A[i][i];
      for (let c = 0; c < 2 * n; c++) A[i][c] /= div;
      for (let r = 0; r < n; r++) {
        if (r === i) continue;
        const fac = A[r][i];
        for (let c = 0; c < 2 * n; c++) A[r][c] -= fac * A[i][c];
      }
    }
    return A.map(function (row) { return row.slice(n); });
  }
  function mzRenderStatBox(title, lines, concl) {
    return `<div style="border-radius:12px;border:1px solid var(--pk-border-strong,var(--pk-border));padding:12px;background:var(--pk-surface-2);color:var(--pk-ink);font-size:12.5px;line-height:1.55;">
      <div style="font-weight:800;color:var(--pk-accent);margin-bottom:6px;">${title}</div>
      ${lines.map(function (l) { return "<div>" + l + "</div>"; }).join("")}
      ${concl ? '<div style="margin-top:6px;"><b>Kesimpulan:</b> ' + concl + "</div>" : ""}
    </div>`;
  }

  window.mzPnStatBuatSkrip = function (lang) {
    const mode = (document.getElementById("mzStatMode") || {}).value || "deskriptif";
    const rawA = ((document.getElementById("mzStatA") || {}).value || "").trim();
    const rawB = ((document.getElementById("mzStatB") || {}).value || "").trim();
    const out = document.getElementById("mzStatAiOut");
    const aNums = parseNums(rawA);
    const bNums = parseNums(rawB);
    let code = "", fname = "analisis_santri_ai." + (lang === "spss" ? "sps" : (lang === "r" ? "R" : "py"));

    if (lang === "python") {
      code = "# Skrip Analisis Statistik Eksak — Santri AI (Google Colab / Python)\n" +
        "# Uji dipilih: " + mode + "\n" +
        "import numpy as np\nfrom scipy import stats\n\n" +
        "data_a = np.array([" + aNums.join(", ") + "], dtype=float)\n" +
        (bNums.length ? "data_b = np.array([" + bNums.join(", ") + "], dtype=float)\n" : "") + "\n" +
        "print('N =', len(data_a), '| Mean =', round(data_a.mean(), 4), '| SD =', round(data_a.std(ddof=1), 4))\n" +
        "if len(data_a) >= 3:\n    sw, p_sw = stats.shapiro(data_a)\n    print(f'Shapiro-Wilk: W={sw:.4f}, p={p_sw:.4f}')\n" +
        (mode === "paired" && bNums.length ? "t, p = stats.ttest_rel(data_a, data_b)\nw, pw = stats.wilcoxon(data_a, data_b)\nprint(f'Paired t={t:.4f}, p={p:.4f} | Wilcoxon W={w:.4f}, p={pw:.4f}')\n" : "") +
        (mode === "indep" && bNums.length ? "t, p = stats.ttest_ind(data_a, data_b, equal_var=False)\nu, pu = stats.mannwhitneyu(data_a, data_b)\nprint(f'Welch t={t:.4f}, p={p:.4f} | Mann-Whitney U={u:.4f}, p={pu:.4f}')\n" : "") +
        (mode === "korelasi" || mode === "spearman" ? (bNums.length ? "r, pr = stats.pearsonr(data_a, data_b)\nrho, ps = stats.spearmanr(data_a, data_b)\nprint(f'Pearson r={r:.4f} (p={pr:.4f}) | Spearman rho={rho:.4f} (p={ps:.4f}')\n" : "") : "");
    } else if (lang === "r") {
      code = "# Skrip Analisis Statistik Eksak — Santri AI (R / RStudio)\n" +
        "# Uji dipilih: " + mode + "\n\n" +
        "a <- c(" + aNums.join(", ") + ")\n" +
        (bNums.length ? "b <- c(" + bNums.join(", ") + ")\n" : "") +
        "summary(a); sd(a)\n" +
        "if (length(a) >= 3) print(shapiro.test(a))\n" +
        (mode === "paired" && bNums.length ? "print(t.test(a, b, paired=TRUE))\nprint(wilcox.test(a, b, paired=TRUE))\n" : "") +
        (mode === "indep" && bNums.length ? "print(t.test(a, b))\nprint(wilcox.test(a, b))\n" : "") +
        (bNums.length && (mode === "korelasi" || mode === "spearman") ? "print(cor.test(a, b, method='pearson'))\nprint(cor.test(a, b, method='spearman'))\n" : "");
    } else {
      const rows = (bNums.length ? aNums.map(function (v, i) { return v + " " + (bNums[i] != null ? bNums[i] : ""); }) : aNums.map(String)).join("\n");
      code = "* Sintaks SPSS Eksak — Santri AI (File > New > Syntax).\n" +
        "DATA LIST FREE / varA" + (bNums.length ? " varB" : "") + ".\n" +
        "BEGIN DATA.\n" + rows + "\nEND DATA.\n\n" +
        "DESCRIPTIVES VARIABLES=varA" + (bNums.length ? " varB" : "") + ".\n" +
        "EXAMINE VARIABLES=varA /PLOT NPPLOT.\n" +
        (mode === "paired" && bNums.length ? "T-TEST PAIRS=varA WITH varB (PAIRED).\nNPAR TESTS /WILCOXON=varA WITH varB (PAIRED).\n" : "") +
        (mode === "korelasi" && bNums.length ? "CORRELATIONS /VARIABLES=varA varB /PRINT=TWOTAIL.\nNONPAR CORR /VARIABLES=varA varB /PRINT=SPEARMAN.\n" : "") +
        "EXECUTE.\n";
    }

    if (out) {
      out.style.display = "block";
      out.innerHTML = '<div class="mz-pn-mx-ai-out"><div class="mz-pn-mx-ai-head"><strong>⚙ Skrip Eksak ' + esc(lang.toUpperCase()) + ' (' + esc(fname) + ')</strong>' +
        '<div style="display:flex;gap:6px;">' +
        '<button type="button" class="mz-pn-mx-btn is-primary" onclick="navigator.clipboard?.writeText(document.getElementById(\'mzStatScriptPre\')?.textContent||\'\');toast(\'Skrip disalin!\')">Salin</button>' +
        '<button type="button" class="mz-pn-mx-btn" onclick="this.closest(\'.mz-pn-mx-ai-out\').parentElement.style.display=\'none\'">Tutup</button></div></div>' +
        '<pre id="mzStatScriptPre" style="margin:0;padding:10px;border-radius:8px;background:var(--pk-bg);border:1px solid var(--pk-border);overflow-x:auto;font-size:11.5px;line-height:1.45;">' + esc(code) + '</pre></div>';
    }
    toast("Skrip " + lang.toUpperCase() + " siap disalin!");
  };

  window.mzPnStatAutoUjiAI = async function () {
    const mode = (document.getElementById("mzStatMode") || {}).value || "otomatis";
    const rawA = (document.getElementById("mzStatA") || {}).value || "";
    const rawB = (document.getElementById("mzStatB") || {}).value || "";
    const tujuan = (document.getElementById("mzStatTujuan") || {}).value || "";
    const out = document.getElementById("mzStatAiOut");
    if (!rawA.trim()) {
      toast("Masukkan data angka / tabel di kolom Data A terlebih dahulu.");
      return;
    }

    // POLA HIBRIDA: Jalankan kalkulator eksak JS LOKAL terlebih dahulu agar angka 100% akurat!
    try {
      if (typeof window.mzPnStatHitung === "function") window.mzPnStatHitung();
    } catch (e) {}
    const hasilLokal = window.__mzStatPlainText || "";

    if (out) {
      out.style.display = "block";
      out.innerHTML = '<div style="padding:12px;border-radius:10px;border:1px solid var(--pk-border);background:var(--pk-surface-2);font-size:12px;"><em>⏳ Mode Hibrida: angka eksak sudah dihitung lokal. AI sedang memverifikasi asumsi, keputusan hipotesis &amp; menyusun Narasi Bab IV...</em></div>';
    }

    const prompt = "Anda adalah pakar metodologi penelitian & statistik akademik (Mode Hibrida Anti-Halusinasi).\n" +
      "ATURAN KETAT:\n" +
      "- JANGAN PERNAH mengubah, menebak ulang, atau mengarang angka statistik (t, F, p-value, R², VIF, Durbin-Watson, W, H, U, χ², ρ, Mean, SD) yang sudah tercantum di HASIL HITUNG LOKAL JS di bawah.\n" +
      "- Kutip angka dari HASIL HITUNG LOKAL JS secara persis (verbatim).\n\n" +
      "Mode uji: " + mode + "\n" +
      (tujuan ? "Tujuan Penelitian: " + tujuan + "\n" : "") +
      (hasilLokal ? ("HASIL HITUNG LOKAL JS (SUMBER KEBENARAN ANGKA 100%):\n" + hasilLokal.slice(0, 2200) + "\n\n") : "") +
      "DATA A (sampel ringkas):\n" + rawA.slice(0, 2200) + "\n" +
      (rawB.trim() ? ("DATA B (sampel ringkas):\n" + rawB.slice(0, 1500) + "\n") : "") +
      "\nSajikan dalam 5 bagian singkat & tajam berbahasa Indonesia:\n" +
      "1. **Validasi Jenis Uji & Asumsi** (apakah uji ini tepat? apa asumsi yang perlu dicek?)\n" +
      "2. **Ringkasan Angka Kunci** (salin persis dari hasil hitung lokal JS)\n" +
      "3. **Keputusan Hipotesis** (α = 0,05: H₀ diterima / ditolak)\n" +
      "4. **Narasi Bab IV Siap Salin** (1–2 paragraf akademik rapi format jurnal/skripsi)\n" +
      "5. **Langkah Lanjutan** (apakah perlu post-hoc, SPSS/Python/R, atau uji alternatif)";

    try {
      let raw = "";
      if (typeof window.MZApiBridge !== "undefined" && typeof window.MZApiBridge.tanyaAI === "function") {
        const res = await window.MZApiBridge.tanyaAI(prompt, { maxTokens: 1200 });
        raw = String((res && (res.jawaban || res.hasil || res.text || res)) || "").trim();
      } else if (typeof window.mzAskAiGlobal === "function") {
        raw = String(await window.mzAskAiGlobal(prompt) || "").trim();
      } else {
        throw new Error("Jembatan AI belum siap. Pastikan koneksi Worker aktif.");
      }
      if (out) {
        out.innerHTML = '<div class="mz-pn-mx-ai-out"><div class="mz-pn-mx-ai-head"><strong>✦ Analisis Hibrida Terverifikasi &amp; Narasi Bab IV</strong>' +
          '<button type="button" class="mz-pn-mx-btn" onclick="this.closest(\'.mz-pn-mx-ai-out\').parentElement.style.display=\'none\'">Tutup</button></div>' +
          '<div class="mz-pn-mx-ai-body markdown-output">' + (window.mzRenderMd ? window.mzRenderMd(raw) : esc(raw).replace(/\n/g, "<br>")) + '</div></div>';
      }
    } catch (e) {
      if (out) out.innerHTML = '<div style="padding:10px;border-radius:10px;color:#b71c1c;border:1px solid rgba(183,28,28,.35);background:var(--pk-surface-2);font-size:12px;">Gagal menjalankan Uji Otomatis AI: ' + esc(e.message || e) + '</div>';
    }
  };

  const prevHitung = window.mzPnStatHitung;
  window.mzPnStatHitung = function () {
    const mode = (document.getElementById("mzStatMode") || {}).value || "";
    const out = document.getElementById("mzStatOut");
    const rawA = (document.getElementById("mzStatA") || {}).value || "";
    const rawB = (document.getElementById("mzStatB") || {}).value || "";

    if (mode === "normalitas" && out) {
      const a = parseNums(rawA);
      if (a.length < 4) { out.innerHTML = "Masukkan minimal 4 angka valid untuk uji normalitas."; return; }
      const n = a.length, m = mean(a), sd = stdPop(a);
      if (sd === 0) { out.innerHTML = "Semua nilai identik (SD = 0)."; return; }
      const skew = a.reduce(function (s, x) { return s + Math.pow((x - m) / sd, 3); }, 0) / n;
      const kurt = (a.reduce(function (s, x) { return s + Math.pow((x - m) / sd, 4); }, 0) / n) - 3;
      const jb = (n / 6) * (skew * skew + (kurt * kurt) / 4);
      // Chi-square df=2 survival function is exactly exp(-x / 2)
      const pVal = Math.exp(-jb / 2);
      const ok = pVal >= 0.05;
      window.__mzStatPlainText = "Uji Normalitas (Jarque-Bera)\nN: " + n + "\nSkewness: " + fmt(skew, 3) + "\nExcess Kurtosis: " + fmt(kurt, 3) + "\nNilai JB: " + fmt(jb, 3) + "\np-value: " + fmt(pVal, 4) + "\nStatus: " + (ok ? "NORMAL (p >= 0,05)" : "TIDAK NORMAL (p < 0,05)");
      out.innerHTML = `<div style="border-radius:12px;border:1px solid var(--mz-lux-edge,rgba(201,161,72,.3));padding:12px;background:var(--mz-lux-card,rgba(0,0,0,.2));font-size:12.5px;">
        <div style="font-weight:800;color:var(--mz-lux-accent,#e0b85a);margin-bottom:6px;">Uji Normalitas (Skewness, Kurtosis &amp; Jarque-Bera)</div>
        <div>N = <b>${n}</b> · Skewness = <b>${fmt(skew, 3)}</b> · Excess Kurtosis = <b>${fmt(kurt, 3)}</b></div>
        <div>Nilai JB = <b>${fmt(jb, 3)}</b> · p-value = <b>${fmt(pVal, 4)}</b></div>
        <div style="margin-top:6px;"><b>Kesimpulan:</b> ${ok ? "<span style='color:#16a34a;font-weight:700;'>Data Berdistribusi Normal (p ≥ 0,05)</span> — cocok lanjut Uji-t / ANOVA." : "<span style='color:#f59e0b;font-weight:700;'>Data Tidak Normal (p < 0,05)</span> — disarankan pakai Uji Mann-Whitney U."}</div>
      </div>`;
      return;
    }

    if (mode === "mannwhitney" && out) {
      const a = parseNums(rawA), b = parseNums(rawB);
      if (a.length < 2 || b.length < 2) { out.innerHTML = "Masing-masing kelompok minimal 2 data."; return; }
      const n1 = a.length, n2 = b.length;
      const pooled = a.map(function (v) { return { v: v, g: 1 }; }).concat(b.map(function (v) { return { v: v, g: 2 }; }));
      pooled.sort(function (x, y) { return x.v - y.v; });
      // Assign average ranks for ties
      let i = 0;
      while (i < pooled.length) {
        let j = i;
        while (j + 1 < pooled.length && pooled[j + 1].v === pooled[i].v) j++;
        const avgRank = (i + j + 2) / 2;
        for (let k = i; k <= j; k++) pooled[k].r = avgRank;
        i = j + 1;
      }
      const R1 = pooled.filter(function (x) { return x.g === 1; }).reduce(function (s, x) { return s + x.r; }, 0);
      const U1 = n1 * n2 + (n1 * (n1 + 1)) / 2 - R1;
      const U2 = n1 * n2 - U1;
      const U = Math.min(U1, U2);
      const mu = (n1 * n2) / 2;
      const sigma = Math.sqrt((n1 * n2 * (n1 + n2 + 1)) / 12);
      const z = sigma === 0 ? 0 : (U - mu) / sigma;
      const pVal = Math.max(0, Math.min(1, 2 * (1 - normCdf(Math.abs(z)))));
      const sig = pVal < 0.05;
      window.__mzStatPlainText = "Uji Mann-Whitney U\nN1: " + n1 + " | N2: " + n2 + "\nU1: " + fmt(U1, 1) + " | U2: " + fmt(U2, 1) + " | U: " + fmt(U, 1) + "\nz: " + fmt(z, 3) + "\np-value (2-tailed): " + fmt(pVal, 4);
      out.innerHTML = `<div style="border-radius:12px;border:1px solid var(--mz-lux-edge,rgba(201,161,72,.3));padding:12px;background:var(--mz-lux-card,rgba(0,0,0,.2));font-size:12.5px;">
        <div style="font-weight:800;color:var(--mz-lux-accent,#e0b85a);margin-bottom:6px;">Uji Non-Parametrik Mann-Whitney U</div>
        <div>N1 = <b>${n1}</b> · N2 = <b>${n2}</b> · Rank Sum R1 = <b>${fmt(R1, 1)}</b></div>
        <div>U1 = <b>${fmt(U1, 1)}</b> · U2 = <b>${fmt(U2, 1)}</b> · U = <b>${fmt(U, 1)}</b></div>
        <div>Nilai z = <b>${fmt(z, 3)}</b> · p-value (2-tailed) ≈ <b>${fmt(pVal, 4)}</b></div>
        <div style="margin-top:6px;"><b>Interpretasi:</b> ${sig ? "Signifikan (p < 0,05): terdapat perbedaan bermakna antara kedua kelompok." : "Tidak signifikan (p ≥ 0,05)."}</div>
      </div>`;
      return;
    }

    if (mode === "chisquare" && out) {
      const mat = String(rawA || "").trim().split(/\n+/).map(function (ln) {
        return ln.trim().split(/[\s,;|\t]+/).map(Number).filter(function (v) { return !isNaN(v) && v >= 0; });
      }).filter(function (r) { return r.length >= 2; });
      if (mat.length < 2) { out.innerHTML = "Masukkan tabel kontingensi minimal 2 baris × 2 kolom."; return; }
      const cols = Math.min.apply(null, mat.map(function (r) { return r.length; }));
      const rows = mat.map(function (r) { return r.slice(0, cols); });
      const rowSums = rows.map(function (r) { return r.reduce(function (s, v) { return s + v; }, 0); });
      const colSums = [];
      for (let c = 0; c < cols; c++) colSums.push(rows.reduce(function (s, r) { return s + r[c]; }, 0));
      const grand = rowSums.reduce(function (s, v) { return s + v; }, 0);
      if (grand <= 0) { out.innerHTML = "Total frekuensi harus lebih dari 0."; return; }
      let chi2 = 0;
      for (let r = 0; r < rows.length; r++) {
        for (let c = 0; c < cols; c++) {
          const exp = (rowSums[r] * colSums[c]) / grand;
          if (exp > 0) chi2 += Math.pow(rows[r][c] - exp, 2) / exp;
        }
      }
      const df = (rows.length - 1) * (cols - 1);
      const pVal = mzChiSqP(chi2, df);
      const cramer = Math.sqrt(chi2 / (grand * Math.max(1, Math.min(rows.length - 1, cols - 1))));
      const sig = pVal < 0.05;
      window.__mzStatPlainText = "Uji Chi-Square\nTabel: " + rows.length + "x" + cols + " (N=" + grand + ")\nChi-Square: " + fmt(chi2, 3) + "\ndf: " + df + "\np-value: " + fmt(pVal, 4) + "\nCramer's V: " + fmt(cramer, 3);
      out.innerHTML = mzRenderStatBox("Uji Chi-Square (χ² Independensi)", [
        "Ukuran Tabel = <b>" + rows.length + " × " + cols + "</b> · Total N = <b>" + grand + "</b>",
        "χ² hitung = <b>" + fmt(chi2, 3) + "</b> · df = <b>" + df + "</b> · p-value ≈ <b>" + fmt(pVal, 4) + "</b>",
        "Effect Size (Cramér's V) = <b>" + fmt(cramer, 3) + "</b>"
      ], sig ? "Signifikan (p < 0,05): terdapat hubungan bermakna antar kedua variabel." : "Tidak signifikan (p ≥ 0,05): tidak ada bukti hubungan bermakna.");
      return;
    }

    if (mode === "wilcoxon" && out) {
      const a = parseNums(rawA), b = parseNums(rawB);
      const n = Math.min(a.length, b.length);
      if (n < 3) { out.innerHTML = "Masukkan minimal 3 pasang data pada Data A &amp; Data B."; return; }
      const diffs = [];
      for (let i = 0; i < n; i++) {
        const d = b[i] - a[i];
        if (d !== 0) diffs.push({ d: d, ad: Math.abs(d) });
      }
      if (!diffs.length) { out.innerHTML = "Seluruh pasangan bernilai identik (selisih = 0)."; return; }
      const ranks = mzAssignRanks(diffs.map(function (x) { return x.ad; }));
      let wPos = 0, wNeg = 0;
      diffs.forEach(function (x, i) { if (x.d > 0) wPos += ranks[i]; else wNeg += ranks[i]; });
      const W = Math.min(wPos, wNeg);
      const nr = diffs.length;
      const mu = nr * (nr + 1) / 4;
      const sd = Math.sqrt(nr * (nr + 1) * (2 * nr + 1) / 24);
      const z = sd === 0 ? 0 : (W - mu) / sd;
      const pVal = Math.max(0, Math.min(1, 2 * (1 - normCdf(Math.abs(z)))));
      const sig = pVal < 0.05;
      window.__mzStatPlainText = "Uji Wilcoxon Signed-Rank\nN pasangan aktif: " + nr + "\nW+: " + fmt(wPos, 1) + " | W-: " + fmt(wNeg, 1) + " | W: " + fmt(W, 1) + "\nz: " + fmt(z, 3) + "\np-value: " + fmt(pVal, 4);
      out.innerHTML = mzRenderStatBox("Uji Non-Parametrik Wilcoxon Signed-Rank", [
        "N pasangan = <b>" + n + "</b> (tanpa selisih nol = <b>" + nr + "</b>)",
        "W+ = <b>" + fmt(wPos, 1) + "</b> · W− = <b>" + fmt(wNeg, 1) + "</b> · W = <b>" + fmt(W, 1) + "</b>",
        "z = <b>" + fmt(z, 3) + "</b> · p-value (2-tailed) ≈ <b>" + fmt(pVal, 4) + "</b>"
      ], sig ? "Signifikan (p < 0,05): terdapat perbedaan bermakna sebelum &amp; sesudah." : "Tidak signifikan (p ≥ 0,05).");
      return;
    }

    if (mode === "kruskal" && out) {
      const groups = mzSplitGroups(rawA);
      if (groups.length < 2) { out.innerHTML = "Pisahkan minimal 2 kelompok dengan 1 baris kosong."; return; }
      const pooled = [];
      groups.forEach(function (g, gi) { g.forEach(function (v) { pooled.push({ v: v, g: gi }); }); });
      const N = pooled.length;
      if (N < 4) { out.innerHTML = "Total data terlalu sedikit."; return; }
      const ranks = mzAssignRanks(pooled.map(function (x) { return x.v; }));
      const sumR = groups.map(function () { return 0; });
      pooled.forEach(function (x, i) { sumR[x.g] += ranks[i]; });
      let term = 0;
      groups.forEach(function (g, gi) { term += (sumR[gi] * sumR[gi]) / g.length; });
      const H = (12 / (N * (N + 1))) * term - 3 * (N + 1);
      const df = groups.length - 1;
      const pVal = mzChiSqP(Math.max(0, H), df);
      const sig = pVal < 0.05;
      window.__mzStatPlainText = "Uji Kruskal-Wallis H\nKelompok: " + groups.length + " | N total: " + N + "\nH: " + fmt(H, 3) + "\ndf: " + df + "\np-value: " + fmt(pVal, 4);
      out.innerHTML = mzRenderStatBox("Uji Non-Parametrik Kruskal-Wallis H", [
        "Jumlah Kelompok = <b>" + groups.length + "</b> · Total N = <b>" + N + "</b>",
        "Statistik H = <b>" + fmt(H, 3) + "</b> · df = <b>" + df + "</b> · p-value ≈ <b>" + fmt(pVal, 4) + "</b>"
      ], sig ? "Signifikan (p < 0,05): minimal ada satu kelompok berbeda bermakna." : "Tidak signifikan (p ≥ 0,05).");
      return;
    }

    if (mode === "spearman" && out) {
      const a = parseNums(rawA), b = parseNums(rawB);
      const n = Math.min(a.length, b.length);
      if (n < 3) { out.innerHTML = "Masukkan minimal 3 pasang data pada Data A &amp; Data B."; return; }
      const rx = mzAssignRanks(a.slice(0, n));
      const ry = mzAssignRanks(b.slice(0, n));
      const mx = mean(rx), my = mean(ry);
      let num = 0, dx = 0, dy = 0;
      for (let i = 0; i < n; i++) {
        const vx = rx[i] - mx, vy = ry[i] - my;
        num += vx * vy; dx += vx * vx; dy += vy * vy;
      }
      const rho = (dx === 0 || dy === 0) ? 0 : num / Math.sqrt(dx * dy);
      const tVal = Math.abs(rho) >= 1 ? 99 : rho * Math.sqrt((n - 2) / Math.max(1e-9, 1 - rho * rho));
      const pVal = Math.max(0, Math.min(1, 2 * (1 - normCdf(Math.abs(tVal)))));
      const sig = pVal < 0.05;
      window.__mzStatPlainText = "Korelasi Rank Spearman\nN: " + n + "\nrho: " + fmt(rho, 4) + "\nt-hitung: " + fmt(tVal, 3) + "\np-value: " + fmt(pVal, 4);
      out.innerHTML = mzRenderStatBox("Korelasi Rank Spearman (ρ)", [
        "N = <b>" + n + "</b> · Koefisien ρ = <b>" + fmt(rho, 4) + "</b>",
        "t-hitung ≈ <b>" + fmt(tVal, 3) + "</b> · p-value (2-tailed) ≈ <b>" + fmt(pVal, 4) + "</b>"
      ], sig ? "Signifikan (p < 0,05): hubungan monoton bermakna (" + (rho > 0 ? "positif" : "negatif") + ")." : "Tidak signifikan (p ≥ 0,05).");
      return;
    }

    if (mode === "regmulti" && out) {
      const rows = String(rawA || "").trim().split(/\n+/).map(function (ln) {
        return ln.trim().split(/[\s,;|\t]+/).map(Number).filter(function (v) { return !isNaN(v); });
      }).filter(function (r) { return r.length >= 3; });
      if (rows.length < 4) { out.innerHTML = "Masukkan minimal 4 baris data dengan format: <code>X1 X2 Y</code>."; return; }
      const pCols = rows[0].length - 1;
      const X = rows.map(function (r) { return [1].concat(r.slice(0, pCols)); });
      const Y = rows.map(function (r) { return r[pCols]; });
      const n = rows.length, k = pCols + 1;
      const XtX = Array.from({ length: k }, function () { return new Array(k).fill(0); });
      const XtY = new Array(k).fill(0);
      for (let i = 0; i < n; i++) {
        for (let a = 0; a < k; a++) {
          XtY[a] += X[i][a] * Y[i];
          for (let b = 0; b < k; b++) XtX[a][b] += X[i][a] * X[i][b];
        }
      }
      const inv = mzInvertMatrix(XtX);
      if (!inv) { out.innerHTML = "Matriks singular (terjadi multikolinearitas sempurna antar variabel X)."; return; }
      const beta = inv.map(function (row) { return row.reduce(function (s, v, j) { return s + v * XtY[j]; }, 0); });
      const yBar = mean(Y);
      let sse = 0, sst = 0;
      for (let i = 0; i < n; i++) {
        const yHat = X[i].reduce(function (s, v, j) { return s + v * beta[j]; }, 0);
        sse += Math.pow(Y[i] - yHat, 2);
        sst += Math.pow(Y[i] - yBar, 2);
      }
      const r2 = sst === 0 ? 0 : Math.max(0, 1 - sse / sst);
      const adjR2 = n > k ? 1 - ((1 - r2) * (n - 1) / (n - k)) : r2;
      const eq = "Y = " + fmt(beta[0], 3) + beta.slice(1).map(function (b, idx) {
        return (b >= 0 ? " + " : " − ") + fmt(Math.abs(b), 3) + "·X" + (idx + 1);
      }).join("");
      window.__mzStatPlainText = "Regresi Linear Berganda\nN: " + n + " | Prediktor: " + pCols + "\nPersamaan: " + eq + "\nR^2: " + fmt(r2, 4) + " | Adjusted R^2: " + fmt(adjR2, 4);
      out.innerHTML = mzRenderStatBox("Regresi Linear Berganda (OLS)", [
        "N = <b>" + n + "</b> · Jumlah prediktor X = <b>" + pCols + "</b>",
        "Persamaan: <code>" + eq + "</code>",
        "R² = <b>" + fmt(r2, 4) + "</b> (" + fmt(r2 * 100, 1) + "%) · Adjusted R² = <b>" + fmt(adjR2, 4) + "</b>"
      ], "Model menjelaskan <b>" + fmt(r2 * 100, 1) + "%</b> variasi variabel Y. Gunakan <b>✦ Uji Otomatis AI</b> untuk uji parsial (t) &amp; Narasi Bab IV.");
      return;
    }

    if (mode === "levene" && out) {
      const groups = mzSplitGroups(rawA).filter(function (g) { return g.length >= 2; });
      if (groups.length < 2) { out.innerHTML = "Masukkan minimal 2 kelompok (masing-masing ≥ 2 angka), dipisah 1 baris kosong."; return; }
      const zGroups = groups.map(function (g) {
        const m = mean(g);
        return g.map(function (v) { return Math.abs(v - m); });
      });
      const allZ = zGroups.reduce(function (acc, g) { return acc.concat(g); }, []);
      const N = allZ.length, k = zGroups.length;
      const zBar = mean(allZ);
      let ssb = 0, ssw = 0;
      zGroups.forEach(function (zg) {
        const gm = mean(zg);
        ssb += zg.length * Math.pow(gm - zBar, 2);
        zg.forEach(function (z) { ssw += Math.pow(z - gm, 2); });
      });
      const df1 = k - 1, df2 = N - k;
      const F = ssw === 0 ? 0 : (ssb / df1) / (ssw / df2);
      const pVal = mzChiSqP(F * df1, df1);
      const hom = pVal >= 0.05;
      window.__mzStatPlainText = "Uji Homogenitas Levene\nKelompok: " + k + " | N: " + N + "\nF: " + fmt(F, 3) + " | df1=" + df1 + ", df2=" + df2 + "\np-value: " + fmt(pVal, 4);
      out.innerHTML = mzRenderStatBox("Uji Homogenitas Varians (Levene)", [
        "Jumlah Kelompok = <b>" + k + "</b> · N total = <b>" + N + "</b>",
        "F hitung = <b>" + fmt(F, 3) + "</b> · df = (" + df1 + ", " + df2 + ") · p-value ≈ <b>" + fmt(pVal, 4) + "</b>"
      ], hom ? "<span style='color:#16a34a;font-weight:700;'>Varians Homogen (p ≥ 0,05)</span> — asumsi homogenitas terpenuhi." : "<span style='color:#f59e0b;font-weight:700;'>Varians Tidak Homogen (p < 0,05)</span> — pertimbangkan uji non-parametrik.");
      return;
    }

    if (mode === "asumsi" && out) {
      const rows = String(rawA || "").trim().split(/\n+/).map(function (ln) {
        return ln.trim().split(/[\s,;|\t]+/).map(Number).filter(function (v) { return !isNaN(v); });
      }).filter(function (r) { return r.length >= 3; });
      if (rows.length < 5) { out.innerHTML = "Masukkan minimal 5 baris data dengan format: <code>X1 X2 ... Y</code>."; return; }
      const pCols = rows[0].length - 1;
      const X = rows.map(function (r) { return [1].concat(r.slice(0, pCols)); });
      const Y = rows.map(function (r) { return r[pCols]; });
      const n = rows.length, k = pCols + 1;
      const XtX = Array.from({ length: k }, function () { return new Array(k).fill(0); });
      const XtY = new Array(k).fill(0);
      for (let i = 0; i < n; i++) {
        for (let a = 0; a < k; a++) {
          XtY[a] += X[i][a] * Y[i];
          for (let b = 0; b < k; b++) XtX[a][b] += X[i][a] * X[i][b];
        }
      }
      const inv = mzInvertMatrix(XtX);
      if (!inv) { out.innerHTML = "Matriks singular — multikolinearitas sempurna terdeteksi (VIF = ∞)."; return; }
      const beta = inv.map(function (row) { return row.reduce(function (s, v, j) { return s + v * XtY[j]; }, 0); });
      const res = Y.map(function (yv, i) { return yv - X[i].reduce(function (s, v, j) { return s + v * beta[j]; }, 0); });

      // Durbin-Watson exact
      let dwNum = 0, dwDen = 0;
      for (let i = 0; i < res.length; i++) {
        dwDen += res[i] * res[i];
        if (i > 0) dwNum += Math.pow(res[i] - res[i - 1], 2);
      }
      const dw = dwDen === 0 ? 2 : (dwNum / dwDen);

      // VIF & Tolerance per predictor Xj via auxiliary OLS regression
      const vifLines = [];
      let allVifOk = true;
      for (let j = 0; j < pCols; j++) {
        const xj = rows.map(function (r) { return r[j]; });
        const xjBar = mean(xj);
        const Xo = rows.map(function (r) { return [1].concat(r.slice(0, pCols).filter(function (_, idx) { return idx !== j; })); });
        const ko = Xo[0].length;
        const XtXo = Array.from({ length: ko }, function () { return new Array(ko).fill(0); });
        const XtYo = new Array(ko).fill(0);
        for (let i = 0; i < n; i++) {
          for (let a = 0; a < ko; a++) {
            XtYo[a] += Xo[i][a] * xj[i];
            for (let b = 0; b < ko; b++) XtXo[a][b] += Xo[i][a] * Xo[i][b];
          }
        }
        const invO = mzInvertMatrix(XtXo);
        let r2j = 0;
        if (invO) {
          const bO = invO.map(function (row) { return row.reduce(function (s, v, jj) { return s + v * XtYo[jj]; }, 0); });
          let sse = 0, sst = 0;
          for (let i = 0; i < n; i++) {
            const yh = Xo[i].reduce(function (s, v, jj) { return s + v * bO[jj]; }, 0);
            sse += Math.pow(xj[i] - yh, 2);
            sst += Math.pow(xj[i] - xjBar, 2);
          }
          r2j = sst === 0 ? 0 : Math.max(0, Math.min(0.999999, 1 - sse / sst));
        }
        const tol = Math.max(0.0001, 1 - r2j);
        const vif = 1 / tol;
        if (vif >= 10) allVifOk = false;
        vifLines.push("X" + (j + 1) + ": Tolerance = <b>" + fmt(tol, 3) + "</b> · VIF = <b>" + fmt(vif, 3) + "</b> " + (vif < 10 ? "<span style='color:#16a34a;'>(Aman &lt; 10)</span>" : "<span style='color:#dc2626;'>(Tinggi ≥ 10!)</span>"));
      }
      const dwOk = dw >= 1.5 && dw <= 2.5;
      window.__mzStatPlainText = "Uji Asumsi Klasik Regresi\nN: " + n + " | Prediktor: " + pCols + "\nDurbin-Watson: " + fmt(dw, 3) + "\n" + vifLines.map(function (l) { return l.replace(/<[^>]+>/g, ""); }).join("\n");
      out.innerHTML = mzRenderStatBox("Uji Asumsi Klasik (VIF, Tolerance & Durbin-Watson)", [
        "N = <b>" + n + "</b> · Jumlah prediktor X = <b>" + pCols + "</b>",
        "Durbin-Watson (Autokorelasi) = <b>" + fmt(dw, 3) + "</b> " + (dwOk ? "<span style='color:#16a34a;'>(Bebas autokorelasi ≈ 2)</span>" : "<span style='color:#f59e0b;'>(Indikasi autokorelasi)</span>")
      ].concat(vifLines), (allVifOk && dwOk) ? "Seluruh asumsi multikolinearitas &amp; autokorelasi <b>terpenuhi</b>." : "Periksa variabel dengan VIF tinggi atau nilai Durbin-Watson di luar 1,5–2,5.");
      return;
    }

    if (typeof prevHitung === "function") prevHitung();
  };

  /* ---- 3. Ekspor HTML Angket Mandiri & Impor Kode MZA1 ---- */
  window.mzPnAngketEksporHtml = function () {
    const list = loadJson("mzai_penelitian_angket_v103", []);
    const sel = document.getElementById("mzAngSel");
    const idx = sel ? (Number(sel.value) || 0) : 0;
    const cur = list[idx];
    if (!cur || !cur.butir.length) { toast("Pilih instrumen dengan minimal 1 butir."); return; }
    const qHtml = cur.butir.map(function (b, bi) {
      let radios = "";
      for (let s = 1; s <= cur.skala; s++) {
        radios += '<label style="margin-right:12px;display:inline-flex;align-items:center;gap:4px;"><input type="radio" name="q' + bi + '" value="' + s + '"' + (s === cur.skala ? " checked" : "") + '>' + s + '</label>';
      }
      return '<div style="padding:12px;margin-bottom:10px;border:1px solid #d6c59a;border-radius:10px;background:#fff;">'
        + '<div style="margin-bottom:6px;font-weight:600;">' + (bi + 1) + '. ' + esc(b) + '</div><div>' + radios + '</div></div>';
    }).join("");
    const html = '<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
      + '<title>' + esc(cur.judul) + '</title>'
      + '<style>body{font-family:system-ui,sans-serif;max-width:640px;margin:20px auto;padding:0 14px;background:#f7f4ec;color:#1d2621}button{background:#1d4d3e;color:#fff;border:0;padding:10px 18px;border-radius:9px;font-weight:700;cursor:pointer}textarea{width:100%;box-sizing:border-box;padding:10px;border-radius:8px;border:1px solid #c9a148;margin-top:8px}</style>'
      + '</head><body><h2>' + esc(cur.judul) + '</h2><p>Skala penilaian: 1 (Terendah) sampai ' + cur.skala + ' (Tertinggi).</p>'
      + '<div style="margin-bottom:12px;"><label>Nama / Kode Responden:<br><input id="nm" style="width:100%;padding:8px;border-radius:8px;border:1px solid #ccc;box-sizing:border-box" placeholder="mis. Validator 1"></label></div>'
      + qHtml
      + '<button type="button" onclick="buatKode()">Buat Kode Respons</button>'
      + '<div id="out" style="display:none;margin-top:14px;"><b>Kirim kode berikut ke peneliti (WhatsApp / Salin ke Santri AI → Impor Kode):</b><textarea id="kode" rows="3" readonly></textarea></div>'
      + '<script>function buatKode(){var n=(document.getElementById("nm").value||"Responden").trim();var s=[];for(var i=0;i<' + cur.butir.length + ';i++){var c=document.querySelector("input[name=q"+i+"]:checked");s.push(c?Number(c.value):' + cur.skala + ');}var raw=JSON.stringify({nama:n,skor:s});var b="MZA1:"+btoa(unescape(encodeURIComponent(raw)));document.getElementById("kode").value=b;document.getElementById("out").style.display="block";}<\/script></body></html>';
    const blob = new Blob([html], { type: "text/html;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "angket-mandiri-" + cur.judul.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 32) + ".html";
    a.click();
    toast("File HTML angket siap dikirim ke responden!");
  };

  window.mzPnAngketImporKode = function () {
    const raw = (prompt("Tempel kode respons responden (diawali MZA1:...):") || "").trim();
    if (!raw) return;
    if (!raw.startsWith("MZA1:")) { toast("Kode harus diawali MZA1:"); return; }
    try {
      const jsonStr = decodeURIComponent(escape(atob(raw.slice(5).trim())));
      const data = JSON.parse(jsonStr);
      if (!data || !Array.isArray(data.skor)) throw new Error("Format tidak valid");
      const list = loadJson("mzai_penelitian_angket_v103", []);
      const sel = document.getElementById("mzAngSel");
      const idx = sel ? (Number(sel.value) || 0) : 0;
      const cur = list[idx];
      if (!cur) return;
      cur.respons.push({
        nama: String(data.nama || ("Responden " + (cur.respons.length + 1))).trim(),
        skor: data.skor.map(Number),
        waktu: new Date().toISOString()
      });
      saveJson("mzai_penelitian_angket_v103", list);
      if (typeof window.mzPnAngketPilih === "function") window.mzPnAngketPilih(idx);
      toast("Respons dari '" + (data.nama || "Responden") + "' berhasil diimpor!");
    } catch (e) {
      toast("Gagal membaca kode MZA1: " + (e.message || e));
    }
  };
})();

function mzPnBukaPanelOcr() {
  if (typeof mzPnTutupPanelInline === "function") mzPnTutupPanelInline();
  const prev = document.getElementById("mzPnPreviewScroll");
  const pTitle = document.getElementById("mzPnPreviewTitle");
  if (!prev) return;
  if (pTitle) pTitle.textContent = "OCR / PEMBACA HALAMAN AI";

  const activeArt = (typeof mzPnGetActiveArticle === "function")
    ? mzPnGetActiveArticle()
    : (window.mzPnSelectedArticle || null);
  const judulAktif = (activeArt && (activeArt.judul || activeArt.JUDUL)) || "";

  if (typeof window.buatHtmlPanelOcrKitabMaktabah === "function") {
    prev.innerHTML =
      '<div class="mz-exp-ocr-header">' +
        '<h3>OCR / PEMBACA HALAMAN AI</h3>' +
        '<div class="mz-exp-ocr-subtitle">' +
          (judulAktif ? (typeof escapeHTML === "function" ? escapeHTML(judulAktif) : judulAktif) : "Upload Foto atau PDF Artikel / Kitab") +
        '</div>' +
      '</div>' +
      window.buatHtmlPanelOcrKitabMaktabah();
    const inpJudul = document.getElementById("ocrJudulKitab");
    if (inpJudul && judulAktif) inpJudul.value = judulAktif;
  } else {
    prev.innerHTML = '<div class="mz-exp-empty-preview"><strong>Panel OCR belum siap</strong><p>Pastikan maktabah.js sudah termuat.</p></div>';
  }
  const btnOcr = document.getElementById("mzPnCmdOcr");
  if (btnOcr) {
    document.querySelectorAll("#mzPnRoot .mz-exp-cmd.is-active, .mz-pn-explorer .mz-exp-cmd.is-active").forEach(function(b) {
      b.classList.remove("is-active");
    });
    btnOcr.classList.add("is-active");
  }
}
window.mzPnBukaPanelOcr = mzPnBukaPanelOcr;


/* =========================================================
   SINKRONISASI KATALOG ARTIKEL BERSAMA (HUGGING FACE)
   - Publik baca: GET /api/artikel/indeks (semua pengguna)
   - Kontributor tulis: POST /api/artikel/simpan (login Google, tanpa kode akses)
   ========================================================= */
(function () {
  const KUNCI_ARTIKEL = "mzai_artikel_jurnal_v1";
  const KUNCI_GTOK = "mz_google_id_token";
  const KUNCI_GUSER = "mz_google_user";

  // Tangkap hasil login Google dari redirect (#id_token=...) supaya tidak pernah layar putih di APK WebView
  (function captureGoogleRedirectToken() {
    try {
      const h = String(window.location.hash || "");
      if (h.indexOf("id_token=") === -1) return;
      const params = new URLSearchParams(h.replace(/^#/, ""));
      const tok = params.get("id_token");
      if (!tok) return;
      const part = tok.split(".")[1];
      const b64 = part.replace(/-/g, "+").replace(/_/g, "/");
      const pay = JSON.parse(decodeURIComponent(escape(atob(b64))));
      localStorage.setItem(KUNCI_GTOK, tok);
      localStorage.setItem(KUNCI_GUSER, JSON.stringify({ email: pay.email || "", name: pay.name || "" }));
      try { history.replaceState(null, "", window.location.pathname + window.location.search); } catch (e) {}
      setTimeout(function () {
        const btn = document.getElementById("mzPnBtnAuthHF");
        if (btn) btn.textContent = "✓ " + String(pay.name || pay.email || "Login").slice(0, 12);
        if (typeof mzShowToast === "function") mzShowToast("Berhasil login: " + (pay.email || "Google"));
      }, 400);
    } catch (e) {}
  })();

  window.mzPnSimpanTokenManual = function (tok) {
    const clean = String(tok || "").trim();
    if (!clean || clean.split(".").length < 3) {
      alert("Kode login tidak valid. Pastikan salinan kode lengkap.");
      return false;
    }
    const pay = parseJwtPayload(clean);
    if (!pay || !pay.email) {
      alert("Kode login tidak bisa dibaca.");
      return false;
    }
    localStorage.setItem(KUNCI_GTOK, clean);
    localStorage.setItem(KUNCI_GUSER, JSON.stringify({ email: pay.email || "", name: pay.name || "" }));
    const btn = document.getElementById("mzPnBtnAuthHF");
    if (btn) btn.textContent = "✓ " + String(pay.name || pay.email || "Login").slice(0, 12);
    const m = document.getElementById("mzPnGoogleModal");
    if (m) m.remove();
    const gate = document.getElementById("mzLoginGate"); if (gate) gate.remove();
    if (typeof window.perbaruiStatusAkunGoogleMZAI === "function") window.perbaruiStatusAkunGoogleMZAI();
    if (typeof mzShowToast === "function") mzShowToast("Berhasil login: " + pay.email);
    return true;
  };

  window.addEventListener("message", function (ev) {
    if (!ev || !ev.data || ev.data.type !== "mz_google_token" || !ev.data.id_token) return;
    try {
      const allowedOrigin = new URL(workerBase()).origin;
      if (ev.origin && ev.origin !== allowedOrigin) return;
    } catch (e) { return; }
    window.mzPnSimpanTokenManual(ev.data.id_token);
  });

  function workerBase() {
    const cfg = window.MZ_CONFIG || {};
    return String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").replace(/\/+$/, "");
  }

  function parseJwtPayload(tok) {
    try {
      const part = String(tok || "").split(".")[1];
      if (!part) return null;
      const b64 = part.replace(/-/g, "+").replace(/_/g, "/");
      return JSON.parse(decodeURIComponent(escape(atob(b64))));
    } catch (e) { return null; }
  }

  window.mzPnGetUser = function () {
    try {
      const tok = localStorage.getItem(KUNCI_GTOK) || "";
      const usr = JSON.parse(localStorage.getItem(KUNCI_GUSER) || "null");
      if (!tok || !usr || !usr.email) return null;
      const pay = parseJwtPayload(tok);
      if (pay && pay.exp && Date.now() / 1000 > Number(pay.exp)) {
        localStorage.removeItem(KUNCI_GTOK);
        localStorage.removeItem(KUNCI_GUSER);
        return null;
      }
      return { token: tok, email: usr.email, name: usr.name || usr.email.split("@")[0] };
    } catch (e) { return null; }
  };

  window.mzPnLogoutUser = function () {
    localStorage.removeItem(KUNCI_GTOK);
    localStorage.removeItem(KUNCI_GUSER);
    if (typeof mzShowToast === "function") mzShowToast("Keluar dari akun kontributor.");
    const btn = document.getElementById("mzPnBtnAuthHF");
    if (btn) btn.textContent = "☁ Login";
    if (typeof window.perbaruiStatusAkunGoogleMZAI === "function") window.perbaruiStatusAkunGoogleMZAI();
  };

  window.mzPnHandleAuth401 = function (msg) {
    try {
      localStorage.removeItem(KUNCI_GTOK);
      localStorage.removeItem(KUNCI_GUSER);
    } catch (e) {}
    const btn = document.getElementById("mzPnBtnAuthHF");
    if (btn) btn.textContent = "☁ Login";
    if (typeof window.perbaruiStatusAkunGoogleMZAI === "function") {
      try { window.perbaruiStatusAkunGoogleMZAI(); } catch (e) {}
    }
    if (typeof mzShowToast === "function") {
      mzShowToast(msg || "Sesi login Google kedaluwarsa. Silakan login ulang.");
    }
    if (typeof window.mzPnLoginGoogleHF === "function") {
      window.mzPnLoginGoogleHF();
    }
  };

  window.mzPnLoginGoogleHF = function () {
    const cur = window.mzPnGetUser();
    if (cur) {
      if (confirm("Masuk sebagai " + cur.name + " (" + cur.email + ").\nIngin keluar dari akun kontributor?")) {
        window.mzPnLogoutUser();
      }
      return;
    }
    const cfg = window.MZ_CONFIG || {};
    const clientId = String(cfg.GOOGLE_CLIENT_ID || localStorage.getItem("mz_google_client_id") || "").trim();
    if (!clientId) {
      alert("Google Client ID belum diisi di app-config.js.\nTambahkan GOOGLE_CLIENT_ID di dalam window.MZ_CONFIG lalu refresh paksa.");
      return;
    }

    // Hapus modal lama jika ada
    const old = document.getElementById("mzPnGoogleModal");
    if (old) old.remove();

    const modal = document.createElement("div");
    modal.id = "mzPnGoogleModal";
    modal.style.cssText = "position:fixed;inset:0;z-index:200000;background:rgba(28,16,10,.62);display:flex;align-items:center;justify-content:center;padding:16px;";
    modal.innerHTML =
      '<div style="width:100%;max-width:340px;background:#fffdf8;border:1.5px solid #8a5634;border-radius:16px;padding:20px;text-align:center;color:#2c1810;box-shadow:0 12px 34px rgba(0,0,0,.28);">' +
        '<div style="font-size:15px;font-weight:800;color:#5c240c;margin-bottom:6px;">☁ Login Akun Kontributor</div>' +
        '<div style="font-size:12px;opacity:.82;line-height:1.5;margin-bottom:14px;">Masuk dengan akun Google agar artikel yang kamu tambah/edit otomatis tersimpan ke Hugging Face Dataset.</div>' +
        '<div id="mzPnGsiBtnHost" style="display:flex;flex-direction:column;gap:8px;justify-content:center;min-height:44px;align-items:center;"><span style="font-size:12px;opacity:.7;">Memuat tombol Google...</span></div>' +
        '<div id="mzPnGsiErr" style="font-size:11px;color:#8a2c0f;margin-top:8px;"></div>' +
        '<button type="button" class="mz-exp-cover-reset-btn" style="margin-top:12px;width:100%;" onclick="document.getElementById(\'mzPnGoogleModal\')?.remove()">Tutup</button>' +
      '</div>';
    modal.addEventListener("click", function (ev) { if (ev.target === modal) modal.remove(); });
    document.body.appendChild(modal);

    const isCapacitor = Boolean(window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform())
      || (window.location.hostname === "localhost" && window.location.protocol === "https:");

    const buildRedirectLoginUrl = function () {
      const redir = workerBase() + "/api/auth/callback";
      const nonce = "mz_" + Date.now() + "_" + Math.random().toString(36).slice(2, 10);
      return "https://accounts.google.com/o/oauth2/v2/auth?" +
        "client_id=" + encodeURIComponent(clientId) +
        "&redirect_uri=" + encodeURIComponent(redir) +
        "&response_type=id_token" +
        "&scope=" + encodeURIComponent("openid email profile") +
        "&prompt=select_account" +
        "&nonce=" + encodeURIComponent(nonce);
    };

    if (isCapacitor) {
      const host = document.getElementById("mzPnGsiBtnHost");
      if (host) {
        host.innerHTML =
          '<button type="button" id="mzPnGsiRedirectBtn" class="mz-exp-cover-edit-btn" style="width:100%;padding:10px 14px;font-size:13px;">🔐 Masuk dengan Google</button>' +
          '<div style="font-size:11px;opacity:.75;line-height:1.45;">Login otomatis &amp; aman — jendela akan tertutup sendiri setelah akun Google dipilih.</div>';
        const rb = document.getElementById("mzPnGsiRedirectBtn");
        if (rb) rb.onclick = function () {
          const authUrl = buildRedirectLoginUrl();
          if (window.AndroidLauncher && typeof window.AndroidLauncher.openOwnBrowser === "function") {
            window.AndroidLauncher.openOwnBrowser(authUrl);
          } else {
            window.location.href = authUrl;
          }
        };

      }
      return;
    }

    const startGsi = function () {
      const host = document.getElementById("mzPnGsiBtnHost");
      const errEl = document.getElementById("mzPnGsiErr");
      try {
        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: function (resp) {
            if (!resp || !resp.credential) return;
            const pay = parseJwtPayload(resp.credential) || {};
            localStorage.setItem(KUNCI_GTOK, resp.credential);
            localStorage.setItem(KUNCI_GUSER, JSON.stringify({ email: pay.email || "", name: pay.name || "" }));
            const btn = document.getElementById("mzPnBtnAuthHF");
            if (btn) btn.textContent = "✓ " + (pay.name || pay.email || "Login").slice(0, 12);
            const m = document.getElementById("mzPnGoogleModal");
            if (m) m.remove();
            const gate = document.getElementById("mzLoginGate");
            if (gate) gate.remove();
            if (typeof window.perbaruiStatusAkunGoogleMZAI === "function") window.perbaruiStatusAkunGoogleMZAI();
            if (typeof mzShowToast === "function") mzShowToast("Berhasil login: " + (pay.email || "Google"));
          }
        });
        if (host) {
          host.innerHTML = "";
          window.google.accounts.id.renderButton(host, {
            theme: "outline",
            size: "large",
            shape: "pill",
            text: "signin_with",
            locale: "id"
          });
        }
      } catch (e) {
        if (errEl) errEl.textContent = "Gagal menampilkan tombol Google: " + (e.message || e);
      }
    };

    if (window.google && window.google.accounts && window.google.accounts.id) {
      startGsi();
    } else {
      const s = document.createElement("script");
      s.src = "https://accounts.google.com/gsi/client";
      s.async = true;
      s.onload = startGsi;
      s.onerror = function () {
        const errEl = document.getElementById("mzPnGsiErr");
        if (errEl) errEl.textContent = "Gagal memuat Google Sign-In. Pastikan koneksi internet aktif.";
      };
      document.head.appendChild(s);
    }
  };

  window.mzPnSyncIndeksDariHF = async function (forceRefresh) {
    try {
      const r = await fetch(workerBase() + "/api/artikel/indeks" + (forceRefresh ? "?refresh=1" : ""));
      if (!r.ok) return 0;
      const data = await r.json();
      if (!data || !data.ok || !Array.isArray(data.items) || !data.items.length) return 0;
      let local = [];
      try { local = JSON.parse(localStorage.getItem(KUNCI_ARTIKEL) || "[]") || []; } catch (e) {}
      if (!Array.isArray(local)) local = [];
      let added = 0;
      const byId = new Map(local.map(function (a) { return [a.id, a]; }));
      const byDoi = new Map();
      local.forEach(function (a) {
        const d = String(a.doi || "").toLowerCase().replace(/^https?:\/\/(dx\.)?doi\.org\//i, "").trim();
        if (d) byDoi.set(d, a);
      });
      data.items.forEach(function (rem) {
        if (!rem || !rem.judul) return;
        const d = String(rem.doi || "").toLowerCase().replace(/^https?:\/\/(dx\.)?doi\.org\//i, "").trim();
        const existing = byId.get(rem.id) || (d ? byDoi.get(d) : null);
        if (existing) {
          if (!existing.pdfUrl && rem.pdfUrl) existing.pdfUrl = rem.pdfUrl;
          if (!existing.url && rem.url) existing.url = rem.url;
          if (!existing.abstrak && rem.abstrak) existing.abstrak = rem.abstrak;
        } else {
          local.push(Object.assign({ isi: "" }, rem));
          added++;
        }
      });
      if (added > 0) {
        try { localStorage.setItem(KUNCI_ARTIKEL, JSON.stringify(local)); } catch (e) {}
        if (typeof window.mzPnRenderUlang === "function") window.mzPnRenderUlang();
      }
      return added;
    } catch (e) { return 0; }
  };

  window.mzPnTarikTeksDariHF = async function (artId) {
    if (!artId) return null;
    try {
      const r = await fetch(workerBase() + "/api/artikel/teks?id=" + encodeURIComponent(artId));
      if (!r.ok) return null;
      const data = await r.json().catch(function () { return null; });
      if (!data || !data.ok || !data.pages) return null;
      return data.pages;
    } catch (e) { return null; }
  };

  window.mzPnHapusDariHF = async function (art) {
    if (!art || (!art.id && !art.judul && !art.doi)) return false;
    const user = window.mzPnGetUser();
    if (!user) {
      if (typeof mzShowToast === "function") {
        mzShowToast("Artikel dihapus lokal. Login Google untuk ikut menghapus dari Hugging Face.");
      }
      return false;
    }
    try {
      const r = await fetch(workerBase() + "/api/artikel/hapus", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + user.token
        },
        body: JSON.stringify({ id: art.id || "", judul: art.judul || "", doi: art.doi || "" })
      });
      const data = await r.json().catch(function () { return null; });
      if (r.status === 401 && typeof window.mzPnHandleAuth401 === "function") {
        window.mzPnHandleAuth401((data && data.error) || "Sesi Google kedaluwarsa. Login ulang untuk menghapus artikel.");
        return false;
      }
      if (r.ok && data && data.ok && data.deleted) {
        if (typeof mzShowToast === "function") mzShowToast("☁ Artikel dihapus dari Hugging Face");
        return true;
      }
      if (data && data.error && typeof mzShowToast === "function") {
        mzShowToast("Hapus HF: " + data.error);
      }
    } catch (e) {
      if (typeof mzShowToast === "function") mzShowToast("Hapus HF gagal: " + (e && e.message ? e.message : e));
    }
    return false;
  };

  window.mzPnKirimKeHF = async function (art, halamanTeks) {
    const user = window.mzPnGetUser();
    if (!art || !art.judul) return false;
    if (!user) {
      if (typeof mzShowToast === "function") {
        mzShowToast("Artikel tersimpan lokal. Login Google untuk sinkron ke Hugging Face.");
      }
      return false;
    }
    try {
      const payload = { artikel: art };
      if (halamanTeks && typeof halamanTeks === "object" && Object.keys(halamanTeks).length) {
        payload.halamanTeks = halamanTeks;
      }
      const r = await fetch(workerBase() + "/api/artikel/simpan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + user.token
        },
        body: JSON.stringify(payload)
      });
      const data = await r.json().catch(function () { return null; });
      if (r.status === 401 && typeof window.mzPnHandleAuth401 === "function") {
        window.mzPnHandleAuth401((data && data.error) || "Sesi Google kedaluwarsa. Login ulang untuk menyimpan artikel.");
        return false;
      }
      if (r.ok && data && data.ok) {
        if (typeof mzShowToast === "function") mzShowToast("☁ Tersinkron ke Hugging Face (" + user.email + ")");
        return true;
      }
      if (typeof mzShowToast === "function") {
        mzShowToast("Gagal sync artikel ke HF: " + ((data && data.error) || ("HTTP " + r.status)));
      }
    } catch (e) {
      if (typeof mzShowToast === "function") {
        mzShowToast("Gagal sync artikel ke HF: " + (e && e.message ? e.message : e));
      }
    }
    return false;
  };
})();
