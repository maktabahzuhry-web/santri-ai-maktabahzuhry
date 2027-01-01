

document.addEventListener("selectionchange", function() {
  try {
    const s = window.getSelection ? window.getSelection().toString().trim() : "";
    if (s) window.__mzLastReaderSelection = s;
  } catch (_) {}
});

function mzRailAnalisisCepat(jenis) {
  const drawer = document.getElementById("drawerAnalisisReader");
  if (!drawer) return;
  drawer.style.display = "block";

  // Pastikan id="hasilAnalisisKitab" kembali ke dalam drawer ruang baca
  let box = drawer.querySelector(".mz-drawer-hasil-box") || drawer.querySelector("#hasilAnalisisKitab");
  const lama = document.getElementById("hasilAnalisisKitab");
  if (lama && !drawer.contains(lama)) lama.removeAttribute("id");
  if (!box) {
    box = document.createElement("div");
    box.className = "mz-drawer-hasil-box";
    drawer.appendChild(box);
  }
  box.id = "hasilAnalisisKitab";

  const selNow = (window.getSelection ? window.getSelection().toString().trim() : "") || window.__mzLastReaderSelection || "";
  if (selNow) window.kataAnalisisAktif = selNow;

  if (!window.kataAnalisisAktif) {
    box.innerHTML = "<p style='color:var(--pk-accent);font-weight:700;margin-top:8px;'>Blok kalimat atau kata Arab di dalam kitab terlebih dahulu, lalu tekan tombol analisis.</p>";
    drawer.scrollIntoView({ behavior: "smooth", block: "nearest" });
    return;
  }

  const promptMap = {
    terjemah: "Terjemahkan teks Arab berikut ke bahasa Indonesia yang jelas, rapi, dan sesuai makna kitab turats:\n\n" + window.kataAnalisisAktif,
    nahwu: "Uraikan analisis Nahwu (i'rab) dan Shorof (shighat, wazan, bina', akar kata) untuk teks Arab berikut secara ringkas dan jelas:\n\n" + window.kataAnalisisAktif,
    kamus: "Jelaskan arti Mu'jam / Kamus (akar kata, makna bahasa & istilah fiqh/turats) untuk teks Arab berikut:\n\n" + window.kataAnalisisAktif,
    syarah: "Berikan Syarah / penjelasan maksud ibarah kitab berikut dalam bahasa Indonesia yang mudah dipahami:\n\n" + window.kataAnalisisAktif
  };
  box.innerHTML = "<p style='color:var(--pk-accent);font-weight:700;margin-top:8px;'>⏳ AI sedang menganalisis (" + escapeHTML(jenis) + ")...</p>";
  const cfg = window.MZ_CONFIG || {};
  const workerUrl = cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev";
  const mzToken = (function() { try { return ("").trim(); } catch (e) { return String("").trim(); } })();
  const promptText = promptMap[jenis] || promptMap.terjemah;
  const activeEng = (typeof window.mzGetActiveEngine === "function") ? window.mzGetActiveEngine() : "gemini";
  const directPrompt = "ATURAN: Jawab to the point, padat, tanpa basa-basi, tanpa simbol # atau *. Gunakan tabel jika membandingkan.\n\n" + promptText;
  const payloadObj = {
    action: "diskusiLanjutanIlmiah",
    args: [{
      pertanyaanAwal: "",
      jawabanAwal: "",
      referensi: [],
      riwayat: [],
      pertanyaanDiskusi: directPrompt,
      aiConfig: { style: "ringkas", modelUtama: activeEng }
    }]
  };
  if (mzToken) payloadObj.token = mzToken;
  fetch(workerUrl, {
    method: "POST",
    redirect: "follow",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payloadObj)
  })
  .then(async function(r) {
    const data = await r.json().catch(function() { return null; });
    if (!r.ok) {
      throw new Error((data && data.error) || ("HTTP " + r.status));
    }
    return data;
  })
  .then(function(data) {
    if (!data || data.ok === false) {
      throw new Error((data && data.error) || "Permintaan ke Worker gagal.");
    }
    const resObj = ("result" in data) ? data.result : data;
    if (resObj && typeof resObj === "object" && resObj.berhasil === false) {
      throw new Error(resObj.error || resObj.jawaban || "Server AI gagal memproses permintaan.");
    }
    const teksJwb = resObj && (typeof resObj === "string" ? resObj : (resObj.jawaban || resObj.hasil || resObj.response || resObj.text));
    if (teksJwb && !/^gagal (dari brankaz-mz|mendapatkan respons ai)/i.test(String(teksJwb).trim())) {
      box.innerHTML = "<div class='markdown-output' style='margin-top:8px;line-height:1.65;'>" + (typeof window.mzCleanRenderAiOutput === "function" ? window.mzCleanRenderAiOutput(teksJwb) : (typeof renderMarkdown === "function" ? renderMarkdown(teksJwb) : escapeHTML(teksJwb))) + "</div>";
    } else if (typeof window.jalankanAnalisisKataKitab === "function") {
      window.jalankanAnalisisKataKitab(jenis);
    } else {
      box.innerHTML = "<p style='color:var(--pk-accent);margin-top:8px;'>Tidak ada jawaban dari server AI.</p>";
    }
  })
  .catch(function() {
    if (typeof window.jalankanAnalisisKataKitab === "function") {
      window.jalankanAnalisisKataKitab(jenis);
    } else {
      box.innerHTML = "<p style='color:#c0392b;margin-top:8px;'>Gagal terhubung ke layanan AI.</p>";
    }
  });
  drawer.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
window.mzRailAnalisisCepat = mzRailAnalisisCepat;

function mzRailBukaKamus() {
  const topBtn = Array.from(document.querySelectorAll("#mzReaderSantriBar button, .mz-reader-topbar button"))
    .find(function(b) { return /Cari di Kamus/i.test(b.textContent || ""); });
  if (topBtn) { topBtn.click(); return; }
  if (typeof window.bukaDrawerKamus === "function") { window.bukaDrawerKamus(); return; }
  if (typeof mzShowToast === "function") mzShowToast("Blok kata Arab lalu buka Cari di Kamus.");
}
window.mzRailBukaKamus = mzRailBukaKamus;



const MZ_NUSKHAH_KEY = "mzai_nuskhah_notes_v1";
const MZ_NUSKHAH_AUTHOR_KEY = "mzai_nuskhah_author_v1";

function mzGetCurrentNuskhahPageKey() {
  const kid = String(window.idKitabHalamanAktif || (kitabTerpilih && kitabTerpilih.ID_KITAB) || "kitab");
  const idx = (typeof window.indexHalamanAktif === "number" ? window.indexHalamanAktif : 0) + 1;
  return kid + "::hal_" + idx;
}

function mzUpdateNuskhahBadge() {
  const el = document.getElementById("mzNaskahCount");
  if (!el) return;
  const all = mzLoadJson(MZ_NUSKHAH_KEY, {});
  const list = all[mzGetCurrentNuskhahPageKey()] || [];
  el.textContent = String(list.length);
}
window.mzUpdateNuskhahBadge = mzUpdateNuskhahBadge;

function mzTambahCatatanNaskah() {
  let selText = "";
  try { selText = String(window.getSelection ? window.getSelection() : "").trim(); } catch (_) {}
  const lastAuthor = (localStorage.getItem(MZ_NUSKHAH_AUTHOR_KEY) || "").trim();
  const pageKey = mzGetCurrentNuskhahPageKey();

  mzShowModal({
    title: "Catatan Perbedaan Naskah / Komentar",
    bodyHtml: `
      <div style="display:flex;flex-direction:column;gap:8px;">
        <input type="text" id="mzNaskahAuthor" class="mz-exp-modal-input" placeholder="Nama Anda / Kontributor..." value="${escapeHTML(lastAuthor)}">
        <select id="mzNaskahType" class="mz-exp-modal-input">
          <option value="Perbedaan Naskah (وفي نسخة)">Perbedaan Naskah (وفي نسخة)</option>
          <option value="Komentar / Syarah">Komentar / Syarah</option>
          <option value="Ralat / Koreksi Teks">Ralat / Koreksi Teks</option>
          <option value="Catatan Kaki">Catatan Kaki</option>
        </select>
        <input type="text" id="mzNaskahCetakan" class="mz-exp-modal-input" placeholder="Cetakan / Penerbit (mis. Darul Fikr, DKI Beirut)...">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <input type="text" id="mzNaskahTahun" class="mz-exp-modal-input" placeholder="Tahun cetak...">
          <input type="text" id="mzNaskahHal" class="mz-exp-modal-input" placeholder="Juz / Halaman...">
        </div>
        <textarea id="mzNaskahQuote" dir="rtl" class="mz-exp-modal-input" rows="2" placeholder="Kutipan teks Arab yang berbeda (opsional)...">${escapeHTML(selText)}</textarea>
        <textarea id="mzNaskahBody" class="mz-exp-modal-input" rows="3" placeholder="Tulis versi naskah lain, komentar, atau referensi..."></textarea>
      </div>
    `,
    okText: "Simpan Catatan",
    onOk: function() {
      const author = (document.getElementById("mzNaskahAuthor")?.value || "").trim() || "Santri";
      const jenis = (document.getElementById("mzNaskahType")?.value || "Komentar / Syarah").trim();
      const quote = (document.getElementById("mzNaskahQuote")?.value || "").trim();
      const body = (document.getElementById("mzNaskahBody")?.value || "").trim();
      if (!body) { mzShowToast("Isi catatan tidak boleh kosong."); return; }
      try { localStorage.setItem(MZ_NUSKHAH_AUTHOR_KEY, author); } catch (_) {}
      const all = mzLoadJson(MZ_NUSKHAH_KEY, {});
      if (!Array.isArray(all[pageKey])) all[pageKey] = [];
      const cetakan = (document.getElementById("mzNaskahCetakan")?.value || "").trim();
      const tahun = (document.getElementById("mzNaskahTahun")?.value || "").trim();
      const hal = (document.getElementById("mzNaskahHal")?.value || "").trim();
      all[pageKey].unshift({
        id: "N_" + Date.now(),
        author: author,
        jenis: jenis,
        cetakan: cetakan,
        tahun: tahun,
        hal: hal,
        quote: quote,
        body: body,
        waktu: new Date().toLocaleString("id-ID", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })
      });
      mzSaveJson(MZ_NUSKHAH_KEY, all);
      mzCloseModal();
      mzUpdateNuskhahBadge();
      mzShowToast("Catatan naskah berhasil disimpan.");
    }
  });
}
window.mzTambahCatatanNaskah = mzTambahCatatanNaskah;

function mzHapusCatatanNaskah(noteId) {
  const pageKey = mzGetCurrentNuskhahPageKey();
  const all = mzLoadJson(MZ_NUSKHAH_KEY, {});
  if (!Array.isArray(all[pageKey])) return;
  all[pageKey] = all[pageKey].filter(function(n) { return n.id !== noteId; });
  mzSaveJson(MZ_NUSKHAH_KEY, all);
  mzUpdateNuskhahBadge();
  mzBukaPanelCatatanNaskah();
}
window.mzHapusCatatanNaskah = mzHapusCatatanNaskah;

function mzEksporCatatanNaskah() {
  const all = mzLoadJson(MZ_NUSKHAH_KEY, {});
  const blob = new Blob([JSON.stringify(all, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "catatan-naskah-maktabah.json";
  a.click();
  setTimeout(function() { URL.revokeObjectURL(a.href); }, 1000);
  mzShowToast("File catatan diekspor (JSON).");
}
window.mzEksporCatatanNaskah = mzEksporCatatanNaskah;

function mzImporCatatanNaskah(inp) {
  if (!inp || !inp.files || !inp.files[0]) return;
  const reader = new FileReader();
  reader.onload = function() {
    try {
      const incoming = JSON.parse(String(reader.result || "{}"));
      const current = mzLoadJson(MZ_NUSKHAH_KEY, {});
      Object.keys(incoming).forEach(function(k) {
        if (!Array.isArray(incoming[k])) return;
        const curList = Array.isArray(current[k]) ? current[k] : [];
        const existingIds = new Set(curList.map(function(x) { return x.id; }));
        incoming[k].forEach(function(item) {
          if (item && item.id && !existingIds.has(item.id)) curList.push(item);
        });
        current[k] = curList;
      });
      mzSaveJson(MZ_NUSKHAH_KEY, current);
      mzUpdateNuskhahBadge();
      mzBukaPanelCatatanNaskah();
      mzShowToast("Catatan berhasil digabungkan!");
    } catch (_) {
      mzShowToast("Format file JSON tidak valid.");
    }
  };
  reader.readAsText(inp.files[0]);
}
window.mzImporCatatanNaskah = mzImporCatatanNaskah;

function mzBukaPanelCatatanNaskah() {
  const pageKey = mzGetCurrentNuskhahPageKey();
  const all = mzLoadJson(MZ_NUSKHAH_KEY, {});
  const list = all[pageKey] || [];
  const itemsHtml = list.length
    ? list.map(function(n) {
        return `
          <div class="mz-naskah-item">
            <div class="mz-naskah-meta">
              <span class="mz-naskah-pill">${escapeHTML(n.jenis || "Catatan")}</span>
              <strong>${escapeHTML(n.author || "Santri")}</strong>
              <small>${escapeHTML(n.waktu || "")}</small>
              <button type="button" class="mz-naskah-del" onclick="mzHapusCatatanNaskah('${escapeHTML(n.id)}')" title="Hapus">🗑</button>
            </div>
            ${(n.cetakan || n.tahun || n.hal) ? `<div class="mz-naskah-ref">📚 ${escapeHTML([n.cetakan, n.tahun ? "Th. " + n.tahun : "", n.hal ? "Hal. " + n.hal : ""].filter(Boolean).join(" · "))}</div>` : ""}
            ${n.quote ? `<div class="mz-naskah-quote" dir="rtl">${escapeHTML(n.quote)}</div>` : ""}
            <div class="mz-naskah-body">${escapeHTML(n.body || "")}</div>
          </div>
        `;
      }).join("")
    : `<div class="mz-naskah-empty">Belum ada catatan perbedaan naskah atau komentar di halaman ini. Klik <b>+ Naskah</b> untuk menambahkan.</div>`;

  mzShowModal({
    title: "Catatan Naskah & Komentar (" + list.length + ")",
    bodyHtml: `
      <div class="mz-naskah-toolbar">
        <button type="button" class="mz-exp-modal-btn is-cancel" onclick="mzEksporCatatanNaskah()">⬇ Ekspor JSON</button>
        <label class="mz-exp-modal-btn is-cancel" style="display:inline-flex;align-items:center;cursor:pointer;">
          ⬆ Impor JSON
          <input type="file" accept=".json,application/json" style="display:none" onchange="mzImporCatatanNaskah(this)">
        </label>
      </div>
      <div class="mz-naskah-list">${itemsHtml}</div>
    `,
    okText: "+ Tambah Catatan",
    cancelText: "Tutup",
    onOk: function() { mzTambahCatatanNaskah(); }
  });
}
window.mzBukaPanelCatatanNaskah = mzBukaPanelCatatanNaskah;

function mzSyncLandscapeRibbonDock() {
  const isLand = window.matchMedia && window.matchMedia("(min-width: 960px) and (orientation: landscape)").matches;
  const slot = document.getElementById("mzRailRibbonSlot");
  const nav = document.getElementById("navigasiHalaman");
  const box = document.getElementById("toolbarBerandaKitab");
  if (!box) return;
  if (isLand && slot) {
    if (box.parentNode !== slot) slot.appendChild(box);
  } else if (nav && box.parentNode !== nav) {
    nav.appendChild(box);
  }
}
window.mzSyncLandscapeRibbonDock = mzSyncLandscapeRibbonDock;

function mzDockAiHubToReaderRail() {
  const panel = document.getElementById("pkAiHubPanel");
  const reader = document.getElementById("ruangBacaKitabFullscreen");
  const slot = document.getElementById("mzRailAiHubSlot");
  const isLand = window.matchMedia && window.matchMedia("(min-width: 960px) and (orientation: landscape)").matches;
  if (!panel) return;
  const inReaderLand = Boolean(reader && slot && isLand && !panel.classList.contains("is-full"));
  document.body.classList.toggle("mz-aihub-rail-docked", inReaderLand);
  if (inReaderLand && !panel.hidden) {
    const rect = slot.getBoundingClientRect();
    panel.style.left = Math.round(rect.left) + "px";
    panel.style.top = "0px";
    panel.style.width = Math.round(rect.width) + "px";
    panel.style.height = "100dvh";
    panel.style.right = "auto";
    panel.style.bottom = "auto";
  } else if (!reader && document.body.classList.contains("mz-aihub-rail-docked")) {
    document.body.classList.remove("mz-aihub-rail-docked");
  }
}
window.mzDockAiHubToReaderRail = mzDockAiHubToReaderRail;
window.addEventListener("resize", function() {
  mzSyncLandscapeRibbonDock();
  mzDockAiHubToReaderRail();
});


function mzIsColorRed(colorStr) {
  const c = String(colorStr || "").toLowerCase().trim();
  if (!c) return false;
  if (c.includes("red") || c.includes("#a00000") || c.includes("#8b0000") || c.includes("#b91c1c") || c.includes("#dc2626") || c.includes("#ff0000")) return true;
  const m = c.match(/rgb\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  if (m) return Number(m[1]) >= 130 && Number(m[2]) <= 80 && Number(m[3]) <= 80;
  return false;
}


/* =========================================================
   HALAMAN OTOMATIS & TANPA BATAS UNTUK KITAB BARU (v57)
========================================================= */
function mzCustomPagesKey(idKitab) {
  return "mz_custom_pages_v1_" + String(idKitab || "default");
}
function mzGetLocalPages(idKitab) {
  try {
    const raw = localStorage.getItem(mzCustomPagesKey(idKitab));
    const parsed = raw ? JSON.parse(raw) : null;
    if (parsed && Array.isArray(parsed.pages)) {
      return { pages: parsed.pages.map(Number).filter(Boolean), contents: parsed.contents || {} };
    }
  } catch (e) {}
  return { pages: [], contents: {} };
}
function mzSaveLocalPages(idKitab, data) {
  try {
    localStorage.setItem(mzCustomPagesKey(idKitab), JSON.stringify({
      pages: (data.pages || []).map(Number).filter(Boolean).sort(function(a, b) { return a - b; }),
      contents: data.contents || {}
    }));
  } catch (e) {}
}
function mzDefaultBlankPageHtml(nomor) {
  return '<p class="mz-paragraf-kitab" dir="rtl" style="text-align:justify;margin-bottom:12px;">' +
    (Number(nomor) === 1 ? 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ' : '<br>') +
    '</p>';
}
function mzMergePageLists(serverList, localList) {
  const set = new Set();
  (serverList || []).forEach(function(n) { const v = Number(n); if (v > 0) set.add(v); });
  (localList || []).forEach(function(n) { const v = Number(n); if (v > 0) set.add(v); });
  return Array.from(set).sort(function(a, b) { return a - b; });
}
function tambahHalamanBaruKitab() {
  const idKitab = window.idKitabHalamanAktif || window.idKitabAktif;
  if (!idKitab) return;
  if (typeof simpanDokumenKitabSekarang === "function" && (window.dokumenKitabBelumTersimpan || window.modeEditorKitabAktif)) {
    simpanDokumenKitabSekarang(false);
  }
  const local = mzGetLocalPages(idKitab);
  const current = mzMergePageLists(window.daftarHalamanAktif || [], local.pages);
  const nextNum = current.length ? (Math.max.apply(null, current) + 1) : 1;
  current.push(nextNum);
  local.pages = current;
  if (!local.contents[String(nextNum)]) {
    local.contents[String(nextNum)] = mzDefaultBlankPageHtml(nextNum);
  }
  mzSaveLocalPages(idKitab, local);
  window.daftarHalamanAktif = current;
  window.indexHalamanAktif = current.indexOf(nextNum);
  window.cacheHalamanKitab = window.cacheHalamanKitab || Object.create(null);
  window.cacheHalamanKitab[String(idKitab) + "|" + String(nextNum)] = local.contents[String(nextNum)];
  renderHalamanKitab();
  // Simpan langsung ke cloud bila online & aktifkan mode Edit agar langsung bisa mengetik
  setTimeout(function() {
    if (typeof toggleEditorKitab === "function" && !window.modeEditorKitabAktif) {
      toggleEditorKitab();
    }
    if (typeof simpanDokumenKitabSekarang === "function") {
      simpanDokumenKitabSekarang(false);
    }
  }, 120);
}
window.tambahHalamanBaruKitab = tambahHalamanBaruKitab;

function hapusHalamanKitabAktif() {
  const idKitab = window.idKitabHalamanAktif || window.idKitabAktif;
  const daftar = window.daftarHalamanAktif || [];
  if (!idKitab || daftar.length <= 1) {
    alert("Minimal harus ada 1 halaman dalam kitab.");
    return;
  }
  const idx = Number(window.indexHalamanAktif) || 0;
  const nomor = Number(daftar[idx]);
  if (!confirm("Hapus halaman " + nomor + " dari kitab ini?")) return;
  const baru = daftar.filter(function(n) { return Number(n) !== nomor; });
  const local = mzGetLocalPages(idKitab);
  local.pages = baru;
  delete local.contents[String(nomor)];
  mzSaveLocalPages(idKitab, local);
  if (window.cacheHalamanKitab) delete window.cacheHalamanKitab[String(idKitab) + "|" + String(nomor)];
  window.daftarHalamanAktif = baru;
  window.indexHalamanAktif = Math.max(0, Math.min(idx, baru.length - 1));
  renderHalamanKitab();
}
window.hapusHalamanKitabAktif = hapusHalamanKitabAktif;

function mzSisipkanHalamanDiPosisi(targetPos) {
  const idKitab = window.idKitabHalamanAktif || window.idKitabAktif;
  if (!idKitab) return;
  if (typeof simpanDokumenKitabSekarang === "function" && (window.dokumenKitabBelumTersimpan || window.modeEditorKitabAktif)) {
    simpanDokumenKitabSekarang(false);
  }
  const local = mzGetLocalPages(idKitab);
  const current = mzMergePageLists(window.daftarHalamanAktif || [], local.pages);
  if (!current.length) {
    tambahHalamanBaruKitab();
    return;
  }
  const pos = Math.max(1, Math.min(Number(targetPos) || 1, current.length + 1));

  // Ambil konten lama tiap halaman (prioritaskan local -> cache memori)
  const oldContents = {};
  current.forEach(function(pNum) {
    const k = String(idKitab) + "|" + String(pNum);
    const val = (local.contents && local.contents[String(pNum)] != null)
      ? local.contents[String(pNum)]
      : (window.cacheHalamanKitab && window.cacheHalamanKitab[k] != null ? window.cacheHalamanKitab[k] : "");
    if (val) oldContents[String(pNum)] = val;
  });

  // Geser semua halaman mulai dari indeks (pos - 1) ke +1 agar halaman baru masuk rapi di tengah
  const newPages = [];
  const newContents = {};
  window.cacheHalamanKitab = window.cacheHalamanKitab || Object.create(null);

  // Bersihkan cache lama untuk kitab ini agar tidak ada sisa nomor halaman lama
  Object.keys(window.cacheHalamanKitab).forEach(function(ck) {
    if (ck.indexOf(String(idKitab) + "|") === 0) delete window.cacheHalamanKitab[ck];
  });

  let newNum = pos;
  for (let i = 0; i < current.length; i++) {
    const oldNum = Number(current[i]);
    const shiftedNum = (i + 1 >= pos) ? (oldNum + 1) : oldNum;
    if (i + 1 === pos) {
      newNum = oldNum;
      newPages.push(newNum);
      const blankHtml = '<p class="mz-paragraf-kitab" dir="rtl" style="font-family:\'Amiri\',serif;font-size:23px;line-height:2.2;text-align:justify;margin-bottom:12px;"><br></p>';
      newContents[String(newNum)] = blankHtml;
      window.cacheHalamanKitab[String(idKitab) + "|" + String(newNum)] = blankHtml;
    }
    newPages.push(shiftedNum);
    if (oldContents[String(oldNum)] != null) {
      newContents[String(shiftedNum)] = oldContents[String(oldNum)];
      window.cacheHalamanKitab[String(idKitab) + "|" + String(shiftedNum)] = oldContents[String(oldNum)];
    }
  }
  if (pos > current.length) {
    newNum = Math.max.apply(null, current) + 1;
    newPages.push(newNum);
    const blankHtml = '<p class="mz-paragraf-kitab" dir="rtl" style="font-family:\'Amiri\',serif;font-size:23px;line-height:2.2;text-align:justify;margin-bottom:12px;"><br></p>';
    newContents[String(newNum)] = blankHtml;
    window.cacheHalamanKitab[String(idKitab) + "|" + String(newNum)] = blankHtml;
  }

  newPages.sort(function(a, b) { return a - b; });
  local.pages = newPages;
  local.contents = newContents;
  mzSaveLocalPages(idKitab, local);

  window.daftarHalamanAktif = newPages;
  window.indexHalamanAktif = Math.max(0, newPages.indexOf(newNum));
  window.dokumenKitabBelumTersimpan = true;
  if (typeof renderHalamanKitab === "function") renderHalamanKitab();
  if (typeof mzShowToast === "function") {
    mzShowToast("Halaman baru disisipkan di Hal. " + newNum + " (total " + newPages.length + " hal).");
  }
  setTimeout(function() {
    if (typeof toggleEditorKitab === "function" && !window.modeEditorKitabAktif) {
      toggleEditorKitab();
    }
  }, 120);
}
window.mzSisipkanHalamanDiPosisi = mzSisipkanHalamanDiPosisi;

function bukaMenuSisipHalamanKitab() {
  const idKitab = window.idKitabHalamanAktif || window.idKitabAktif;
  if (!idKitab) return;
  const local = mzGetLocalPages(idKitab);
  const current = mzMergePageLists(window.daftarHalamanAktif || [], local.pages);
  const idx = Math.max(0, Number(window.indexHalamanAktif) || 0);
  const halAktif = current.length ? Number(current[idx] || 1) : 1;
  const posAktif = idx + 1;

  try { document.getElementById("mzSisipHalModal")?.remove(); } catch (_) {}
  const modal = document.createElement("div");
  modal.id = "mzSisipHalModal";
  modal.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.62);display:flex;align-items:center;justify-content:center;padding:16px;";
  modal.innerHTML =
    '<div style="width:min(380px,100%);background:#fffdf8;color:#2b1b12;border:1.5px solid #8a1f4b;border-radius:16px;padding:18px;box-shadow:0 20px 50px rgba(0,0,0,0.4);">' +
    '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
    '<strong style="font-size:15px;color:#6d1539;">↳ Sisipkan Halaman</strong>' +
    '<button type="button" id="mzSisipClose" style="border:none;background:none;font-size:22px;cursor:pointer;color:#666;">×</button></div>' +
    '<div style="font-size:12.5px;line-height:1.5;margin-bottom:12px;color:#4a3529;">Saat ini Anda berada di <b>Hal. ' + halAktif + '</b> (total ' + current.length + ' halaman). Halaman setelahnya akan otomatis bergeser +1.</div>' +
    '<div style="display:flex;flex-direction:column;gap:8px;">' +
    '<button type="button" id="mzSisipBefore" style="padding:10px 14px;border-radius:10px;border:1px solid #8a1f4b;background:#fdf2f6;color:#6d1539;font-weight:700;cursor:pointer;text-align:left;">⬅ Sisipkan Sebelum Hal. ' + halAktif + '</button>' +
    '<button type="button" id="mzSisipAfter" style="padding:10px 14px;border-radius:10px;border:none;background:#8a1f4b;color:#fff;font-weight:700;cursor:pointer;text-align:left;">➡ Sisipkan Setelah Hal. ' + halAktif + '</button>' +
    '<div style="display:flex;gap:6px;align-items:center;margin-top:4px;padding-top:8px;border-top:1px solid #eadce1;">' +
    '<label style="font-size:12px;white-space:nowrap;">Di posisi hal:</label>' +
    '<input type="number" id="mzSisipCustomPos" min="1" max="' + (current.length + 1) + '" value="' + posAktif + '" style="width:74px;padding:6px 8px;border:1px solid #cfaab8;border-radius:8px;font-size:13px;">' +
    '<button type="button" id="mzSisipCustomGo" style="flex:1;padding:7px 10px;border-radius:8px;border:1px solid #8a1f4b;background:#fff;color:#8a1f4b;font-weight:700;cursor:pointer;">Sisipkan</button>' +
    '</div></div></div>';
  document.body.appendChild(modal);
  modal.querySelector("#mzSisipClose").onclick = function() { modal.remove(); };
  modal.onclick = function(ev) { if (ev.target === modal) modal.remove(); };
  modal.querySelector("#mzSisipBefore").onclick = function() { modal.remove(); mzSisipkanHalamanDiPosisi(posAktif); };
  modal.querySelector("#mzSisipAfter").onclick = function() { modal.remove(); mzSisipkanHalamanDiPosisi(posAktif + 1); };
  modal.querySelector("#mzSisipCustomGo").onclick = function() {
    const val = Number(modal.querySelector("#mzSisipCustomPos").value || posAktif);
    modal.remove();
    mzSisipkanHalamanDiPosisi(val);
  };
}
window.bukaMenuSisipHalamanKitab = bukaMenuSisipHalamanKitab;



function mzStripSearchHighlights(root) {
  if (!root) return;
  root.querySelectorAll("mark.mz-reader-search-hit").forEach(function(m) {
    const parent = m.parentNode;
    if (!parent) return;
    while (m.firstChild) parent.insertBefore(m.firstChild, m);
    parent.removeChild(m);
    parent.normalize();
  });
}

function mzApplySearchHighlightsInReader() {
  const normWord = String(window.__mzActiveSearchHighlight || "").trim();
  const isi = document.getElementById("isiHalamanArab");
  if (!isi) return;
  mzStripSearchHighlights(isi);
  if (!normWord || window.modeEditorKitabAktif) return;

  // Bangun peta indeks karakter ternormalisasi -> posisi asli pada setiap text node
  const walker = document.createTreeWalker(isi, NodeFilter.SHOW_TEXT, null);
  const textNodes = [];
  let node;
  while ((node = walker.nextNode())) {
    if (!node.nodeValue || !node.nodeValue.trim()) continue;
    if (node.parentNode && node.parentNode.closest && node.parentNode.closest(".mz-garis-pemisah-matan")) continue;
    textNodes.push(node);
  }

  let firstMark = null;
  textNodes.forEach(function(tn) {
    const orig = tn.nodeValue;
    const chars = Array.from(orig);
    let normStr = "";
    const normToOrigStart = [];
    const normToOrigEnd = [];
    for (let i = 0; i < chars.length; i++) {
      const n = normalisasiArab(chars[i]);
      if (!n) continue;
      for (let j = 0; j < n.length; j++) {
        normToOrigStart.push(i);
        normToOrigEnd.push(i + 1);
        normStr += n[j];
      }
    }
    if (!normStr.includes(normWord)) return;

    const ranges = [];
    let pos = 0;
    while ((pos = normStr.indexOf(normWord, pos)) !== -1) {
      const oStart = normToOrigStart[pos];
      let oEnd = normToOrigEnd[pos + normWord.length - 1];
      // Sertakan harakat tepat setelah huruf terakhir agar tidak terpotong
      while (oEnd < chars.length && /[\u064B-\u065F\u0670\u0640]/.test(chars[oEnd])) oEnd++;
      ranges.push([oStart, oEnd]);
      pos += normWord.length;
    }
    if (!ranges.length) return;

    const frag = document.createDocumentFragment();
    let cursor = 0;
    ranges.forEach(function(r) {
      if (r[0] > cursor) frag.appendChild(document.createTextNode(chars.slice(cursor, r[0]).join("")));
      const mk = document.createElement("mark");
      mk.className = "mz-reader-search-hit";
      mk.textContent = chars.slice(r[0], r[1]).join("");
      frag.appendChild(mk);
      if (!firstMark) firstMark = mk;
      cursor = r[1];
    });
    if (cursor < chars.length) frag.appendChild(document.createTextNode(chars.slice(cursor).join("")));
    tn.parentNode.replaceChild(frag, tn);
  });

  if (firstMark) {
    setTimeout(function() {
      try { firstMark.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) {}
    }, 120);
  }
}
window.mzApplySearchHighlightsInReader = mzApplySearchHighlightsInReader;

function mzRefreshKotakMatan() {
  const isi = document.getElementById("isiHalamanArab");
  const kotak = document.querySelector(".mz-blok-matan-atas, .mz-kotak-matan, [data-mz-kotak-matan]");
  const pemisah = document.querySelector(".mz-garis-pemisah-matan");
  if (!isi) return;

  // Kumpulkan SEMUA isi di dalam kurung (...) di area Syarah sesuai urutan asli
  // Termasuk 1 huruf seperti (وَ) yang muncul berulang, koma, titik, maupun simbol
  const kandidat = [];
  const skipSel = ".mz-blok-matan-atas, .mz-garis-pemisah-matan, .mz-catatan-kitab, [data-mz-kotak-matan], script, style";
  try {
    const walker = document.createTreeWalker(isi, NodeFilter.SHOW_TEXT, null);
    let node;
    let teksGabung = "";
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || parent.closest(skipSel)) continue;
      teksGabung += (node.nodeValue || "");
    }
    const reKurung = /\(([^()]+)\)/g;
    let m;
    while ((m = reKurung.exec(teksGabung)) !== null) {
      const bersih = String(m[1] || "").replace(/\s+/g, " ").trim();
      if (bersih) kandidat.push(bersih);
    }
  } catch (_) {}

  // Hapus duplikat kotak matan / garis pemisah jika ada lebih dari 1
  const semuaKotak = isi.querySelectorAll(".mz-blok-matan-atas, .mz-kotak-matan, [data-mz-kotak-matan]");
  semuaKotak.forEach(function(el, i) { if (i > 0) el.remove(); });
  const semuaPemisah = isi.querySelectorAll(".mz-garis-pemisah-matan");
  semuaPemisah.forEach(function(el, i) { if (i > 0) el.remove(); });

  const targetBox = semuaKotak[0] || kotak || (semuaPemisah[0] && semuaPemisah[0].previousElementSibling);
  const targetPemisah = semuaPemisah[0] || pemisah;
  if (targetBox) {
    if (!kandidat.length) {
      targetBox.style.display = "none";
      targetBox.classList.add("is-hidden");
      if (targetPemisah) {
        targetPemisah.style.display = "none";
        targetPemisah.classList.add("is-hidden");
      }
    } else {
      targetBox.style.display = "";
      targetBox.classList.remove("is-hidden");
      if (targetPemisah) {
        targetPemisah.style.display = "flex";
        targetPemisah.classList.remove("is-hidden");
      }
      // Pastikan hanya ada 1 paragraf teks matan di dalam kotak (buang duplikat <p> lama)
      const allP = targetBox.querySelectorAll("p");
      let pMatan = allP[0];
      allP.forEach(function(el, i) { if (i > 0) el.remove(); });
      if (!pMatan) {
        pMatan = document.createElement("p");
        pMatan.className = "mz-paragraf-kitab";
        pMatan.dir = "rtl";
        pMatan.style.cssText = "margin:0;color:#a00000;font-weight:bold;text-align:justify;";
        targetBox.appendChild(pMatan);
      }
      const teksBaru = kandidat
        .join(" ")
        .replace(/\s+([،؛\.\؟\!])/g, "$1")
        .replace(/\s{2,}/g, " ")
        .trim();
      if (pMatan.textContent !== teksBaru) {
        pMatan.textContent = teksBaru;
      }
    }
  }
}
window.mzRefreshKotakMatan = mzRefreshKotakMatan;

function mzSyncTopEditorBtns() {
  const bSrc = document.getElementById("tombolEditorKitab");
  const sSrc = document.getElementById("tombolSimpanManualKitab");
  const rSrc = document.getElementById("tombolResetAsliKitab");
  const bTop = document.getElementById("tombolEditorKitabTop");
  const sTop = document.getElementById("tombolSimpanManualKitabTop");
  const rTop = document.getElementById("tombolResetAsliKitabTop");
  if (bSrc && bTop) bTop.textContent = bSrc.textContent.replace("Aktifkan Editor", "Edit").trim();
  const bRail = document.getElementById("tombolEditorKitabRail");
  if (bSrc && bRail) {
    const aktif = /Selesai/i.test(bSrc.textContent || "");
    bRail.innerHTML = aktif ? "<span>✓</span><span>Selesai</span>" : "<span>✎</span><span>Edit</span>";
  }
  const indSrc = document.querySelector("#navigasiHalaman .mz-page-indicator");
  const indRail = document.getElementById("mzRailPageIndicator");
  if (indSrc && indRail) indRail.textContent = indSrc.textContent.trim();
  if (typeof mzSyncLandscapeRibbonDock === "function") mzSyncLandscapeRibbonDock();
  if (typeof mzDockAiHubToReaderRail === "function") mzDockAiHubToReaderRail();
  if (typeof mzUpdateNuskhahBadge === "function") mzUpdateNuskhahBadge();
  if (!window.modeEditorKitabAktif) {
    if (typeof mzRefreshKotakMatan === "function") mzRefreshKotakMatan();
    if (typeof mzApplySearchHighlightsInReader === "function") mzApplySearchHighlightsInReader();
  }
  if (sSrc && sTop) sTop.style.display = sSrc.style.display;
  if (rSrc && rTop) rTop.style.display = rSrc.style.display;
}

/* =========================================================
   MODUL 01: MAKTABAH DIGITAL, BACA KITAB & EDITOR LENGKAP
   Disinkronkan penuh dari Google Apps Script (1.Maktabah)
   Mencakup:
   - Katalog & filter kitab
   - Ruang baca kitab & navigasi halaman + preload otomatis
   - Pencarian kata Arab (normalisasi harakat) & drawer analisis AI
   - Editor Kitab WYSIWYG (Ribbon menu, Matan/Syarah otomatis,
     Font/Ukuran/Warna/Perataan/Spasi, Undo/Redo, Auto-save)
   - Sisipkan Shapes (resize/drag/kontrol mini), Note, Catatan Kaki,
     20 Kaligrafi, 24 Ikon & Teks Arab
========================================================= */
window.MZAI_MODULES = window.MZAI_MODULES || {};

(function pasangkanPembersihClassMaktabah() {
  if (window.__mzMaktabahNavHooked) return;
  window.__mzMaktabahNavHooked = true;
  if (typeof window.openPage === "function") {
    const _origOpen = window.openPage;
    window.openPage = function(pageName) {
      const btnBack = document.getElementById("btnPageBack");
      if (pageName !== "maktabah") {
        document.body.classList.remove("in-maktabah");
        if (btnBack) btnBack.style.display = "";
      }
      return _origOpen.apply(this, arguments);
    };
  }
  if (typeof window.goHome === "function") {
    const _origHome = window.goHome;
    window.goHome = function() {
      document.body.classList.remove("in-maktabah");
      const btnBack = document.getElementById("btnPageBack");
      if (btnBack) btnBack.style.display = "";
      return _origHome.apply(this, arguments);
    };
  }
})();

const MZ_CUSTOM_FOLDERS_KEY = "mzai_custom_folders_v1";
const MZ_BOOK_COVERS_KEY = "mzai_book_covers_v1";
const MZ_BOOK_MOVES_KEY = "mzai_book_moves_v1";
const MZ_BOOK_RENAMES_KEY = "mzai_book_renames_v1";
const MZ_CUSTOM_BOOKS_KEY = "mzai_custom_books_v1";

const MZ_BASE_FOLDER_LIST = [
  { group: "turats", label: "Fikih", kategori: "Fikih", jenis: "Turats" },
  { group: "turats", label: "Hadis", kategori: "Hadis", jenis: "Turats" },
  { group: "turats", label: "Tafsir", kategori: "Tafsir", jenis: "Turats" },
  { group: "turats", label: "Ushul Fiqh", kategori: "Ushul Fiqh", jenis: "Turats" },
  { group: "turats", label: "Aqidah", kategori: "Aqidah", jenis: "Turats" },
  { group: "turats", label: "Akhlaq", kategori: "Akhlaq", jenis: "Turats" },
  { group: "turats", label: "Qowaid Lughoh", kategori: "Qowaid Lughoh", jenis: "Turats" },
  { group: "turats", label: "Tarikh", kategori: "Tarikh", jenis: "Turats" },
  { group: "nonturats", label: "Umum", kategori: "Umum", jenis: "Non-Turats" },
  { group: "nonturats", label: "Islam", kategori: "Islam", jenis: "Non-Turats" },
  { group: "nonturats", label: "Semua Kitab", kategori: "SEMUA", jenis: "", isAll: true }
];

function mzLoadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
}

function mzSaveJson(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
    return true;
  } catch (e) {
    if (key === MZ_BOOK_COVERS_KEY) {
      window.__mzCoverMemCache = val;
      if (typeof mzShowToast === "function") mzShowToast("Memori lokal penuh: sampul ditampilkan sementara di sesi ini.");
      return false;
    }
    if (typeof mzShowToast === "function") {
      mzShowToast("Memori lokal penuh. Beberapa perubahan disimpan sementara.");
    }
    return false;
  }
}

function mzGetFolderList() {
  const custom = mzLoadJson(MZ_CUSTOM_FOLDERS_KEY, []);
  const all = MZ_BASE_FOLDER_LIST.slice(0, -1).concat(
    custom.map(function(f) {
      return {
        group: f.group === "nonturats" ? "nonturats" : "turats",
        label: f.label,
        kategori: f.label,
        jenis: f.group === "nonturats" ? "Non-Turats" : "Turats",
        isCustom: true
      };
    })
  );
  all.push(MZ_BASE_FOLDER_LIST[MZ_BASE_FOLDER_LIST.length - 1]);
  return all;
}

function mzGetBookKey(kitab) {
  if (!kitab) return "";
  return String(kitab.ID_KITAB || kitab.JUDUL_KITAB || "");
}

function mzApplyLocalOverrides(list) {
  const customBooks = mzLoadJson(MZ_CUSTOM_BOOKS_KEY, []);
  const deletedIds = new Set(mzLoadJson("mzai_deleted_books_v1", []).map(String));
  list = mzGabungKoleksiDenganHf(list || [], customBooks).filter(function(b) {
    const id = String((b && (b.ID_KITAB || b.id)) || "");
    return !id || !deletedIds.has(id);
  });
  const moves = mzLoadJson(MZ_BOOK_MOVES_KEY, {});
  const renames = mzLoadJson(MZ_BOOK_RENAMES_KEY, {});
  return (list || []).map(function(k) {
    const key = mzGetBookKey(k);
    const out = Object.assign({}, k);
    if (moves[key]) {
      out.KATEGORI = moves[key].kategori;
      out.JENIS_KOLEKSI = moves[key].jenis;
    }
    if (renames[key]) {
      out.JUDUL_KITAB = renames[key];
    }
    return out;
  });
}

function mzNormalisasiKategori(teks) {
  return String(teks || "").trim().toLowerCase().replace(/fiqih/g, "fikih");
}

function mzRenderItemFolder(item) {
  const clsAll = item.isAll ? " mz-exp-folder-all" : "";
  const safeId = item.kategori.replace(/[^a-zA-Z0-9]/g, "_") + "_" + (item.group || "g");
  const aktif = window.kategoriAktifMaktabah === item.kategori ? " active" : "";
  return `
    <div class="mz-exp-nav-item${item.isAll ? " is-all" : ""}${aktif}" role="button" tabindex="0" data-kategori="${escapeHTML(item.kategori)}" data-jenis="${escapeHTML(item.jenis)}" data-custom="${item.isCustom ? "1" : "0"}">
      <span class="mz-exp-folder-ico${clsAll}" aria-hidden="true"></span>
      <span class="mz-exp-nav-label">${escapeHTML(item.label)}</span>
      <span class="mz-exp-nav-badge" id="mzCount_${safeId}">—</span>
    </div>
  `;
}

function mzRenderNavTree() {
  const navScroll = document.getElementById("mzExpNavScroll");
  if (!navScroll) return;
  const folders = mzGetFolderList();
  const turatsHtml = folders.filter(function(i) { return i.group === "turats"; }).map(mzRenderItemFolder).join("");
  const nonTuratsHtml = folders.filter(function(i) { return i.group === "nonturats"; }).map(mzRenderItemFolder).join("");
  navScroll.innerHTML = `
    <div class="mz-exp-nav-group-head">
      <span>KOLEKSI TURATS</span>
      <button type="button" class="mz-exp-add-folder-btn" onclick="mzTambahFolderManual('turats')" title="Tambah Folder Turats">+</button>
    </div>
    ${turatsHtml}
    <div class="mz-exp-nav-group-head" style="margin-top:8px;">
      <span>KOLEKSI NON-TURATS</span>
      <button type="button" class="mz-exp-add-folder-btn" onclick="mzTambahFolderManual('nonturats')" title="Tambah Folder Non-Turats">+</button>
    </div>
    ${nonTuratsHtml}
  `;
  mzUpdateFolderCounts();
}

function mzTambahFolderManual(group) {
  const isNon = group === "nonturats";
  mzShowModal({
    title: isNon ? "Tambah Folder Non-Turats" : "Tambah Folder Koleksi Turats",
    bodyHtml: `<p class="mz-exp-modal-desc">Masukkan nama folder baru yang ingin ditambahkan ke daftar kiri.</p>
               <input type="text" id="mzModalFolderInput" class="mz-exp-modal-input" placeholder="Misal: Nahwu, Balaghah, Risalah...">`,
    okText: "Tambah Folder",
    onOk: function() {
      const inp = document.getElementById("mzModalFolderInput");
      const clean = (inp ? inp.value : "").trim();
      if (!clean) { mzShowToast("Nama folder tidak boleh kosong."); return; }
      const existing = mzGetFolderList().some(function(f) {
        return mzNormalisasiKategori(f.label) === mzNormalisasiKategori(clean) && f.group === group;
      });
      if (existing) { mzShowToast("Folder '" + clean + "' sudah ada."); return; }
      const custom = mzLoadJson(MZ_CUSTOM_FOLDERS_KEY, []);
      custom.push({ label: clean, group: isNon ? "nonturats" : "turats" });
      mzSaveJson(MZ_CUSTOM_FOLDERS_KEY, custom);
      mzCloseModal();
      mzRenderNavTree();
      mzShowToast("Folder '" + clean + "' ditambahkan.");
    }
  });
}
window.mzTambahFolderManual = mzTambahFolderManual;

function mzShowToast(msg) {
  let el = document.getElementById("mzExpToast");
  if (!el) {
    el = document.createElement("div");
    el.id = "mzExpToast";
    el.className = "mz-exp-toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__mzToastTimer);
  window.__mzToastTimer = setTimeout(function() { el.classList.remove("show"); }, 2200);
}

function mzCloseModal() {
  const m = document.getElementById("mzExpModalBackdrop");
  if (m) m.remove();
}
window.mzCloseModal = mzCloseModal;

function mzShowModal(opts) {
  mzCloseModal();
  const bd = document.createElement("div");
  bd.id = "mzExpModalBackdrop";
  bd.className = "mz-exp-modal-backdrop";
  bd.innerHTML = `
    <div class="mz-exp-modal-card" role="dialog" aria-modal="true">
      <div class="mz-exp-modal-head">
        <h3>${escapeHTML(opts.title || "Konfirmasi")}</h3>
        <button type="button" class="mz-exp-modal-x" onclick="mzCloseModal()">×</button>
      </div>
      <div class="mz-exp-modal-body">${opts.bodyHtml || ""}</div>
      <div class="mz-exp-modal-foot">
        <button type="button" class="mz-exp-modal-btn is-cancel" id="mzModalCancel">${escapeHTML(opts.cancelText || "Batal")}</button>
        <button type="button" class="mz-exp-modal-btn is-ok" id="mzModalOk">${escapeHTML(opts.okText || "Simpan")}</button>
      </div>
    </div>
  `;
  bd.addEventListener("click", function(e) {
    if (e.target === bd) mzCloseModal();
  });
  document.body.appendChild(bd);
  document.getElementById("mzModalCancel").onclick = function() { mzCloseModal(); };
  document.getElementById("mzModalOk").onclick = function() {
    if (typeof opts.onOk === "function") opts.onOk(bd);
  };
  const firstInp = bd.querySelector("input, select");
  if (firstInp) setTimeout(function() { firstInp.focus(); }, 60);
}


function mzUpdateFolderCounts() {
  const semua = mzApplyLocalOverrides(window.dataKoleksiKitab || []);
  mzGetFolderList().forEach(function(item) {
    const safeId = item.kategori.replace(/[^a-zA-Z0-9]/g, "_") + "_" + (item.group || "g");
    const el = document.getElementById("mzCount_" + safeId);
    if (!el) return;
    if (item.kategori === "SEMUA") {
      el.textContent = String(semua.length);
    } else {
      const cnt = semua.filter(function(k) {
        return mzNormalisasiKategori(k.KATEGORI) === mzNormalisasiKategori(item.kategori) &&
               mzNormalisasiKategori(k.JENIS_KOLEKSI) === mzNormalisasiKategori(item.jenis);
      }).length;
      el.textContent = String(cnt);
    }
  });
}

function mzUpdateBreadcrumb(kategori, judulKitab, subFitur, jumlah) {
  const bc = document.getElementById("mzExpBreadcrumb");
  if (!bc) return;
  let html = `<span>🏠 Maktabah</span>`;
  if (kategori) {
    html += `<span class="mz-win11-sep">›</span><strong>${escapeHTML(kategori)}</strong>`;
  }
  if (judulKitab) {
    html += `<span class="mz-win11-sep">›</span><span class="mz-exp-crumb-book">${escapeHTML(judulKitab)}</span>`;
  }
  if (subFitur) {
    html += `<span class="mz-win11-sep">›</span><strong>${escapeHTML(subFitur)}</strong>`;
  }
  if (typeof jumlah === "number") {
    html += `<span class="mz-win11-count">${jumlah} kitab</span>`;
  }
  bc.innerHTML = html;
}

function mzUpdateCmdState() {
  const adaKitab = Boolean(kitabTerpilih);
  ["mzExpCmdBaca", "mzExpCmdCari", "mzExpCmdSalin", "mzExpCmdPindah", "mzExpCmdUbah"].forEach(function(id) {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("is-muted", !adaKitab);
  });
}

/* Aksi toolbar Explorer tambahan */
function mzAksiSalinKitab() {
  if (!kitabTerpilih) {
    mzShowToast("Pilih kitab terlebih dahulu.");
    return;
  }
  const teks = [
    kitabTerpilih.JUDUL_KITAB || "",
    kitabTerpilih.PENGARANG ? "Pengarang: " + kitabTerpilih.PENGARANG : "",
    kitabTerpilih.PENERBIT ? "Penerbit: " + kitabTerpilih.PENERBIT : "",
    kitabTerpilih.KATEGORI ? "Kategori: " + kitabTerpilih.KATEGORI : ""
  ].filter(Boolean).join("\n");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(teks).then(function() {
      mzShowToast("Info kitab disalin ke clipboard.");
    }).catch(function() { mzShowToast("Gagal menyalin."); });
  } else {
    mzShowToast("Clipboard tidak tersedia.");
  }
}
window.mzAksiSalinKitab = mzAksiSalinKitab;

function mzAksiPindahKitab() {
  if (!kitabTerpilih) { mzShowToast("Pilih kitab yang ingin dipindah."); return; }
  const folders = mzGetFolderList().filter(function(f) { return !f.isAll; });
  const optionsHtml = folders.map(function(f, i) {
    const sel = mzNormalisasiKategori(f.label) === mzNormalisasiKategori(kitabTerpilih.KATEGORI) ? " selected" : "";
    return `<option value="${i}"${sel}>${escapeHTML(f.label)} (${escapeHTML(f.jenis)})</option>`;
  }).join("");
  mzShowModal({
    title: "Pindahkan Kitab",
    bodyHtml: `<p class="mz-exp-modal-desc">Pilih folder tujuan untuk <strong>${escapeHTML(kitabTerpilih.JUDUL_KITAB)}</strong>:</p>
               <select id="mzModalMoveSelect" class="mz-exp-modal-input">${optionsHtml}</select>`,
    okText: "Pindahkan",
    onOk: function() {
      const sel = document.getElementById("mzModalMoveSelect");
      const target = folders[Number(sel ? sel.value : -1)];
      if (!target) return;
      const moves = mzLoadJson(MZ_BOOK_MOVES_KEY, {});
      moves[mzGetBookKey(kitabTerpilih)] = { kategori: target.kategori, jenis: target.jenis };
      mzSaveJson(MZ_BOOK_MOVES_KEY, moves);
      kitabTerpilih.KATEGORI = target.kategori;
      kitabTerpilih.JENIS_KOLEKSI = target.jenis;
      mzCloseModal();
      mzUpdateFolderCounts();
      if (window.kategoriAktifMaktabah === "SEMUA") {
        tampilkanKatalogKitab(mzApplyLocalOverrides(window.dataKoleksiKitab || []), "Semua Kitab");
      } else {
        filterKategori(window.kategoriAktifMaktabah, target.jenis);
      }
      mzShowToast("Dipindahkan ke folder " + target.label + ".");
    }
  });
}
window.mzAksiPindahKitab = mzAksiPindahKitab;

function mzAksiUbahNamaKitab() {
  if (!kitabTerpilih) { mzShowToast("Pilih kitab yang ingin diubah."); return; }
  mzShowModal({
    title: "Ubah Judul Kitab",
    bodyHtml: `<p class="mz-exp-modal-desc">Masukkan judul tampilan baru untuk kitab ini:</p>
               <input type="text" id="mzModalRenameInput" class="mz-exp-modal-input" value="${escapeHTML(kitabTerpilih.JUDUL_KITAB || "")}">`,
    okText: "Simpan Judul",
    onOk: function() {
      const inp = document.getElementById("mzModalRenameInput");
      const baru = (inp ? inp.value : "").trim();
      if (!baru) { mzShowToast("Judul tidak boleh kosong."); return; }
      const renames = mzLoadJson(MZ_BOOK_RENAMES_KEY, {});
      renames[mzGetBookKey(kitabTerpilih)] = baru;
      mzSaveJson(MZ_BOOK_RENAMES_KEY, renames);
      kitabTerpilih.JUDUL_KITAB = baru;
      mzCloseModal();
      const koleksi = mzApplyLocalOverrides(window.dataKoleksiKitab || []);
      if (window.kategoriAktifMaktabah === "SEMUA") {
        tampilkanKatalogKitab(koleksi, "Semua Kitab");
      } else {
        filterKategori(window.kategoriAktifMaktabah, kitabTerpilih.JENIS_KOLEKSI || "Turats");
      }
      pilihKitabByKey(mzGetBookKey(kitabTerpilih));
      mzShowToast("Judul kitab diperbarui.");
    }
  });
}
window.mzAksiUbahNamaKitab = mzAksiUbahNamaKitab;

function mzAksiHapusFolderAktif() {
  // 1. Jika ada kitab yang sedang dipilih (baik lokal maupun cloud HF/D1), hapus kitab tersebut
  if (kitabTerpilih && (kitabTerpilih.ID_KITAB || kitabTerpilih.JUDUL_KITAB)) {
    const customBooks = mzLoadJson(MZ_CUSTOM_BOOKS_KEY, []);
    const idHapus = String(kitabTerpilih.ID_KITAB || mzGetBookKey(kitabTerpilih));
    const bookIdx = customBooks.findIndex(function(b) {
      return String(b.ID_KITAB) === idHapus;
    });
    const judulHapus = kitabTerpilih.JUDUL_KITAB || "Kitab";
    mzShowModal({
      title: "Hapus Kitab",
      bodyHtml: `<p class="mz-exp-modal-desc">Yakin ingin menghapus file kitab <strong>${escapeHTML(judulHapus)}</strong> beserta seluruh halaman di dalamnya?</p>`,
      okText: "Hapus",
      onOk: function() {
        if (bookIdx !== -1) {
          customBooks.splice(bookIdx, 1);
          mzSaveJson(MZ_CUSTOM_BOOKS_KEY, customBooks);
        }
        const delList = mzLoadJson("mzai_deleted_books_v1", []);
        if (!delList.includes(idHapus)) {
          delList.push(idHapus);
          mzSaveJson("mzai_deleted_books_v1", delList);
        }
        window.dataKoleksiKitab = (window.dataKoleksiKitab || []).filter(function(b) {
          return String((b && b.ID_KITAB) || mzGetBookKey(b)) !== idHapus;
        });
        try { localStorage.removeItem(mzCustomPagesKey(idHapus)); } catch (e) {}
        const moves = mzLoadJson(MZ_BOOK_MOVES_KEY, {});
        delete moves[idHapus];
        mzSaveJson(MZ_BOOK_MOVES_KEY, moves);
        const renames = mzLoadJson(MZ_BOOK_RENAMES_KEY, {});
        delete renames[idHapus];
        mzSaveJson(MZ_BOOK_RENAMES_KEY, renames);
        const covers = mzLoadJson(MZ_BOOK_COVERS_KEY, {});
        delete covers[idHapus];
        if (window.__mzCoverMemCache) delete window.__mzCoverMemCache[idHapus];
        mzSaveJson(MZ_BOOK_COVERS_KEY, covers);
        if (typeof window.mzHfHapusKitab === "function") {
          window.mzHfHapusKitab(idHapus, judulHapus);
        }
        kitabTerpilih = null;
        mzCloseModal();
        const koleksi = mzApplyLocalOverrides(window.dataKoleksiKitab || []);
        if (typeof mzUpdateSidebarCounts === "function") mzUpdateSidebarCounts(koleksi);
        if (typeof mzUpdateFolderCounts === "function") mzUpdateFolderCounts();
        if (window.kategoriAktifMaktabah === "SEMUA") {
          tampilkanKatalogKitab(koleksi, "Semua Kitab");
        } else if (window.kategoriAktifMaktabah) {
          filterKategori(window.kategoriAktifMaktabah, window.jenisKoleksiAktifMaktabah || "Turats");
        } else {
          tampilkanKatalogKitab(koleksi, "Semua Kitab");
        }
        const detail = document.getElementById("detailKitab");
        if (detail) {
          detail.innerHTML = `<div class="mz-exp-empty-preview">Pilih kitab untuk melihat pratinjau sampul dan detailnya.</div>`;
        }
        mzShowToast("Kitab '" + judulHapus + "' berhasil dihapus.");
      }
    });
    return;
  }

  // 2. Jika bukan kitab buatan sendiri, cek apakah folder aktif adalah folder tambahan manual
  const kat = window.kategoriAktifMaktabah;
  const custom = mzLoadJson(MZ_CUSTOM_FOLDERS_KEY, []);
  const idx = custom.findIndex(function(f) {
    return mzNormalisasiKategori(f.label) === mzNormalisasiKategori(kat);
  });
  if (idx === -1) {
    mzShowToast("Pilih kitab buatan sendiri atau folder manual untuk dihapus.");
    return;
  }
  const nama = custom[idx].label;
  mzShowModal({
    title: "Hapus Folder Manual",
    bodyHtml: `<p class="mz-exp-modal-desc">Yakin ingin menghapus folder <strong>${escapeHTML(nama)}</strong>? Kitab di dalamnya tetap tersimpan di Semua Kitab.</p>`,
    okText: "Hapus",
    onOk: function() {
      custom.splice(idx, 1);
      mzSaveJson(MZ_CUSTOM_FOLDERS_KEY, custom);
      mzCloseModal();
      window.kategoriAktifMaktabah = "SEMUA";
      mzRenderNavTree();
      tampilkanKatalogKitab(mzApplyLocalOverrides(window.dataKoleksiKitab || []), "Semua Kitab");
      mzShowToast("Folder berhasil dihapus.");
    }
  });
}
window.mzAksiHapusFolderAktif = mzAksiHapusFolderAktif;

function mzLoadExtScriptKitab(src, checkFn) {
  if (checkFn()) return Promise.resolve(true);
  return new Promise(function(resolve) {
    const ex = document.querySelector('script[src="' + src + '"]');
    if (ex) {
      const wait = function() { resolve(!!checkFn()); };
      ex.addEventListener("load", wait, { once: true });
      ex.addEventListener("error", function() { resolve(false); }, { once: true });
      setTimeout(wait, 4000);
      return;
    }
    const s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = function() { resolve(!!checkFn()); };
    s.onerror = function() { resolve(false); };
    document.head.appendChild(s);
  });
}

function mzSplitTextToPages(rawText, charsPerPage) {
  const clean = String(rawText || "").replace(/\r/g, "").trim();
  if (!clean) return {};
  const size = charsPerPage || 2200;
  const pages = {};
  let pageNo = 1;
  let idx = 0;
  while (idx < clean.length) {
    let end = Math.min(clean.length, idx + size);
    if (end < clean.length) {
      const nl = clean.lastIndexOf("\n", end);
      if (nl > idx + Math.floor(size * 0.5)) end = nl;
    }
    const chunk = clean.slice(idx, end).trim();
    if (chunk) { pages[String(pageNo++)] = chunk; }
    idx = end;
  }
  return pages;
}

window.mzParseAnyKitabFile = async function(inputEl) {
  const file = inputEl && inputEl.files && inputEl.files[0];
  if (!file) return;
  const statusEl = document.getElementById("mzNewBookJsonStatus");
  const aiBtn = document.getElementById("mzNewBookBtnAiFill");
  const name = String(file.name || "");
  const ext = name.split(".").pop().toLowerCase();

  // Bila file JSON, gunakan parser JSON kitab bawaan yang sudah teruji
  if (ext === "json" && typeof mzParseJsonKitabFile === "function") {
    mzParseJsonKitabFile(inputEl);
    setTimeout(function() {
      const st = Array.isArray(window.__mzPendingJsonBooks) ? window.__mzPendingJsonBooks : [];
      if (st.length) {
        let sample = "";
        const lp = st[0].localPages;
        if (lp && typeof lp === "object") {
          const ks = Object.keys(lp).slice(0, 6);
          sample = ks.map(function(k) { return typeof lp[k] === "string" ? lp[k] : (lp[k]?.teks || lp[k]?.text || ""); }).join("\n");
        }
        window.__mzPendingKitabSampleText = sample.slice(0, 12000);
        window.__mzPendingKitabFileName = name;
        if (aiBtn) { aiBtn.style.display = "inline-flex"; aiBtn.disabled = false; }
      }
    }, 350);
    return;
  }

  if (statusEl) { statusEl.style.color = "inherit"; statusEl.textContent = "⏳ Membaca " + name + "..."; }
  if (aiBtn) aiBtn.style.display = "none";

  try {
    let pagesObj = {};
    let fullSample = "";

    if (ext === "pdf") {
      if (!window.pdfjsLib) {
        await mzLoadExtScriptKitab("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js", function() { return !!window.pdfjsLib; });
      }
      if (!window.pdfjsLib) throw new Error("Library PDF.js gagal dimuat.");
      if (!window.pdfjsLib.GlobalWorkerOptions.workerSrc) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      }
      const buf = await file.arrayBuffer();
      const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
      const total = pdf.numPages;
      for (let p = 1; p <= total; p++) {
        if (p === 1 || p % 10 === 0 || p === total) {
          if (statusEl) statusEl.textContent = "⏳ Mengekstrak PDF hal. " + p + "/" + total + "...";
          await new Promise(function(res) { setTimeout(res, 0); });
        }
        const pg = await pdf.getPage(p);
        const tc = await pg.getTextContent();
        const t = tc.items.map(function(x) { return x.str; }).join(" ").replace(/\s+/g, " ").trim();
        if (t) {
          pagesObj[String(p)] = t;
          if (fullSample.length < 12000) fullSample += "\n[Hal. " + p + "] " + t;
        }
        if (typeof pg.cleanup === "function") pg.cleanup();
      }
    } else if (ext === "docx" || ext === "doc") {
      if (!window.mammoth) {
        await mzLoadExtScriptKitab("https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.8.0/mammoth.browser.min.js", function() { return !!window.mammoth; });
      }
      if (!window.mammoth) throw new Error("Library Mammoth DOCX gagal dimuat.");
      const buf = await file.arrayBuffer();
      const res = await window.mammoth.extractRawText({ arrayBuffer: buf });
      const raw = String(res.value || "").trim();
      if (!raw) throw new Error("Teks DOCX kosong.");
      pagesObj = mzSplitTextToPages(raw, 2200);
      fullSample = raw.slice(0, 12000);
    } else {
      const raw = await file.text();
      let clean = raw;
      if (ext === "html" || ext === "htm") {
        const tmp = document.createElement("div"); tmp.innerHTML = raw;
        clean = tmp.innerText || tmp.textContent || raw;
      }
      clean = String(clean || "").trim();
      if (!clean) throw new Error("Isi file kosong.");
      pagesObj = mzSplitTextToPages(clean, 2200);
      fullSample = clean.slice(0, 12000);
    }

    const totalHal = Object.keys(pagesObj).length;
    if (!totalHal) throw new Error("Tidak ada teks yang terbaca dari file tersebut.");
    const cleanJudul = name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
    window.__mzPendingJsonBooks = [{ judul: cleanJudul, localPages: pagesObj }];
    window.__mzPendingKitabSampleText = fullSample.slice(0, 12000);
    window.__mzPendingKitabFileName = name;

    const jEl = document.getElementById("mzNewBookJudul");
    if (jEl && !jEl.value.trim()) jEl.value = cleanJudul;
    if (statusEl) {
      statusEl.style.color = "#2fa36b";
      statusEl.textContent = "✓ Berhasil upload: " + name + " (" + totalHal + " hal.). Klik tombol AI untuk mengisi identitas.";
    }
    if (aiBtn) { aiBtn.style.display = "inline-flex"; aiBtn.disabled = false; }
    if (typeof mzShowToast === "function") mzShowToast("✓ " + totalHal + " halaman berhasil dibaca!");
  } catch (err) {
    if (statusEl) {
      statusEl.style.color = "#c0392b";
      statusEl.textContent = "✕ Gagal membaca file: " + (err && err.message ? err.message : err);
    }
  } finally {
    if (inputEl) inputEl.value = "";
  }
};

window.mzAutoFillKitabMetaWithAI = async function() {
  const sample = String(window.__mzPendingKitabSampleText || "").trim();
  const fname = String(window.__mzPendingKitabFileName || "");
  const statusEl = document.getElementById("mzNewBookJsonStatus");
  const aiBtn = document.getElementById("mzNewBookBtnAiFill");
  if (!sample) {
    if (statusEl) { statusEl.style.color = "#c0392b"; statusEl.textContent = "Upload file kitab terlebih dahulu."; }
    return;
  }
  if (aiBtn) { aiBtn.disabled = true; aiBtn.textContent = "⏳ AI Membaca..."; }
  if (statusEl) { statusEl.style.color = "inherit"; statusEl.textContent = "⏳ AI sedang mengekstrak Judul, Pengarang, Tahqiq, Penerbit, Tahun & Fan..."; }
  try {
    const base = (typeof window.mzHfKitabWorkerBase === "function")
      ? window.mzHfKitabWorkerBase()
      : "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev";
    const fanOpts = ["Fiqih Ibadah", "Fiqih Muamalah", "Fiqih Munakahat", "Fiqih Jinayat", "Fiqih Siyasah", "Fiqih Mawaris", "Fiqih Kontemporer", "Ushul Fiqih", "Qawaid Fiqhiyyah", "Maqashid Syariah", "Tafsir", "Ulumul Qur'an", "Tajwid", "Qira'at", "Rasm Utsmani", "Hadits", "Musthalah Hadits", "Ilmu Rijal", "Takhrij Hadits", "Aqidah", "Ilmu Kalam", "Tasawuf", "Akhlak", "Filsafat Islam", "Nahwu", "Shorof", "Balaghah", "Ma'ani", "Bayan", "Badi'", "Ilmu Lughah", "Fiqhul Lughah", "Arudh", "Qafiyah", "Adab", "Khat", "Mantiq", "Tarikh Islam", "Sirah Nabawiyah", "Ilmu Falak", "Ilmu Hisab"].join(" | ");
    const prompt = "Ekstrak identitas kitab dari teks halaman awal berikut ke JSON VALID SAJA (tanpa markdown, tanpa ```json) dengan kunci: " +
      '{"judul":"","pengarang":"","tahqiq":"","penerbit":"","tahun":"","jilid":"1","fan":""}. ' +
      "Untuk fan, pilih SATU bidang tunggal dari: " + fanOpts + ". Jika tidak ditemukan, isi string kosong.\n\nTEKS:\n" + sample.slice(0, 10000);
    const r = await fetch(base + "/api/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "tanyaAI", args: [{ prompt: prompt }] })
    });
    const d = await r.json().catch(function() { return {}; });
    const raw = (d && d.result && (d.result.text || d.result.jawaban)) || d.text || "";
    const cleaned = String(raw || "").replace(/```json|```/gi, "").trim();
    const s = cleaned.indexOf("{"); const e = cleaned.lastIndexOf("}");
    if (s === -1 || e === -1) throw new Error("Format respons AI bukan JSON.");
    const parsed = JSON.parse(cleaned.slice(s, e + 1));
    const setV = function(id, v) { const el = document.getElementById(id); if (el && v != null && String(v).trim()) el.value = String(v).trim(); };
    setV("mzNewBookJudul", parsed.judul);
    setV("mzNewBookPengarang", parsed.pengarang);
    setV("mzNewBookTahqiq", parsed.tahqiq);
    setV("mzNewBookPenerbit", parsed.penerbit);
    setV("mzNewBookTahun", parsed.tahun);
    setV("mzNewBookJilid", parsed.jilid);
    setV("mzNewBookFolder", parsed.fan);
    if (statusEl) { statusEl.style.color = "#2fa36b"; statusEl.textContent = "✓ Identitas kitab terisi otomatis oleh AI! Silakan cek lalu Simpan Kitab."; }
    if (typeof mzShowToast === "function") mzShowToast("✨ Identitas kitab terisi otomatis!");
  } catch (err) {
    const jEl = document.getElementById("mzNewBookJudul");
    if (jEl && !jEl.value.trim() && fname) jEl.value = fname.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
    if (statusEl) { statusEl.style.color = "#c0392b"; statusEl.textContent = "AI sibuk/offline — silakan lengkapi identitas secara manual (" + (err.message || err) + ")."; }
  } finally {
    if (aiBtn) { aiBtn.disabled = false; aiBtn.textContent = "✨ AI Isi Identitas Otomatis"; }
  }
};

function mzAksiTambahFileKitab() {
  window.__mzPendingJsonBooks = null;
  window.__mzPendingKitabSampleText = "";
  window.__mzPendingKitabFileName = "";
  const folders = mzGetFolderList().filter(function(f) { return !f.isAll; });
  const fanPool = [];
  folders.forEach(function(f) { if (f.kategori && fanPool.indexOf(f.kategori) === -1) fanPool.push(f.kategori); });
  ["Fiqih Ibadah", "Fiqih Muamalah", "Fiqih Munakahat", "Fiqih Jinayat", "Fiqih Siyasah", "Fiqih Mawaris", "Fiqih Kontemporer", "Ushul Fiqih", "Qawaid Fiqhiyyah", "Maqashid Syariah", "Tafsir", "Ulumul Qur'an", "Tajwid", "Qira'at", "Rasm Utsmani", "Hadits", "Musthalah Hadits", "Ilmu Rijal", "Takhrij Hadits", "Aqidah", "Ilmu Kalam", "Tasawuf", "Akhlak", "Filsafat Islam", "Nahwu", "Shorof", "Balaghah", "Ma'ani", "Bayan", "Badi'", "Ilmu Lughah", "Fiqhul Lughah", "Arudh", "Qafiyah", "Adab", "Khat", "Mantiq", "Tarikh Islam", "Sirah Nabawiyah", "Ilmu Falak", "Ilmu Hisab"].forEach(function(b) { if (fanPool.indexOf(b) === -1) fanPool.push(b); });
  const datalistHtml = fanPool.map(function(b) { return '<option value="' + escapeHTML(b) + '">'; }).join("");
  const defFan = String(window.kategoriAktifMaktabah || "Fiqih Ibadah");
  mzShowModal({
    title: "Tambah File Kitab Baru",
    bodyHtml: `
      <div style="display:flex;flex-direction:column;gap:8px;">
        <input type="text" id="mzNewBookJudul" class="mz-exp-modal-input" placeholder="Judul Kitab (wajib)...">
        <input type="text" id="mzNewBookPengarang" class="mz-exp-modal-input" placeholder="Nama Pengarang / Muallif...">
        <input type="text" id="mzNewBookTahqiq" class="mz-exp-modal-input" placeholder="Tahqiq / Muhaqqiq (opsional)...">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <input type="text" id="mzNewBookPenerbit" class="mz-exp-modal-input" placeholder="Penerbit...">
          <input type="text" id="mzNewBookTahun" class="mz-exp-modal-input" placeholder="Tahun Terbit...">
        </div>
        <div style="display:grid;grid-template-columns:95px 1fr;gap:8px;">
          <input type="number" min="1" id="mzNewBookJilid" class="mz-exp-modal-input" placeholder="Jilid" value="1">
          <input type="text" id="mzNewBookFolder" list="mzNewBookFanList" class="mz-exp-modal-input" value="${escapeHTML(defFan)}" placeholder="Fan / Bidang (pilih atau ketik manual)">
          <datalist id="mzNewBookFanList">${datalistHtml}</datalist>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:2px;">
          <label class="mz-exp-cover-edit-btn" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:7px 12px;">
            <span>📎</span><span>Upload File Kitab</span>
            <input type="file" accept=".json,.txt,.pdf,.docx,.doc,.md,.html,.htm,application/json,application/pdf,text/plain" style="display:none;" onchange="mzParseAnyKitabFile(this)">
          </label>
          <button type="button" id="mzNewBookBtnAiFill" class="mz-exp-cover-edit-btn" style="display:none;cursor:pointer;align-items:center;gap:6px;padding:7px 12px;" onclick="mzAutoFillKitabMetaWithAI()">✨ AI Isi Identitas Otomatis</button>
          <span id="mzNewBookJsonStatus" style="font-size:11.5px;opacity:.85;width:100%;">Mendukung .json, .pdf, .docx, .txt, .md, atau .html agar isi kitab langsung bisa dibaca.</span>
        </div>
      </div>
    `,
    okText: "Simpan Kitab",
    onOk: function() {
      const judul = (document.getElementById("mzNewBookJudul")?.value || "").trim();
      if (!judul) { mzShowToast("Judul kitab wajib diisi."); return; }
      const rawF = (document.getElementById("mzNewBookFolder")?.value || "Fikih|Turats").split("|");
      const newBook = {
        ID_KITAB: "LOCAL_" + Date.now(),
        JUDUL_KITAB: judul,
        PENGARANG: (document.getElementById("mzNewBookPengarang")?.value || "").trim() || "-",
        TAHQIQ: (document.getElementById("mzNewBookTahqiq")?.value || "").trim() || "-",
        PENERBIT: (document.getElementById("mzNewBookPenerbit")?.value || "").trim() || "-",
        TAHUN_TERBIT: (document.getElementById("mzNewBookTahun")?.value || "").trim() || "-",
        BAHASA: "Arab",
        JUMLAH_JILID: Number(document.getElementById("mzNewBookJilid")?.value || 1) || 1,
        KATEGORI: rawF[0] || "Fikih",
        JENIS_KOLEKSI: rawF[1] || "Turats",
        IS_LOCAL: true
      };
      const customBooks = mzLoadJson(MZ_CUSTOM_BOOKS_KEY, []);
      const staged = Array.isArray(window.__mzPendingJsonBooks) ? window.__mzPendingJsonBooks : [];
      const toSyncHf = [];
      const toPagesMap = function(lp) {
        if (!lp) return null;
        if (Array.isArray(lp)) {
          const obj = {};
          lp.forEach(function(p, i) {
            const k = String((p && (p.halaman || p.nomor || p.page)) || (i + 1));
            const v = (typeof p === "string") ? p : (p && (p.teks || p.text || p.isi || p.teksArab || ""));
            if (v) obj[k] = obj[k] ? (obj[k] + "\n" + v) : String(v);
          });
          return Object.keys(obj).length ? obj : null;
        }
        return (typeof lp === "object" && Object.keys(lp).length) ? lp : null;
      };
      if (staged.length > 1) {
        staged.forEach(function(sb, idx) {
          const id = "LOCAL_" + Date.now() + "_" + idx;
          const b = {
            ID_KITAB: id,
            JUDUL_KITAB: idx === 0 ? judul : (sb.judul || judul + " #" + (idx + 1)),
            PENGARANG: sb.pengarang || newBook.PENGARANG,
            PENERBIT: sb.penerbit || newBook.PENERBIT,
            TAHUN_TERBIT: sb.tahun || newBook.TAHUN_TERBIT,
            BAHASA: sb.bahasa || "Arab",
            JUMLAH_JILID: Number(sb.jilid || newBook.JUMLAH_JILID) || 1,
            KATEGORI: sb.kategori || newBook.KATEGORI,
            JENIS_KOLEKSI: newBook.JENIS_KOLEKSI,
            IS_LOCAL: true
          };
          customBooks.push(b);
          if (sb.localPages) mzSaveLocalPages(id, sb.localPages);
          toSyncHf.push({ book: b, pages: toPagesMap(sb.localPages) });
        });
      } else {
        if (staged.length === 1 && staged[0].bahasa) newBook.BAHASA = staged[0].bahasa;
        customBooks.push(newBook);
        const lpOne = (staged.length === 1 && staged[0].localPages) ? staged[0].localPages : null;
        if (lpOne) {
          mzSaveLocalPages(newBook.ID_KITAB, lpOne);
        }
        toSyncHf.push({ book: newBook, pages: toPagesMap(lpOne) });
      }
      window.__mzPendingJsonBooks = null;
      mzSaveJson(MZ_CUSTOM_BOOKS_KEY, customBooks);
      if (typeof window.mzHfSimpanKitab === "function") {
        toSyncHf.forEach(function(entry) {
          window.mzHfSimpanKitab(entry.book, entry.pages).then(function(hfRes) {
            if (hfRes && !hfRes.ok && hfRes.skipped && typeof mzShowToast === "function") {
              mzShowToast("Kitab tersimpan lokal. Login Google untuk ikut sinkron ke Hugging Face.");
            } else if (hfRes && !hfRes.ok && hfRes.error && typeof mzShowToast === "function") {
              mzShowToast("Gagal sync kitab ke HF: " + hfRes.error);
            }
          });
        });
      }
      mzCloseModal();
      mzUpdateFolderCounts();
      const targetKat = window.kategoriAktifMaktabah === "SEMUA" ? "Semua Kitab" : newBook.KATEGORI;
      if (window.kategoriAktifMaktabah === "SEMUA") {
        tampilkanKatalogKitab(mzApplyLocalOverrides(window.dataKoleksiKitab || []), "Semua Kitab");
      } else {
        window.kategoriAktifMaktabah = newBook.KATEGORI;
        filterKategori(newBook.KATEGORI, newBook.JENIS_KOLEKSI);
      }
      pilihKitabByKey(newBook.ID_KITAB);
      mzShowToast("File kitab '" + judul + "' ditambahkan.");
    }
  });
}
window.mzAksiTambahFileKitab = mzAksiTambahFileKitab;


/* Kompres gambar sampul agar hemat localStorage (maks 360x520px, ~35-70KB) */
function mzCompressCoverDataUrl(dataUrl, cb) {
  const img = new Image();
  img.onload = function() {
    try {
      const maxW = 360;
      const maxH = 520;
      let w = img.width || maxW;
      let h = img.height || maxH;
      const scale = Math.min(1, maxW / w, maxH / h);
      w = Math.max(1, Math.round(w * scale));
      h = Math.max(1, Math.round(h * scale));
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#4d0b22";
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      const out = canvas.toDataURL("image/jpeg", 0.78);
      cb(out && out.length < dataUrl.length ? out : dataUrl);
    } catch (_) {
      cb(dataUrl);
    }
  };
  img.onerror = function() { cb(dataUrl); };
  img.src = dataUrl;
}

/* Unggah & Reset Sampul Kitab (PNG / JPG / WEBP / SVG) */
function mzUnggahSampulKitab(inputEl) {
  if (!kitabTerpilih || !inputEl || !inputEl.files || !inputEl.files[0]) return;
  const file = inputEl.files[0];
  const okType = /^image\/(png|jpe?g|webp|svg\+xml)$/i.test(file.type) || /\.(png|jpe?g|webp|svg)$/i.test(file.name);
  if (!okType) {
    mzShowToast("Format sampul harus PNG, JPG, WEBP, atau SVG.");
    inputEl.value = "";
    return;
  }
  const bookKey = mzGetBookKey(kitabTerpilih);
  const reader = new FileReader();
  reader.onload = function() {
    const raw = String(reader.result || "");
    const simpan = function(finalUrl) {
      const covers = Object.assign({}, window.__mzCoverMemCache || mzLoadJson(MZ_BOOK_COVERS_KEY, {}));
      covers[bookKey] = finalUrl;
      window.__mzCoverMemCache = covers;
      const ok = mzSaveJson(MZ_BOOK_COVERS_KEY, covers);
      pilihKitabByKey(bookKey);
      if (ok) mzShowToast("Sampul kitab berhasil dikompres & disimpan.");
      inputEl.value = "";
    };
    if (/^image\/svg\+xml/i.test(file.type) || /\.svg$/i.test(file.name)) {
      simpan(raw);
    } else {
      mzCompressCoverDataUrl(raw, simpan);
    }
  };
  reader.readAsDataURL(file);
}
window.mzUnggahSampulKitab = mzUnggahSampulKitab;

function mzResetSampulKitab() {
  if (!kitabTerpilih) return;
  const covers = mzLoadJson(MZ_BOOK_COVERS_KEY, {});
  delete covers[mzGetBookKey(kitabTerpilih)];
  mzSaveJson(MZ_BOOK_COVERS_KEY, covers);
  pilihKitabByKey(mzGetBookKey(kitabTerpilih));
  mzShowToast("Sampul dikembalikan ke bawaan.");
}
window.mzResetSampulKitab = mzResetSampulKitab;

function pilihKitabByKey(key) {
  const data = window.koleksiSedangDitampilkan || [];
  const idx = data.findIndex(function(item) { return mzGetBookKey(item) === key; });
  if (idx !== -1) pilihKitab(idx);
}

window.MZAI_MODULES.maktabah = function(content) {
  document.body.classList.add("in-maktabah");
  const btnOuterBack = document.getElementById("btnPageBack");
  if (btnOuterBack) btnOuterBack.style.display = "none";

  kitabTerpilih = null;
  window.kategoriAktifMaktabah = "SEMUA";

  content.innerHTML = `
    <div class="mz-exp-root">
      <div class="mz-exp-topbar">
        <div class="mz-exp-title-group">
          <span class="mz-exp-badge">MAKTABAH</span>
          <div>
            <h2>MAKTABAH DIGITAL</h2>
            <p>Perpustakaan Digital Kitab Turats</p>
          </div>
        </div>
        <button type="button" class="mz-exp-back-btn" onclick="handlePageBack()">← Kembali</button>
      </div>

      <div class="mz-exp-cmdbar">
        <div class="mz-exp-cmds">
          <button type="button" class="mz-exp-cmd is-muted" id="mzExpCmdBaca" onclick="bukaFiturKitab('baca')" title="Baca Kitab">
            <span class="mz-exp-cmd-ico" aria-hidden="true">📖</span>
            <span>Baca</span>
          </button>
          <button type="button" class="mz-exp-cmd is-muted" id="mzExpCmdCari" onclick="bukaFiturKitab('cari')" title="Pencarian Kata">
            <span class="mz-exp-cmd-ico" aria-hidden="true">🔎</span>
            <span>Cari</span>
          </button>
          <button type="button" class="mz-exp-cmd" id="mzExpCmdKitabBaru" onclick="mzAksiTambahFileKitab()" title="Tambah File Kitab Baru">
            <span class="mz-exp-cmd-ico" aria-hidden="true">📄</span>
            <span>Kitab Baru</span>
          </button>
          <button type="button" class="mz-exp-cmd" id="mzExpCmdTambah" onclick="bukaFiturKitab('tambah')" title="Tambah / Edit Teks (AI OCR Kamera)">
            <span class="mz-exp-cmd-ico" aria-hidden="true">📷</span>
            <span>OCR</span>
          </button>
          <button type="button" class="mz-exp-cmd" id="mzExpCmdConv" onclick="mzBukaPanelKonverter && mzBukaPanelKonverter('maktabah')" title="Konverter Dokumen (DOCX/PDF/TXT/MD/CSV ↔ JSON Database)">
            <span class="mz-exp-cmd-ico" aria-hidden="true">🔄</span>
            <span>Konverter</span>
          </button>
          <span class="mz-exp-cmd-sep" aria-hidden="true"></span>
          <button type="button" class="mz-exp-cmd is-muted" id="mzExpCmdSalin" onclick="mzAksiSalinKitab()" title="Salin Info Kitab">
            <span class="mz-exp-cmd-ico" aria-hidden="true">📋</span>
            <span>Salin</span>
          </button>
          <button type="button" class="mz-exp-cmd is-muted" id="mzExpCmdPindah" onclick="mzAksiPindahKitab()" title="Pindahkan Kitab ke Folder Lain">
            <span class="mz-exp-cmd-ico" aria-hidden="true">📁</span>
            <span>Pindah</span>
          </button>
          <button type="button" class="mz-exp-cmd is-muted" id="mzExpCmdUbah" onclick="mzAksiUbahNamaKitab()" title="Ubah Judul Kitab">
            <span class="mz-exp-cmd-ico" aria-hidden="true">✏️</span>
            <span>Ubah</span>
          </button>
          <button type="button" class="mz-exp-cmd" id="mzExpCmdHapus" onclick="mzAksiHapusFolderAktif()" title="Hapus Folder Manual">
            <span class="mz-exp-cmd-ico" aria-hidden="true">🗑️</span>
            <span>Hapus</span>
          </button>
        </div>
        <div class="mz-exp-crumb-wrap" id="mzExpBreadcrumb">
          <span>🏠 Maktabah</span>
          <span class="mz-win11-sep">›</span>
          <strong>Semua Kitab</strong>
        </div>
      </div>

      <div class="mz-exp-grid">
        <aside class="mz-exp-pane mz-exp-nav" aria-label="Folder Koleksi Kitab">
          <div class="mz-exp-pane-head">FOLDER KOLEKSI</div>
          <div class="mz-exp-nav-scroll" id="mzExpNavScroll"></div>
        </aside>

        <section class="mz-exp-pane mz-exp-list" aria-label="Isi Folder Kitab">
          <div class="mz-exp-pane-head">
            <span id="mzExpListTitle">ISI FOLDER · SEMUA KITAB</span>
          </div>
          <div class="mz-exp-list-scroll" id="daftarKitabList">
            <div class="mz-exp-empty">Memuat koleksi kitab...</div>
          </div>
        </section>

        <aside class="mz-exp-pane mz-exp-preview" aria-label="Pratinjau Sampul Kitab">
          <div class="mz-exp-pane-head">
            <span id="mzExpPreviewTitle">PRATINJAU SAMPUL KITAB</span>
          </div>
          <div class="mz-exp-preview-scroll" id="daftarKitab">
            <div class="mz-exp-empty-preview">
              <span class="mz-exp-empty-ico" aria-hidden="true">📚</span>
              <strong>Belum ada kitab dipilih</strong>
              <p>Pilih folder di kiri, lalu klik salah satu kitab di tengah untuk menampilkan sampul &amp; detail kitab.</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `;

  mzRenderNavTree();
  muatKatalogKitab();

  content.onclick = function(event) {
    if (event.target.closest(".mz-exp-add-folder-btn")) return;
    const navBtn = event.target.closest(".mz-exp-nav-item[data-kategori]");
    if (!navBtn) return;
    content.querySelectorAll(".mz-exp-nav-item").forEach(function(b) { b.classList.remove("active"); });
    navBtn.classList.add("active");
    const kategori = navBtn.dataset.kategori;
    const jenis = navBtn.dataset.jenis || "";
    window.kategoriAktifMaktabah = kategori;
    if (kategori === "SEMUA") {
      tampilkanKatalogKitab(mzApplyLocalOverrides(window.dataKoleksiKitab || []), "Semua Kitab");
    } else {
      filterKategori(kategori, jenis);
    }
  };
};


let kitabTerpilih = null;



/* ===== SINKRONISASI KATALOG & HALAMAN KITAB KE HUGGING FACE ===== */
window.mzHfKitabWorkerBase = function() {
  const cfg = window.MZ_CONFIG || {};
  return String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").replace(/\/+$/, "");
};

window.mzHfLoadIndeksKitab = async function(forceRefresh) {
  try {
    const r = await fetch(window.mzHfKitabWorkerBase() + "/api/kitab/indeks" + (forceRefresh ? "?refresh=1" : ""));
    if (!r.ok) return [];
    const data = await r.json().catch(function() { return null; });
    return (data && data.ok && Array.isArray(data.items)) ? data.items : [];
  } catch (e) { return []; }
};

window.mzHfLoadHalamanKitab = async function(idKitab, halaman) {
  if (!idKitab) return null;
  try {
    let u = window.mzHfKitabWorkerBase() + "/api/kitab/halaman?id=" + encodeURIComponent(idKitab);
    if (halaman) u += "&hal=" + encodeURIComponent(halaman);
    const r = await fetch(u);
    if (!r.ok) return null;
    const data = await r.json().catch(function() { return null; });
    return (data && data.ok) ? data : null;
  } catch (e) { return null; }
};

window.mzHfSimpanKitab = async function(kitabMeta, halamanObj) {
  const user = (typeof window.mzPnGetUser === "function") ? window.mzPnGetUser() : null;
  if (!user || !kitabMeta || !(kitabMeta.judul || kitabMeta.JUDUL_KITAB)) {
    return { ok: false, skipped: true, reason: "Belum login Google" };
  }
  const baseUrl = window.mzHfKitabWorkerBase() + "/api/kitab/simpan";
  const mkHeaders = { "Content-Type": "application/json", "Authorization": "Bearer " + user.token };
  const judulSingkat = String(kitabMeta.judul || kitabMeta.JUDUL_KITAB || "Kitab").slice(0, 32);
  const pageKeys = (halamanObj && typeof halamanObj === "object") ? Object.keys(halamanObj) : [];

  // Mode bertahap (chunked 40 hal/request) untuk kitab sangat besar agar RAM WebView & CPU Worker tidak crash
  const CHUNK_SIZE = 40;
  if (pageKeys.length > 50) {
    const totalBatch = Math.ceil(pageKeys.length / CHUNK_SIZE);
    let lastData = null;
    try {
      for (let b = 0; b < totalBatch; b++) {
        const sliceKeys = pageKeys.slice(b * CHUNK_SIZE, (b + 1) * CHUNK_SIZE);
        const batchObj = {};
        for (let k = 0; k < sliceKeys.length; k++) {
          batchObj[sliceKeys[k]] = halamanObj[sliceKeys[k]];
        }
        const pct = Math.round(((b + 1) / totalBatch) * 100);
        const lbl = "Batch " + (b + 1) + "/" + totalBatch + " · " + judulSingkat;
        if (typeof window.mzUpdateUploadBox === "function") {
          window.mzUpdateUploadBox(lbl, Math.max(2, Math.round((b / totalBatch) * 100)),
            "Mengirim hal. " + (b * CHUNK_SIZE + 1) + "–" + Math.min(pageKeys.length, (b + 1) * CHUNK_SIZE) + " dari " + pageKeys.length + "...");
        }
        const metaCopy = Object.assign({}, kitabMeta, { totalHalaman: pageKeys.length });
        const bodyStr = JSON.stringify({ kitab: metaCopy, halaman: batchObj });
        const r = await fetch(baseUrl, { method: "POST", headers: mkHeaders, body: bodyStr });
        lastData = await r.json().catch(function() { return null; });
        if (r.status === 401 && typeof window.mzPnHandleAuth401 === "function") {
          window.mzPnHandleAuth401((lastData && lastData.error) || "Sesi Google kedaluwarsa. Login ulang.");
          return lastData || { ok: false, error: "HTTP 401" };
        }
        if (!r.ok || !(lastData && lastData.ok)) {
          const errMsg = (lastData && lastData.error) || ("HTTP " + r.status);
          if (typeof window.mzUpdateUploadBox === "function") {
            window.mzUpdateUploadBox("✕ Gagal di Batch " + (b + 1) + "/" + totalBatch, pct, errMsg, "linear-gradient(90deg,#b83232,#e05a5a)");
            if (typeof window.mzHideUploadBox === "function") window.mzHideUploadBox(4000);
          }
          return { ok: false, error: "Gagal di batch " + (b + 1) + "/" + totalBatch + ": " + errMsg };
        }
        // Beri napas event loop agar UI Android WebView tidak freeze/ANR
        await new Promise(function(res) { setTimeout(res, 60); });
      }
      if (typeof window.mzUpdateUploadBox === "function") {
        window.mzUpdateUploadBox("✓ " + judulSingkat, 100, pageKeys.length + " halaman tersimpan (" + totalBatch + " batch)", "linear-gradient(90deg,#2fa36b,#57cc99)");
        if (typeof window.mzHideUploadBox === "function") window.mzHideUploadBox(2200);
      }
      if (typeof mzShowToast === "function") {
        mzShowToast("☁ " + pageKeys.length + " halaman tersinkron bertahap (" + totalBatch + " batch)");
      }
      return lastData || { ok: true, batches: totalBatch };
    } catch (e) {
      return { ok: false, error: e.message || String(e) };
    }
  }

  // Kitab kecil (<= 50 halaman): 1x kirim dengan progress bar real-time
  try {
    const payload = { kitab: kitabMeta };
    if (pageKeys.length) payload.halaman = halamanObj;
    const mkBody = JSON.stringify(payload);
    const mkLabel = "Upload Kitab: " + judulSingkat;
    const r = (typeof window.mzUploadJsonWithProgress === "function")
      ? await window.mzUploadJsonWithProgress(baseUrl, mkHeaders, mkBody, mkLabel)
      : await fetch(baseUrl, { method: "POST", headers: mkHeaders, body: mkBody });
    const data = await r.json().catch(function() { return null; });
    if (r.status === 401 && typeof window.mzPnHandleAuth401 === "function") {
      window.mzPnHandleAuth401((data && data.error) || "Sesi Google kedaluwarsa. Login ulang untuk menyimpan kitab.");
      return data || { ok: false, error: "HTTP 401" };
    }
    if (data && data.ok && typeof mzShowToast === "function") {
      mzShowToast("☁ Kitab tersinkron ke Hugging Face (" + user.email + ")");
    }
    return data || { ok: false, error: "HTTP " + r.status };
  } catch (e) {
    return { ok: false, error: e.message || String(e) };
  }
};

window.mzHfHapusKitab = async function(idKitab, judulKitab) {
  const user = (typeof window.mzPnGetUser === "function") ? window.mzPnGetUser() : null;
  if (!user) {
    if (typeof mzShowToast === "function") {
      mzShowToast("Kitab dihapus lokal. Login Google untuk ikut menghapus dari Hugging Face.");
    }
    return { ok: false, skipped: true };
  }
  try {
    const r = await fetch(window.mzHfKitabWorkerBase() + "/api/kitab/hapus", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + user.token
      },
      body: JSON.stringify({ id: idKitab || "", judul: judulKitab || "" })
    });
    const data = await r.json().catch(function() { return null; });
    if (r.status === 401 && typeof window.mzPnHandleAuth401 === "function") {
      window.mzPnHandleAuth401((data && data.error) || "Sesi Google kedaluwarsa. Login ulang untuk menghapus kitab.");
      return data || { ok: false, error: "HTTP 401" };
    }
    if (r.ok && data && data.ok && data.deleted) {
      if (typeof mzShowToast === "function") mzShowToast("☁ Kitab dihapus dari Hugging Face");
    } else if (data && data.error && typeof mzShowToast === "function") {
      mzShowToast("Hapus HF: " + data.error);
    }
    return data || { ok: false, error: "HTTP " + r.status };
  } catch (e) {
    if (typeof mzShowToast === "function") mzShowToast("Hapus HF gagal: " + (e.message || e));
    return { ok: false, error: e.message || String(e) };
  }
};

function mzGabungKoleksiDenganHf(gasItems, hfItems) {
  const norm = function(s) {
    return String(s || "").toLowerCase().replace(/\s+/g, " ").trim();
  };
  const getId = function(k) {
    return norm(k && (k.ID_KITAB || k.id));
  };
  const getSig = function(k) {
    const j = norm(k && (k.JUDUL_KITAB || k.judul));
    const p = norm(k && (k.PENGARANG || k.PENULIS || k.penulis || k.pengarang));
    return j ? (j + "|" + p) : "";
  };
  const hasil = [];
  const seenIds = new Set();
  const seenSigs = new Set();
  const pushUnique = function(item) {
    if (!item) return;
    const id = getId(item);
    const sig = getSig(item);
    if (!id && !sig) return;
    if ((id && seenIds.has(id)) || (sig && seenSigs.has(sig))) return;
    if (id) seenIds.add(id);
    if (sig) seenSigs.add(sig);
    hasil.push(item);
  };
  (Array.isArray(gasItems) ? gasItems : []).forEach(pushUnique);
  (Array.isArray(hfItems) ? hfItems : []).forEach(pushUnique);
  return hasil;
}

function muatKatalogKitab() {
  const list = document.getElementById("daftarKitabList");
  if (!list) return;
  list.innerHTML = `<div class="mz-exp-empty">Memuat koleksi kitab...</div>`;
  const deletedIds = new Set(mzLoadJson("mzai_deleted_books_v1", []).map(String));
  const terapkanHasil = function(hfList) {
    const customLocal = mzLoadJson(MZ_CUSTOM_BOOKS_KEY, []);
    const gabung = mzGabungKoleksiDenganHf(customLocal, hfList || []).filter(function(b) {
      return !deletedIds.has(String((b && b.ID_KITAB) || ""));
    });
    window.dataKoleksiKitab = gabung;
    mzUpdateFolderCounts();
    const btnAll = document.querySelector('.mz-exp-nav-item[data-kategori="SEMUA"]');
    if (btnAll) btnAll.classList.add("active");
    if (gabung.length) {
      tampilkanKatalogKitab(mzApplyLocalOverrides(gabung), "Semua Kitab");
    } else {
      list.innerHTML = `<div class="mz-exp-empty">Belum ada kitab. Klik <strong>Kitab Baru</strong> untuk menambahkan kitab pertama.</div>`;
    }
  };
  window.mzHfLoadIndeksKitab(false).then(function(hfList) {
    terapkanHasil(hfList || []);
  }).catch(function() {
    terapkanHasil([]);
  });
}


function filterKategori(kategori, jenis) {
  const semua = mzApplyLocalOverrides(window.dataKoleksiKitab || []);
  const hasil = semua.filter(function(kitab) {
    return (
      mzNormalisasiKategori(kitab.KATEGORI) === mzNormalisasiKategori(kategori) &&
      mzNormalisasiKategori(kitab.JENIS_KOLEKSI) === mzNormalisasiKategori(jenis)
    );
  });
  tampilkanKatalogKitab(hasil, kategori);
}


function tampilkanKatalogKitab(data, kategori) {
  const list = document.getElementById("daftarKitabList");
  const titleEl = document.getElementById("mzExpListTitle");
  const namaKat = kategori || "Semua Kitab";
  if (titleEl) titleEl.textContent = "ISI FOLDER · " + String(namaKat).toUpperCase();
  window.koleksiSedangDitampilkan = data || [];
  mzUpdateBreadcrumb(namaKat, kitabTerpilih ? kitabTerpilih.JUDUL_KITAB : "", "", (data || []).length);

  if (!list) return;
  if (!data || !data.length) {
    list.innerHTML = `<div class="mz-exp-empty">Belum ada kitab dalam folder <b>${escapeHTML(namaKat)}</b>.</div>`;
    return;
  }
  list.innerHTML = data.map(function(kitab, index) {
    const aktif = kitabTerpilih && mzGetBookKey(kitabTerpilih) === mzGetBookKey(kitab) ? " active" : "";
    return `
      <div class="mz-exp-file-row${aktif}" role="button" tabindex="0" data-pilih-kitab="${index}">
        <span class="mz-exp-file-doc" aria-hidden="true"></span>
        <span class="mz-exp-file-meta">
          <strong>${escapeHTML(kitab.JUDUL_KITAB || "Tanpa Judul")}</strong>
          <small>${escapeHTML(kitab.PENGARANG || "-")} · ${escapeHTML(kitab.JUMLAH_JILID || 0)} jilid</small>
        </span>
      </div>
    `;
  }).join("");

  list.onclick = function(event) {
    const row = event.target.closest("[data-pilih-kitab]");
    if (!row) return;
    pilihKitab(Number(row.dataset.pilihKitab));
  };
}


const MZ_BOOK_META_KEY = "mzai_book_meta_v1";

function mzApplyBookMetaOverride(kitab) {
  if (!kitab || typeof mzLoadJson !== "function" || typeof mzGetBookKey !== "function") return kitab;
  try {
    const map = mzLoadJson(MZ_BOOK_META_KEY, {});
    const ov = map[mzGetBookKey(kitab)];
    if (ov && typeof ov === "object") {
      Object.assign(kitab, ov);
    }
  } catch (e) {}
  return kitab;
}

window.mzToggleEditInfoKitab = function() {
  const box = document.getElementById("mzExpMetaEditor");
  if (!box) return;
  const open = box.style.display === "none" || !box.style.display;
  box.style.display = open ? "block" : "none";
  if (open) {
    const inp = document.getElementById("mzEdJudul");
    if (inp) inp.focus();
  }
};

window.mzSimpanEditInfoKitab = function() {
  if (!kitabTerpilih) return;
  const key = mzGetBookKey(kitabTerpilih);
  const patch = {
    JUDUL_KITAB: (document.getElementById("mzEdJudul")?.value || "").trim() || kitabTerpilih.JUDUL_KITAB || "Tanpa Judul",
    PENGARANG: (document.getElementById("mzEdPengarang")?.value || "").trim(),
    PENERBIT: (document.getElementById("mzEdPenerbit")?.value || "").trim(),
    TAHUN_TERBIT: (document.getElementById("mzEdTahun")?.value || "").trim(),
    JUMLAH_JILID: (document.getElementById("mzEdJilid")?.value || "").trim() || "1",
    KATEGORI: (document.getElementById("mzEdKategori")?.value || "").trim() || kitabTerpilih.KATEGORI || ""
  };
  Object.assign(kitabTerpilih, patch);
  const map = mzLoadJson(MZ_BOOK_META_KEY, {});
  map[key] = Object.assign({}, map[key] || {}, patch);
  try { localStorage.setItem(MZ_BOOK_META_KEY, JSON.stringify(map)); } catch (e) {}

  // Sinkronkan juga jika merupakan kitab buatan sendiri (mzai_custom_books_v1)
  try {
    const customList = JSON.parse(localStorage.getItem("mzai_custom_books_v1") || "[]");
    const ci = customList.findIndex(function(c) { return String(c.ID_KITAB) === String(kitabTerpilih.ID_KITAB); });
    if (ci !== -1) {
      customList[ci] = Object.assign({}, customList[ci], patch);
      localStorage.setItem("mzai_custom_books_v1", JSON.stringify(customList));
    }
  } catch (e) {}

  const data = window.koleksiSedangDitampilkan || [];
  const idx = data.indexOf(kitabTerpilih);
  // Perbarui tampilan daftar tengah bila ada
  const row = idx !== -1 ? document.querySelector(`.mz-exp-file-row[data-pilih-kitab="${idx}"]`) : null;
  if (row) {
    const tEl = row.querySelector("strong, .mz-exp-file-title");
    if (tEl) tEl.textContent = patch.JUDUL_KITAB;
    const sEl = row.querySelector("small, .mz-exp-file-sub");
    if (sEl) sEl.textContent = (patch.PENGARANG || "-") + " · " + (patch.JUMLAH_JILID || 1) + " jilid";
  }
  if (typeof mzShowToast === "function") mzShowToast("Informasi kitab disimpan.");
  pilihKitab(idx !== -1 ? idx : 0);
};

function pilihKitab(index) {
  const data = window.koleksiSedangDitampilkan || [];
  kitabTerpilih = data[index];
  if (!kitabTerpilih) return;
  mzApplyBookMetaOverride(kitabTerpilih);

  const list = document.getElementById("daftarKitabList");
  if (list) {
    list.querySelectorAll(".mz-exp-file-row").forEach(function(r) {
      r.classList.toggle("active", Number(r.dataset.pilihKitab) === index);
    });
  }

  const pTitle = document.getElementById("mzExpPreviewTitle");
  if (pTitle) pTitle.textContent = "PRATINJAU SAMPUL KITAB";
  mzUpdateCmdState();
  mzUpdateBreadcrumb(window.kategoriAktifMaktabah === "SEMUA" ? "Semua Kitab" : (kitabTerpilih.KATEGORI || ""), kitabTerpilih.JUDUL_KITAB, "", data.length);

  const daftar = document.getElementById("daftarKitab");
  if (!daftar) return;

  const covers = mzLoadJson(MZ_BOOK_COVERS_KEY, {});
  const customCover = covers[mzGetBookKey(kitabTerpilih)] || "";

  const coverHtml = customCover
    ? `<img src="${customCover}" alt="Sampul ${escapeHTML(kitabTerpilih.JUDUL_KITAB)}" class="mz-exp-cover-img">`
    : `
      <div class="mz-exp-cover-default">
        <div class="mz-exp-cover-orn">✦ ${escapeHTML(kitabTerpilih.KATEGORI || "KITAB TURATS")} ✦</div>
        <div class="mz-exp-cover-title">${escapeHTML(kitabTerpilih.JUDUL_KITAB || "Tanpa Judul")}</div>
        <div class="mz-exp-cover-line"></div>
        <div class="mz-exp-cover-author">${escapeHTML(kitabTerpilih.PENGARANG || "-")}</div>
        <div class="mz-exp-cover-footer">MAKTABAH ZUHRY</div>
      </div>
    `;

  daftar.innerHTML = `
    <div class="mz-exp-preview-card">
      <div class="mz-exp-cover-stage">
        <div class="mz-exp-cover-frame">${coverHtml}</div>
        <div class="mz-exp-cover-actions">
          <label class="mz-exp-cover-upload-btn" title="Unggah sampul format PNG atau SVG">
            🖼️ Unggah Sampul (PNG / SVG)
            <input type="file" accept=".png,.svg,image/png,image/svg+xml" style="display:none" onchange="mzUnggahSampulKitab(this)">
          </label>
          <button type="button" class="mz-exp-cover-edit-btn" onclick="mzToggleEditInfoKitab()" title="Edit atau tambah informasi kitab">✎ Edit Info</button>
          ${customCover ? `<button type="button" class="mz-exp-cover-reset-btn" onclick="mzResetSampulKitab()">Reset</button>` : ""}
        </div>
      </div>

      <div class="mz-exp-editorial-info">
        <h4 class="mz-exp-ed-title">${escapeHTML(kitabTerpilih.JUDUL_KITAB || "Tanpa Judul")}</h4>
        <div class="mz-exp-ed-author">${escapeHTML(kitabTerpilih.PENGARANG || "Pengarang belum diisi")}</div>
        <div class="mz-exp-ed-line"></div>
        <div class="mz-exp-ed-facts">
          <span>${escapeHTML(kitabTerpilih.PENERBIT || "Penerbit -")}</span>
          <i aria-hidden="true">·</i>
          <span>${escapeHTML(kitabTerpilih.TAHUN_TERBIT || "Tahun -")}</span>
          <i aria-hidden="true">·</i>
          <span>${escapeHTML(kitabTerpilih.JUMLAH_JILID || 1)} Jilid</span>
          ${kitabTerpilih.KATEGORI ? `<i aria-hidden="true">·</i><span>${escapeHTML(kitabTerpilih.KATEGORI)}</span>` : ""}
        </div>
      </div>

      <div class="mz-exp-meta-editor" id="mzExpMetaEditor" style="display:none;">
        <div class="mz-exp-ed-grid">
          <label><span>Judul Kitab</span><input id="mzEdJudul" type="text" value="${escapeHTML(kitabTerpilih.JUDUL_KITAB || "")}"></label>
          <label><span>Pengarang / Muallif</span><input id="mzEdPengarang" type="text" value="${escapeHTML(kitabTerpilih.PENGARANG || "")}"></label>
          <label><span>Penerbit</span><input id="mzEdPenerbit" type="text" value="${escapeHTML(kitabTerpilih.PENERBIT || "")}"></label>
          <label><span>Tahun Terbit</span><input id="mzEdTahun" type="text" value="${escapeHTML(kitabTerpilih.TAHUN_TERBIT || "")}"></label>
          <label><span>Jumlah Jilid</span><input id="mzEdJilid" type="number" min="1" value="${escapeHTML(String(kitabTerpilih.JUMLAH_JILID || 1))}"></label>
          <label><span>Kategori / Fan</span><input id="mzEdKategori" type="text" value="${escapeHTML(kitabTerpilih.KATEGORI || "")}"></label>
        </div>
        <div class="mz-exp-ed-actions">
          <button type="button" class="mz-exp-ed-save" onclick="mzSimpanEditInfoKitab()">💾 Simpan Perubahan</button>
          <button type="button" class="mz-exp-ed-cancel" onclick="mzToggleEditInfoKitab()">Batal</button>
        </div>
      </div>
    </div>
  `;
}


function kembaliKeDaftarKitab() {
  tampilkanKatalogKitab(
    window.koleksiSedangDitampilkan || [],
    window.kategoriAktifMaktabah === "SEMUA" ? "Semua Kitab" : (kitabTerpilih ? kitabTerpilih.KATEGORI : "")
  );
}


function pilihKitabKembali() {
  if (!kitabTerpilih) {
    const daftar = document.getElementById("daftarKitab");
    const pTitle = document.getElementById("mzExpPreviewTitle");
    if (pTitle) pTitle.textContent = "PRATINJAU SAMPUL KITAB";
    if (daftar) {
      daftar.innerHTML = `
        <div class="mz-exp-empty-preview">
          <span class="mz-exp-empty-ico" aria-hidden="true">📚</span>
          <strong>Belum ada kitab dipilih</strong>
          <p>Pilih folder di kiri, lalu klik salah satu kitab di tengah untuk menampilkan sampul &amp; detail kitab.</p>
        </div>
      `;
    }
    return;
  }
  pilihKitabByKey(mzGetBookKey(kitabTerpilih));
}


function buatHtmlPanelOcrKitabMaktabah() {
  return `
    <div id="panelOcrKitabMaktabah" class="mz-exp-ocr-clean">
      <div class="mz-exp-ocr-desc">
        Konversi <strong>foto halaman</strong> maupun <strong>PDF kitab hasil scan</strong> menjadi teks editable. Mode <strong>Pembaca AI</strong> dan <strong>OCR</strong> saling melengkapi: gunakan AI untuk hasil foto/scan Arab yang rumit, atau OCR cepat tanpa kuota API.
      </div>
      <div class="mz-exp-ocr-inputs">
        <input id="ocrJudulKitab" type="text" placeholder="Judul kitab (mis. Fathul Qarib)...">
        <input id="ocrHalamanKitab" type="number" min="1" placeholder="Hal.">
      </div>
      <div class="mz-ocr-mode-bar">
        <label for="modeBacaOcrKitab">Mode Pembaca:</label>
        <select id="modeBacaOcrKitab" class="mz-ocr-mode-select">
          <option value="auto" selected>🤝 Auto (AI Vision + Fallback OCR)</option>
          <option value="ai">🧠 Pembaca Halaman AI (Akurat untuk Scan/Arab)</option>
          <option value="ocr">🔤 OCR Cepat (Tesseract / Teks PDF)</option>
        </select>
      </div>
      <div class="mz-exp-ocr-row mz-exp-ocr-row-3">
        <label class="mz-exp-ocr-btn">
          <span>📷</span><span>Foto Kamera</span>
          <input id="inputKameraOcrKitab" type="file" accept="image/*" capture="environment" style="display:none" onchange="jalankanOcrFotoKitabMaktabah(this.files[0]); this.value='';">
        </label>
        <label class="mz-exp-ocr-btn">
          <span>🖼️</span><span>Gambar</span>
          <input id="inputFileOcrKitab" type="file" accept="image/*" style="display:none" onchange="jalankanOcrFotoKitabMaktabah(this.files[0]); this.value='';">
        </label>
        <label class="mz-exp-ocr-btn mz-exp-ocr-btn-pdf">
          <span>📄</span><span>Upload PDF</span>
          <input id="inputPdfOcrKitab" type="file" accept="application/pdf,.pdf" style="display:none" onchange="tanganiUploadPdfKitabMaktabah(this.files[0]); this.value='';">
        </label>
      </div>
      <div id="mzPdfNavBar" class="mz-pdf-nav-bar" style="display:none;">
        <div class="mz-pdf-nav-info">
          <span id="mzPdfNamaFile">PDF</span>
          <strong id="mzPdfInfoHal">Hal. 1 / 1</strong>
        </div>
        <div class="mz-pdf-nav-actions">
          <button type="button" class="mz-exp-ocr-btn mz-exp-ocr-btn-sub" onclick="geserHalamanPdfMaktabah(-1)">◀</button>
          <button type="button" class="mz-exp-ocr-btn mz-exp-ocr-btn-sub" onclick="bacaPdfHalamanAktifMaktabah()">🧠 Baca Hal. Ini</button>
          <button type="button" class="mz-exp-ocr-btn mz-exp-ocr-btn-sub" onclick="bacaPdfRentangMaktabah()">📑 Baca +5 Hal.</button>
          <button type="button" class="mz-exp-ocr-btn mz-exp-ocr-btn-sub" onclick="geserHalamanPdfMaktabah(1)">▶</button>
        </div>
      </div>
      <div class="mz-ocr-preview-wrap" style="display:none;margin-bottom:8px;padding:8px;border-radius:10px;border:1px dashed var(--pk-border-strong);text-align:center;">
        <div id="labelPreviewOcrKitab" style="font-size:11.5px;color:var(--pk-accent);margin-bottom:6px;">Pratinjau Halaman Asli (untuk mencocokkan hasil teks)</div>
        <img id="previewOcrKitab" alt="Pratinjau halaman kitab" style="max-width:100%;max-height:220px;border-radius:8px;display:none;margin:0 auto;">
      </div>
      <div id="statusOcrKitab" class="mz-exp-ocr-status">Status: Siap menerima foto atau PDF halaman kitab.</div>
      <div class="mz-exp-ocr-row mz-exp-ocr-row-5">
        <button type="button" class="mz-exp-ocr-btn mz-exp-ocr-btn-sub" onclick="koreksiTeksOcrDenganAiMaktabah()">🧠 Koreksi AI</button>
        <button type="button" class="mz-exp-ocr-btn mz-exp-ocr-btn-sub" onclick="MZEditorTools && MZEditorTools.rapikanTeksOCR('hasilOcrKitab','statusOcrKitab')">🧹 Rapikan</button>
        <button type="button" class="mz-exp-ocr-btn mz-exp-ocr-btn-sub" onclick="MZEditorTools && MZEditorTools.bersihkanArtefakOCR('hasilOcrKitab','statusOcrKitab')">✨ Hapus Aneh</button>
        <button type="button" class="mz-exp-ocr-btn mz-exp-ocr-btn-sub" onclick="toggleHarakatTeksOcrKitab()">◌ Harakat</button>
        <button type="button" class="mz-exp-ocr-btn mz-exp-ocr-btn-sub" onclick="simpanKataTerpilihKeKamus('hasilOcrKitab','statusOcrKitab')">📖 + Kamus</button>
      </div>
      <textarea id="hasilOcrKitab" dir="rtl" placeholder="Teks hasil pembacaan AI atau OCR kitab akan muncul di sini dan bebas Anda seleksi/edit sebelum disimpan..." class="mz-exp-ocr-textarea"></textarea>
      <label class="mz-exp-ocr-check">
        <input id="cekVerifikasiOcrKitab" type="checkbox">
        <span>Saya sudah memeriksa &amp; mengedit teks ini (siap disimpan / diindeks)</span>
      </label>
      <div class="mz-exp-ocr-row mz-exp-ocr-row-4">
        <button type="button" class="mz-exp-ocr-btn" onclick="MZEditorTools && MZEditorTools.salinTeks('hasilOcrKitab','statusOcrKitab')">📋 Salin</button>
        <button type="button" class="mz-exp-ocr-btn" onclick="kirimOcrKeEditorKitab()">✍️ Ke Editor</button>
        <button type="button" class="mz-exp-ocr-btn" onclick="simpanOcrKitabKeDrive()">☁️ Simpan Drive</button>
        <button type="button" class="mz-exp-ocr-btn" onclick="indeksOcrKitabKeIbarat()">🔍 Indeks Ibarat</button>
      </div>
    </div>
  `;
}
window.buatHtmlPanelOcrKitabMaktabah = buatHtmlPanelOcrKitabMaktabah;

function bukaFiturKitab(jenis) {
  const daftar = document.getElementById("daftarKitab");
  const pTitle = document.getElementById("mzExpPreviewTitle");
  if (!daftar) return;

  if (jenis === "tambah") {
    if (pTitle) pTitle.textContent = "TAMBAH / EDIT KITAB";
    mzUpdateBreadcrumb(window.kategoriAktifMaktabah === "SEMUA" ? "Semua Kitab" : (kitabTerpilih ? kitabTerpilih.KATEGORI : ""), kitabTerpilih ? kitabTerpilih.JUDUL_KITAB : "", "Tambah / Edit Kitab");
    daftar.innerHTML = `
      <div class="mz-exp-ocr-header">
        <h3>TAMBAH / EDIT KITAB</h3>
        <div class="mz-exp-ocr-subtitle">${kitabTerpilih ? escapeHTML(kitabTerpilih.JUDUL_KITAB) : "Kamera / Foto Kitab (AI OCR)"}</div>
      </div>
      ${buatHtmlPanelOcrKitabMaktabah()}
    `;
    const inpJudul = document.getElementById("ocrJudulKitab");
    if (inpJudul && kitabTerpilih && kitabTerpilih.JUDUL_KITAB) inpJudul.value = kitabTerpilih.JUDUL_KITAB;
    return;
  }

  if (!kitabTerpilih) {
    mzShowToast("Pilih kitab terlebih dahulu.");
    if (pTitle) pTitle.textContent = "PRATINJAU SAMPUL KITAB";
    daftar.innerHTML = `
      <div class="mz-exp-empty-preview">
        <span class="mz-exp-empty-ico" aria-hidden="true">📘</span>
        <strong>Pilih kitab terlebih dahulu</strong>
        <p>Klik salah satu kitab di panel tengah untuk membuka fitur <b>${jenis === "baca" ? "Baca Kitab" : "Pencarian Kata"}</b>.</p>
      </div>
    `;
    return;
  }

  const judul = escapeHTML(kitabTerpilih.JUDUL_KITAB);
  if (jenis === "cari" && pTitle) {
    pTitle.textContent = "PENCARIAN KATA";
    mzUpdateBreadcrumb(window.kategoriAktifMaktabah === "SEMUA" ? "Semua Kitab" : (kitabTerpilih.KATEGORI || ""), kitabTerpilih.JUDUL_KITAB, "Pencarian Kata");
  }

  if (jenis === "baca") {
    document.body.style.overflow = "hidden";
    const lama = document.getElementById("ruangBacaKitabFullscreen");
    if (lama) lama.remove();


    const overlay = document.createElement("div");
    overlay.id = "ruangBacaKitabFullscreen";
    overlay.innerHTML = `
      <style>
        #ruangBacaKitabFullscreen {
          position: fixed;
          inset: 0;
          z-index: 99999;
          display: flex;
          flex-direction: column;
          width: 100vw;
          height: 100dvh;
          background: var(--pk-bg, radial-gradient(circle at 50% 20%, #0e3d2f 0%, #041c15 100%));
          color: var(--pk-ink, #f5e8c8);
          overflow: hidden;
          box-sizing: border-box;
          transition: width 0.2s ease;
        }
        body.aihub-split-full #ruangBacaKitabFullscreen {
          width: calc(100vw - max(25vw, 310px)) !important;
        }
        .mz-reader-topbar {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 7px 10px;
          background: var(--pk-surface, #06241b);
          border-bottom: 1.5px solid var(--pk-border-strong, rgba(228, 199, 134, 0.38));
          box-shadow: 0 3px 12px rgba(0, 0, 0, 0.22);
          overflow-x: auto;
          overflow-y: hidden;
          scrollbar-width: none;
        }
        .mz-reader-topbar::-webkit-scrollbar { display: none; }
        .mz-reader-back-btn,
        .mz-reader-top-btn,
        .mz-reader-ai-toggle {
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          height: 32px;
          padding: 0 10px;
          border-radius: 999px;
          border: 1px solid var(--pk-border-strong, rgba(228, 199, 134, 0.55));
          background: var(--pk-btn-bg, #165944);
          color: var(--pk-btn-text, #f6e6be);
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 11px;
          font-weight: 800;
          cursor: pointer;
          white-space: nowrap;
        }
        .mz-reader-top-btn {
          background: var(--pk-surface-2, rgba(255,255,255,0.08));
          color: var(--pk-ink, #f6e6be);
          font-weight: 700;
        }
        .mz-reader-top-btn:hover {
          border-color: var(--pk-accent);
          color: var(--pk-accent);
        }
        .mz-reader-toptools {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          flex-shrink: 0;
        }
        .mz-reader-toptools .start-button {
          height: 30px !important;
          padding: 0 9px !important;
          font-size: 10.5px !important;
          border-radius: 999px !important;
          border: 1px solid var(--pk-border-strong) !important;
          background: var(--pk-surface-2) !important;
          color: var(--pk-ink) !important;
          box-shadow: none !important;
          white-space: nowrap !important;
        }
        .mz-reader-title-wrap {
          flex: 1 1 auto;
          min-width: 90px;
          text-align: center;
          padding: 0 4px;
        }
        .mz-reader-title-wrap strong {
          display: block;
          font-family: 'Cinzel', serif;
          font-size: 12px;
          font-weight: 800;
          color: var(--pk-accent, #e4c786);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .mz-reader-stage {
          flex: 1;
          min-height: 0;
          overflow-y: auto;
          overflow-x: hidden;
          -webkit-overflow-scrolling: touch;
          padding: 10px 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        #halamanKitab {
          width: 100%;
          max-width: 960px;
          margin: 0 auto;
        }
        #drawerAnalisisReader {
          display: none;
          width: 100%;
          max-width: 960px;
          margin-top: 12px;
          padding: 14px;
          border-radius: 14px;
          border: 1px solid var(--pk-border-strong);
          background: var(--pk-surface);
          color: var(--pk-ink);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.35);
        }
        .mz-reader-bottomdock {
          flex-shrink: 0;
          max-height: 46vh;
          overflow-y: auto;
          padding: 6px 12px 10px;
          background: var(--pk-surface, #052018);
          border-top: 1.5px solid var(--pk-border-strong, rgba(228, 199, 134, 0.38));
          box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.25);
        }
        .mz-reader-bottomdock #navigasiHalaman {
          max-width: 960px;
          margin: 0 auto !important;
        }
        .mz-reader-bottomdock .mz-ribbon-header {
          display: none !important;
        }
      </style>

      <div class="mz-reader-topbar">
        <button type="button" class="mz-reader-back-btn" onclick="tutupRuangBacaKitab()" title="Kembali">
          <span>←</span><span class="mz-rt-txt">Kembali</span>
        </button>
        <div id="mzReaderSantriBar" style="display:contents;">
          <button type="button" class="mz-reader-top-btn" onclick="toggleHarakatReaderKitab()" title="Toggle Harakat">
            <span>◌</span><span class="mz-rt-txt">Harakat</span>
          </button>
          <button type="button" class="mz-reader-top-btn" onclick="simpanKataTerpilihKeKamus(null,null)" title="+ Draf Kamus">
            <span>📖</span><span class="mz-rt-txt">+ Draf</span>
          </button>
          <button type="button" class="mz-reader-top-btn" onclick="simpanBookmarkCatatanKitab()" title="Bookmark & Ta'liq">
            <span>🔖</span><span class="mz-rt-txt">Ta'liq</span>
          </button>
          <button type="button" class="mz-reader-top-btn" onclick="pinHalamanKitabOffline()" title="Pin Offline">
            <span>📌</span><span class="mz-rt-txt">Pin</span>
          </button>
          <button type="button" class="mz-reader-top-btn" onclick="MZEditorTools && MZEditorTools.eksporCetakPDF(window.judulKitabAktif||'Halaman Kitab', (document.getElementById('isiHalamanArab')||{}).innerHTML||'')" title="Ekspor PDF">
            <span>📄</span><span class="mz-rt-txt">PDF</span>
          </button>
        </div>
        <button type="button" class="mz-reader-top-btn" id="tombolEditorKitabTop" onclick="aktifkanEditorKitab()" title="Edit Kitab">
          <span>✎</span><span class="mz-rt-txt">Edit</span>
        </button>
        <button type="button" class="mz-reader-top-btn" id="tombolSimpanManualKitabTop" style="display:none;" onclick="simpanDokumenKitabSekarang(true)" title="Simpan">
          <span>💾</span><span class="mz-rt-txt">Simpan</span>
        </button>
        <button type="button" class="mz-reader-top-btn" id="tombolResetAsliKitabTop" style="display:none;" onclick="pulihkanNaskahAsliKitab()" title="Naskah Asli">
          <span>↺</span><span class="mz-rt-txt">Asli</span>
        </button>
        <button type="button" class="mz-reader-ai-toggle" onclick="toggleDrawerAnalisisReader()" title="Analisis AI">
          <span>✦</span><span class="mz-rt-txt">Analisis AI</span>
        </button>
      </div>


      <div class="mz-reader-body">
        <aside class="mz-reader-rail mz-reader-rail-left" aria-label="Navigasi dan Editor Kitab">
          <div class="mz-rail-sticky-top">
            <div class="mz-rail-kitab-title" id="mzRailKitabTitle" title="${judul}">${judul}</div>
            <div class="mz-rail-grid2">
              <button type="button" class="mz-rail-btn is-primary" onclick="tutupRuangBacaKitab()">
                <span>←</span><span>Kembali</span>
              </button>
              <button type="button" class="mz-rail-btn is-primary" onclick="window.pkAiHubToggle && window.pkAiHubToggle()">
                <span>✦</span><span>AI Hub</span>
              </button>
            </div>
          </div>

          <div class="mz-rail-label">HALAMAN</div>
          <div class="mz-rail-page-pill" id="mzRailPageIndicator">HAL. 1 / —</div>
          <div class="mz-rail-grid2">
            <button type="button" class="mz-rail-btn" onclick="pindahHalamanKitab(-1)">
              <span>←</span><span>Sblm</span>
            </button>
            <button type="button" class="mz-rail-btn" onclick="pindahHalamanKitab(1)">
              <span>→</span><span>Brkt</span>
            </button>
            <button type="button" class="mz-rail-btn" onclick="undoEditorKitab()">
              <span>↶</span><span>Undo</span>
            </button>
            <button type="button" class="mz-rail-btn" onclick="redoEditorKitab()">
              <span>↷</span><span>Redo</span>
            </button>
            <button type="button" class="mz-rail-btn is-primary" onclick="tambahHalamanBaruKitab()" title="Tambah halaman baru tanpa batas">
              <span>＋</span><span>Halaman</span>
            </button>
            <button type="button" class="mz-rail-btn" onclick="hapusHalamanKitabAktif()" title="Hapus halaman aktif">
              <span>🗑</span><span>Hapus Hal</span>
            </button>
            <button type="button" class="mz-rail-btn" style="grid-column:span 2;" onclick="bukaMenuSisipHalamanKitab()" title="Sisipkan halaman kosong di tengah (sebelum/sesudah halaman ini)">
              <span>↳</span><span>Sisipkan Halaman</span>
            </button>
          </div>

          <div class="mz-rail-divider"></div>
          <div class="mz-rail-label">EDITOR</div>
          <div class="mz-rail-grid2">
            <button type="button" class="mz-rail-btn is-primary" id="tombolEditorKitabRail" onclick="aktifkanEditorKitab()">
              <span>✎</span><span>Edit</span>
            </button>
            <button type="button" class="mz-rail-btn" id="tombolSimpanManualKitabRail" onclick="simpanDokumenKitabSekarang(true)">
              <span>💾</span><span>Simpan</span>
            </button>
            <button type="button" class="mz-rail-btn" id="tombolResetAsliKitabRail" onclick="pulihkanNaskahAsliKitab()">
              <span>↺</span><span>Asli</span>
            </button>
            <button type="button" class="mz-rail-btn" onclick="toggleHarakatReaderKitab()">
              <span>◌</span><span>Harakat</span>
            </button>
            <button type="button" class="mz-rail-btn" onclick="toggleMenuEditorKitab('beranda')">
              <span>T</span><span>Beranda</span>
            </button>
            <button type="button" class="mz-rail-btn" onclick="toggleMenuEditorKitab('sisipkan')">
              <span>⊕</span><span>Sisipkan</span>
            </button>

          </div>
          <div class="mz-rail-divider"></div>
          <div class="mz-rail-label">NUSKHAH &amp; KOMENTAR</div>
          <div class="mz-rail-grid2">
            <button type="button" class="mz-rail-btn" onclick="mzTambahCatatanNaskah()" title="Tambah Catatan Perbedaan Naskah / Komentar">
              <span>📝</span><span>+ Naskah</span>
            </button>
            <button type="button" class="mz-rail-btn" id="mzBtnLihatNaskah" onclick="mzBukaPanelCatatanNaskah()" title="Lihat Catatan & Komentar Halaman Ini">
              <span>💬</span><span>Catatan <b id="mzNaskahCount">0</b></span>
            </button>
          </div>
          <div class="mz-rail-divider"></div>
          <div class="mz-rail-label">ANALISIS AI</div>
          <div class="mz-rail-grid2">
            <button type="button" class="mz-rail-btn" onclick="mzRailAnalisisCepat('terjemah')">
              <span>🌐</span><span>Terjemah</span>
            </button>
            <button type="button" class="mz-rail-btn" onclick="mzRailAnalisisCepat('nahwu')">
              <span>📐</span><span>Nahwu</span>
            </button>
            <button type="button" class="mz-rail-btn" onclick="mzRailAnalisisCepat('kamus')">
              <span>📚</span><span>Mu'jam</span>
            </button>
            <button type="button" class="mz-rail-btn" onclick="mzRailAnalisisCepat('syarah')">
              <span>💡</span><span>Syarah</span>
            </button>
          </div>
          <div class="mz-rail-label" style="margin-top:4px;">KAMUS &amp; CATATAN</div>
          <div class="mz-rail-grid2">
            <button type="button" class="mz-rail-btn" onclick="mzRailBukaKamus()">
              <span>🔎</span><span>Kamus</span>
            </button>
            <button type="button" class="mz-rail-btn" onclick="simpanKataTerpilihKeKamus(null,null)">
              <span>📖</span><span>+ Draf</span>
            </button>
          </div>
          <div class="mz-rail-grid2">
            <button type="button" class="mz-rail-btn" onclick="pinHalamanKitabOffline()">
              <span>📌</span><span>Pin</span>
            </button>
            <button type="button" class="mz-rail-btn" onclick="simpanBookmarkCatatanKitab()">
              <span>🔖</span><span>Ta'liq</span>
            </button>
          </div>
          <div id="mzRailRibbonSlot" class="mz-rail-ribbon-slot"></div>
        </aside>

      <div class="mz-reader-stage" id="stageBacaKitab">
        <div id="halamanKitab">
          <p style="text-align:center;color:#e4c786;padding:40px 0;">
            Memuat halaman kitab...
          </p>
        </div>
        <div id="drawerAnalisisReader">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <strong style="color:#e4c786;font-family:'Cinzel',serif;font-size:12px;">
              ✦ ANALISIS BAHASA ARAB &amp; IBARAH
            </strong>
            <button type="button" onclick="toggleDrawerAnalisisReader()"
              style="background:none;border:1px solid rgba(228,199,134,0.4);color:#e4c786;border-radius:6px;padding:3px 9px;cursor:pointer;">
              ✕
            </button>
          </div>
          <!-- Tombol analisis dipindah ke rail kiri (ANALISIS AI) agar tampilan bawah teks bersih -->
          <div id="hasilAnalisisKitab"></div>
        </div>
      </div>

        <aside class="mz-reader-rail mz-reader-rail-right is-aihub-only" aria-label="Asisten AI">
          <div id="mzRailAiHubSlot" class="mz-rail-aihub-slot is-fullheight"></div>
        </aside>
      </div>


      <div class="mz-reader-bottomdock">
        <div id="navigasiHalaman"></div>
      </div>
    `;
    document.body.appendChild(overlay);


    window.idKitabHalamanAktif = String(kitabTerpilih.ID_KITAB);
    if (kitabTerpilih.IS_LOCAL || window.idKitabHalamanAktif.startsWith("LOCAL_")) {
      const local = mzGetLocalPages(window.idKitabHalamanAktif);
      let merged = local.pages.length ? local.pages : [1];
      local.pages = merged;
      if (!local.contents[String(merged[0])]) local.contents[String(merged[0])] = mzDefaultBlankPageHtml(merged[0]);
      mzSaveLocalPages(window.idKitabHalamanAktif, local);
      window.daftarHalamanAktif = merged;
      window.indexHalamanAktif = 0;
      renderHalamanKitab();
      if (window.__mzPendingSearchJump && typeof mzJalankanJumpHasilCari === "function") {
        setTimeout(mzJalankanJumpHasilCari, 60);
      }
      return;
    }
    google.script.run
      .withSuccessHandler(function(halaman) {
        const local = mzGetLocalPages(window.idKitabHalamanAktif);
        let merged = mzMergePageLists(halaman || [], local.pages);
        if (!merged.length) {
          // Kitab baru: buat halaman 1 otomatis dengan tema naskah turats yang sama
          merged = [1];
          local.pages = [1];
          if (!local.contents["1"]) local.contents["1"] = mzDefaultBlankPageHtml(1);
          mzSaveLocalPages(window.idKitabHalamanAktif, local);
        }
        window.daftarHalamanAktif = merged;
        window.indexHalamanAktif = 0;
        renderHalamanKitab();
        if (window.__mzPendingSearchJump && typeof mzJalankanJumpHasilCari === "function") {
          setTimeout(mzJalankanJumpHasilCari, 60);
        }
      })
      .withFailureHandler(function(error) {
        const local = mzGetLocalPages(window.idKitabHalamanAktif);
        let merged = local.pages.length ? local.pages : [1];
        local.pages = merged;
        if (!local.contents[String(merged[0])]) local.contents[String(merged[0])] = mzDefaultBlankPageHtml(merged[0]);
        mzSaveLocalPages(window.idKitabHalamanAktif, local);
        window.daftarHalamanAktif = merged;
        window.indexHalamanAktif = 0;
        renderHalamanKitab();
      })
      .getDaftarHalamanKitab(window.idKitabHalamanAktif);
    return;
  }


  if (jenis === "cari") {
    daftar.innerHTML = `
      <div class="mz-exp-gsearch-wrap">
        <div class="mz-exp-gsearch-title">Pencarian Kata</div>
        <div class="mz-exp-gsearch-sub">${judul}</div>
        <div class="mz-exp-gsearch-bar">
          <span class="mz-exp-gsearch-ico" aria-hidden="true">🔎</span>
          <input id="kataDicari" type="text" dir="rtl"
            placeholder="اكتب الكلمة أو العبارة هنا..."
            onkeydown="if(event.key==='Enter'){cariKataKitab();}">
          <button type="button" class="mz-exp-gsearch-btn" onclick="cariKataKitab()">Cari</button>
        </div>
        <div class="mz-exp-gsearch-hint">Cari kata atau frasa Arab di seluruh isi kitab (tanpa harus mengharakat).</div>
        <div id="statusPencarianKitab" class="mz-exp-gsearch-status"></div>
        <div id="hasilPencarianKitab" class="mz-exp-gsearch-results"></div>
      </div>
    `;
    const idAktif = String(kitabTerpilih.ID_KITAB);
    if (!window.teksKitabAktif || window.idKitabTeksAktif !== idAktif) {
      const status = document.getElementById("statusPencarianKitab");
      status.textContent = "Memuat teks kitab...";
      google.script.run
        .withSuccessHandler(function(result) {
          window.teksKitabAktif = result.teks;
          window.idKitabTeksAktif = idAktif;
          const pesan = document.getElementById("statusPencarianKitab");
          if (pesan) pesan.textContent = "Teks kitab berhasil dimuat. Silakan mencari.";
        })
        .withFailureHandler(function(error) {
          const pesan = document.getElementById("statusPencarianKitab");
          if (pesan) pesan.textContent = "Gagal memuat teks: " + error.message;
        })
        .getTeksKitab(kitabTerpilih.ID_KITAB, 1);
    }
  }
}


function tutupRuangBacaKitab() {
  if (typeof simpanDokumenKitabSekarang === "function" && (window.dokumenKitabBelumTersimpan || window.modeEditorKitabAktif)) {
    simpanDokumenKitabSekarang(false);
  }
  document.body.style.overflow = "";
  const overlay = document.getElementById("ruangBacaKitabFullscreen");
  if (overlay) overlay.remove();
  try { window.AndroidLauncher && window.AndroidLauncher.hideEmbeddedAi && window.AndroidLauncher.hideEmbeddedAi(); } catch (e) {}
  document.body.classList.remove("mz-aihub-rail-docked");
  const pAi = document.getElementById("pkAiHubPanel");
  if (pAi) {
    // Selalu reset inline geometry sisa rail Baca Kitab agar CSS .is-full / mini berlaku bersih
    pAi.style.left = ""; pAi.style.top = ""; pAi.style.width = ""; pAi.style.height = "";
    pAi.style.right = ""; pAi.style.bottom = "";
    if (pAi.classList.contains("is-full") && !pAi.hidden) {
      document.body.classList.add("aihub-split-full");
    } else {
      document.body.classList.remove("aihub-split-full");
    }
  }
  window.__mzActiveSearchHighlight = "";
  if (window.__mzReturnToSearchResults) {
    window.__mzReturnToSearchResults = false;
    // Biarkan daftar hasil Pencarian Kata tetap utuh agar pengguna bisa membuka hasil lainnya
  } else {
    pilihKitabKembali();
  }
  if (pAi && !pAi.hidden && typeof window.pkAiHubSyncNative === "function") {
    requestAnimationFrame(function() {
      requestAnimationFrame(function() {
        window.pkAiHubSyncNative();
      });
    });
    setTimeout(function() { window.pkAiHubSyncNative(); }, 220);
  }
}


function toggleDrawerAnalisisReader() {
  const drawer = document.getElementById("drawerAnalisisReader");
  if (!drawer) return;
  const sedangTerbuka = drawer.style.display === "block";
  drawer.style.display = sedangTerbuka ? "none" : "block";
  if (!sedangTerbuka) {
    drawer.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}




/* ===== PENCARIAN CEPAT D1 FTS5 MAKTABAH (KATALOG 20K KITAB & LINTAS HALAMAN) ===== */
window.mzMaktabahSearchD1Katalog = async function(rawQ, kategori, limit) {
  const q = String(rawQ || "").trim();
  const kat = String(kategori || "").trim();
  const lim = Math.min(Math.max(1, Number(limit || 40)), 100);
  try {
    const base = (typeof window.mzHfKitabWorkerBase === "function")
      ? window.mzHfKitabWorkerBase()
      : String((window.MZ_CONFIG || {}).WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").replace(/\/+$/, "");
    const u = base + "/api/d1/katalog?q=" + encodeURIComponent(q) +
      (kat ? "&kategori=" + encodeURIComponent(kat) : "") +
      "&limit=" + lim;
    const r = await fetch(u);
    const d = await r.json().catch(function() { return {}; });
    if (d && d.ok && Array.isArray(d.items)) {
      return { ok: true, engine: d.engine || "d1-fts5", items: d.items };
    }
  } catch (_) {}
  // Fallback lokal bila offline atau D1 belum terisi
  const semua = (typeof mzApplyLocalOverrides === "function")
    ? mzApplyLocalOverrides(window.dataKoleksiKitab || [])
    : (window.dataKoleksiKitab || []);
  const qLow = q.toLowerCase();
  const local = semua.filter(function(k) {
    const okKat = !kat || (typeof mzNormalisasiKategori === "function"
      ? mzNormalisasiKategori(k.KATEGORI) === mzNormalisasiKategori(kat)
      : String(k.KATEGORI || "") === kat);
    if (!okKat) return false;
    if (!qLow) return true;
    return [k.JUDUL_KITAB, k.PENGARANG, k.KATEGORI, k.JENIS_KOLEKSI].join(" ").toLowerCase().indexOf(qLow) !== -1;
  }).slice(0, lim);
  return { ok: true, engine: "local-fallback", items: local };
};

window.mzMaktabahSearchD1Pages = async function(rawQ, limit) {
  const q = String(rawQ || "").trim();
  if (!q) return { ok: true, engine: "empty", items: [] };
  try {
    const base = (typeof window.mzHfKitabWorkerBase === "function")
      ? window.mzHfKitabWorkerBase()
      : String((window.MZ_CONFIG || {}).WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").replace(/\/+$/, "");
    const r = await fetch(base + "/api/d1/unified-search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: q, sources: ["kitab"], limit: Number(limit || 15) })
    });
    const d = await r.json().catch(function() { return {}; });
    if (d && d.ok && Array.isArray(d.kitab)) {
      return { ok: true, engine: d.engine || "d1-fts5", items: d.kitab };
    }
  } catch (_) {}
  return { ok: false, engine: "offline", items: [] };
};

window.mzMaktabahCariCepatD1 = async function(rawQ, kategori) {
  const res = await window.mzMaktabahSearchD1Katalog(rawQ, kategori, 40);
  const mapped = (res.items || []).map(function(it) {
    if (it.JUDUL_KITAB) return it;
    return {
      KITAB_ID: it.id || it.kitabId || "",
      JUDUL_KITAB: it.judul || it.JUDUL_KITAB || "Tanpa Judul",
      PENGARANG: it.pengarang || it.PENGARANG || "",
      KATEGORI: it.kategori || it.KATEGORI || "Umum",
      JENIS_KOLEKSI: it.jenis || it.JENIS_KOLEKSI || "Kitab",
      JUMLAH_HALAMAN: it.totalHalaman || it.JUMLAH_HALAMAN || 0,
      FILE_JSON: it.fileJson || it.FILE_JSON || "",
      _source: res.engine
    };
  });
  if (typeof tampilkanKatalogKitab === "function") {
    const label = rawQ ? ('Hasil: "' + rawQ + '"' + (res.engine === "d1-fts5" ? " · ⚡ D1" : "")) : (kategori || "Semua Kitab");
    tampilkanKatalogKitab(mapped, label);
  }
  return res;
};
