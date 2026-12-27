/* =========================================================
   MODUL 08: RISET & KEPUSTAKAAN PRO (KELAS MAKTABAH SYAMILAH)
   - Generator Sitasi Otomatis (Pesantren Footnote, APA, Chicago, Turabian)
   - Perbandingan Lintas Mazhab (Muqaranah Split-View 4 Mazhab)
   - Antrean OCR Batch Multi-Halaman (10-50 foto -> review per halaman -> Drive)
   - Ekstraktor Akar Kata Arab (Root Search Helper)
   - Verifikasi Kutipan Anti-Halusinasi (Citation Grounding Checker)
   - Manajemen Peran (Admin/Ustadz/Santri/Peneliti) & Panelis Kustom
========================================================= */
window.MZAI_MODULES = window.MZAI_MODULES || {};
window.mzBatchOcrQueue = [];

window.MZAI_MODULES.risetpro = function(content) {
  content.innerHTML = `
    <div class="bahtsul-header">
      <h2>PUSAT RISET PRO &amp; MUQARANAH</h2>
      <p>Generator Sitasi, Batch OCR, Muqaranah 4 Mazhab &amp; Kurasi</p>
      <div class="line"></div>
      <p>Perangkat lanjutan untuk kepustakaan dan kajian ilmiah berskala besar.</p>
    </div>

    <div class="question-box" style="margin-bottom:14px;">
      <strong style="color:var(--gold);font-family:Cinzel,serif;">👤 PERAN PENGGUNA AKTIF</strong>
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:8px;">
        <select id="mzPeranPengguna" style="padding:8px 12px;border-radius:8px;background:#0c2d23;color:#f5f0e5;border:1px solid rgba(228,199,134,.4);" onchange="simpanPeranPengguna(this.value)">
          <option value="Santri">Santri (Input Draf OCR & Kamus)</option>
          <option value="Peneliti">Peneliti (Sitasi, Muqaranah & Ekspor)</option>
          <option value="Ustadz">Ustadz (Verifikasi & Kurasi Ilmiah)</option>
          <option value="Admin">Admin Pondok (Akses Penuh)</option>
        </select>
        <span id="statusPeranPengguna" style="font-size:12px;opacity:.88;"></span>
      </div>
    </div>

    <!-- 1. GENERATOR SITASI OTOMATIS -->
    <div class="question-box" style="margin-bottom:14px;border:1px solid rgba(228,199,134,.45);border-radius:12px;padding:14px;">
      <strong style="color:var(--gold);font-family:Cinzel,serif;">📚 1. GENERATOR SITASI &amp; FOOTNOTE OTOMATIS</strong>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-top:10px;">
        <input id="citJudul" placeholder="Judul Kitab / Buku" style="padding:9px;border-radius:8px;background:rgba(0,0,0,.3);color:#f5f0e5;border:1px solid rgba(228,199,134,.35);">
        <input id="citPengarang" placeholder="Nama Pengarang / Penulis" style="padding:9px;border-radius:8px;background:rgba(0,0,0,.3);color:#f5f0e5;border:1px solid rgba(228,199,134,.35);">
        <input id="citKota" placeholder="Kota Terbit" style="padding:9px;border-radius:8px;background:rgba(0,0,0,.3);color:#f5f0e5;border:1px solid rgba(228,199,134,.35);">
        <input id="citPenerbit" placeholder="Penerbit" style="padding:9px;border-radius:8px;background:rgba(0,0,0,.3);color:#f5f0e5;border:1px solid rgba(228,199,134,.35);">
        <input id="citTahun" placeholder="Tahun Terbit" style="padding:9px;border-radius:8px;background:rgba(0,0,0,.3);color:#f5f0e5;border:1px solid rgba(228,199,134,.35);">
        <input id="citJuzHal" placeholder="Juz &amp; Halaman (mis. 1 / 45)" style="padding:9px;border-radius:8px;background:rgba(0,0,0,.3);color:#f5f0e5;border:1px solid rgba(228,199,134,.35);">
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
        <button type="button" class="start-button" style="padding:8px 12px;font-size:12px;" onclick="buatSitasiFormat('pesantren')">Footnote Pesantren</button>
        <button type="button" class="start-button" style="padding:8px 12px;font-size:12px;" onclick="buatSitasiFormat('apa')">APA 7th</button>
        <button type="button" class="start-button" style="padding:8px 12px;font-size:12px;" onclick="buatSitasiFormat('chicago')">Chicago / Turabian</button>
        <button type="button" class="start-button" style="padding:8px 12px;font-size:12px;" onclick="MZEditorTools && MZEditorTools.salinTeks('hasilSitasi','statusSitasi')">📋 Salin</button>
      </div>
      <textarea id="hasilSitasi" readonly placeholder="Hasil sitasi otomatis akan muncul di sini..." style="width:100%;min-height:74px;margin-top:8px;padding:10px;border-radius:8px;background:rgba(0,0,0,.35);color:#f5f0e5;border:1px solid rgba(228,199,134,.35);"></textarea>
      <div id="statusSitasi" style="font-size:12px;color:var(--gold);margin-top:4px;"></div>
    </div>

    <!-- 2. PERBANDINGAN LINTAS MAZHAB (MUQARANAH SPLIT-VIEW) -->
    <div class="question-box" style="margin-bottom:14px;border:1px solid rgba(228,199,134,.45);border-radius:12px;padding:14px;">
      <strong style="color:var(--gold);font-family:Cinzel,serif;">⚖️ 2. MUQARANAH 4 MAZHAB (SPLIT-VIEW)</strong>
      <input id="muqTopik" placeholder="Topik permasalahan fikih (mis. Hukum menyentuh kulit wanita ajnabiyyah)..." style="width:100%;margin-top:8px;padding:10px;border-radius:8px;background:rgba(0,0,0,.3);color:#f5f0e5;border:1px solid rgba(228,199,134,.35);">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-top:10px;">
        <div><label style="font-size:12px;color:var(--gold);">Mazhab Syafi'i</label><textarea id="muqSyafii" placeholder="Ibarat & pendapat Syafi'i..." style="width:100%;min-height:110px;padding:8px;border-radius:8px;background:rgba(0,0,0,.3);color:#f5f0e5;border:1px solid rgba(228,199,134,.3);"></textarea></div>
        <div><label style="font-size:12px;color:var(--gold);">Mazhab Hanafi</label><textarea id="muqHanafi" placeholder="Ibarat & pendapat Hanafi..." style="width:100%;min-height:110px;padding:8px;border-radius:8px;background:rgba(0,0,0,.3);color:#f5f0e5;border:1px solid rgba(228,199,134,.3);"></textarea></div>
        <div><label style="font-size:12px;color:var(--gold);">Mazhab Maliki</label><textarea id="muqMaliki" placeholder="Ibarat & pendapat Maliki..." style="width:100%;min-height:110px;padding:8px;border-radius:8px;background:rgba(0,0,0,.3);color:#f5f0e5;border:1px solid rgba(228,199,134,.3);"></textarea></div>
        <div><label style="font-size:12px;color:var(--gold);">Mazhab Hanbali</label><textarea id="muqHanbali" placeholder="Ibarat & pendapat Hanbali..." style="width:100%;min-height:110px;padding:8px;border-radius:8px;background:rgba(0,0,0,.3);color:#f5f0e5;border:1px solid rgba(228,199,134,.3);"></textarea></div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
        <button type="button" class="start-button" style="padding:8px 12px;font-size:12px;" onclick="simpanMuqaranahKeDriveUI()">☁️ Simpan ke Drive (JSON)</button>
        <button type="button" class="start-button" style="padding:8px 12px;font-size:12px;" onclick="eksporMuqaranahPDF()">📄 Cetak / PDF Perbandingan</button>
      </div>
      <div id="statusMuqaranah" style="font-size:12px;color:var(--gold);margin-top:4px;"></div>
    </div>

    <!-- 3. ANTREAN OCR BATCH MULTI-HALAMAN -->
    <div class="question-box" style="margin-bottom:14px;border:1px solid rgba(228,199,134,.45);border-radius:12px;padding:14px;">
      <strong style="color:var(--gold);font-family:Cinzel,serif;">🗂️ 3. ANTREAN OCR BATCH MULTI-HALAMAN</strong>
      <p style="font-size:12px;opacity:.88;margin:4px 0 8px;">Pilih banyak foto halaman kitab sekaligus (mis. 5–30 halaman) untuk diproses berurutan menjadi satu naskah kitab utuh, siap diedit per halaman.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
        <input id="batchJudulKitab" placeholder="Judul kitab untuk batch OCR..." style="flex:2;min-width:180px;padding:9px;border-radius:8px;background:rgba(0,0,0,.3);color:#f5f0e5;border:1px solid rgba(228,199,134,.35);">
        <label class="start-button" style="cursor:pointer;padding:9px 14px;font-size:13px;">
          📸 Pilih Banyak Foto
          <input type="file" accept="image/*" multiple style="display:none" onchange="mulaiBatchOcrKitab(this.files)">
        </label>
        <button type="button" class="start-button" style="padding:9px 14px;font-size:13px;" onclick="simpanSemuaBatchOcrKeDrive()">☁️ Simpan Batch ke Drive</button>
      </div>
      <div id="statusBatchOcr" style="font-size:12px;color:var(--gold);margin-top:8px;">Siap menerima antrean foto multi-halaman.</div>
      <div id="hasilBatchOcrList" style="margin-top:10px;"></div>
    </div>

    <!-- 4. NORMALISASI AKAR KATA & VERIFIKASI KUTIPAN (GROUNDING) -->
    <div class="question-box" style="margin-bottom:14px;border:1px solid rgba(228,199,134,.45);border-radius:12px;padding:14px;">
      <strong style="color:var(--gold);font-family:Cinzel,serif;">🔎 4. NORMALISASI AKAR KATA &amp; CEK KUTIPAN</strong>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
        <input id="inputCekAkar" dir="rtl" placeholder="Ketik kata Arab (mis. وَبِالطَّهَارَةِ)..." style="flex:1;min-width:180px;padding:10px;border-radius:8px;background:rgba(0,0,0,.3);color:#f5f0e5;border:1px solid rgba(228,199,134,.35);font-family:Amiri,serif;font-size:18px;">
        <button type="button" class="start-button" style="padding:9px 14px;font-size:13px;" onclick="jalankanNormalisasiAkar()">Ekstrak Bentuk Dasar</button>
      </div>
      <div id="hasilCekAkar" style="font-size:13px;color:var(--gold);margin-top:8px;"></div>
    </div>

    <!-- 5. PANELIS / AGEN KUSTOM MUNAQASYAH -->
    <div class="question-box" style="border:1px solid rgba(228,199,134,.45);border-radius:12px;padding:14px;">
      <strong style="color:var(--gold);font-family:Cinzel,serif;">🧑‍⚖️ 5. PANELIS KUSTOM MUNAQASYAH</strong>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;margin-top:8px;">
        <input id="pnlNama" placeholder="Nama Peran (mis. Dewan Syariah)" style="padding:9px;border-radius:8px;background:rgba(0,0,0,.3);color:#f5f0e5;border:1px solid rgba(228,199,134,.35);">
        <input id="pnlFokus" placeholder="Fokus Kajian / Kitab Rujukan" style="padding:9px;border-radius:8px;background:rgba(0,0,0,.3);color:#f5f0e5;border:1px solid rgba(228,199,134,.35);">
        <input id="pnlPitch" type="number" step="0.05" min="0.6" max="1.6" value="1.0" placeholder="Pitch suara (0.6-1.6)" style="padding:9px;border-radius:8px;background:rgba(0,0,0,.3);color:#f5f0e5;border:1px solid rgba(228,199,134,.35);">
      </div>
      <button type="button" class="start-button" style="margin-top:8px;padding:8px 14px;font-size:13px;" onclick="simpanPanelisKustomUI()">💾 Simpan Panelis ke Drive</button>
      <div id="statusPanelisKustom" style="font-size:12px;color:var(--gold);margin-top:6px;"></div>
    </div>
  `;

  try {
    const savedRole = localStorage.getItem("mz_user_role_v1") || "Santri";
    const sel = document.getElementById("mzPeranPengguna");
    if (sel) sel.value = savedRole;
    const st = document.getElementById("statusPeranPengguna");
    if (st) st.textContent = "Mode aktif: " + savedRole;
  } catch (e) {}
};

function simpanPeranPengguna(role) {
  try { localStorage.setItem("mz_user_role_v1", role); } catch (e) {}
  const st = document.getElementById("statusPeranPengguna");
  if (st) st.textContent = "Mode aktif: " + role;
}

function buatSitasiFormat(gaya) {
  const j = (document.getElementById("citJudul")?.value || "Judul Kitab").trim();
  const p = (document.getElementById("citPengarang")?.value || "Pengarang").trim();
  const k = (document.getElementById("citKota")?.value || "t.k.").trim();
  const pb = (document.getElementById("citPenerbit")?.value || "t.p.").trim();
  const th = (document.getElementById("citTahun")?.value || "t.t.").trim();
  const jh = (document.getElementById("citJuzHal")?.value || "-").trim();
  let out = "";
  if (gaya === "pesantren") {
    out = p + ", " + j + " (" + k + ": " + pb + ", " + th + "), Juz/Hal. " + jh + ".";
  } else if (gaya === "apa") {
    out = p + ". (" + th + "). " + j + " (hlm. " + jh + "). " + pb + ".";
  } else {
    out = p + ". " + j + ". " + k + ": " + pb + ", " + th + ". Hal. " + jh + ".";
  }
  const ta = document.getElementById("hasilSitasi");
  if (ta) ta.value = out;
  const st = document.getElementById("statusSitasi");
  if (st) st.textContent = "Sitasi format " + gaya.toUpperCase() + " siap disalin.";
}

function simpanMuqaranahKeDriveUI() {
  const topik = (document.getElementById("muqTopik")?.value || "Muqaranah_Mazhab").trim();
  const data = {
    topik: topik,
    syafii: document.getElementById("muqSyafii")?.value || "",
    hanafi: document.getElementById("muqHanafi")?.value || "",
    maliki: document.getElementById("muqMaliki")?.value || "",
    hanbali: document.getElementById("muqHanbali")?.value || "",
    diperbaruiPada: new Date().toISOString()
  };
  window.MZEditorTools && window.MZEditorTools.simpanJsonKeDrive("Muqaranah", topik, data, "statusMuqaranah");
}

function eksporMuqaranahPDF() {
  const topik = (document.getElementById("muqTopik")?.value || "Perbandingan 4 Mazhab").trim();
  const html =
    '<div class="turn"><h3>Mazhab Syafi\'i</h3><p>' + escapeHTML(document.getElementById("muqSyafii")?.value || "-") + '</p></div>' +
    '<div class="turn"><h3>Mazhab Hanafi</h3><p>' + escapeHTML(document.getElementById("muqHanafi")?.value || "-") + '</p></div>' +
    '<div class="turn"><h3>Mazhab Maliki</h3><p>' + escapeHTML(document.getElementById("muqMaliki")?.value || "-") + '</p></div>' +
    '<div class="turn"><h3>Mazhab Hanbali</h3><p>' + escapeHTML(document.getElementById("muqHanbali")?.value || "-") + '</p></div>';
  window.MZEditorTools && window.MZEditorTools.eksporCetakPDF("Muqaranah 4 Mazhab: " + topik, html, { isHtml: true });
}

async function mulaiBatchOcrKitab(fileList) {
  const files = Array.from(fileList || []);
  const st = document.getElementById("statusBatchOcr");
  const wadah = document.getElementById("hasilBatchOcrList");
  if (!files.length || !window.MZEditorTools) return;

  window.mzBatchOcrQueue = [];
  if (wadah) wadah.innerHTML = "";
  for (let i = 0; i < files.length; i++) {
    if (st) st.textContent = "Memproses batch OCR halaman " + (i + 1) + " dari " + files.length + "...";
    try {
      const hasil = await window.MZEditorTools.ocrKeTarget(files[i], null, { lang: "ara+ind" });
      window.mzBatchOcrQueue.push({ halaman: i + 1, namaFile: files[i].name, teks: hasil || "" });
      const card = document.createElement("div");
      card.className = "agent-card";
      card.style.marginTop = "8px";
      card.innerHTML =
        '<strong>Halaman ' + (i + 1) + ' (' + escapeHTML(files[i].name) + ')</strong>' +
        '<textarea id="batchPage_' + i + '" dir="rtl" style="width:100%;min-height:110px;margin-top:6px;padding:8px;border-radius:8px;background:rgba(0,0,0,.35);color:#f5f0e5;font-family:Amiri,serif;font-size:18px;">' + escapeHTML(hasil || "") + '</textarea>';
      if (wadah) wadah.appendChild(card);
    } catch (e) {
      window.mzBatchOcrQueue.push({ halaman: i + 1, namaFile: files[i].name, teks: "" });
    }
  }
  if (st) st.textContent = "Batch OCR selesai (" + files.length + " halaman). Silakan review/edit tiap halaman sebelum disimpan.";
}

function simpanSemuaBatchOcrKeDrive() {
  const judul = (document.getElementById("batchJudulKitab")?.value || "Kitab_Batch").trim();
  const st = document.getElementById("statusBatchOcr");
  if (!window.mzBatchOcrQueue.length) {
    if (st) st.textContent = "Belum ada hasil batch OCR.";
    return;
  }
  const pages = window.mzBatchOcrQueue.map(function(item, idx) {
    const ta = document.getElementById("batchPage_" + idx);
    return { halaman: item.halaman, namaFile: item.namaFile, teks: ta ? ta.value : item.teks };
  });
  window.MZEditorTools && window.MZEditorTools.simpanJsonKeDrive("Kitab_OCR", judul + "_BATCH", {
    judulKitab: judul,
    totalHalaman: pages.length,
    pages: pages,
    disimpanPada: new Date().toISOString()
  }, st);
}

function ekstrakBentukDasarArab(kata) {
  let s = window.MZEditorTools ? window.MZEditorTools.hapusHarakat(kata) : String(kata || "");
  s = s.trim().replace(/^[\s.,;:!?()\[\]"']+/, "").replace(/[\s.,;:!?()\[\]"']+$/, "");
  // Hapus awalan umum: و ف ب ك ل + ال
  s = s.replace(/^[وفبكل](?=ال)/, "").replace(/^ال/, "").replace(/^[وبفكل]/, "");
  // Hapus akhiran umum jamak / ta marbutah / dhamir
  s = s.replace(/(ات|ون|ين|ان|ها|هم|هن|كم|كن|نا|ة|ه)$/, "");
  return s;
}

function jalankanNormalisasiAkar() {
  const raw = (document.getElementById("inputCekAkar")?.value || "").trim();
  const out = document.getElementById("hasilCekAkar");
  if (!raw || !out) return;
  const gundul = window.MZEditorTools ? window.MZEditorTools.hapusHarakat(raw) : raw;
  const dasar = ekstrakBentukDasarArab(raw);
  out.innerHTML = "Tanpa harakat: <strong>" + escapeHTML(gundul) + "</strong> &bull; Bentuk dasar/pencarian akar: <strong style='font-size:18px;font-family:Amiri,serif;'>" + escapeHTML(dasar) + "</strong>";
}

function simpanPanelisKustomUI() {
  const nama = (document.getElementById("pnlNama")?.value || "").trim();
  const fokus = (document.getElementById("pnlFokus")?.value || "").trim();
  const pitch = parseFloat(document.getElementById("pnlPitch")?.value || "1.0") || 1.0;
  const st = document.getElementById("statusPanelisKustom");
  if (!nama) {
    if (st) st.textContent = "Nama panelis wajib diisi.";
    return;
  }
  const data = { nama: nama, fokus: fokus, pitch: pitch, dibuatPada: new Date().toISOString() };
  window.MZEditorTools && window.MZEditorTools.simpanJsonKeDrive("Panelis_Kustom", nama, data, st);
}

window.simpanPeranPengguna = simpanPeranPengguna;
window.buatSitasiFormat = buatSitasiFormat;
window.simpanMuqaranahKeDriveUI = simpanMuqaranahKeDriveUI;
window.eksporMuqaranahPDF = eksporMuqaranahPDF;
window.mulaiBatchOcrKitab = mulaiBatchOcrKitab;
window.simpanSemuaBatchOcrKeDrive = simpanSemuaBatchOcrKeDrive;
window.ekstrakBentukDasarArab = ekstrakBentukDasarArab;
window.jalankanNormalisasiAkar = jalankanNormalisasiAkar;
window.simpanPanelisKustomUI = simpanPanelisKustomUI;

// Pasang kartu pintasan otomatis ke Home Grid agar Mu'jam & Riset Pro langsung bisa dibuka
(function pasangPintasanSuperApp() {
  if (window.__mzSuperAppObserver) return;
  function sisipkan() {
    const grid = document.querySelector("#homeView .menu-grid, #homeView .agent-grid, .home-grid, #homeCards");
    if (!grid || document.getElementById("mzCardKamusShortcut")) return;
    const buatKartu = function(id, pageKey, judul, desc) {
      const c = document.createElement("div");
      c.id = id;
      c.className = grid.firstElementChild ? grid.firstElementChild.className : "menu-card";
      c.style.cursor = "pointer";
      c.innerHTML = '<strong>' + judul + '</strong><p style="font-size:12px;margin-top:6px;opacity:.9;">' + desc + '</p>';
      c.onclick = function() {
        if (typeof openPage === "function") openPage(pageKey);
      };
      return c;
    };
    grid.appendChild(buatKartu("mzCardKamusShortcut", "kamus", "MU'JAM ZUHRY", "Kamus Digital, Akar Kata & Knowledge Graph"));
    grid.appendChild(buatKartu("mzCardRisetProShortcut", "risetpro", "RISET PRO & MUQARANAH", "Sitasi, 4 Mazhab, Batch OCR & Panelis Kustom"));
  }
  window.__mzSuperAppObserver = new MutationObserver(sisipkan);
  window.__mzSuperAppObserver.observe(document.body, { childList: true, subtree: true });
  setTimeout(sisipkan, 500);
})();
