/* =========================================================
   HELPER TAMBAHAN VERSI GITHUB / PWA
   (Dipisahkan agar tidak menimpa fungsi utama Apps Script)
========================================================= */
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

// (Duplikat lama dihapus pada v58 — gunakan tambahHalamanBaruKitab() di atas yang menyimpan ke localStorage + cloud)


/* =========================================================
   FITUR BARU: KAMERA / FOTO KITAB -> AI OCR -> GOOGLE DRIVE
========================================================= */
function kirimOcrKeEditorKitab() {
  const hasilEl = document.getElementById("hasilOcrKitab");
  const statusEl = document.getElementById("statusOcrKitab");
  const teks = (hasilEl ? hasilEl.value : "").trim();
  if (!teks) {
    if (statusEl) statusEl.textContent = "Hasil OCR masih kosong.";
    return;
  }
  const kanvas = document.getElementById("isiHalamanArab");
  if (!kanvas) {
    if (statusEl) statusEl.textContent = "Buka salah satu halaman kitab terlebih dahulu, lalu tekan tombol ini lagi.";
    return;
  }
  const paragrafHtml = teks.split(/\n+/).filter(Boolean).map(function(b) {
    return '<p class="mz-paragraf-kitab" dir="rtl" style="direction:rtl;text-align:justify;line-height:2.2;margin-bottom:10px;">' + escapeHTML(b) + '</p>';
  }).join("");
  kanvas.innerHTML += paragrafHtml;
  if (typeof catatRiwayatUndoKitab === "function") catatRiwayatUndoKitab();
  if (typeof jadwalkanSimpanDokumenKitab === "function") jadwalkanSimpanDokumenKitab();
  if (statusEl) statusEl.textContent = "Teks OCR berhasil dimasukkan ke editor kitab.";
}

function simpanOcrKitabKeDrive() {
  const judul = (document.getElementById("ocrJudulKitab")?.value || "Kitab_OCR").trim();
  const halaman = (document.getElementById("ocrHalamanKitab")?.value || "1").trim();
  const teks = (document.getElementById("hasilOcrKitab")?.value || "").trim();
  const statusEl = document.getElementById("statusOcrKitab");
  if (!teks) {
    if (statusEl) statusEl.textContent = "Hasil OCR masih kosong.";
    return;
  }
  const namaDasar = judul + "_Hal_" + halaman;
  const payloadJson = {
    sumber: "Maktabah_OCR",
    judulKitab: judul,
    halaman: Number(halaman) || 1,
    isiTeks: teks,
    diperbaruiPada: new Date().toISOString()
  };
  Promise.all([
    window.MZEditorTools.simpanKeDrive("Kitab_OCR", namaDasar, teks, statusEl),
    window.MZEditorTools.simpanJsonKeDrive("Kitab_OCR", namaDasar, payloadJson, statusEl)
  ]).then(function(res) {
    const baseMsg = "Tersimpan di Maktabah_Zuhry_DB/Kitab_OCR sebagai TXT & JSON (" + (res[0]?.namaFile || namaDasar) + ").";
    if (statusEl) statusEl.textContent = baseMsg;
    if (typeof window.mzHfSimpanKitab === "function") {
      const halObj = {};
      halObj[String(Number(halaman) || 1)] = teks;
      window.mzHfSimpanKitab({ judul: judul, kategori: "Umum", jenisKoleksi: "Turats" }, halObj).then(function(hfRes) {
        if (hfRes && hfRes.ok && statusEl) {
          statusEl.textContent = baseMsg + " · ☁ Tersinkron ke Hugging Face (" + hfRes.id + ").";
        }
      });
    }
  }).catch(function(err) {
    if (statusEl) statusEl.textContent = "Gagal simpan ke Google Drive: " + (err.message || err);
  });
}



/* =========================================================
   FITUR TAHAP 2 DI MAKTABAH:
   - Pratinjau Foto Asli saat OCR
   - Indeks Hasil OCR ke HALAMAN KITAB / Pencarian Ibarat
   - Klik-Kata (Terjemah / I'rab), Toggle Harakat, Draf Kamus
   - Bookmark, Catatan Pinggir (Ta'liq), & Pin Offline (IndexedDB)
========================================================= */
window.__mzLastPagePreviewDataUrl = "";
window.__mzPdfState = { doc: null, page: 1, total: 0, fileName: "" };

function mzSetPreviewDataUrl(dataUrl, labelText) {
  const img = document.getElementById("previewOcrKitab");
  const lbl = document.getElementById("labelPreviewOcrKitab");
  if (lbl && labelText) lbl.textContent = labelText;
  window.__mzLastPagePreviewDataUrl = dataUrl || "";
  if (img && dataUrl) {
    img.src = dataUrl;
    img.style.display = "block";
    const wrap = img.closest(".mz-ocr-preview-wrap");
    if (wrap) wrap.style.display = "block";
  }
}

async function jalankanOcrFotoKitabMaktabah(file) {
  if (!file || !window.MZEditorTools) return;
  const st = document.getElementById("statusOcrKitab");
  const ta = document.getElementById("hasilOcrKitab");
  const cek = document.getElementById("cekVerifikasiOcrKitab");
  const mode = (document.getElementById("modeBacaOcrKitab")?.value || "auto");
  const judul = (document.getElementById("ocrJudulKitab")?.value || "").trim();
  const hal = (document.getElementById("ocrHalamanKitab")?.value || "").trim();
  if (cek) cek.checked = false;

  const pdfNav = document.getElementById("mzPdfNavBar");
  if (pdfNav) pdfNav.style.display = "none";

  window.MZEditorTools.tampilkanPreviewGambar(file, "previewOcrKitab");
  let imgObj = null;
  try {
    imgObj = await window.MZEditorTools.fileKeDataUrl(file, 1800);
    window.__mzLastPagePreviewDataUrl = imgObj.dataUrl;
  } catch (e) {}

  if ((mode === "ai" || mode === "auto") && imgObj && typeof window.MZEditorTools.bacaHalamanDenganAI === "function") {
    if (st) st.textContent = "🧠 Pembaca Halaman AI sedang membaca foto halaman...";
    try {
      const resAi = await window.MZEditorTools.bacaHalamanDenganAI({
        imageDataUrl: imgObj.dataUrl,
        mimeType: imgObj.mimeType,
        judulKitab: judul,
        halaman: hal
      });
      if (resAi && resAi.ok && resAi.text) {
        if (ta) ta.value = resAi.text;
        if (st) st.textContent = "Selesai via " + (resAi.provider || "AI Vision") + "! Silakan periksa sebelum simpan/indeks.";
        return;
      }
      if (mode === "ai") {
        if (st) st.textContent = (resAi && resAi.message) || "Tambahkan API Key Gemini/OpenRouter di Pengaturan → Profil untuk mode Pembaca AI.";
        return;
      }
      if (st) st.textContent = "Kunci AI Vision belum diatur, beralih otomatis ke OCR lokal (Tesseract.js)...";
    } catch (errAi) {
      if (mode === "ai") {
        if (st) st.textContent = "Gagal baca dengan AI: " + (errAi.message || errAi);
        return;
      }
      if (st) st.textContent = "AI Vision gagal (" + (errAi.message || errAi) + "), beralih ke OCR lokal...";
    }
  }

  window.MZEditorTools.ocrKeTarget(file, "hasilOcrKitab", {
    lang: "ara+ind",
    statusEl: "statusOcrKitab"
  });
}

async function tanganiUploadPdfKitabMaktabah(file) {
  if (!file || !window.MZEditorTools) return;
  const st = document.getElementById("statusOcrKitab");
  const nav = document.getElementById("mzPdfNavBar");
  const nm = document.getElementById("mzPdfNamaFile");
  const halInp = document.getElementById("ocrHalamanKitab");
  const cek = document.getElementById("cekVerifikasiOcrKitab");
  if (cek) cek.checked = false;
  if (st) st.textContent = "⏳ Memuat file PDF dengan PDF.js...";
  try {
    const pdfDoc = await window.MZEditorTools.muatDokumenPdf(file);
    const startHal = Math.max(1, Math.min(pdfDoc.numPages, parseInt(halInp?.value, 10) || 1));
    window.__mzPdfState = { doc: pdfDoc, page: startHal, total: pdfDoc.numPages, fileName: file.name || "Dokumen.pdf" };
    if (nm) nm.textContent = "📄 " + window.__mzPdfState.fileName;
    if (nav) nav.style.display = "flex";
    const inpJudul = document.getElementById("ocrJudulKitab");
    if (inpJudul && !inpJudul.value.trim()) {
      inpJudul.value = (file.name || "").replace(/\.pdf$/i, "").replace(/[_-]+/g, " ").trim();
    }
    await bacaPdfHalamanAktifMaktabah();
  } catch (err) {
    if (st) st.textContent = "Gagal membuka PDF: " + (err.message || err);
  }
}

async function geserHalamanPdfMaktabah(delta) {
  const s = window.__mzPdfState;
  if (!s || !s.doc) return;
  const target = Math.max(1, Math.min(s.total, s.page + (delta || 0)));
  if (target === s.page) return;
  s.page = target;
  const halInp = document.getElementById("ocrHalamanKitab");
  if (halInp) halInp.value = String(target);
  await bacaPdfHalamanAktifMaktabah();
}

async function mzProsesSatuHalamanPdf(pageNum, appendMode) {
  const s = window.__mzPdfState;
  if (!s || !s.doc || !window.MZEditorTools) return "";
  const st = document.getElementById("statusOcrKitab");
  const ta = document.getElementById("hasilOcrKitab");
  const infoHal = document.getElementById("mzPdfInfoHal");
  const mode = (document.getElementById("modeBacaOcrKitab")?.value || "auto");
  const judul = (document.getElementById("ocrJudulKitab")?.value || "").trim();

  s.page = pageNum;
  if (infoHal) infoHal.textContent = "Hal. " + pageNum + " / " + s.total;
  if (st) st.textContent = "⏳ Merender PDF halaman " + pageNum + "/" + s.total + "...";

  const rendered = await window.MZEditorTools.renderPdfPageKeGambar(s.doc, pageNum, { scale: 2.0, maxDim: 1800 });
  mzSetPreviewDataUrl(rendered.dataUrl, "Pratinjau PDF Halaman " + pageNum + " / " + s.total);

  let hasilTeks = "";
  let sumber = "";

  // Mode Pembaca AI atau Auto: kirim gambar halaman PDF (+ teks embedded sbg hint bila ada) ke AI Vision
  if (mode === "ai" || mode === "auto") {
    if (st) st.textContent = "🧠 Pembaca Halaman AI sedang membaca PDF halaman " + pageNum + "/" + s.total + "...";
    try {
      const resAi = await window.MZEditorTools.bacaHalamanDenganAI({
        imageDataUrl: rendered.dataUrl,
        mimeType: rendered.mimeType,
        teksOcrAwal: rendered.embeddedText || "",
        judulKitab: judul,
        halaman: pageNum
      });
      if (resAi && resAi.ok && resAi.text) {
        hasilTeks = resAi.text;
        sumber = resAi.provider || "AI Vision";
      } else if (mode === "ai") {
        if (st) st.textContent = (resAi && resAi.message) || "Tambahkan API Key Gemini/OpenRouter di Pengaturan → Profil untuk Pembaca AI PDF.";
        return "";
      }
    } catch (errAi) {
      if (mode === "ai") {
        if (st) st.textContent = "Gagal baca PDF via AI: " + (errAi.message || errAi);
        return "";
      }
      if (st) st.textContent = "AI Vision belum siap (" + (errAi.message || errAi) + "), mencoba teks PDF / OCR...";
    }
  }

  // Mode OCR atau fallback Auto: pakai teks embedded PDF bila cukup, jika PDF scan gunakan Tesseract.js
  if (!hasilTeks) {
    if (rendered.embeddedText && rendered.embeddedText.length >= 25) {
      hasilTeks = rendered.embeddedText;
      sumber = "Teks PDF (PDF.js)";
    } else {
      if (st) st.textContent = "🔤 PDF berupa foto/scan — menjalankan OCR lokal halaman " + pageNum + "...";
      const blob = await (await fetch(rendered.dataUrl)).blob();
      hasilTeks = await window.MZEditorTools.ocrKeTarget(blob, null, {
        lang: "ara+ind",
        statusEl: "statusOcrKitab"
      });
      sumber = "OCR Lokal (Tesseract.js)";
    }
  }

  if (ta) {
    if (appendMode) {
      const prefix = ta.value.trim() ? (ta.value.trim() + "\n\n--- Halaman " + pageNum + " ---\n") : ("--- Halaman " + pageNum + " ---\n");
      ta.value = prefix + (hasilTeks || "").trim();
    } else {
      ta.value = (hasilTeks || "").trim();
    }
  }
  if (st) st.textContent = "Selesai halaman " + pageNum + "/" + s.total + " via " + sumber + ". Silakan periksa hasilnya.";
  return hasilTeks;
}

async function bacaPdfHalamanAktifMaktabah() {
  const s = window.__mzPdfState;
  if (!s || !s.doc) return;
  await mzProsesSatuHalamanPdf(s.page, false);
}

async function bacaPdfRentangMaktabah() {
  const s = window.__mzPdfState;
  if (!s || !s.doc) return;
  const st = document.getElementById("statusOcrKitab");
  const start = s.page;
  const end = Math.min(s.total, start + 4);
  for (let p = start; p <= end; p++) {
    await mzProsesSatuHalamanPdf(p, p > start);
  }
  if (st) st.textContent = "Selesai membaca PDF halaman " + start + " s.d. " + end + " (dari " + s.total + ").";
}

async function koreksiTeksOcrDenganAiMaktabah() {
  if (!window.MZEditorTools || typeof window.MZEditorTools.bacaHalamanDenganAI !== "function") return;
  const ta = document.getElementById("hasilOcrKitab");
  const st = document.getElementById("statusOcrKitab");
  const judul = (document.getElementById("ocrJudulKitab")?.value || "").trim();
  const hal = (document.getElementById("ocrHalamanKitab")?.value || "").trim();
  const teksAwal = (ta ? ta.value : "").trim();
  const imgUrl = window.__mzLastPagePreviewDataUrl || "";
  if (!teksAwal && !imgUrl) {
    if (st) st.textContent = "Unggah foto/PDF atau isi teks terlebih dahulu sebelum menjalankan Koreksi AI.";
    return;
  }
  if (st) st.textContent = "🧠 AI sedang membaca ulang & merapikan teks...";
  try {
    const res = await window.MZEditorTools.bacaHalamanDenganAI({
      imageDataUrl: imgUrl,
      mimeType: "image/jpeg",
      teksOcrAwal: teksAwal,
      judulKitab: judul,
      halaman: hal
    });
    if (res && res.ok && res.text) {
      if (ta) ta.value = res.text;
      if (st) st.textContent = "Teks berhasil dikoreksi oleh " + (res.provider || "AI") + "!";
    } else if (st) {
      st.textContent = (res && res.message) || "Tambahkan API Key Gemini/OpenRouter di Pengaturan → Profil untuk koreksi visual AI.";
    }
  } catch (err) {
    if (st) st.textContent = "Gagal Koreksi AI: " + (err.message || err);
  }
}

function toggleHarakatTeksOcrKitab() {
  const ta = document.getElementById("hasilOcrKitab");
  const st = document.getElementById("statusOcrKitab");
  if (!ta || !window.MZEditorTools) return;
  ta.value = window.MZEditorTools.hapusHarakat(ta.value);
  if (st) st.textContent = "Harakat dihapus dari teks OCR.";
}

function indeksOcrKitabKeIbarat() {
  const judul = (document.getElementById("ocrJudulKitab")?.value || "").trim();
  const halaman = (document.getElementById("ocrHalamanKitab")?.value || "1").trim();
  const teks = (document.getElementById("hasilOcrKitab")?.value || "").trim();
  const st = document.getElementById("statusOcrKitab");
  const cek = document.getElementById("cekVerifikasiOcrKitab");
  if (!judul || !teks) {
    if (st) st.textContent = "Isi judul kitab dan teks OCR terlebih dahulu.";
    return;
  }
  if (cek && !cek.checked) {
    if (!confirm("Anda belum mencentang konfirmasi pengecekan teks OCR. Tetap indeks sekarang?")) return;
  }
  window.MZEditorTools.indeksOcrKeRAG(judul, halaman, teks, "Umum", st)
    .then(function(res) {
      if (st) st.textContent = (res && res.pesan) || "Berhasil diindeks ke Pencarian Ibarat!";
    });
}

function simpanKataTerpilihKeKamus(sourceElId, statusElId) {
  const st = document.getElementById(statusElId || "statusOcrKitab");
  let kata = "";
  const el = sourceElId ? document.getElementById(sourceElId) : null;
  if (el && typeof el.selectionStart === "number" && el.selectionEnd > el.selectionStart) {
    kata = el.value.substring(el.selectionStart, el.selectionEnd).trim();
  } else if (window.getSelection) {
    kata = String(window.getSelection().toString() || "").trim();
  }
  if (!kata) kata = prompt("Ketik kata Arab yang ingin dimasukkan ke Draf Kamus:", "") || "";
  if (!kata.trim()) return;
  const arti = prompt("Masukkan arti / makna untuk \"" + kata + "\":", "") || "";
  const akar = prompt("Akar kata / shighat (opsional):", "") || "";
  const entri = {
    kataArab: kata.trim(),
    kataGundul: window.MZEditorTools ? window.MZEditorTools.hapusHarakat(kata.trim()) : kata.trim(),
    arti: arti.trim(),
    akarKata: akar.trim(),
    sumberKitab: window.judulKitabAktif || (document.getElementById("ocrJudulKitab")?.value || "Umum")
  };
  window.MZEditorTools.simpanEntriKamus(entri, st);
}

window.mzHarakatStateByPage = {};

function toggleHarakatReaderKitab() {
  const kanvas = document.getElementById("isiHalamanArab");
  if (!kanvas || !window.MZEditorTools) return;
  const pageKey = String(window.idKitabAktif || "KTB") + "|" + String(window.nomorHalamanAktif || window.indexHalamanAktif || 0);
  const state = window.mzHarakatStateByPage[pageKey];
  if (!state || !state.hidden) {
    const snapshots = [];
    const walker = document.createTreeWalker(kanvas, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/.test(node.nodeValue)) {
        snapshots.push({ node: node, original: node.nodeValue });
        node.nodeValue = window.MZEditorTools.hapusHarakat(node.nodeValue);
      }
    }
    window.mzHarakatStateByPage[pageKey] = { hidden: true, snapshots: snapshots };
  } else {
    state.snapshots.forEach(function(entry) {
      if (entry.node && entry.node.parentNode) {
        entry.node.nodeValue = entry.original;
      }
    });
    window.mzHarakatStateByPage[pageKey] = { hidden: false, snapshots: [] };
  }
}

function pinHalamanKitabOffline() {
  const idKitab = window.idKitabAktif || "KTB001";
  const daftar = Array.isArray(window.daftarHalamanAktif) ? window.daftarHalamanAktif : [];
  const nomor = daftar[window.indexHalamanAktif || 0] || 1;
  const kanvas = document.getElementById("isiHalamanArab");
  if (!kanvas || !window.MZOfflineDB) {
    alert("Buka salah satu halaman kitab terlebih dahulu.");
    return;
  }
  window.MZOfflineDB.simpanHalaman(idKitab, nomor, kanvas.innerHTML)
    .then(function() { alert("Halaman " + nomor + " disimpan offline (IndexedDB)."); })
    .catch(function(e) { alert("Gagal simpan offline: " + (e.message || e)); });
}

function simpanBookmarkCatatanKitab() {
  const idKitab = window.idKitabAktif || "KTB001";
  const daftar = Array.isArray(window.daftarHalamanAktif) ? window.daftarHalamanAktif : [];
  const nomor = daftar[window.indexHalamanAktif || 0] || 1;
  const catatan = prompt("Tulis catatan pinggir (ta'liq / hasyiyah) untuk halaman " + nomor + ":", "");
  if (catatan === null) return;
  window.MZEditorTools.ambilCatatanSantri(idKitab)
    .then(function(res) {
      const data = (res && res.data) || { bookmark: nomor, catatan: [] };
      data.bookmark = nomor;
      data.catatan = Array.isArray(data.catatan) ? data.catatan : [];
      if (catatan.trim()) {
        data.catatan.unshift({
          halaman: nomor,
          teks: catatan.trim(),
          waktu: new Date().toISOString()
        });
      }
      return window.MZEditorTools.simpanCatatanSantri(idKitab, data);
    })
    .then(function() { alert("Bookmark & catatan pinggir halaman " + nomor + " tersimpan di Google Drive."); })
    .catch(function(e) { alert("Gagal menyimpan catatan: " + (e.message || e)); });
}

window.jalankanOcrFotoKitabMaktabah = jalankanOcrFotoKitabMaktabah;
window.tanganiUploadPdfKitabMaktabah = tanganiUploadPdfKitabMaktabah;
window.geserHalamanPdfMaktabah = geserHalamanPdfMaktabah;
window.bacaPdfHalamanAktifMaktabah = bacaPdfHalamanAktifMaktabah;
window.bacaPdfRentangMaktabah = bacaPdfRentangMaktabah;
window.koreksiTeksOcrDenganAiMaktabah = koreksiTeksOcrDenganAiMaktabah;
window.kirimOcrKeEditorKitab = kirimOcrKeEditorKitab;
window.simpanOcrKitabKeDrive = simpanOcrKitabKeDrive;
window.toggleHarakatTeksOcrKitab = toggleHarakatTeksOcrKitab;
window.indeksOcrKitabKeIbarat = indeksOcrKitabKeIbarat;
window.simpanKataTerpilihKeKamus = simpanKataTerpilihKeKamus;
window.toggleHarakatReaderKitab = toggleHarakatReaderKitab;
window.pinHalamanKitabOffline = pinHalamanKitabOffline;
window.simpanBookmarkCatatanKitab = simpanBookmarkCatatanKitab;

(function observeReaderToolbar() {
  if (window.__mzReaderToolbarObserver) return;
  let __mzReaderObsTimer = null;
  window.__mzReaderToolbarObserver = new MutationObserver(function() {
    if (__mzReaderObsTimer) return;
    __mzReaderObsTimer = setTimeout(function() {
      __mzReaderObsTimer = null;
      const isi = document.getElementById("isiHalamanArab");
      if (!window.modeEditorKitabAktif) {
        mzSyncTopEditorBtns();
      }
      if (!isi || document.getElementById("mzReaderSantriBar")) return;
      const bar = document.createElement("div");
      bar.id = "mzReaderSantriBar";
      bar.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 12px;padding:8px;border-radius:10px;border:1px solid rgba(228,199,134,.4);background:rgba(10,45,34,.85);";
      bar.innerHTML =
        '<button type="button" class="start-button" style="padding:6px 10px;font-size:12px;" onclick="toggleHarakatReaderKitab()">◌ Toggle Harakat</button>' +
        '<button type="button" class="start-button" style="padding:6px 10px;font-size:12px;" onclick="simpanKataTerpilihKeKamus(null,null)">📖 + Draf Kamus</button>' +
        '<button type="button" class="start-button" style="padding:6px 10px;font-size:12px;" onclick="simpanBookmarkCatatanKitab()">🔖 Bookmark & Ta\'liq</button>' +
        '<button type="button" class="start-button" style="padding:6px 10px;font-size:12px;" onclick="pinHalamanKitabOffline()">📌 Pin Offline</button>' +
        '<button type="button" class="start-button" style="padding:6px 10px;font-size:12px;" onclick="MZEditorTools && MZEditorTools.eksporCetakPDF(window.judulKitabAktif||\'Halaman Kitab\', document.getElementById(\'isiHalamanArab\').innerHTML)">📄 PDF</button>';
      isi.parentNode.insertBefore(bar, isi);
    }, 180);
  });
  window.__mzReaderToolbarObserver.observe(document.body, { childList: true, subtree: true });
})();

function mzBuildReaderHtmlFromText(teks, bahasa) {
  const isArab = bahasa === "Arab" || /[\u0600-\u06FF]/.test(String(teks || ""));
  const dir = isArab ? "rtl" : "ltr";
  const align = isArab ? "justify" : "left";
  return String(teks || "")
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}|\n/)
    .map(function(p) { return p.trim(); })
    .filter(Boolean)
    .map(function(p) {
      return '<p class="mz-paragraf-kitab" dir="' + dir + '" style="direction:' + dir + ';text-align:' + align + ';line-height:2.1;margin-bottom:12px;">' +
        escapeHTML(p) + '</p>';
    }).join("") || mzDefaultBlankPageHtml(1);
}

function mzNormalizeJsonDocsForMaktabah(parsed, fallbackTitle) {
  let list = [];
  if (Array.isArray(parsed)) {
    // Cek apakah array berupa daftar halaman kitab tunggal [{nomor, teks}, ...] atau daftar banyak kitab
    const looksLikePages = parsed.length > 0 && parsed.every(function(it) {
      return it && typeof it === "object" && (it.nomor != null || it.halaman != null) && (it.teks != null || it.text != null) && !it.judul && !it.JUDUL && !it.judul_kitab;
    });
    list = looksLikePages ? [{ judul: fallbackTitle, halaman: parsed }] : parsed;
  } else if (parsed && Array.isArray(parsed.dokumen)) {
    list = parsed.dokumen;
  } else if (parsed && Array.isArray(parsed.data)) {
    list = parsed.data;
  } else if (parsed && typeof parsed === "object") {
    list = [parsed];
  }

  return list.map(function(item, idx) {
    const judul = String(item.judul || item.JUDUL || item.judul_kitab || item.JUDUL_KITAB || item.kitab || item.KITAB || (fallbackTitle + (list.length > 1 ? " #" + (idx + 1) : ""))).trim();
    const pengarang = String(item.pengarang || item.PENGARANG || item.penulis || "-").trim();
    const kategori = String(item.kategori || item.KATEGORI || "").trim();
    const penerbit = String(item.penerbit || item.PENERBIT || "").trim();
    const tahun = String(item.tahun || item.TAHUN_TERBIT || item.tahun_terbit || "").trim();
    const bahasa = String(item.bahasa || item.BAHASA || "").trim();
    const jilid = Number(item.jilid || item.JUMLAH_JILID || 1) || 1;

    const pagesArr = [];
    const contents = {};
    if (Array.isArray(item.halaman) && item.halaman.length) {
      item.halaman.forEach(function(pg, pIdx) {
        const num = Number((pg && (pg.nomor || pg.halaman)) || (pIdx + 1)) || (pIdx + 1);
        const rawT = typeof pg === "string" ? pg : String((pg && (pg.teks || pg.text || pg.isi || pg.ibarat)) || "");
        pagesArr.push(num);
        contents[String(num)] = mzBuildReaderHtmlFromText(rawT, bahasa);
      });
    } else {
      const fullText = String(item.teksLengkap || item.text || item.TEKS || item.isi || item.ISI || item.ibarat || item.IBARAT || "").trim();
      const chunks = fullText.split(/\f|\n\s*---+\s*Halaman\s+\d+\s*---+\s*\n/i).map(function(c) { return c.trim(); }).filter(Boolean);
      const listHal = chunks.length ? chunks : (fullText ? [fullText] : [""]);
      listHal.forEach(function(c, pIdx) {
        const num = pIdx + 1;
        pagesArr.push(num);
        contents[String(num)] = mzBuildReaderHtmlFromText(c, bahasa);
      });
    }
    const uniqPages = Array.from(new Set(pagesArr)).sort(function(a, b) { return a - b; });
    return {
      judul: judul,
      pengarang: pengarang,
      kategori: kategori,
      penerbit: penerbit,
      tahun: tahun,
      bahasa: bahasa || (/[\u0600-\u06FF]/.test(Object.values(contents).join(" ")) ? "Arab" : "Indonesia"),
      jilid: jilid,
      localPages: { pages: uniqPages.length ? uniqPages : [1], contents: contents }
    };
  });
}

async function mzParseJsonKitabFile(inputEl) {
  const file = inputEl && inputEl.files && inputEl.files[0];
  if (!file) return;
  const st = document.getElementById("mzNewBookJsonStatus");
  const setSt = function(m) { if (st) st.textContent = m; };
  try {
    const raw = String(await file.text() || "").replace(/^\uFEFF/, "").trim();
    if (!raw) throw new Error("File JSON kosong.");
    if (/^<!doctype\s+html|^<html/i.test(raw) || raw.charAt(0) === "<") {
      throw new Error("File ini berisi halaman HTML, bukan JSON asli. Unduh file Raw JSON atau konversi dari .html.");
    }
    const parsed = JSON.parse(raw);
    const fallbackTitle = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
    const docs = mzNormalizeJsonDocsForMaktabah(parsed, fallbackTitle);
    if (!docs.length) throw new Error("Tidak ada data kitab/halaman di dalam JSON.");
    window.__mzPendingJsonBooks = docs;

    const first = docs[0];
    const inpJ = document.getElementById("mzNewBookJudul");
    const inpP = document.getElementById("mzNewBookPengarang");
    const inpPub = document.getElementById("mzNewBookPenerbit");
    const inpTh = document.getElementById("mzNewBookTahun");
    const inpJil = document.getElementById("mzNewBookJilid");
    if (inpJ && !inpJ.value.trim()) inpJ.value = first.judul;
    if (inpP && !inpP.value.trim() && first.pengarang && first.pengarang !== "-") inpP.value = first.pengarang;
    if (inpPub && !inpPub.value.trim() && first.penerbit) inpPub.value = first.penerbit;
    if (inpTh && !inpTh.value.trim() && first.tahun) inpTh.value = first.tahun;
    if (inpJil && first.jilid) inpJil.value = String(first.jilid);

    const totalHal = docs.reduce(function(acc, d) { return acc + (d.localPages.pages.length || 0); }, 0);
    setSt("✅ JSON terbaca: " + docs.length + " kitab · " + totalHal + " halaman. Klik Simpan Kitab.");
  } catch (err) {
    window.__mzPendingJsonBooks = null;
    setSt("❌ " + (err.message || err));
  } finally {
    if (inputEl) inputEl.value = "";
  }
}
window.mzParseJsonKitabFile = mzParseJsonKitabFile;
