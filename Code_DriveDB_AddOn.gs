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

const MZ_DB_ROOT_FOLDER_NAME = "Maktabah_Zuhry_DB";
const MZ_DB_ROOT_FOLDER_PROP = "MZ_DB_ROOT_FOLDER_ID";

// Daftar aksi POST yang diizinkan dari GitHub Pages / PWA melalui api-bridge.js
const MZ_ALLOWED_ACTIONS = {
  // === Fungsi Baru: Database Google Drive (JSON & TXT) ===
  simpanTeksKeDrive: true,
  simpanJsonKeDrive: true,
  ambilDaftarFileDrive: true,
  bacaFileDrive: true,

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
  var folder = iter.hasNext() ? iter.next() : DriveApp.createFolder(MZ_DB_ROOT_FOLDER_NAME);
  props.setProperty(MZ_DB_ROOT_FOLDER_PROP, folder.getId());
  return folder;
}

/**
 * Mendapatkan atau membuat subfolder berdasarkan kategori (mis. Kitab_OCR, Arsip_Musyawarah, Penelitian_Kajian)
 */
function mzGetOrCreateSubFolder_(kategori) {
  var root = mzGetOrCreateRootFolder_();
  var namaSub = String(kategori || "Umum").trim().replace(/[^\w\- ]+/g, "_").replace(/\s+/g, "_") || "Umum";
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
