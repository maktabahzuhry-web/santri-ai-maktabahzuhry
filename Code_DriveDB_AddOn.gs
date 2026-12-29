/**
 * ============================================================================
 * SANTRI AI — MAKTABAH ZUHRY
 * Code_DriveDB_AddOn.gs — Gateway POST & Database Google Drive (Maktabah_Zuhry_DB)
 * ============================================================================
 * Tempel file ini sebagai file .gs baru di project Google Apps Script Anda
 * (mengikuti pola dal_pwa_gateway.gs & db_manager.gs dari DAL).
 *
 * Cara deploy:
 *   Deploy -> New deployment -> Web app -> Execute as: Me -> Who has access: Anyone
 */

const MZ_DB_ROOT_FOLDER_NAME = "Santri AI_Maktabah Zuhry";
const MZ_DB_ROOT_FOLDER_PROP = "MZ_DB_ROOT_FOLDER_ID";

// Daftar aksi POST yang diizinkan dari GitHub Pages / PWA melalui api-bridge.js
const MZ_ALLOWED_ACTIONS = {
  // === Fungsi Baru: Database Google Drive (JSON & TXT) ===
  simpanTeksKeDrive: true,
  simpanJsonKeDrive: true,
  ambilDaftarFileDrive: true,
  bacaFileDrive: true,
  // === Fitur Baru Tahap 2: Indeks RAG, Catatan Santri & Kamus ===
  indeksOcrKeKoleksiKitab: true,
  simpanCatatanSantriKeDrive: true,
  ambilCatatanSantriDariDrive: true,
  simpanEntriKamusKeDrive: true,
  ambilDaftarKamusDariDrive: true,
  verifikasiEntriKamusDrive: true,


  // === Fungsi Santri AI yang Sudah Ada ===
  getKoleksiKitab: true,
  getDaftarHalamanKitab: true,
  getPaketHalamanKitab: true,
  simpanDokumenEditingKitab: true,
  getTeksKitab: true,
  cariIbaratSemuaDokumen: true,
  importDocxKitab: true,
  importUploadDocxKitab: true,
  cariTeksRAG: true,
  tanyaKitabRAG: true,
  tanyaKitabOtomatisRAG: true,
  ambilRangkaianIbaratRAG: true,
  buatKataKunciArabRAG: true,
  analisisBahasaArab: true,
  tasykilBahasaArab: true,
  jalankanSatuSesiBahtsul: true,
  cariArsipMusyawarah: true,
  ambilArsipMusyawarah: true,
  mulaiPenelitianIlmiah: true,
  diskusiLanjutanIlmiah: true,
  getDaftarArtikel: true,
  simpanBackgroundKeDrive: true,
  prosesKomparasiPendapatAI: true,
  prosesTelusurReferensiAI: true,
  prosesSusunKajianPustakaAI: true
};

/**
 * Router POST utama untuk api-bridge.js (CORS-safe dengan text/plain JSON)
 */
function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    var payload = JSON.parse(raw);
    var action = String(payload.action || "").trim();
    var args = Array.isArray(payload.args) ? payload.args : [];

    // Autentikasi opsional: aktifkan dengan menyetel Script Property MZ_API_TOKEN
    var requiredToken = PropertiesService.getScriptProperties().getProperty("MZ_API_TOKEN");
    if (requiredToken && String(payload.token || "").trim() !== String(requiredToken).trim()) {
      return mzJsonOut_({ ok: false, error: "Akses ditolak: token tidak valid." });
    }

    if (!action || !MZ_ALLOWED_ACTIONS[action]) {
      return mzJsonOut_({ ok: false, error: "Aksi tidak diizinkan: " + action });
    }

    var fn = globalThis[action];
    if (typeof fn !== "function") {
      return mzJsonOut_({ ok: false, error: "Fungsi backend tidak ditemukan: " + action });
    }

    var result = fn.apply(null, args);
    return mzJsonOut_({ ok: true, result: result });
  } catch (err) {
    return mzJsonOut_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function mzJsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function mzWithLock_(fn) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    return fn();
  } finally {
    lock.releaseLock();
  }
}

/**
 * Mendapatkan atau membuat folder induk Google Drive: Maktabah_Zuhry_DB
 */
function mzGetOrCreateRootFolder_() {
  var props = PropertiesService.getScriptProperties();
  var cachedId = props.getProperty(MZ_DB_ROOT_FOLDER_PROP);
  if (cachedId) {
    try {
      var f = DriveApp.getFolderById(cachedId);
      if (!f.isTrashed()) return f;
    } catch (e) {
      // Lanjut buat/cari ulang
    }
  }
  var iter = DriveApp.getFoldersByName(MZ_DB_ROOT_FOLDER_NAME);
  if (!iter.hasNext()) {
    iter = DriveApp.getFoldersByName("Maktabah_Zuhry_DB");
  }
  var folder = iter.hasNext() ? iter.next() : DriveApp.createFolder(MZ_DB_ROOT_FOLDER_NAME);
  props.setProperty(MZ_DB_ROOT_FOLDER_PROP, folder.getId());
  return folder;
}

/**
 * Mendapatkan atau membuat subfolder berdasarkan kategori (mis. Kitab_OCR, Arsip_Musyawarah, Penelitian_Kajian)
 */
function mzNormalizeSubFolder_(kategori) {
  var k = String(kategori || "").trim().toLowerCase();
  if (k.indexOf("bahtsul") !== -1 || k.indexOf("musyawarah") !== -1) return "Bahtsul Masail";
  if (k.indexOf("ibarat") !== -1 || k.indexOf("ibarah") !== -1 || k.indexOf("ocr") !== -1) return "Pencarian Ibarat";
  if (k.indexOf("penelitian") !== -1 || k.indexOf("artikel") !== -1 || k.indexOf("jurnal") !== -1 || k.indexOf("kajian") !== -1) return "Penelitian";
  if (k.indexOf("maktabah") !== -1 || k.indexOf("kitab") !== -1 || k.indexOf("database_json") !== -1) return "Maktabah";
  if (k.indexOf("arsip") !== -1 || k.indexOf("kamus") !== -1 || k.indexOf("catatan") !== -1) return "Arsip";
  return "Arsip";
}

function mzGetOrCreateSubFolder_(kategori) {
  var root = mzGetOrCreateRootFolder_();
  var namaSub = mzNormalizeSubFolder_(kategori);
  var iter = root.getFoldersByName(namaSub);
  return iter.hasNext() ? iter.next() : root.createFolder(namaSub);
}

function mzSanitizeFileName_(judul, ext) {
  var clean = String(judul || "Dokumen").trim().replace(/[\\/:*?"<>|]+/g, "_").slice(0, 80) || "Dokumen";
  var stamp = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyyMMdd_HHmmss");
  return clean + "_" + stamp + "." + ext;
}

/**
 * Simpan teks hasil OCR kitab / arsip / kajian sebagai file .txt di Maktabah_Zuhry_DB/<kategori>
 */
function simpanTeksKeDrive(kategori, judul, isiTeks) {
  var teks = String(isiTeks || "").trim();
  if (!teks) throw new Error("Isi teks masih kosong.");
  var folder = mzGetOrCreateSubFolder_(kategori);
  var namaFile = mzSanitizeFileName_(judul, "txt");
  var file = folder.createFile(namaFile, teks, MimeType.PLAIN_TEXT);
  return {
    ok: true,
    fileId: file.getId(),
    namaFile: file.getName(),
    folder: MZ_DB_ROOT_FOLDER_NAME + "/" + folder.getName(),
    url: file.getUrl(),
    dibuatPada: new Date().toISOString()
  };
}

/**
 * Simpan data terstruktur sebagai file .json di Maktabah_Zuhry_DB/<kategori>
 */
function simpanJsonKeDrive(kategori, judul, dataJson) {
  var str = (typeof dataJson === "string") ? dataJson : JSON.stringify(dataJson, null, 2);
  if (!str) throw new Error("Data JSON kosong.");
  var folder = mzGetOrCreateSubFolder_(kategori);
  var namaFile = mzSanitizeFileName_(judul, "json");
  var file = folder.createFile(namaFile, str, MimeType.PLAIN_TEXT);
  return {
    ok: true,
    fileId: file.getId(),
    namaFile: file.getName(),
    folder: MZ_DB_ROOT_FOLDER_NAME + "/" + folder.getName(),
    url: file.getUrl(),
    dibuatPada: new Date().toISOString()
  };
}

/**
 * Daftar file tersimpan di Maktabah_Zuhry_DB/<kategori> (terbaru di atas)
 */
function ambilDaftarFileDrive(kategori) {
  var folder = kategori ? mzGetOrCreateSubFolder_(kategori) : mzGetOrCreateRootFolder_();
  var iter = folder.getFiles();
  var list = [];
  while (iter.hasNext()) {
    var f = iter.next();
    list.push({
      fileId: f.getId(),
      namaFile: f.getName(),
      ukuran: f.getSize(),
      url: f.getUrl(),
      diperbarui: f.getLastUpdated().toISOString()
    });
  }
  list.sort(function (a, b) { return b.diperbarui.localeCompare(a.diperbarui); });
  return {
    ok: true,
    folder: folder.getName(),
    files: list.slice(0, 50)
  };
}

/**
 * Baca isi teks/JSON file dari Google Drive berdasarkan fileId
 */
function bacaFileDrive(fileId) {
  if (!fileId) throw new Error("fileId wajib diisi.");
  var f = DriveApp.getFileById(String(fileId));
  return {
    ok: true,
    fileId: f.getId(),
    namaFile: f.getName(),
    isi: f.getBlob().getDataAsString("UTF-8"),
    url: f.getUrl()
  };
}


/**
 * ============================================================================
 * FITUR TAHAP 2:
 * 1. Auto-Indeks hasil OCR kitab ke Sheet KOLEKSI KITAB & HALAMAN KITAB (RAG)
 * 2. Bookmark & Catatan Pinggir (Ta'liq / Hasyiyah) di Maktabah_Zuhry_DB/Catatan_Santri
 * 3. Draf Penyusunan Kamus (Mu'jam) di Maktabah_Zuhry_DB/Kamus_Santri
 * ============================================================================
 */
const MZ_SPREADSHEET_ID_FALLBACK = "1c2pR75Jeyh9_N5GfVA1iCJMrpLuvNmEpUM1ouumMJD4";

function mzGetMainSpreadsheet_() {
  var dbId = (typeof DATABASE_ID !== "undefined" && DATABASE_ID)
    ? DATABASE_ID
    : MZ_SPREADSHEET_ID_FALLBACK;
  return SpreadsheetApp.openById(dbId);
}

/**
 * Mengindeks teks hasil OCR kitab yang sudah direview ke sheet HALAMAN KITAB
 * dan mendaftarkan judul kitab di KOLEKSI KITAB jika belum ada.
 * Setelah terindeks, teks otomatis dapat dicari lewat Pencarian Ibarat (ibarah.js).
 */
function indeksOcrKeKoleksiKitab(judulKitab, nomorHalaman, isiTeks, kategori) {
  var judul = String(judulKitab || "").trim();
  var teks = String(isiTeks || "").trim();
  var hal = Math.max(1, parseInt(nomorHalaman, 10) || 1);
  if (!judul || !teks) throw new Error("Judul kitab dan isi teks wajib diisi.");

  var ss = mzGetMainSpreadsheet_();
  var shKoleksi = ss.getSheetByName("KOLEKSI KITAB") || ss.getSheetByName("DAFTAR KITAB");
  var shHalaman = ss.getSheetByName("HALAMAN KITAB");
  if (!shKoleksi || !shHalaman) {
    throw new Error("Sheet KOLEKSI KITAB atau HALAMAN KITAB tidak ditemukan.");
  }

  // Cari/daftarkan kitab dan masukkan blok halaman secara atomik di dalam lock
  var idKitab = "";
  var jumlahBlok = 0;
  mzWithLock_(function() {
    var kRows = shKoleksi.getDataRange().getValues();
    for (var i = 1; i < kRows.length; i++) {
      if (String(kRows[i][1] || "").trim().toLowerCase() === judul.toLowerCase()) {
        idKitab = String(kRows[i][0] || "").trim();
        break;
      }
    }
    if (!idKitab) {
      var uniq = Utilities.getUuid().slice(0, 6).toUpperCase();
      idKitab = "KTB_OCR_" + Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyyMMddHHmmss") + "_" + uniq;
      shKoleksi.appendRow([
        idKitab,
        judul,
        "Input OCR",
        "Turats",
        kategori || "Umum",
        "Santri AI OCR",
        "-",
        new Date().getFullYear(),
        /[\u0600-\u06FF]/.test(teks) ? "Arab" : "Indonesia",
        1,
        hal
      ]);
    }

    var barisList = teks.split(/\n+/).map(function(b) { return b.trim(); }).filter(Boolean);
    var nowStr = Utilities.formatDate(new Date(), "Asia/Jakarta", "yyyyMMddHHmmss");
    var rowsToInsert = barisList.map(function(baris, idx) {
      var idBlok = idKitab + "_H" + hal + "_B" + (idx + 1) + "_" + nowStr;
      return [idKitab, hal, idx + 1, "SYARAH", baris, "#000000", "{}", idBlok];
    });
    jumlahBlok = rowsToInsert.length;
    if (jumlahBlok > 0) {
      var startRow = shHalaman.getLastRow() + 1;
      shHalaman.getRange(startRow, 1, jumlahBlok, rowsToInsert[0].length).setValues(rowsToInsert);
    }
  });

  // Simpan juga salinan cadangan JSON ke Drive
  simpanJsonKeDrive("Kitab_OCR", judul + "_Hal_" + hal + "_INDEXED", {
    idKitab: idKitab,
    judulKitab: judul,
    halaman: hal,
    jumlahBlok: jumlahBlok,
    isiTeks: teks,
    diindeksPada: new Date().toISOString()
  });

  return {
    ok: true,
    idKitab: idKitab,
    judulKitab: judul,
    halaman: hal,
    jumlahBlok: jumlahBlok,
    pesan: "Berhasil diindeks ke HALAMAN KITAB (" + jumlahBlok + " blok) & siap dicari di Pencarian Ibarat."
  };
}

/**
 * Simpan bookmark & catatan pinggir (ta'liq / hasyiyah) per kitab ke Google Drive
 */
function simpanCatatanSantriKeDrive(idKitab, dataCatatan) {
  return mzWithLock_(function() {
    var key = String(idKitab || "UMUM").trim().replace(/[^\w\-]+/g, "_");
    var folder = mzGetOrCreateSubFolder_("Catatan_Santri");
    var namaFile = "catatan_" + key + ".json";
    var str = (typeof dataCatatan === "string") ? dataCatatan : JSON.stringify(dataCatatan, null, 2);
    var iter = folder.getFilesByName(namaFile);
    var file;
    if (iter.hasNext()) {
      file = iter.next();
      file.setContent(str);
    } else {
      file = folder.createFile(namaFile, str, MimeType.PLAIN_TEXT);
    }
    return { ok: true, fileId: file.getId(), namaFile: file.getName(), url: file.getUrl() };
  });
}

function ambilCatatanSantriDariDrive(idKitab) {
  var key = String(idKitab || "UMUM").trim().replace(/[^\w\-]+/g, "_");
  var folder = mzGetOrCreateSubFolder_("Catatan_Santri");
  var iter = folder.getFilesByName("catatan_" + key + ".json");
  if (!iter.hasNext()) return { ok: true, data: { bookmark: null, catatan: [] } };
  var file = iter.next();
  var parsed = {};
  try { parsed = JSON.parse(file.getBlob().getDataAsString("UTF-8")); } catch (e) {}
  return { ok: true, fileId: file.getId(), data: parsed };
}

/**
 * Simpan entri kata baru ke draf kamus digital (Maktabah_Zuhry_DB/Kamus_Santri/kamus_santri.json)
 */
function simpanEntriKamusKeDrive(entriObj) {
  return mzWithLock_(function() {
    var entri = (typeof entriObj === "string") ? JSON.parse(entriObj) : (entriObj || {});
    if (!entri.kataArab && !entri.kata) throw new Error("Kata Arab wajib diisi.");
    var folder = mzGetOrCreateSubFolder_("Kamus_Santri");
    var namaFile = "kamus_santri.json";
    var iter = folder.getFilesByName(namaFile);
    var daftar = [];
    var file = null;
    if (iter.hasNext()) {
      file = iter.next();
      try { daftar = JSON.parse(file.getBlob().getDataAsString("UTF-8")) || []; } catch (e) { daftar = []; }
    }
    entri.id = entri.id || ("KMS_" + new Date().getTime());
    entri.dibuatPada = entri.dibuatPada || new Date().toISOString();
    entri.status = entri.status || "Draf";
    daftar.unshift(entri);
    var out = JSON.stringify(daftar, null, 2);
    if (file) {
      file.setContent(out);
    } else {
      file = folder.createFile(namaFile, out, MimeType.PLAIN_TEXT);
    }
    return { ok: true, fileId: file.getId(), totalEntri: daftar.length, entri: entri };
  });
}

function ambilDaftarKamusDariDrive() {
  var folder = mzGetOrCreateSubFolder_("Kamus_Santri");
  var iter = folder.getFilesByName("kamus_santri.json");
  if (!iter.hasNext()) return { ok: true, total: 0, entri: [] };
  var file = iter.next();
  var daftar = [];
  try { daftar = JSON.parse(file.getBlob().getDataAsString("UTF-8")) || []; } catch (e) {}
  return { ok: true, total: daftar.length, entri: daftar };
}

function verifikasiEntriKamusDrive(idEntri, verifiedBy) {
  return mzWithLock_(function() {
    var folder = mzGetOrCreateSubFolder_("Kamus_Santri");
    var iter = folder.getFilesByName("kamus_santri.json");
    if (!iter.hasNext()) throw new Error("kamus_santri.json belum tersedia.");
    var file = iter.next();
    var daftar = JSON.parse(file.getBlob().getDataAsString("UTF-8")) || [];
    var updated = false;
    daftar.forEach(function(item) {
      if (item.id === idEntri) {
        item.status = "Terverifikasi";
        item.verifiedBy = String(verifiedBy || "Ustadz").trim().slice(0, 80);
        item.diverifikasiPada = new Date().toISOString();
        updated = true;
      }
    });
    if (!updated) {
      return { ok: true, updated: false, idEntri: idEntri, pesan: "Entri kamus tidak ditemukan di Google Drive." };
    }
    file.setContent(JSON.stringify(daftar, null, 2));
    return { ok: true, updated: true, idEntri: idEntri };
  });
}
