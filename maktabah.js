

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

  // Kumpulkan hanya teks berwarna merah yang berada di dalam tanda kurung (...)
  // Lalu tampilkan menyambung tanpa tanda kurung dan tanpa titik pemisah otomatis
  const kandidat = [];
  isi.querySelectorAll("span, font, b, strong").forEach(function(el) {
    const col = el.style.color || el.getAttribute("color") || "";
    const txt = (el.textContent || "").trim();
    if (!txt) return;
    if (mzIsColorRed(col) && /\([^)]+\)/.test(txt)) {
      const bersih = txt.replace(/[()]/g, "").replace(/\s+/g, " ").trim();
      if (bersih) kandidat.push(bersih);
    }
  });

  const targetBox = kotak || (pemisah && pemisah.previousElementSibling);
  if (targetBox) {
    if (!kandidat.length) {
      targetBox.style.display = "none";
      targetBox.classList.add("is-hidden");
      if (pemisah) {
        pemisah.style.display = "none";
        pemisah.classList.add("is-hidden");
      }
    } else {
      targetBox.style.display = "";
      targetBox.classList.remove("is-hidden");
      if (pemisah) {
        pemisah.style.display = "flex";
        pemisah.classList.remove("is-hidden");
      }
      const pMatan = targetBox.querySelector("p");
      if (pMatan) {
        pMatan.textContent = kandidat
          .join(" ")
          .replace(/\s+([،؛\.\؟\!])/g, "$1")
          .replace(/\s{2,}/g, " ")
          .trim();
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
  if (typeof mzRefreshKotakMatan === "function") mzRefreshKotakMatan();
  if (typeof mzApplySearchHighlightsInReader === "function") mzApplySearchHighlightsInReader();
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
  } catch (e) {
    alert("Gagal menyimpan ke memori lokal: " + (e && e.message ? e.message : "penuh"));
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
  list = (list || []).concat(customBooks);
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
  // 1. Jika ada kitab buatan sendiri (Kitab Baru) yang sedang dipilih, hapus kitab tersebut
  if (kitabTerpilih && kitabTerpilih.ID_KITAB) {
    const customBooks = mzLoadJson(MZ_CUSTOM_BOOKS_KEY, []);
    const bookIdx = customBooks.findIndex(function(b) {
      return String(b.ID_KITAB) === String(kitabTerpilih.ID_KITAB);
    });
    if (bookIdx !== -1) {
      const judulHapus = kitabTerpilih.JUDUL_KITAB || "Kitab";
      const idHapus = String(kitabTerpilih.ID_KITAB);
      mzShowModal({
        title: "Hapus Kitab",
        bodyHtml: `<p class="mz-exp-modal-desc">Yakin ingin menghapus file kitab <strong>${escapeHTML(judulHapus)}</strong> beserta seluruh halaman yang telah dibuat di dalamnya?</p>`,
        okText: "Hapus",
        onOk: function() {
          customBooks.splice(bookIdx, 1);
          mzSaveJson(MZ_CUSTOM_BOOKS_KEY, customBooks);
          try { localStorage.removeItem(mzCustomPagesKey(idHapus)); } catch (e) {}
          const moves = mzLoadJson(MZ_BOOK_MOVES_KEY, {});
          delete moves[idHapus];
          mzSaveJson(MZ_BOOK_MOVES_KEY, moves);
          const renames = mzLoadJson(MZ_BOOK_RENAMES_KEY, {});
          delete renames[idHapus];
          mzSaveJson(MZ_BOOK_RENAMES_KEY, renames);
          const covers = mzLoadJson(MZ_BOOK_COVERS_KEY, {});
          delete covers[idHapus];
          mzSaveJson(MZ_BOOK_COVERS_KEY, covers);
          if (typeof window.mzHfHapusKitab === "function") {
            window.mzHfHapusKitab(idHapus, judulHapus);
          }
          kitabTerpilih = null;
          mzCloseModal();
          const koleksi = mzApplyLocalOverrides(window.dataKoleksiKitab || []);
          if (typeof mzUpdateSidebarCounts === "function") mzUpdateSidebarCounts(koleksi);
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

function mzAksiTambahFileKitab() {
  window.__mzPendingJsonBooks = null;
  const folders = mzGetFolderList().filter(function(f) { return !f.isAll; });
  const optionsHtml = folders.map(function(f) {
    const sel = mzNormalisasiKategori(f.label) === mzNormalisasiKategori(window.kategoriAktifMaktabah) ? " selected" : "";
    return `<option value="${escapeHTML(f.kategori)}|${escapeHTML(f.jenis)}"${sel}>${escapeHTML(f.label)} (${escapeHTML(f.jenis)})</option>`;
  }).join("");
  mzShowModal({
    title: "Tambah File Kitab Baru",
    bodyHtml: `
      <div style="display:flex;flex-direction:column;gap:8px;">
        <input type="text" id="mzNewBookJudul" class="mz-exp-modal-input" placeholder="Judul Kitab (wajib)...">
        <input type="text" id="mzNewBookPengarang" class="mz-exp-modal-input" placeholder="Nama Pengarang...">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <input type="text" id="mzNewBookPenerbit" class="mz-exp-modal-input" placeholder="Penerbit...">
          <input type="text" id="mzNewBookTahun" class="mz-exp-modal-input" placeholder="Tahun Terbit...">
        </div>
        <div style="display:grid;grid-template-columns:95px 1fr;gap:8px;">
          <input type="number" min="1" id="mzNewBookJilid" class="mz-exp-modal-input" placeholder="Jilid" value="1">
          <select id="mzNewBookFolder" class="mz-exp-modal-input">${optionsHtml}</select>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:2px;">
          <label class="mz-exp-cover-edit-btn" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:7px 12px;">
            <span>🗄️</span><span>Upload JSON Kitab</span>
            <input type="file" accept=".json,application/json" style="display:none;" onchange="mzParseJsonKitabFile(this)">
          </label>
          <span id="mzNewBookJsonStatus" style="font-size:11.5px;opacity:.85;">Opsional: unggah .json agar isi kitab langsung bisa dibaca.</span>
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


/* Unggah & Reset Sampul Kitab (SVG / PNG) */
function mzUnggahSampulKitab(inputEl) {
  if (!kitabTerpilih || !inputEl || !inputEl.files || !inputEl.files[0]) return;
  const file = inputEl.files[0];
  const okType = /^image\/(png|svg\+xml)$/i.test(file.type) || /\.(png|svg)$/i.test(file.name);
  if (!okType) {
    alert("Format sampul harus PNG atau SVG.");
    inputEl.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = function() {
    const covers = mzLoadJson(MZ_BOOK_COVERS_KEY, {});
    covers[mzGetBookKey(kitabTerpilih)] = reader.result;
    mzSaveJson(MZ_BOOK_COVERS_KEY, covers);
    pilihKitabByKey(mzGetBookKey(kitabTerpilih));
    mzShowToast("Sampul kitab disimpan.");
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
  try {
    const payload = { kitab: kitabMeta };
    if (halamanObj && typeof halamanObj === "object" && Object.keys(halamanObj).length) {
      payload.halaman = halamanObj;
    }
    const r = await fetch(window.mzHfKitabWorkerBase() + "/api/kitab/simpan", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + user.token
      },
      body: JSON.stringify(payload)
    });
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
  const hasil = Array.isArray(gasItems) ? gasItems.slice() : [];
  const seen = new Set(hasil.map(function(k) {
    return String(k.ID_KITAB || k.id || k.JUDUL_KITAB || k.judul || "").toLowerCase().trim();
  }).filter(Boolean));
  (hfItems || []).forEach(function(hk) {
    const key = String(hk.ID_KITAB || hk.id || hk.JUDUL_KITAB || hk.judul || "").toLowerCase().trim();
    if (!key || seen.has(key)) return;
    seen.add(key);
    hasil.push(hk);
  });
  return hasil;
}

function muatKatalogKitab() {
  const list = document.getElementById("daftarKitabList");
  if (!list) return;
  list.innerHTML = `<div class="mz-exp-empty">Memuat koleksi kitab...</div>`;
  const renderGabung = function(gasList) {
    window.mzHfLoadIndeksKitab(false).then(function(hfList) {
      window.dataKoleksiKitab = mzGabungKoleksiDenganHf(gasList, hfList);
      mzUpdateFolderCounts();
      const btnAll = document.querySelector('.mz-exp-nav-item[data-kategori="SEMUA"]');
      if (btnAll) btnAll.classList.add("active");
      tampilkanKatalogKitab(mzApplyLocalOverrides(window.dataKoleksiKitab), "Semua Kitab");
    });
  };
  google.script.run
    .withSuccessHandler(function(kitab) {
      renderGabung(kitab || []);
    })
    .withFailureHandler(function(error) {
      window.mzHfLoadIndeksKitab(false).then(function(hfList) {
        if (hfList && hfList.length) {
          window.dataKoleksiKitab = hfList;
          mzUpdateFolderCounts();
          const btnAll = document.querySelector('.mz-exp-nav-item[data-kategori="SEMUA"]');
          if (btnAll) btnAll.classList.add("active");
          tampilkanKatalogKitab(mzApplyLocalOverrides(window.dataKoleksiKitab), "Semua Kitab (Hugging Face)");
        } else {
          list.innerHTML = `<div class="mz-exp-empty">Gagal memuat koleksi: ${escapeHTML(error.message)}</div>`;
        }
      });
    })
    .getKoleksiKitab();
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


/* =========================================================
   PENCARIAN KATA DI DALAM KITAB
========================================================= */
function normalisasiArab(teks) {
  return String(teks || "")
    .normalize("NFD")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .normalize("NFC");
}


function cariKataKitab() {
  const input = document.getElementById("kataDicari");
  const hasil = document.getElementById("hasilPencarianKitab");
  const status = document.getElementById("statusPencarianKitab");
  if (!input || !hasil) return;


  const kata = input.value.trim();
  if (!kata) {
    hasil.textContent = "Masukkan kata atau frasa Arab terlebih dahulu.";
    return;
  }


  const teks = window.teksKitabAktif;
  if (!teks) {
    hasil.textContent = "Teks kitab belum berhasil dimuat.";
    return;
  }


  const teksAsli = Array.from(teks);
  const kataNormal = normalisasiArab(kata);
  if (!kataNormal) return;


  const karakterNormal = [];
  const petaPosisi = [];
  teksAsli.forEach(function(karakter, index) {
    const hasilNormal = normalisasiArab(karakter);
    Array.from(hasilNormal).forEach(function(huruf) {
      karakterNormal.push(huruf);
      petaPosisi.push(index);
    });
  });


  const sumber = karakterNormal.join("");
  const pencarian = Array.from(kataNormal);
  const hasilTemuan = [];
  let posisi = 0;


  while (posisi <= sumber.length - pencarian.length) {
    const ditemukan = sumber.indexOf(kataNormal, posisi);
    if (ditemukan === -1) break;
    const awal = petaPosisi[ditemukan];
    const akhir = petaPosisi[ditemukan + pencarian.length - 1] + 1;
    hasilTemuan.push({ awal: awal, akhir: akhir });
    posisi = ditemukan + Math.max(1, pencarian.length);
  }


  if (!hasilTemuan.length) {
    hasil.innerHTML = `
      <div class="discussion-status">
        Kata "<span dir="rtl">${escapeHTML(kata)}</span>" tidak ditemukan dalam teks kitab.
      </div>
    `;
    return;
  }


  const cuplikan = hasilTemuan.map(function(item, index) {
    const awal = Math.max(0, item.awal - 100);
    const akhir = Math.min(teksAsli.length, item.akhir + 100);
    const sebelum = escapeHTML(teksAsli.slice(awal, item.awal).join(""));
    const cocok = escapeHTML(teksAsli.slice(item.awal, item.akhir).join(""));
    const sesudah = escapeHTML(teksAsli.slice(item.akhir, akhir).join(""));
    return `
      <div class="agent-card mz-search-res-card" style="margin-top:12px">
        <strong class="mz-search-res-head">HASIL ${index + 1}</strong>
        <div dir="rtl" class="mz-search-res-text">
          ${sebelum}<mark class="mz-search-mark">${cocok}</mark>${sesudah}
        </div>
        <div class="mz-search-4btns" style="justify-content:center;">
          <button type="button" class="mz-search-4btn" style="min-width:190px;padding:9px 18px;" onclick="mzBukaHalamanDariCari(${index})">
            📖 Buka Halaman Kitab
          </button>
        </div>
        <div class="mz-search-inline-res" id="mzInlineHasil_${index}"></div>
      </div>
    `;
  }).join("");


  window.hasilCariKitab = hasilTemuan;
  window.__mzLastSearchQuery = kata;
  window.__mzLastSearchRawChars = teksAsli;
  if (status) status.textContent = "";
  hasil.innerHTML = `
    <div class="discussion-status" style="margin-top:20px">
      <h3>HASIL PENCARIAN</h3>
      <p>Kata: <strong dir="rtl">${escapeHTML(kata)}</strong></p>
      <p>Ditemukan ${hasilTemuan.length} kemunculan dalam teks kitab.</p>
    </div>
    ${cuplikan}
  `;
}




function mzBukaHalamanDariCari(index) {
  const daftarHasil = window.hasilCariKitab || [];
  const item = daftarHasil[index];
  const teksAsli = window.__mzLastSearchRawChars || [];
  const kata = window.__mzLastSearchQuery || "";
  if (!item) return;
  const rawSnippet = teksAsli.slice(Math.max(0, item.awal - 45), Math.min(teksAsli.length, item.akhir + 45)).join("");
  const normSnippet = normalisasiArab(rawSnippet).replace(/\s+/g, " ").trim();
  const normWord = normalisasiArab(kata).replace(/\s+/g, " ").trim();
  const infoEl = document.getElementById("mzInlineHasil_" + index);
  if (infoEl) infoEl.innerHTML = "";
  window.__mzReturnToSearchResults = true;
  window.__mzActiveSearchHighlight = normWord;
  window.__mzPendingSearchJump = {
    normSnippet: normSnippet,
    normWord: normWord,
    snippetKey: normSnippet.length > 24 ? normSnippet.slice(0, 24) : normSnippet
  };
  bukaFiturKitab("baca");
}
window.mzBukaHalamanDariCari = mzBukaHalamanDariCari;

function mzJalankanJumpHasilCari() {
  const job = window.__mzPendingSearchJump;
  if (!job) return;
  window.__mzPendingSearchJump = null;
  const daftar = window.daftarHalamanAktif || [];
  const idKitab = window.idKitabHalamanAktif || window.idKitabAktif;
  if (!daftar.length || !idKitab) return;

  const cekCocok = function(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html || "";
    const normPage = normalisasiArab(tmp.textContent || "").replace(/\s+/g, " ").trim();
    if (job.normSnippet && normPage.includes(job.normSnippet)) return 2;
    if (job.snippetKey && job.snippetKey.length >= 10 && normPage.includes(job.snippetKey)) return 1;
    if (job.normWord && normPage.includes(job.normWord)) return 0.5;
    return 0;
  };

  const lompatKe = function(idx) {
    if (idx < 0 || idx >= daftar.length) return;
    window.indexHalamanAktif = idx;
    renderHalamanKitab();
  };

  // Cari di cache lokal/memory terlebih dahulu
  window.cacheHalamanKitab = window.cacheHalamanKitab || Object.create(null);
  let bestIdx = -1;
  let bestScore = 0;
  const perluFetch = [];

  daftar.forEach(function(nomor, idx) {
    const kunci = String(idKitab) + "|" + String(nomor);
    const cached = window.cacheHalamanKitab[kunci];
    if (cached) {
      const sc = cekCocok(cached);
      if (sc > bestScore) { bestScore = sc; bestIdx = idx; }
    } else {
      perluFetch.push({ nomor: nomor, idx: idx, kunci: kunci });
    }
  });

  if (bestScore >= 1) {
    lompatKe(bestIdx);
    return;
  }

  if (!perluFetch.length) {
    if (bestIdx !== -1) lompatKe(bestIdx);
    return;
  }

  // Ambil halaman yang belum ter-cache secara berurutan sampai menemukan kecocokan tepat
  let cursor = 0;
  const nextBatch = function() {
    if (bestScore >= 1 || cursor >= perluFetch.length) {
      if (bestIdx !== -1) lompatKe(bestIdx);
      return;
    }
    const target = perluFetch[cursor++];
    google.script.run
      .withSuccessHandler(function(paket) {
        if (paket) {
          const htmlSiap = (paket.dariEdit && paket.kontenEdit)
            ? paket.kontenEdit
            : bangunHTMLParagrafKitab(paket.blok || [], paket.catatan || []);
          window.cacheHalamanKitab[target.kunci] = htmlSiap;
          const sc = cekCocok(htmlSiap);
          if (sc > bestScore) {
            bestScore = sc;
            bestIdx = target.idx;
          }
        }
        nextBatch();
      })
      .withFailureHandler(function() { nextBatch(); })
      .getPaketHalamanKitab(idKitab, target.nomor);
  };
  nextBatch();
}
window.mzJalankanJumpHasilCari = mzJalankanJumpHasilCari;

function mzJalankanAnalisisInline(index, jenis) {
  const hasil = window.hasilCariKitab || [];
  const item = hasil[index];
  if (!item) return;
  const teks = Array.from(window.teksKitabAktif || "");
  const kata = teks.slice(item.awal, item.akhir).join("");
  window.kataAnalisisAktif = kata;

  const target = document.getElementById("mzInlineHasil_" + index);
  if (!target) return;

  // Pastikan id="hasilAnalisisKitab" hanya ada pada wadah hasil kartu yang diklik
  const lama = document.getElementById("hasilAnalisisKitab");
  if (lama && lama !== target) {
    lama.removeAttribute("id");
  }
  target.id = "hasilAnalisisKitab";
  target.classList.add("is-open");
  target.innerHTML = `<div style="font-size:12px;opacity:.8;">Memproses analisis <b>${escapeHTML(jenis)}</b>...</div>`;

  if (typeof window.jalankanAnalisisKataKitab === "function") {
    window.jalankanAnalisisKataKitab(jenis);
  }
  // Simpan kembali reference agar kartu tetap bisa dipakai ulang
  setTimeout(function() {
    if (target.id === "hasilAnalisisKitab") target.dataset.lastIdx = String(index);
  }, 50);
}
window.mzJalankanAnalisisInline = mzJalankanAnalisisInline;

function pilihHasilPencarian(index) {
  const hasil = window.hasilCariKitab || [];
  const item = hasil[index];
  if (!item) return;
  const teks = Array.from(window.teksKitabAktif || "");
  const kata = teks.slice(item.awal, item.akhir).join("");
  window.kataAnalisisAktif = kata;
  const hasilAnalisis = document.getElementById("hasilPencarianKitab");
  if (hasilAnalisis) {
    hasilAnalisis.innerHTML += `
      <div class="discussion-status" style="margin-top:15px">
        <h3>ANALISIS KATA</h3>
        <p dir="rtl" style="font-size:25px">${escapeHTML(kata)}</p>
        ${tombolAnalisis()}
        <div id="hasilAnalisisKitab"></div>
      </div>
    `;
  }
}


/* =========================================================
   PEMBANGUN TAMPILAN HALAMAN KITAB & PEMISAH MATAN - SYARAH
========================================================= */
function bangunHTMLParagrafKitab(blok, daftarCatatan) {
  if (!blok || !blok.length) {
    return "<p dir='rtl' style='text-align:justify;'>Halaman ini belum memiliki teks.</p>";
  }
  const urut = blok.slice().sort(function(a, b) {
    return Number(a.urutan) - Number(b.urutan);
  });
  const kelompokParagraf = [];
  let paragrafAktif = [];
  urut.forEach(function(item) {
    paragrafAktif.push(item);
    const teks = String(item.teks || "");
    if (/\n\s*\n\s*$/.test(teks) || String(item.jenis).endsWith("_JUDUL")) {
      kelompokParagraf.push(paragrafAktif);
      paragrafAktif = [];
    }
  });
  if (paragrafAktif.length) {
    kelompokParagraf.push(paragrafAktif);
  }
  const htmlParagraf = kelompokParagraf.map(function(kelompok) {
    const pertama = kelompok[0];
    let fmt = {};
    try {
      fmt = pertama.format ? JSON.parse(pertama.format) : {};
    } catch (e) {}
    const isJudul = String(pertama.jenis).endsWith("_JUDUL");
    const align = fmt.align || (isJudul ? "center" : "justify");
    const lineHeight = Number(fmt.lineHeight) || 2.2;
    const marginTop = Number(fmt.marginTop) || 0;
    const marginBottom = Number(fmt.marginBottom) || 10;


    const isiSpan = kelompok.map(function(item) {
      let fBlok = {};
      try {
        fBlok = item.format ? JSON.parse(item.format) : {};
      } catch (e) {}
      const isMatan = String(item.jenis).startsWith("MATAN_");
      const warna = fBlok.color || item.warna || (isMatan ? "#a00000" : "#29251e");
      const tebal = fBlok.bold || isJudul || isMatan;
      const miring = Boolean(fBlok.italic);
      const garis = Boolean(fBlok.underline);
      const ukuran = Number(fBlok.fontSize) || 23;
      const font = fBlok.fontFamily || "Amiri";
      const teksBersih = escapeHTML(
        String(item.teks || "")
          .replace(/\r\n/g, "\n")
          .replace(/\r/g, "\n")
          .replace(/\n\s*\n\s*$/, "")
      ).replace(/\n/g, "<br>");
      let gaya = `color:${warna};font-family:${font};font-size:${ukuran}px;`;
      if (tebal) gaya += "font-weight:bold;";
      if (miring) gaya += "font-style:italic;";
      if (garis) gaya += "text-decoration:underline;";
      return `<span style="${gaya}">${teksBersih}</span>`;
    }).join(" ");


    return `<p class="mz-paragraf-kitab" dir="rtl" style="direction:rtl;text-align:${align};line-height:${lineHeight};margin-top:${marginTop}px;margin-bottom:${marginBottom}px;">${isiSpan}</p>`;
  }).join("");


  const htmlCatatan = (daftarCatatan && daftarCatatan.length)
    ? `<div class="mz-catatan-kitab" dir="rtl" style="border-top:1px solid #a00000;margin-top:18px;padding-top:10px;font-family:'Amiri',serif;font-size:15px;line-height:1.7;">
        ${daftarCatatan.map(function(c) {
          return `<p dir="rtl" style="margin:4px 0;text-align:right;font-family:'Amiri',serif;font-size:15px;line-height:1.7;"><strong style="color:#a00000;">(${angkaArab(c.nomorCatatan)})</strong> ${escapeHTML(c.isiCatatan)}</p>`;
        }).join("")}
      </div>`
    : "";


  return htmlParagraf + htmlCatatan;
}


function prosesTampilanMatanDanSyarah() {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi) return;
  if (isi.querySelector(".mz-blok-matan-atas")) return;


  const potonganMatan = [];
  const semuaSpan = isi.querySelectorAll("span, font, b, strong");
  semuaSpan.forEach(function(el) {
    const warna = (el.style.color || el.getAttribute("color") || "").toLowerCase();
    const teks = (el.textContent || "").trim();
    if (!teks) return;
    const isMerah =
      warna.includes("a00000") ||
      warna.includes("red") ||
      warna.includes("160, 0, 0") ||
      warna.includes("139, 0, 0");
    if (isMerah) {
      if (!/^[\(\[«﴿].*[\)\]»﴾]$/.test(teks)) {
        el.textContent = "(" + teks + ")";
      }
      el.style.color = "#a00000";
      el.style.fontWeight = "bold";
      const bersihMatan = teks
        .replace(/[\(\)\[\]«»﴿﴾〔〕]/g, "")
        .replace(/\s+/g, " ")
        .trim();
      if (bersihMatan) potonganMatan.push(bersihMatan);
    }
  });


  if (!potonganMatan.length) {
    const teksUtuh = isi.textContent || "";
    const cocokKurung = teksUtuh.match(/\(([^()]{3,})\)/g);
    if (cocokKurung) {
      cocokKurung.forEach(function(item) {
        const bersih = item.replace(/[\(\)]/g, "").trim();
        if (bersih) potonganMatan.push(bersih);
      });
    }
  }


  if (!potonganMatan.length) return;


  const teksMatanGabungan = potonganMatan
    .map(function(s) { return String(s || "").replace(/[()]/g, "").replace(/\s+/g, " ").trim(); })
    .filter(Boolean)
    .join(" ")
    .replace(/\s+([،؛\.\؟\!])/g, "$1")
    .trim();


  const htmlMatanAtas = `
    <div class="mz-blok-matan-atas" dir="rtl" style="
      margin-bottom: 16px;
      padding: 12px 16px;
      border-radius: 8px;
      background: rgba(160, 0, 0, 0.045);
      border: 1px solid rgba(160, 0, 0, 0.22);
      text-align: justify;
      line-height: 1.95;
      color: #a00000;
      font-weight: bold;
    ">
      <div contenteditable="false" style="
        font-size: 11px;
        color: #795b32;
        font-family: 'Cinzel', serif;
        letter-spacing: 1px;
        margin-bottom: 6px;
        text-align: center;
      ">۞ نَصُّ الْمَتْنِ ۞</div>
      <p class="mz-paragraf-kitab" dir="rtl" style="margin:0;color:#a00000;font-weight:bold;text-align:justify;">
        ${escapeHTML(teksMatanGabungan)}
      </p>
    </div>
    <div class="mz-garis-pemisah-matan" contenteditable="false">
      <span class="mz-syarah-line mz-syarah-line-left" aria-hidden="true"></span>
      <span class="mz-syarah-ornament" aria-hidden="true">❖</span>
      <span class="mz-syarah-badge">۞ الشَّرْحُ ۞</span>
      <span class="mz-syarah-ornament" aria-hidden="true">❖</span>
      <span class="mz-syarah-line mz-syarah-line-right" aria-hidden="true"></span>
    </div>
  `;
  isi.insertAdjacentHTML("afterbegin", htmlMatanAtas);
}
/* =========================================================
   BACA & EDITOR KITAB (RENDER HALAMAN, UNDO/REDO & NAVIGASI)
========================================================= */
window.paragrafAktifKitab = null;
window.rentangSeleksiKitab = null;
window.undoStackKitab = [];
window.redoStackKitab = [];


function catatRiwayatUndoKitab() {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi) return;
  const htmlSekarang = isi.innerHTML;
  const terakhir = window.undoStackKitab[window.undoStackKitab.length - 1];
  if (terakhir !== htmlSekarang) {
    window.undoStackKitab.push(htmlSekarang);
    if (window.undoStackKitab.length > 40) window.undoStackKitab.shift();
    window.redoStackKitab = [];
  }
}


function tahanPosisiLayarKitab(aksi) {
  const x = window.scrollX || window.pageXOffset || 0;
  const y = window.scrollY || window.pageYOffset || 0;
  aksi();
  window.scrollTo(x, y);
  requestAnimationFrame(function() {
    window.scrollTo(x, y);
  });
}


function undoEditorKitab() {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) return;
  if (window.undoStackKitab.length <= 1) return;
  tahanPosisiLayarKitab(function() {
    const sekarang = window.undoStackKitab.pop();
    window.redoStackKitab.push(sekarang);
    const sebelumnya = window.undoStackKitab[window.undoStackKitab.length - 1];
    if (sebelumnya !== undefined) {
      isi.innerHTML = sebelumnya;
      jadwalkanSimpanDokumenKitab(true);
    }
  });
}


function redoEditorKitab() {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) return;
  if (!window.redoStackKitab.length) return;
  tahanPosisiLayarKitab(function() {
    const berikutnya = window.redoStackKitab.pop();
    window.undoStackKitab.push(berikutnya);
    isi.innerHTML = berikutnya;
    jadwalkanSimpanDokumenKitab(true);
  });
}


function simpanPosisiKursorKitab() {
  const isi = document.getElementById("isiHalamanArab");
  const sel = window.getSelection();
  if (isi && sel && sel.rangeCount) {
    const range = sel.getRangeAt(0);
    if (isi.contains(range.commonAncestorContainer)) {
      window.rentangSeleksiKitab = range.cloneRange();
      dapatkanParagrafKursorKitab();
    }
  }
}


function pulihkanSeleksiKitab() {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi) return null;
  const x = window.scrollX || window.pageXOffset || 0;
  const y = window.scrollY || window.pageYOffset || 0;
  isi.focus({ preventScroll: true });
  const sel = window.getSelection();
  if (window.rentangSeleksiKitab) {
    sel.removeAllRanges();
    sel.addRange(window.rentangSeleksiKitab);
    window.scrollTo(x, y);
    return window.rentangSeleksiKitab;
  }
  window.scrollTo(x, y);
  return sel && sel.rangeCount ? sel.getRangeAt(0) : null;
}


function rapikanParagrafKanvasKitab() {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi) return;
  Array.from(isi.childNodes).forEach(function(node) {
    if (node.nodeType === 3 && node.textContent.trim()) {
      const p = document.createElement("p");
      p.className = "mz-paragraf-kitab";
      p.dir = "rtl";
      p.style.textAlign = "justify";
      p.style.marginBottom = "10px";
      isi.insertBefore(p, node);
      p.appendChild(node);
    } else if (node.nodeType === 1 && node.tagName === "DIV" && !node.classList.contains("mz-catatan-kitab")) {
      node.classList.add("mz-paragraf-kitab");
      node.setAttribute("dir", "rtl");
    }
  });
}


function pindahHalamanKitab(arah) {
  if (typeof simpanDokumenKitabSekarang === "function" && (window.dokumenKitabBelumTersimpan || window.modeEditorKitabAktif)) {
    simpanDokumenKitabSekarang(false);
  }
  const daftar = window.daftarHalamanAktif || [];
  const indeksSekarang = Number(window.indexHalamanAktif) || 0;
  const tujuan = indeksSekarang + Number(arah);
  if (tujuan < 0 || tujuan >= daftar.length) return;
  window.indexHalamanAktif = tujuan;
  renderHalamanKitab();
}


function preloadHalamanBerikutnyaKitab(idKitab, daftar, indexAktif) {
  window.cacheHalamanKitab = window.cacheHalamanKitab || Object.create(null);
  window.sedangPreloadKitab = window.sedangPreloadKitab || Object.create(null);
  const targetIndex = [indexAktif + 1, indexAktif + 2, indexAktif - 1];
  targetIndex.forEach(function(idx) {
    if (idx < 0 || idx >= daftar.length) return;
    const nomorTarget = daftar[idx];
    const kunciTarget = String(idKitab) + "|" + String(nomorTarget);
    if (window.cacheHalamanKitab[kunciTarget] || window.sedangPreloadKitab[kunciTarget]) return;
    window.sedangPreloadKitab[kunciTarget] = true;
    google.script.run
      .withSuccessHandler(function(paket) {
        delete window.sedangPreloadKitab[kunciTarget];
        if (!paket) return;
        const htmlSiap = (paket.dariEdit && paket.kontenEdit)
          ? paket.kontenEdit
          : bangunHTMLParagrafKitab(paket.blok || [], paket.catatan || []);
        window.cacheHalamanKitab[kunciTarget] = htmlSiap;
      })
      .withFailureHandler(function() {
        delete window.sedangPreloadKitab[kunciTarget];
      })
      .getPaketHalamanKitab(idKitab, nomorTarget);
  });
}


function renderHalamanKitab(paksaNaskahAsli) {
  const daftar = window.daftarHalamanAktif || [];
  const index = window.indexHalamanAktif || 0;
  if (!daftar.length || !daftar[index]) return;
  const nomor = daftar[index];
  const idKitab = window.idKitabHalamanAktif;
  window.idKitabAktif = idKitab;
  window.nomorHalamanAktif = nomor;
  window.modeEditorKitabAktif = false;
  window.tabEditorKitabAktif = "";
  window.paragrafAktifKitab = null;
  window.rentangSeleksiKitab = null;
  window.undoStackKitab = [];
  window.redoStackKitab = [];


  const area = document.getElementById("halamanKitab");
  const navigasi = document.getElementById("navigasiHalaman");
  if (!area || !navigasi) return;


  window.cacheHalamanKitab = window.cacheHalamanKitab || Object.create(null);
  window.permintaanHalamanKitab = (window.permintaanHalamanKitab || 0) + 1;
  const token = window.permintaanHalamanKitab;
  const kunci = String(idKitab) + "|" + String(nomor);
  if (paksaNaskahAsli) {
    delete window.cacheHalamanKitab[kunci];
  }


  area.innerHTML = `
    <style>
      .mz-kitab-frame {
        position: relative;
        background: radial-gradient(circle at 50% 50%, #fbf6ea 0%, #f4ead5 75%, #ecdfc4 100%);
        color: #29251e;
        border-radius: 12px;
        padding: 14px;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.32), inset 0 0 28px rgba(138, 105, 51, 0.08);
      }
      .mz-kitab-inner-border {
        position: relative;
        border: 1.5px solid rgba(154, 120, 62, 0.55);
        border-radius: 8px;
        padding: 4px;
      }
      .mz-kitab-content-box {
        position: relative;
        border: 1px solid rgba(154, 120, 62, 0.35);
        border-radius: 6px;
        padding: 24px 20px 18px;
      }
      .mz-corner {
        position: absolute;
        width: 18px;
        height: 18px;
        border-color: #9a783e;
        border-style: solid;
        opacity: 0.72;
        pointer-events: none;
      }
      .mz-corner-tl { top: 6px; left: 6px; border-width: 2px 0 0 2px; border-top-left-radius: 4px; }
      .mz-corner-tr { top: 6px; right: 6px; border-width: 2px 2px 0 0; border-top-right-radius: 4px; }
      .mz-corner-bl { bottom: 6px; left: 6px; border-width: 0 0 2px 2px; border-bottom-left-radius: 4px; }
      .mz-corner-br { bottom: 6px; right: 6px; border-width: 0 2px 2px 0; border-bottom-right-radius: 4px; }
      .mz-kitab-header-ornament {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
        margin-bottom: 18px;
        padding-bottom: 10px;
        border-bottom: 1px solid rgba(154, 120, 62, 0.25);
        color: #795b32;
        font-family: 'Cinzel', 'Cormorant Garamond', serif;
        font-size: 13px;
        font-weight: 600;
        letter-spacing: 1.8px;
      }
      .mz-kitab-header-line {
        flex: 1;
        height: 1px;
        background: linear-gradient(90deg, transparent, rgba(154, 120, 62, 0.45), transparent);
      }
      .mz-kitab-footer-ornament {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 22px;
        padding-top: 10px;
        border-top: 1px solid rgba(154, 120, 62, 0.25);
        color: #795b32;
      }
      .mz-shape-box {
        position: relative;
        display: flex;
        flex-direction: column;
        justify-content: center;
        box-sizing: border-box;
        max-width: 100%;
        margin: 14px auto;
      }
      .mz-shape-box > .mz-paragraf-kitab {
        width: 100% !important;
        height: 100% !important;
        margin: 0 !important;
        box-sizing: border-box !important;
      }
      #isiHalamanArab[contenteditable="true"] .mz-shape-box:hover,
      #isiHalamanArab[contenteditable="true"] .mz-shape-box.mz-shape-selected {
        outline: 2px dashed #c9a156;
        outline-offset: 2px;
      }
      .mz-rh {
        display: none;
        position: absolute;
        width: 15px;
        height: 15px;
        border-radius: 50%;
        background: linear-gradient(135deg, #fff0c4, #b68c46);
        border: 2px solid #09241b;
        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.55);
        z-index: 30;
        touch-action: none;
      }
      #isiHalamanArab[contenteditable="true"] .mz-shape-box.mz-shape-selected .mz-rh {
        display: block;
      }
      .mz-rh[data-dir="n"]  { top: -8px; left: 50%; transform: translateX(-50%); cursor: ns-resize; width: 24px; border-radius: 8px; }
      .mz-rh[data-dir="s"]  { bottom: -8px; left: 50%; transform: translateX(-50%); cursor: ns-resize; width: 24px; border-radius: 8px; }
      .mz-rh[data-dir="e"]  { top: 50%; right: -8px; transform: translateY(-50%); cursor: ew-resize; height: 24px; border-radius: 8px; }
      .mz-rh[data-dir="w"]  { top: 50%; left: -8px; transform: translateY(-50%); cursor: ew-resize; height: 24px; border-radius: 8px; }
      .mz-rh[data-dir="nw"] { top: -8px; left: -8px; cursor: nwse-resize; }
      .mz-rh[data-dir="ne"] { top: -8px; right: -8px; cursor: nesw-resize; }
      .mz-rh[data-dir="sw"] { bottom: -8px; left: -8px; cursor: nesw-resize; }
      .mz-rh[data-dir="se"] { bottom: -8px; right: -8px; cursor: nwse-resize; }
      .mz-shape-del-btn {
        display: none;
        position: absolute;
        top: -32px;
        left: 0;
        height: 26px;
        padding: 0 10px;
        border-radius: 8px;
        border: 1px solid #ff9e9e;
        background: linear-gradient(135deg, #b81d1d, #750d0d);
        color: #ffffff;
        font-family: 'Plus Jakarta Sans', sans-serif;
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
        box-shadow: 0 3px 8px rgba(0, 0, 0, 0.45);
        z-index: 40;
        touch-action: manipulation;
      }
      #isiHalamanArab[contenteditable="true"] .mz-shape-box.mz-shape-selected .mz-shape-del-btn {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      #mzShapeControlMini {
        display: none;
        align-items: center;
        justify-content: center;
        gap: 8px;
        flex-wrap: wrap;
        margin-top: 8px;
        padding: 6px 10px;
        border-radius: 10px;
        border: 1px solid rgba(228, 199, 134, 0.5);
        background: rgba(5, 34, 25, 0.96);
        color: #f5e8c8;
        font-size: 11px;
      }
      #mzShapeControlMini input[type="range"] {
        width: 95px;
        accent-color: #e4c786;
      }
      @media (max-width: 480px) {
        .mz-kitab-frame { padding: 8px; }
        .mz-kitab-content-box { padding: 18px 13px 14px; }
      }
    </style>


    <div class="mz-kitab-frame">
      <div class="mz-kitab-inner-border">
        <div class="mz-kitab-content-box">
          <span class="mz-corner mz-corner-tl"></span>
          <span class="mz-corner mz-corner-tr"></span>
          <span class="mz-corner mz-corner-bl"></span>
          <span class="mz-corner mz-corner-br"></span>


          <div class="mz-kitab-header-ornament">
            <span class="mz-kitab-header-line"></span>
            <span>۞ MAKTABAH ZUHRY AI ۞</span>
            <span class="mz-kitab-header-line"></span>
          </div>


          <div id="isiHalamanArab" dir="rtl"
            onmouseup="simpanPosisiKursorKitab()"
            onkeyup="simpanPosisiKursorKitab()"
            ontouchend="setTimeout(simpanPosisiKursorKitab, 80)"
            style="text-align:justify;line-height:1.95;font-size:23px;font-family:'Amiri','Traditional Arabic',serif;color:#262118;user-select:text;outline:none;">
            Memuat teks...
          </div>


          <div class="mz-kitab-footer-ornament">
            <span id="statusSimpanKitab" style="font-size:10px;color:#8a6b3e;font-family:'Plus Jakarta Sans',sans-serif;">
              Siap dibaca
            </span>
            <span style="font-size:11px;color:#8a6b3e;font-family:'Cinzel',serif;letter-spacing:1px;">
              HAL. ${nomor}
            </span>
          </div>
        </div>
      </div>
    </div>
  `;


  navigasi.innerHTML = buatHtmlRibbonEditorKitab(daftar, index, nomor);


  function tampilkanDokumenKitab(htmlKonten) {
    if (token !== window.permintaanHalamanKitab) return;
    const isi = document.getElementById("isiHalamanArab");
    if (!isi) return;
    isi.innerHTML = htmlKonten || "<p dir='rtl'>Halaman ini belum memiliki teks.</p>";
    rapikanParagrafKanvasKitab();
    prosesTampilanMatanDanSyarah();
    window.undoStackKitab = [isi.innerHTML];
    window.redoStackKitab = [];
  }


  const localKitabData = mzGetLocalPages(idKitab);
  const localPageHtml = localKitabData.contents && localKitabData.contents[String(nomor)];
  if (!paksaNaskahAsli && (window.cacheHalamanKitab[kunci] || localPageHtml)) {
    const htmlReady = window.cacheHalamanKitab[kunci] || localPageHtml;
    window.cacheHalamanKitab[kunci] = htmlReady;
    tampilkanDokumenKitab(htmlReady);
    preloadHalamanBerikutnyaKitab(idKitab, daftar, index);
    return;
  }


  google.script.run
    .withSuccessHandler(function(paket) {
      if (token !== window.permintaanHalamanKitab) return;
      let htmlFinal = "";
      if (!paksaNaskahAsli && paket && paket.dariEdit && paket.kontenEdit) {
        htmlFinal = paket.kontenEdit;
      } else {
        htmlFinal = bangunHTMLParagrafKitab(
          (paket && paket.blok) || [],
          (paket && paket.catatan) || []
        );
      }
      window.cacheHalamanKitab[kunci] = htmlFinal;
      tampilkanDokumenKitab(htmlFinal);
      preloadHalamanBerikutnyaKitab(idKitab, daftar, index);
    })
    .withFailureHandler(function(err) {
      if (token !== window.permintaanHalamanKitab) return;
      const fallbackHtml = localPageHtml || mzDefaultBlankPageHtml(nomor);
      window.cacheHalamanKitab[kunci] = fallbackHtml;
      tampilkanDokumenKitab(fallbackHtml);
    })
    .getPaketHalamanKitab(idKitab, nomor);
}
/* =========================================================
   ANTARMUKA RIBBON EDITOR 3D (BERANDA, KALIGRAFI & ICON)
========================================================= */
function buatHtmlRibbonEditorKitab(daftar, index, nomor) {
  return `
    <style>
      #isiHalamanArab, #isiHalamanArab .mz-paragraf-kitab, #isiHalamanArab p {
        font-family: 'Amiri', 'Traditional Arabic', serif !important;
        font-size: 23px;
        line-height: 2.2;
      }
      #isiHalamanArab .mz-catatan-kitab, #isiHalamanArab .mz-catatan-kitab p, #isiHalamanArab .mz-catatan-kitab * {
        font-family: 'Amiri', 'Traditional Arabic', serif !important;
        font-size: 15px !important;
        line-height: 1.7 !important;
      }
      #navigasiHalaman {
        overflow-anchor: none !important;
        display: flex !important;
        flex-direction: column !important;
        gap: 12px !important;
        margin-top: 16px !important;
      }
      .mz-page-nav-bar {
        display: grid;
        grid-template-columns: 1fr auto auto auto 1fr;
        align-items: center;
        gap: 6px;
        width: 100%;
      }
      .mz-page-indicator {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 44px;
        padding: 0 12px;
        border-radius: 12px;
        border: 1px solid rgba(228, 199, 134, 0.38);
        background: rgba(3, 24, 18, 0.85);
        color: #e4c786;
        font-family: 'Cinzel', serif;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.8px;
        text-align: center;
        white-space: nowrap;
      }
      .mz-btn-nav-page {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        height: 44px;
        padding: 0 10px;
        border-radius: 12px;
        border: 1px solid rgba(228, 199, 134, 0.48);
        background: linear-gradient(145deg, #165944, #082e22 65%, #041d15);
        color: #f3dfb0;
        font-family: 'Plus Jakarta Sans', sans-serif;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        box-shadow: 0 4px 0 #02130e, 0 8px 16px rgba(0, 0, 0, 0.35), inset 0 1px 1px rgba(255, 242, 204, 0.22);
        transition: all 0.18s ease;
      }
      .mz-btn-nav-page:active:not(:disabled) {
        transform: translateY(2px);
        box-shadow: 0 2px 0 #02130e;
      }
      .mz-btn-nav-page:disabled {
        opacity: 0.4;
        cursor: not-allowed;
        box-shadow: none;
      }
      .mz-btn-history {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
        padding: 0;
        border-radius: 12px;
        border: 1px solid rgba(228, 199, 134, 0.48);
        background: linear-gradient(145deg, #19634c, #0a3427 65%, #052118);
        color: #f6e6be;
        cursor: pointer;
        box-shadow: 0 4px 0 #02130e, 0 7px 14px rgba(0, 0, 0, 0.32), inset 0 1px 1px rgba(255, 244, 212, 0.22);
        transition: all 0.18s ease;
      }
      .mz-btn-history:active {
        transform: translateY(2px);
        box-shadow: 0 2px 0 #02130e;
      }
      .mz-ribbon-box {
        width: 100%;
        box-sizing: border-box;
        padding: 16px;
        border-radius: 18px;
        border: 1px solid rgba(228, 199, 134, 0.52);
        background: linear-gradient(145deg, rgba(18, 72, 55, 0.97), rgba(5, 35, 26, 0.99) 58%, rgba(2, 18, 13, 1));
        box-shadow: 0 9px 0 rgba(1, 17, 12, 0.95), 0 18px 34px rgba(0, 0, 0, 0.48), inset 0 1px 2px rgba(255, 245, 214, 0.28);
        color: #f5e8c8;
      }
      .mz-ribbon-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 10px;
      }
      .mz-ribbon-brand {
        display: flex;
        align-items: center;
        gap: 9px;
        font-family: 'Cinzel', serif;
        font-size: 14px;
        font-weight: 700;
        letter-spacing: 1.6px;
        color: #e4c786;
      }
      .mz-ribbon-controls {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-wrap: wrap;
      }
      .mz-menu-bar {
        display: none;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        align-items: stretch;
        gap: 10px;
        width: 100%;
        margin-top: 15px;
        padding-top: 14px;
        border-top: 1px solid rgba(228, 199, 134, 0.28);
      }
      .mz-menu-tab {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 9px;
        width: 100%;
        height: 46px;
        margin: 0;
        padding: 0 14px;
        box-sizing: border-box;
        border-radius: 13px;
        border: 1px solid rgba(228, 199, 134, 0.48);
        background: linear-gradient(145deg, #165944, #082e22 65%, #041d15);
        color: #f3dfb0;
        font-family: 'Cinzel', serif;
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 1.5px;
        cursor: pointer;
        box-shadow: 0 5px 0 #02130e, 0 10px 18px rgba(0, 0, 0, 0.35), inset 0 1px 1px rgba(255, 242, 204, 0.24);
        transition: all 0.2s ease;
      }
      .mz-menu-tab.active {
        background: linear-gradient(135deg, #fff0c4 0%, #e4c786 35%, #b68c46 75%, #f2d99b 100%);
        color: #09241b;
        border-color: #fff5d6;
        box-shadow: 0 5px 0 #5c441c, 0 10px 20px rgba(228, 199, 134, 0.25), inset 0 1px 2px rgba(255, 255, 255, 0.75);
      }
      .mz-menu-content {
        display: none;
        margin-top: 14px;
        padding: 14px;
        border-radius: 14px;
        border: 1px solid rgba(228, 199, 134, 0.3);
        background: rgba(2, 20, 15, 0.72);
        box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.35);
      }
      .mz-menu-content.open {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .mz-grid-justify {
        display: grid;
        gap: 8px;
        width: 100%;
        align-items: center;
      }
      .mz-grid-beranda-1 { grid-template-columns: 2.2fr 1fr 1fr 1fr 1fr 1fr; }
      .mz-grid-beranda-2 { grid-template-columns: repeat(7, minmax(0, 1fr)); }
      .mz-grid-sisipkan-main { grid-template-columns: repeat(5, minmax(0, 1fr)); }
      .mz-grid-cols-5 { grid-template-columns: repeat(5, minmax(0, 1fr)); }
      .mz-grid-cols-6 { grid-template-columns: repeat(6, minmax(0, 1fr)); }
      .mz-tool-caption {
        width: 100%;
        font-family: 'Cinzel', serif;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 1.3px;
        color: #e4c786;
        margin-bottom: -4px;
      }
      .mz-btn-3d-gold {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        width: 100%;
        min-width: 0;
        height: 44px;
        padding: 0 8px;
        box-sizing: border-box;
        border-radius: 12px;
        border: 1px solid #f7e3ab;
        background: linear-gradient(135deg, #f5dfa3 0%, #d4af63 52%, #a6803a 100%);
        color: #0a241b;
        font-family: 'Plus Jakarta Sans', sans-serif;
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
        box-shadow: 0 4px 0 #59411a, 0 8px 16px rgba(0, 0, 0, 0.35), inset 0 1px 2px rgba(255, 255, 255, 0.65);
      }
      .mz-btn-3d-emerald {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        width: 100%;
        min-width: 0;
        height: 44px;
        padding: 0 6px;
        box-sizing: border-box;
        border-radius: 12px;
        border: 1px solid rgba(228, 199, 134, 0.45);
        background: linear-gradient(145deg, #19634c, #0a3427 65%, #052118);
        color: #f6e6be;
        font-family: 'Plus Jakarta Sans', sans-serif;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        box-shadow: 0 4px 0 #02140e, 0 7px 14px rgba(0, 0, 0, 0.32), inset 0 1px 1px rgba(255, 244, 212, 0.22);
      }
      .mz-btn-3d-emerald:active, .mz-btn-3d-gold:active {
        transform: translateY(2px);
      }
      .mz-btn-caligraphy {
        font-family: 'Amiri', 'Traditional Arabic', serif;
        font-size: 21px;
        line-height: 1;
        padding: 0;
      }
      .mz-select-3d, .mz-input-3d {
        width: 100%;
        min-width: 0;
        height: 44px;
        padding: 0 6px;
        box-sizing: border-box;
        border-radius: 12px;
        border: 1px solid rgba(228, 199, 134, 0.45);
        background: linear-gradient(145deg, #0d3b2d, #062119);
        color: #f7ebd0;
        font-size: 12px;
        font-weight: 700;
        box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.35);
        outline: none;
      }
      .mz-input-3d { text-align: center; }
      .mz-color-3d {
        width: 100%;
        min-width: 0;
        height: 44px;
        padding: 3px;
        box-sizing: border-box;
        border-radius: 12px;
        border: 1px solid rgba(228, 199, 134, 0.48);
        background: #08291f;
        box-shadow: 0 4px 0 #02140e;
        cursor: pointer;
      }
      .mz-svg {
        width: 19px;
        height: 19px;
        flex-shrink: 0;
        stroke: currentColor;
        fill: none;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      @media (max-width: 480px) {
        .mz-btn-nav-page { font-size: 11px; padding: 0 6px; }
        .mz-page-indicator { font-size: 10px; padding: 0 8px; }
        .mz-btn-history { width: 40px; }
        .mz-grid-sisipkan-main { gap: 5px; }
        .mz-grid-sisipkan-main button { font-size: 10px; padding: 0 3px; gap: 3px; }
        .mz-grid-sisipkan-main .mz-svg { width: 15px; height: 15px; }
      }
    </style>


    <div class="mz-page-nav-bar">
      <button type="button" class="mz-btn-nav-page" ${index === 0 ? "disabled" : ""} onclick="pindahHalamanKitab(-1)">
        ← Sebelumnya
      </button>
      <button type="button" class="mz-btn-history" onmousedown="event.preventDefault()" onclick="undoEditorKitab()" title="Undo">
        <svg class="mz-svg" viewBox="0 0 24 24"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11"/></svg>
      </button>
      <div class="mz-page-indicator">
        HAL. ${nomor} / ${daftar[daftar.length - 1]}
      </div>
      <button type="button" class="mz-btn-history" onmousedown="event.preventDefault()" onclick="redoEditorKitab()" title="Redo">
        <svg class="mz-svg" viewBox="0 0 24 24"><path d="m15 14 5-5-5-5"/><path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5v0A5.5 5.5 0 0 0 9.5 20H13"/></svg>
      </button>
      <button type="button" class="mz-btn-nav-page" ${index === daftar.length - 1 ? "disabled" : ""} onclick="pindahHalamanKitab(1)">
        Berikutnya →
      </button>
    </div>


    <div class="mz-ribbon-box" id="toolbarBerandaKitab">
      <div class="mz-ribbon-header">
        <div class="mz-ribbon-brand">
          <svg class="mz-svg" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
          <span>EDITOR KITAB</span>
        </div>
        <div class="mz-ribbon-controls">
          <button type="button" class="mz-btn-3d-gold" style="width:auto;padding:0 16px;" id="tombolEditorKitab" onclick="aktifkanEditorKitab()">
            ✎ Aktifkan Editor
          </button>
          <button type="button" class="mz-btn-3d-gold" id="tombolSimpanManualKitab" style="display:none;width:auto;padding:0 16px;" onclick="simpanDokumenKitabSekarang(true)">
            <svg class="mz-svg" viewBox="0 0 24 24"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
            Simpan
          </button>
          <button type="button" class="mz-btn-3d-emerald" id="tombolResetAsliKitab" style="display:none;width:auto;padding:0 14px;" onclick="pulihkanNaskahAsliKitab()">
            <svg class="mz-svg" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
            Naskah Asli
          </button>
        </div>
      </div>


      <div class="mz-menu-bar" id="mzMenuBarKitab">
        <button type="button" class="mz-menu-tab" id="tabBtnBeranda" onmousedown="event.preventDefault()" onclick="toggleMenuEditorKitab('beranda')">
          <svg class="mz-svg" viewBox="0 0 24 24"><path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/></svg>
          <span>BERANDA</span>
        </button>
        <button type="button" class="mz-menu-tab" id="tabBtnSisipkan" onmousedown="event.preventDefault()" onclick="toggleMenuEditorKitab('sisipkan')">
          <svg class="mz-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
          <span>SISIPKAN</span>
        </button>
      </div>


      <div class="mz-menu-content" id="panelTabBeranda">
        <div class="mz-tool-caption">✦ HURUF &amp; GAYA TEKS</div>
        <div class="mz-grid-justify mz-grid-beranda-1">
          <select id="fontKitab" class="mz-select-3d" title="Jenis Huruf" onmousedown="simpanPosisiKursorKitab()" onchange="terapkanFontKitabManual(this.value)">
            <option value="Amiri">Amiri</option>
            <option value="Scheherazade New">Scheherazade</option>
            <option value="Traditional Arabic">Trad. Arabic</option>
            <option value="Arial">Arial</option>
            <option value="Times New Roman">Times Roman</option>
          </select>
          <input type="number" id="ukuranFontKitab" class="mz-input-3d" value="23" min="10" max="72" step="1" title="Ukuran Huruf (px)"
            onmousedown="simpanPosisiKursorKitab()" onchange="terapkanUkuranHurufManual(this.value)"
            onkeydown="if(event.key==='Enter'){event.preventDefault();terapkanUkuranHurufManual(this.value);}">
          <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="terapkanGayaTeksKitab('bold')" title="Tebal">
            <svg class="mz-svg" viewBox="0 0 24 24"><path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"/><path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"/></svg>
          </button>
          <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="terapkanGayaTeksKitab('italic')" title="Miring">
            <svg class="mz-svg" viewBox="0 0 24 24"><line x1="19" y1="4" x2="10" y2="4"/><line x1="14" y1="20" x2="5" y2="20"/><line x1="15" y1="4" x2="9" y2="20"/></svg>
          </button>
          <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="terapkanGayaTeksKitab('underline')" title="Garis Bawah">
            <svg class="mz-svg" viewBox="0 0 24 24"><path d="M6 4v6a6 6 0 0 0 12 0V4"/><line x1="4" y1="20" x2="20" y2="20"/></svg>
          </button>
          <input type="color" id="warnaFontKitab" class="mz-color-3d" value="#29251e" onmousedown="simpanPosisiKursorKitab()" onchange="terapkanWarnaTeksKitab(this.value)" title="Warna Teks">
        </div>


        <div class="mz-tool-caption">✦ PARAGRAF &amp; JARAK BARIS</div>
        <div class="mz-grid-justify mz-grid-beranda-2">
          <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="aturPerataanParagrafKitab('right')" title="Rata Kanan">
            <svg class="mz-svg" viewBox="0 0 24 24"><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="12" x2="9" y2="12"/><line x1="21" y1="18" x2="7" y2="18"/></svg>
          </button>
          <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="aturPerataanParagrafKitab('center')" title="Rata Tengah">
            <svg class="mz-svg" viewBox="0 0 24 24"><line x1="21" y1="6" x2="3" y2="6"/><line x1="17" y1="12" x2="7" y2="12"/><line x1="19" y1="18" x2="5" y2="18"/></svg>
          </button>
          <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="aturPerataanParagrafKitab('left')" title="Rata Kiri">
            <svg class="mz-svg" viewBox="0 0 24 24"><line x1="21" y1="6" x2="3" y2="6"/><line x1="15" y1="12" x2="3" y2="12"/><line x1="17" y1="18" x2="3" y2="18"/></svg>
          </button>
          <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="aturPerataanParagrafKitab('justify')" title="Rata Penuh">
            <svg class="mz-svg" viewBox="0 0 24 24"><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="12" x2="3" y2="12"/><line x1="21" y1="18" x2="3" y2="18"/></svg>
          </button>
          <input type="number" id="spasiBarisKitab" class="mz-input-3d" value="2.2" min="1.0" max="4.0" step="0.1" title="Spasi Baris"
            onmousedown="simpanPosisiKursorKitab()" onchange="aturSpasiParagrafKitab('lineHeight', this.value)"
            onkeydown="if(event.key==='Enter'){event.preventDefault();aturSpasiParagrafKitab('lineHeight', this.value);}">
          <input type="number" id="jarakAtasKitab" class="mz-input-3d" value="0" min="0" max="150" step="2" title="Jarak Atas (px)"
            onmousedown="simpanPosisiKursorKitab()" onchange="aturSpasiParagrafKitab('marginTop', this.value + 'px')"
            onkeydown="if(event.key==='Enter'){event.preventDefault();aturSpasiParagrafKitab('marginTop', this.value + 'px');}">
          <input type="number" id="jarakBawahKitab" class="mz-input-3d" value="10" min="0" max="150" step="2" title="Jarak Bawah (px)"
            onmousedown="simpanPosisiKursorKitab()" onchange="aturSpasiParagrafKitab('marginBottom', this.value + 'px')"
            onkeydown="if(event.key==='Enter'){event.preventDefault();aturSpasiParagrafKitab('marginBottom', this.value + 'px');}">
        </div>
      </div>


      <div class="mz-menu-content" id="panelTabSisipkan">
        <div class="mz-tool-caption">✦ PILIH ELEMEN YANG AKAN DISISIPKAN</div>
        <div class="mz-grid-justify mz-grid-sisipkan-main">
          <button type="button" class="mz-btn-3d-emerald" id="subBtnSimbol" onmousedown="event.preventDefault()" onclick="toggleSubSisipkanKitab('simbol')">
            <svg class="mz-svg" viewBox="0 0 24 24"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
            <span>Simbol</span>
          </button>
          <button type="button" class="mz-btn-3d-emerald" id="subBtnIcon" onmousedown="event.preventDefault()" onclick="toggleSubSisipkanKitab('icon')">
            <svg class="mz-svg" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            <span>Icon</span>
          </button>
          <button type="button" class="mz-btn-3d-emerald" id="subBtnShapes" onmousedown="event.preventDefault()" onclick="toggleSubSisipkanKitab('shapes')">
            <svg class="mz-svg" viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="8" rx="1"/><circle cx="17.5" cy="17.5" r="3.5"/><polygon points="17.5 3 21 9 14 9"/></svg>
            <span>Shapes</span>
          </button>
          <button type="button" class="mz-btn-3d-gold" onmousedown="event.preventDefault()" onclick="sisipkanNoteKitab()">
            <svg class="mz-svg" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            <span>Note</span>
          </button>
          <button type="button" class="mz-btn-3d-gold" onmousedown="event.preventDefault()" onclick="sisipkanCatatanKakiKanvasKitab()">
            <svg class="mz-svg" viewBox="0 0 24 24"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><line x1="9" y1="7" x2="15" y2="7"/><line x1="9" y1="11" x2="13" y2="11"/></svg>
            <span>Catatan</span>
          </button>
        </div>


        <!-- SUB-PANEL 1: 20 KALIGRAFI -->
        <div id="subPanelSimbol" style="display:none;padding-top:12px;border-top:1px dashed rgba(228,199,134,0.3);">
          <div class="mz-grid-justify mz-grid-cols-5">
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'ﷲ')" title="Allah">
              <svg viewBox="0 0 60 44" style="width:42px;height:30px;"><text x="30" y="30" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="25" font-weight="bold">ﷲ</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'مُحَمَّدٌ')" title="Muhammad">
              <svg viewBox="0 0 64 44" style="width:44px;height:30px;"><text x="32" y="29" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="21" font-weight="bold">مُحَمَّدٌ</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'ﷻ')" title="Jalla Jalaluhu">
              <svg viewBox="0 0 64 44" style="width:44px;height:30px;"><text x="32" y="30" text-anchor="middle" fill="currentColor" font-family="Amiri, serif" font-size="26" font-weight="bold">ﷻ</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'سُبْحَانَهُ وَتَعَالَى')" title="Subhanahu wa Ta'ala">
              <svg viewBox="0 0 80 44" style="width:48px;height:30px;"><text x="40" y="19" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">سُبْحَانَهُ</text><text x="40" y="35" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">وَتَعَالَى</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'عَزَّ وَجَلَّ')" title="'Azza wa Jalla">
              <svg viewBox="0 0 76 44" style="width:46px;height:30px;"><text x="38" y="29" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="20" font-weight="bold">عَزَّ وَجَلَّ</text></svg>
            </button>


            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'ﷺ')" title="Shallallahu 'alaihi wa sallam">
              <svg viewBox="0 0 64 44" style="width:44px;height:30px;"><text x="32" y="30" text-anchor="middle" fill="currentColor" font-family="Amiri, serif" font-size="26" font-weight="bold">ﷺ</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'صَلَّى اللّٰهُ عَلَيْهِ وَآلِهِ وَسَلَّمَ')" title="Shallallahu 'alaihi wa alihi wa sallam">
              <svg viewBox="0 0 88 44" style="width:50px;height:30px;"><text x="44" y="19" text-anchor="middle" fill="currentColor" font-family="Amiri, serif" font-size="14" font-weight="bold">صَلَّى اللّٰهُ عَلَيْهِ</text><text x="44" y="35" text-anchor="middle" fill="currentColor" font-family="Amiri, serif" font-size="14" font-weight="bold">وَآلِهِ وَسَلَّمَ</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'عَلَيْهِ السَّلَامُ')" title="'Alaihis salam">
              <svg viewBox="0 0 80 44" style="width:48px;height:30px;"><text x="40" y="19" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">عَلَيْهِ</text><text x="40" y="35" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">السَّلَامُ</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'عَلَيْهِمُ السَّلَامُ')" title="'Alaihimus salam">
              <svg viewBox="0 0 80 44" style="width:48px;height:30px;"><text x="40" y="19" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">عَلَيْهِمُ</text><text x="40" y="35" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">السَّلَامُ</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '﷽')" title="Bismillahirrahmanirrahim">
              <svg viewBox="0 0 84 44" style="width:50px;height:30px;"><text x="42" y="29" text-anchor="middle" fill="currentColor" font-family="Amiri, serif" font-size="22" font-weight="bold">﷽</text></svg>
            </button>


            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'رَضِيَ اللّٰهُ عَنْهُ')" title="Radhiyallahu 'anhu">
              <svg viewBox="0 0 80 44" style="width:48px;height:30px;"><text x="40" y="19" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">رَضِيَ اللّٰهُ</text><text x="40" y="35" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">عَنْهُ</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'رَضِيَ اللّٰهُ عَنْهَا')" title="Radhiyallahu 'anha">
              <svg viewBox="0 0 80 44" style="width:48px;height:30px;"><text x="40" y="19" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">رَضِيَ اللّٰهُ</text><text x="40" y="35" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">عَنْهَا</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'رَضِيَ اللّٰهُ عَنْهُمْ')" title="Radhiyallahu 'anhum">
              <svg viewBox="0 0 80 44" style="width:48px;height:30px;"><text x="40" y="19" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">رَضِيَ اللّٰهُ</text><text x="40" y="35" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">عَنْهُمْ</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'رَحِمَهُ اللّٰهُ')" title="Rahimahullah">
              <svg viewBox="0 0 80 44" style="width:48px;height:30px;"><text x="40" y="19" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">رَحِمَهُ</text><text x="40" y="35" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">اللّٰهُ</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'رَحِمَهُمُ اللّٰهُ')" title="Rahimahumullah">
              <svg viewBox="0 0 80 44" style="width:48px;height:30px;"><text x="40" y="19" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">رَحِمَهُمُ</text><text x="40" y="35" text-anchor="middle" fill="currentColor" font-family="Aref Ruqaa, Amiri, serif" font-size="14" font-weight="bold">اللّٰهُ</text></svg>
            </button>


            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, 'صَدَقَ اللّٰهُ الْعَظِيمُ')" title="Shadaqallahul 'Azhim">
              <svg viewBox="0 0 84 44" style="width:50px;height:30px;"><text x="42" y="19" text-anchor="middle" fill="currentColor" font-family="Amiri, serif" font-size="14" font-weight="bold">صَدَقَ اللّٰهُ</text><text x="42" y="35" text-anchor="middle" fill="currentColor" font-family="Amiri, serif" font-size="14" font-weight="bold">الْعَظِيمُ</text></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald mz-btn-caligraphy" onmousedown="event.preventDefault()" onclick="sisipkanTeksArabKitab('۞')" title="Tanda Pasal">۞</button>
            <button type="button" class="mz-btn-3d-emerald mz-btn-caligraphy" onmousedown="event.preventDefault()" onclick="sisipkanTeksArabKitab('۩')" title="Tanda Sajadah">۩</button>
            <button type="button" class="mz-btn-3d-emerald mz-btn-caligraphy" onmousedown="event.preventDefault()" onclick="sisipkanTeksArabKitab('﴿ ﴾')" title="Kurung Ayat">﴿ ﴾</button>
            <button type="button" class="mz-btn-3d-emerald mz-btn-caligraphy" onmousedown="event.preventDefault()" onclick="sisipkanTeksArabKitab('« »')" title="Kurung Kutipan">« »</button>
          </div>
        </div>


        <!-- SUB-PANEL 2: 24 ICON -->
        <div id="subPanelIcon" style="display:none;padding-top:12px;border-top:1px dashed rgba(228,199,134,0.3);">
          <div class="mz-grid-justify mz-grid-cols-6">
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '📖')" title="Kitab di Rehal">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M2 6l10 3 10-3v10l-10 3-10-3V6z"/><line x1="12" y1="9" x2="12" y2="19"/><path d="M7 18l10 4M17 18L7 22"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '📕')" title="Kitab Terbuka">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/><path d="M16 4v5l1.5-1 1.5 1V4"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '✍')" title="Qalam & Tinta">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><rect x="14" y="16" width="7" height="5" rx="1"/><path d="M16 16v-2h3v2"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '📜')" title="Gulungan Manuskrip">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M8 3h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h2z"/><path d="M4 17h12v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2z"/><line x1="9" y1="8" x2="16" y2="8"/><line x1="9" y1="12" x2="16" y2="12"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '📚')" title="Rak Maktabah">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M4 9l8-6 8 6v12H4V9z"/><line x1="4" y1="15" x2="20" y2="15"/><line x1="8" y1="10" x2="8" y2="15"/><line x1="11" y1="10" x2="11" y2="15"/><line x1="9" y1="15" x2="9" y2="21"/><line x1="15" y1="15" x2="15" y2="21"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '🎓')" title="Ijazah / Sanad">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M6 3h12v14H6z"/><line x1="9" y1="7" x2="15" y2="7"/><line x1="9" y1="11" x2="13" y2="11"/><circle cx="16" cy="17" r="3"/><path d="M15 20l-1 3 2-1 2 1-1-3"/></svg>
            </button>


            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '🕌')" title="Masjid">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M6 12c0-3.5 2.5-6 5-6s5 2.5 5 6"/><path d="M11 4v2"/><rect x="4" y="12" width="14" height="9"/><rect x="18" y="8" width="3" height="13"/><path d="M18 8l1.5-3L21 8"/><path d="M9 21v-4a2 2 0 0 1 4 0v4"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '☪')" title="Kubah Masjid">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M4 19h16"/><path d="M6 19c0-5 2.5-8 6-8s6 3 6 8"/><path d="M12 7v4"/><path d="M13 5a2 2 0 1 0 0 3"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '🕋')" title="Ka'bah">
              <svg class="mz-svg" viewBox="0 0 24 24"><polygon points="12 3 20 7 20 17 12 21 4 17 4 7"/><polyline points="4 7 12 11 20 7"/><line x1="12" y1="11" x2="12" y2="21"/><polyline points="4 10 12 14 20 10"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '☪')" title="Bulan Sabit">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M15 4a8 8 0 1 0 5 14 6.5 6.5 0 1 1-5-14z"/><polygon points="17 7 17.8 9 20 9.2 18.3 10.6 18.8 12.8 17 11.6 15.2 12.8 15.7 10.6 14 9.2 16.2 9"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '🏮')" title="Lentera Ilmu">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M10 3h4l2 4H8l2-4z"/><polygon points="8 7 16 7 18 14 15 19 9 19 6 14"/><line x1="9" y1="19" x2="15" y2="19"/><path d="M12 11v4"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '۞')" title="Bintang Rub' el-Hizb">
              <svg class="mz-svg" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12"/><rect x="6" y="6" width="12" height="12" transform="rotate(45 12 12)"/><circle cx="12" cy="12" r="2"/></svg>
            </button>


            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '👳')" title="Ulama / Kiai">
              <svg class="mz-svg" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M8 7c1.5-2 6.5-2 8 0"/><path d="M6 20c0-3.5 2.5-6 6-6s6 2.5 6 6"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '🧑‍🎓')" title="Santri">
              <svg class="mz-svg" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="3" rx="1"/><circle cx="12" cy="8" r="3"/><path d="M7 20v-5a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v5"/><rect x="15" y="13" width="3" height="4"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '📖')" title="Mengaji Kitab">
              <svg class="mz-svg" viewBox="0 0 24 24"><circle cx="8" cy="6" r="2.5"/><path d="M5 18v-5a3 3 0 0 1 3-3h2l2 4"/><path d="M14 14l6-2v6l-6 2v-6z"/><path d="M15 20l4 2M19 20l-4 2"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '👥')" title="Majelis Halaqah">
              <svg class="mz-svg" viewBox="0 0 24 24"><circle cx="12" cy="6" r="2.5"/><path d="M8 14c0-2 2-3.5 4-3.5s4 1.5 4 3.5"/><circle cx="5" cy="13" r="2"/><path d="M2 20c0-2 1.5-3 3-3s3 1 3 3"/><circle cx="19" cy="13" r="2"/><path d="M16 20c0-2 1.5-3 3-3s3 1 3 3"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '🤲')" title="Doa">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M7 19V9a2 2 0 0 1 4 0v6"/><path d="M4 13v4a4 4 0 0 0 4 4h3"/><path d="M17 19V9a2 2 0 0 0-4 0v6"/><path d="M20 13v4a4 4 0 0 1-4 4h-3"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '🤝')" title="Ukhuwah">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M3 11l4-4 5 5 5-5 4 4"/><path d="M7 15l5 4 5-4"/><path d="M3 11l4 4"/><path d="M21 11l-4 4"/></svg>
            </button>


            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '📿')" title="Tasbih">
              <svg class="mz-svg" viewBox="0 0 24 24"><circle cx="12" cy="10" r="6" stroke-dasharray="2 2"/><path d="M12 16v5"/><path d="M10 19l2-2 2 2"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '🕌')" title="Sajadah">
              <svg class="mz-svg" viewBox="0 0 24 24"><rect x="6" y="4" width="12" height="16" rx="1"/><path d="M9 16v-5a3 3 0 0 1 6 0v5"/><line x1="8" y1="2" x2="8" y2="4"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="16" y1="2" x2="16" y2="4"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '🥁')" title="Bedug">
              <svg class="mz-svg" viewBox="0 0 24 24"><rect x="5" y="7" width="14" height="10" rx="3"/><line x1="9" y1="7" x2="12" y2="17"/><line x1="15" y1="7" x2="12" y2="17"/><path d="M7 17l-2 4M17 17l2 4"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '🪙')" title="Zakat & Sedekah">
              <svg class="mz-svg" viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="9" rx="2"/><line x1="9" y1="11" x2="15" y2="11"/><circle cx="12" cy="6" r="2.5"/><path d="M12 8.5V11"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '🌴')" title="Kurma">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M3 17h18l-2 3H5l-2-3z"/><ellipse cx="9" cy="14" rx="3" ry="1.5"/><path d="M15 8h4l-1 7h-2l-1-7z"/></svg>
            </button>
            <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanKaligrafiKitab(this, '💡')" title="Pelita Ilmu">
              <svg class="mz-svg" viewBox="0 0 24 24"><path d="M5 14h10l-2 4H7l-2-4z"/><path d="M15 14c2 0 4-1 4-3s-2-2-4 0"/><path d="M9 11c0-2 1.5-3 1.5-4.5C10.5 8 12 9 12 11"/><line x1="6" y1="20" x2="14" y2="20"/></svg>
            </button>
          </div>
        </div>


        ${buatHtmlSubPanelShapesKitab()}
      </div>
    </div>
  `;
}
/* =========================================================
   SUB-PANEL 20 SHAPES, LOGIKA EDITOR & RESIZE 8 ARAH
========================================================= */
function buatHtmlSubPanelShapesKitab() {
  return `
    <div id="subPanelShapes" style="display:none;padding-top:12px;border-top:1px dashed rgba(228,199,134,0.3);">
      <div class="mz-grid-justify mz-grid-cols-5">
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_01')" title="Kartus Kubah Agung">
          <svg class="mz-svg" viewBox="0 0 32 24"><path d="M16 2 L20 6 H28 V18 H20 L16 22 L12 18 H4 V6 H12 Z"/><rect x="7" y="8" width="18" height="8" rx="1"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_02')" title="Kartus Kubah Ganda">
          <svg class="mz-svg" viewBox="0 0 32 24"><path d="M16 2 Q20 6 24 6 H29 V18 H24 Q20 18 16 22 Q12 18 8 18 H3 V6 H8 Q12 6 16 2 Z"/><line x1="9" y1="12" x2="23" y2="12"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_03')" title="Kartus Sayap Berlekuk">
          <svg class="mz-svg" viewBox="0 0 32 24"><path d="M8 4 H24 C24 7 27 8 29 12 C27 16 24 17 24 20 H8 C8 17 5 16 3 12 C5 8 8 7 8 4 Z"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_04')" title="Kartus Oval Bersayap">
          <svg class="mz-svg" viewBox="0 0 32 24"><ellipse cx="16" cy="12" rx="10" ry="7"/><path d="M2 12 Q5 7 6 12 Q5 17 2 12 M30 12 Q27 7 26 12 Q27 17 30 12"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_05')" title="Pita Gulungan Judul">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="6" y="5" width="20" height="14" rx="2"/><path d="M6 8 H3 V16 H6 M26 8 H29 V16 H26"/></svg>
        </button>


        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_06')" title="Bingkai Sulur Sudut">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="4" y="4" width="24" height="16" rx="2"/><path d="M4 9 C7 9 9 7 9 4 M28 9 C25 9 23 7 23 4 M4 15 C7 15 9 17 9 20 M28 15 C25 15 23 17 23 20"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_07')" title="Bingkai Spiral Vintage">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="5" y="4" width="22" height="16" rx="5"/><circle cx="5" cy="4" r="2"/><circle cx="27" cy="4" r="2"/><circle cx="5" cy="20" r="2"/><circle cx="27" cy="20" r="2"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_08')" title="Bingkai Sudut Berlian">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="4" y="4" width="24" height="16"/><polygon points="4,2 6,4 4,6 2,4" fill="currentColor"/><polygon points="28,2 30,4 28,6 26,4" fill="currentColor"/><polygon points="4,18 6,20 4,22 2,20" fill="currentColor"/><polygon points="28,18 30,20 28,22 26,20" fill="currentColor"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_09')" title="Bingkai Kurva Melingkar">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="4" y="4" width="24" height="16" rx="8"/><rect x="7" y="6.5" width="18" height="11" rx="5"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_10')" title="Bingkai Siku Turats">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="5" y="5" width="22" height="14"/><path d="M3 9V3h6M29 9V3h-6M3 15v6h6M29 15v6h-6" stroke-width="2.4"/></svg>
        </button>


        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_11')" title="Bingkai Matan Ganda">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="3" y="3" width="26" height="18" rx="3" stroke="#ff8a8a"/><rect x="6" y="6" width="20" height="12" rx="1.5" stroke="#ff8a8a"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_12')" title="Bingkai Matan Bermahkota">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="4" y="6" width="24" height="14" rx="3" stroke="#ff8a8a"/><polygon points="16,2 19,6 13,6" fill="#ff8a8a"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_13')" title="Bingkai Kaidah Pilar Emas">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="4" y="4" width="24" height="16" rx="2"/><line x1="24" y1="4" x2="24" y2="20" stroke-width="4"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_14')" title="Bingkai Dalil & Hadis">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="4" y="4" width="24" height="16" rx="4" stroke-dasharray="3 1.5"/><line x1="9" y1="10" x2="23" y2="10"/><line x1="11" y1="14" x2="21" y2="14"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_15')" title="Bingkai Dua Kolom">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="3" y="4" width="26" height="16" rx="2"/><line x1="16" y1="4" x2="16" y2="20"/></svg>
        </button>


        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_16')" title="Medali Rub' el-Hizb">
          <svg class="mz-svg" viewBox="0 0 32 24"><rect x="9" y="5" width="14" height="14"/><rect x="9" y="5" width="14" height="14" transform="rotate(45 16 12)"/><circle cx="16" cy="12" r="2"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_17')" title="Medali Lingkaran Ganda">
          <svg class="mz-svg" viewBox="0 0 32 24"><circle cx="16" cy="12" r="8.5"/><circle cx="16" cy="12" r="6" stroke-dasharray="2 1.5"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_18')" title="Medali Perisai">
          <svg class="mz-svg" viewBox="0 0 32 24"><polygon points="16,2 25,7 25,17 16,22 7,17 7,7"/><circle cx="16" cy="12" r="3"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_19')" title="Garis Pembatas Sulur">
          <svg class="mz-svg" viewBox="0 0 32 24"><path d="M2 12 H11 Q16 5 21 12 H30"/><path d="M11 12 Q16 19 21 12"/></svg>
        </button>
        <button type="button" class="mz-btn-3d-emerald" onmousedown="event.preventDefault()" onclick="sisipkanShapeKitab('shape_20')" title="Garis Pembatas Ganda">
          <svg class="mz-svg" viewBox="0 0 32 24"><line x1="2" y1="10" x2="12" y2="10"/><line x1="2" y1="14" x2="12" y2="14"/><polygon points="16,8 19,12 16,16 13,12"/><line x1="20" y1="10" x2="30" y2="10"/><line x1="20" y1="14" x2="30" y2="14"/></svg>
        </button>
      </div>
    </div>
  `;
}


function toggleMenuEditorKitab(namaMenu) {
  const btnBeranda = document.getElementById("tabBtnBeranda");
  const btnSisipkan = document.getElementById("tabBtnSisipkan");
  const panelBeranda = document.getElementById("panelTabBeranda");
  const panelSisipkan = document.getElementById("panelTabSisipkan");
  if (!btnBeranda || !btnSisipkan || !panelBeranda || !panelSisipkan) return;
  if (window.tabEditorKitabAktif === namaMenu) {
    window.tabEditorKitabAktif = "";
    btnBeranda.classList.remove("active");
    btnSisipkan.classList.remove("active");
    panelBeranda.classList.remove("open");
    panelSisipkan.classList.remove("open");
    return;
  }
  window.tabEditorKitabAktif = namaMenu;
  if (namaMenu === "sisipkan") {
    btnBeranda.classList.remove("active");
    panelBeranda.classList.remove("open");
    btnSisipkan.classList.add("active");
    panelSisipkan.classList.add("open");
  } else {
    btnSisipkan.classList.remove("active");
    panelSisipkan.classList.remove("open");
    btnBeranda.classList.add("active");
    panelBeranda.classList.add("open");
  }
}


window.subSisipkanAktif = "";
function toggleSubSisipkanKitab(jenis) {
  const daftar = ["simbol", "icon", "shapes"];
  const membukaBaru = window.subSisipkanAktif !== jenis;
  window.subSisipkanAktif = membukaBaru ? jenis : "";
  daftar.forEach(function(item) {
    const namaKapital = item.charAt(0).toUpperCase() + item.slice(1);
    const btn = document.getElementById("subBtn" + namaKapital);
    const panel = document.getElementById("subPanel" + namaKapital);
    const aktif = membukaBaru && item === jenis;
    if (panel) panel.style.display = aktif ? "block" : "none";
    if (btn) {
      btn.style.background = aktif ? "linear-gradient(135deg, #fff0c4 0%, #e4c786 45%, #b68c46 100%)" : "";
      btn.style.color = aktif ? "#09241b" : "";
      btn.style.borderColor = aktif ? "#fff5d6" : "";
    }
  });
}


function sisipkanShapeKitab(jenisShape) {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) {
    alert("Aktifkan Editor terlebih dahulu.");
    return;
  }
  const sudutSulur = `
    <svg contenteditable="false" viewBox="0 0 40 40" style="position:absolute;top:4px;right:4px;width:26px;height:26px;stroke:#8a6933;fill:none;stroke-width:1.8;pointer-events:none;"><path d="M36,4 H14 C8,4 6,10 10,13 C13,15 16,12 14,9 M36,4 V26 C36,32 30,34 27,30 C25,27 28,24 31,26"/></svg>
    <svg contenteditable="false" viewBox="0 0 40 40" style="position:absolute;top:4px;left:4px;width:26px;height:26px;stroke:#8a6933;fill:none;stroke-width:1.8;pointer-events:none;transform:scaleX(-1);"><path d="M36,4 H14 C8,4 6,10 10,13 C13,15 16,12 14,9 M36,4 V26 C36,32 30,34 27,30 C25,27 28,24 31,26"/></svg>
    <svg contenteditable="false" viewBox="0 0 40 40" style="position:absolute;bottom:4px;right:4px;width:26px;height:26px;stroke:#8a6933;fill:none;stroke-width:1.8;pointer-events:none;transform:scaleY(-1);"><path d="M36,4 H14 C8,4 6,10 10,13 C13,15 16,12 14,9 M36,4 V26 C36,32 30,34 27,30 C25,27 28,24 31,26"/></svg>
    <svg contenteditable="false" viewBox="0 0 40 40" style="position:absolute;bottom:4px;left:4px;width:26px;height:26px;stroke:#8a6933;fill:none;stroke-width:1.8;pointer-events:none;transform:scale(-1,-1);"><path d="M36,4 H14 C8,4 6,10 10,13 C13,15 16,12 14,9 M36,4 V26 C36,32 30,34 27,30 C25,27 28,24 31,26"/></svg>
  `;
  const daftarShapes = {
    shape_01: `<div class="mz-paragraf-kitab" dir="rtl" style="margin:18px auto;max-width:96%;text-align:center;"><svg contenteditable="false" viewBox="0 0 300 30" style="width:230px;height:24px;display:block;margin:0 auto -2px;fill:none;stroke:#8a6933;stroke-width:1.6;"><path d="M10,29 H105 Q130,29 150,4 Q170,29 195,29 H290"/><path d="M125,29 Q140,23 150,11 Q160,23 175,29" stroke-width="1.2"/><circle cx="150" cy="20" r="2.5" fill="#8a6933"/></svg><div style="border:2px solid #8a6933;border-radius:12px;padding:3px;background:rgba(138,105,51,0.09);"><div style="border:1px solid rgba(138,105,51,0.65);border-radius:9px;padding:10px 18px;color:#6b4e26;font-weight:bold;font-size:23px;">۞ كِتَابُ الطَّهَارَةِ ۞</div></div><svg contenteditable="false" viewBox="0 0 300 22" style="width:210px;height:18px;display:block;margin:-2px auto 0;fill:none;stroke:#8a6933;stroke-width:1.5;"><path d="M20,1 H115 Q135,1 150,18 Q165,1 185,1 H280"/></svg></div>`,
    shape_02: `<div class="mz-paragraf-kitab" dir="rtl" style="margin:18px auto;max-width:94%;text-align:center;"><svg contenteditable="false" viewBox="0 0 260 24" style="width:190px;height:20px;display:block;margin:0 auto -2px;fill:none;stroke:#8a6933;stroke-width:1.5;"><path d="M20,23 C60,23 95,18 130,3 C165,18 200,23 240,23"/><circle cx="130" cy="14" r="2" fill="#8a6933"/></svg><div style="padding:11px 22px;border:1.5px solid #8a6933;border-radius:22px;background:linear-gradient(180deg, rgba(228,199,134,0.22), rgba(138,105,51,0.08));box-shadow:inset 0 0 0 2.5px #fbf6ea, inset 0 0 0 4px rgba(138,105,51,0.55);color:#6b4e26;font-weight:bold;font-size:22px;">❖ بَابُ أَحْكَامِ الْمِيَاهِ ❖</div></div>`,
    shape_03: `<div class="mz-paragraf-kitab" dir="rtl" style="margin:16px auto;padding:13px 26px;border:2px solid #8a6933;border-radius:28px 8px 28px 8px;background:linear-gradient(135deg, rgba(228,199,134,0.2), rgba(138,105,51,0.06));box-shadow:inset 0 0 0 2.5px #fbf6ea, inset 0 0 0 4px rgba(138,105,51,0.55);text-align:center;color:#5c421e;font-weight:bold;">✦ عُنْوَانُ الْفَصْلِ ✦</div>`,
    shape_04: `<div class="mz-paragraf-kitab" dir="rtl" style="display:flex;align-items:center;justify-content:center;gap:8px;margin:16px auto;"><svg contenteditable="false" viewBox="0 0 54 34" style="width:42px;height:28px;stroke:#8a6933;fill:none;stroke-width:1.6;flex-shrink:0;"><path d="M52,17 C38,4 18,6 4,17 C18,28 38,30 52,17 Z"/><circle cx="28" cy="17" r="2.5" fill="#8a6933"/></svg><div style="min-width:170px;padding:10px 30px;border:2px solid #8a6933;border-radius:999px;background:rgba(138,105,51,0.09);box-shadow:inset 0 0 0 2.5px #fbf6ea, inset 0 0 0 4px rgba(138,105,51,0.55);text-align:center;color:#6b4e26;font-weight:bold;">فَصْلٌ</div><svg contenteditable="false" viewBox="0 0 54 34" style="width:42px;height:28px;stroke:#8a6933;fill:none;stroke-width:1.6;flex-shrink:0;transform:scaleX(-1);"><path d="M52,17 C38,4 18,6 4,17 C18,28 38,30 52,17 Z"/><circle cx="28" cy="17" r="2.5" fill="#8a6933"/></svg></div>`,
    shape_05: `<div class="mz-paragraf-kitab" dir="rtl" style="margin:16px auto;padding:10px 28px;border-top:2px solid #8a6933;border-bottom:2px solid #8a6933;border-right:6px double #8a6933;border-left:6px double #8a6933;border-radius:6px;background:rgba(138,105,51,0.1);text-align:center;color:#6b4e26;font-weight:bold;">۞ مَسْأَلَةٌ مُهِمَّةٌ ۞</div>`,
    shape_06: `<div class="mz-paragraf-kitab" dir="rtl" style="position:relative;margin:16px 0;padding:20px 24px;border:1.5px solid #8a6933;border-radius:10px;background:rgba(138,105,51,0.06);box-shadow:inset 0 0 0 3px #fbf6ea, inset 0 0 0 4px rgba(138,105,51,0.45);text-align:justify;">${sudutSulur}اكتب النص هنا داخل الإطار المزخرف...</div>`,
    shape_07: `<div class="mz-paragraf-kitab" dir="rtl" style="position:relative;margin:16px 0;padding:18px 22px;border:2px solid #8a6933;border-radius:20px;background:rgba(255,255,255,0.42);box-shadow:inset 0 0 0 3px #fbf6ea, inset 0 0 0 4.5px rgba(138,105,51,0.5);text-align:justify;"><span contenteditable="false" style="position:absolute;top:5px;right:10px;color:#8a6933;font-size:14px;">❧</span><span contenteditable="false" style="position:absolute;top:5px;left:10px;color:#8a6933;font-size:14px;transform:scaleX(-1);display:inline-block;">❧</span><span contenteditable="false" style="position:absolute;bottom:5px;right:10px;color:#8a6933;font-size:14px;transform:scaleY(-1);display:inline-block;">❧</span><span contenteditable="false" style="position:absolute;bottom:5px;left:10px;color:#8a6933;font-size:14px;transform:scale(-1,-1);display:inline-block;">❧</span>اكتب النص هنا...</div>`,
    shape_08: `<div class="mz-paragraf-kitab" dir="rtl" style="position:relative;margin:16px 0;padding:16px 20px;border:1.5px solid #8a6933;background:rgba(138,105,51,0.07);box-shadow:inset 0 0 0 3px #fbf6ea, inset 0 0 0 4px #8a6933;text-align:justify;"><span contenteditable="false" style="position:absolute;top:-7px;right:-6px;color:#8a6933;font-size:13px;">◆</span><span contenteditable="false" style="position:absolute;top:-7px;left:-6px;color:#8a6933;font-size:13px;">◆</span><span contenteditable="false" style="position:absolute;bottom:-7px;right:-6px;color:#8a6933;font-size:13px;">◆</span><span contenteditable="false" style="position:absolute;bottom:-7px;left:-6px;color:#8a6933;font-size:13px;">◆</span>اكتب النص هنا...</div>`,
    shape_09: `<div class="mz-paragraf-kitab" dir="rtl" style="margin:16px 0;padding:16px 24px;border:1.5px solid #8a6933;border-radius:36px;background:rgba(138,105,51,0.07);box-shadow:inset 0 0 0 3px #fbf6ea, inset 0 0 0 4.5px rgba(138,105,51,0.5);text-align:center;">اكتب النص هنا...</div>`,
    shape_10: `<div class="mz-paragraf-kitab" dir="rtl" style="position:relative;margin:16px 0;padding:16px 20px;border:1px solid rgba(138,105,51,0.45);background:rgba(138,105,51,0.05);text-align:justify;"><span contenteditable="false" style="position:absolute;top:-2px;right:-2px;width:18px;height:18px;border-top:3px solid #8a6933;border-right:3px solid #8a6933;"></span><span contenteditable="false" style="position:absolute;top:-2px;left:-2px;width:18px;height:18px;border-top:3px solid #8a6933;border-left:3px solid #8a6933;"></span><span contenteditable="false" style="position:absolute;bottom:-2px;right:-2px;width:18px;height:18px;border-bottom:3px solid #8a6933;border-right:3px solid #8a6933;"></span><span contenteditable="false" style="position:absolute;bottom:-2px;left:-2px;width:18px;height:18px;border-bottom:3px solid #8a6933;border-left:3px solid #8a6933;"></span>اكتب النص هنا...</div>`,
    shape_11: `<div class="mz-paragraf-kitab" dir="rtl" style="position:relative;margin:16px 0;padding:16px 20px;border:1.5px solid #a00000;border-radius:10px;background:rgba(160,0,0,0.045);box-shadow:inset 0 0 0 3px #fbf6ea, inset 0 0 0 4px rgba(160,0,0,0.45);color:#a00000;font-weight:bold;text-align:justify;"><span contenteditable="false" style="position:absolute;top:3px;right:7px;font-size:12px;color:#a00000;">❖</span><span contenteditable="false" style="position:absolute;top:3px;left:7px;font-size:12px;color:#a00000;">❖</span><span contenteditable="false" style="position:absolute;bottom:3px;right:7px;font-size:12px;color:#a00000;">❖</span><span contenteditable="false" style="position:absolute;bottom:3px;left:7px;font-size:12px;color:#a00000;">❖</span>(اكتب نص المتن هنا...)</div>`,
    shape_12: `<div class="mz-paragraf-kitab" dir="rtl" style="margin:16px 0;text-align:center;"><div contenteditable="false" style="color:#a00000;font-size:14px;margin-bottom:-4px;">۞ ✦ ۞</div><div style="padding:14px 18px;border:1.5px solid #a00000;border-radius:14px;background:rgba(160,0,0,0.05);color:#a00000;font-weight:bold;text-align:justify;">(قَالَ الْمُصَنِّفُ رَحِمَهُ اللّٰهُ...)</div></div>`,
    shape_13: `<div class="mz-paragraf-kitab" dir="rtl" style="margin:16px 0;padding:14px 18px;border-right:5px solid #8a6933;border-top:1px solid rgba(138,105,51,0.5);border-bottom:1px solid rgba(138,105,51,0.5);border-left:1px solid rgba(138,105,51,0.5);border-radius:8px;background:rgba(138,105,51,0.09);text-align:justify;"><strong style="color:#6b4e26;">❖ الْقَاعِدَةُ الْفِقْهِيَّةُ:</strong> اكتب القاعدة هنا...</div>`,
    shape_14: `<div class="mz-paragraf-kitab" dir="rtl" style="margin:16px 0;padding:14px 18px;border:1.5px dashed #8a6933;border-radius:12px;background:rgba(255,255,255,0.48);text-align:justify;"><strong style="color:#6b4e26;">📖 الدَّلِيلُ الشَّرْعِيُّ:</strong> قَالَ اللّٰهُ تَعَالَى: ﴿ ... ﴾</div>`,
    shape_15: `<div class="mz-paragraf-kitab" dir="rtl" style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:16px 0;padding:14px;border:1.5px solid #8a6933;border-radius:10px;background:rgba(138,105,51,0.06);box-shadow:inset 0 0 0 2px #fbf6ea, inset 0 0 0 3px rgba(138,105,51,0.4);"><div style="padding-left:12px;border-left:1.5px solid rgba(138,105,51,0.5);text-align:justify;">القول الأول / المتن...</div><div style="text-align:justify;">القول الثاني / الشرح...</div></div>`,
    shape_16: `<div class="mz-paragraf-kitab" dir="rtl" style="text-align:center;margin:14px 0;"><span style="display:inline-flex;align-items:center;justify-content:center;min-width:46px;height:46px;padding:0 12px;border:2px solid #8a6933;border-radius:10px;background:rgba(138,105,51,0.12);box-shadow:inset 0 0 0 2px #fbf6ea, inset 0 0 0 3.5px rgba(138,105,51,0.55);color:#6b4e26;font-weight:bold;font-size:21px;">۞ ١ ۞</span></div>`,
    shape_17: `<div class="mz-paragraf-kitab" dir="rtl" style="text-align:center;margin:14px 0;"><span style="display:inline-flex;align-items:center;justify-content:center;min-width:48px;height:48px;padding:0 12px;border:2px solid #8a6933;border-radius:50%;background:radial-gradient(circle, rgba(228,199,134,0.28), rgba(138,105,51,0.1));box-shadow:inset 0 0 0 2.5px #fbf6ea, inset 0 0 0 4px rgba(138,105,51,0.6);color:#6b4e26;font-weight:bold;font-size:21px;">١</span></div>`,
    shape_18: `<div class="mz-paragraf-kitab" dir="rtl" style="text-align:center;margin:14px 0;"><span style="display:inline-flex;align-items:center;justify-content:center;min-width:52px;height:44px;padding:0 16px;border:1.5px solid #8a6933;border-radius:6px 6px 22px 22px;background:rgba(138,105,51,0.12);box-shadow:inset 0 0 0 2px #fbf6ea, inset 0 0 0 3px rgba(138,105,51,0.5);color:#6b4e26;font-weight:bold;font-size:20px;">١</span></div>`,
    shape_19: `<div class="mz-paragraf-kitab" dir="rtl" style="display:flex;align-items:center;gap:10px;margin:16px 0;color:#8a6933;user-select:none;"><span style="flex:1;height:1.5px;background:linear-gradient(90deg, transparent, #8a6933);"></span><span style="font-size:17px;">❧ ۞ ❧</span><span style="flex:1;height:1.5px;background:linear-gradient(90deg, #8a6933, transparent);"></span></div>`,
    shape_20: `<div class="mz-paragraf-kitab" dir="rtl" style="display:flex;align-items:center;gap:10px;margin:16px 0;color:#8a6933;user-select:none;"><span style="flex:1;height:3px;border-top:1px solid #8a6933;border-bottom:1px solid #8a6933;"></span><span style="font-size:15px;">❖ ✦ ❖</span><span style="flex:1;height:3px;border-top:1px solid #8a6933;border-bottom:1px solid #8a6933;"></span></div>`
  };
  const mentahShape = daftarShapes[jenisShape] || "";
  if (!mentahShape) return;
  const htmlShape = `<div class="mz-shape-box" style="width:100%;min-height:54px;">${mentahShape}${buatHtmlPeganganShape()}</div>`;
  pulihkanSeleksiKitab();
  document.execCommand("insertHTML", false, htmlShape + '<p class="mz-paragraf-kitab" dir="rtl" style="text-align:justify;margin-bottom:10px;"><br></p>');
  if (typeof mzRefreshKotakMatan === "function") mzRefreshKotakMatan();
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


function sisipkanNoteKitab() {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) { alert("Aktifkan Editor terlebih dahulu."); return; }
  const teksNote = prompt("Masukkan isi Note / Catatan Faidah:");
  if (teksNote === null || !teksNote.trim()) return;
  const htmlNote = '<div class="mz-paragraf-kitab" dir="auto" style="margin:14px 0;padding:12px 16px;border-radius:10px;border:1px solid #9c7a3c;background:rgba(156,122,60,0.12);color:#3b2d18;font-size:16px;line-height:1.7;"><strong style="color:#795b32;">✦ NOTE / CATATAN:</strong> ' + escapeHTML(teksNote.trim()) + '</div><p class="mz-paragraf-kitab" dir="rtl" style="text-align:justify;margin-bottom:10px;"><br></p>';
  pulihkanSeleksiKitab();
  document.execCommand("insertHTML", false, htmlNote);
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


function sisipkanCatatanKakiKanvasKitab() {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) { alert("Aktifkan Editor terlebih dahulu."); return; }
  const keterangan = prompt("Masukkan isi keterangan catatan kaki:");
  if (keterangan === null || !keterangan.trim()) return;
  let wadahCatatan = isi.querySelector(".mz-catatan-kitab");
  if (!wadahCatatan) {
    wadahCatatan = document.createElement("div");
    wadahCatatan.className = "mz-catatan-kitab";
    wadahCatatan.setAttribute("dir", "rtl");
    wadahCatatan.style.cssText = "border-top:1px solid #a00000;margin-top:20px;padding-top:10px;font-size:15px;line-height:1.8;";
    isi.appendChild(wadahCatatan);
  }
  const nomorBaru = wadahCatatan.querySelectorAll("p").length + 1;
  const nomorArab = angkaArab(nomorBaru);
  pulihkanSeleksiKitab();
  document.execCommand("insertHTML", false, `<sup contenteditable="false" style="color:#a00000;font-weight:bold;font-size:12px;margin:0 2px;">(${nomorArab})</sup>`);
  const itemCatatan = document.createElement("p");
  itemCatatan.setAttribute("dir", "rtl");
  itemCatatan.style.cssText = "margin:4px 0;text-align:right;";
  itemCatatan.innerHTML = `<strong style="color:#a00000;">(${nomorArab})</strong> ` + escapeHTML(keterangan.trim());
  wadahCatatan.appendChild(itemCatatan);
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


function aktifkanEditorKitab() {
  const isi = document.getElementById("isiHalamanArab");
  const tombol = document.getElementById("tombolEditorKitab");
  const menuBar = document.getElementById("mzMenuBarKitab");
  const btnBeranda = document.getElementById("tabBtnBeranda");
  const btnSisipkan = document.getElementById("tabBtnSisipkan");
  const panelBeranda = document.getElementById("panelTabBeranda");
  const panelSisipkan = document.getElementById("panelTabSisipkan");
  const tombolSimpan = document.getElementById("tombolSimpanManualKitab");
  const tombolReset = document.getElementById("tombolResetAsliKitab");
  if (!isi || !tombol) return;
  const akanAktif = !window.modeEditorKitabAktif;
  window.modeEditorKitabAktif = akanAktif;
  window.tabEditorKitabAktif = "";
  if (akanAktif) {
    try { document.execCommand("defaultParagraphSeparator", false, "p"); } catch (e) {}
    isi.contentEditable = "true";
    isi.style.outline = "2px solid rgba(228,199,134,.75)";
    isi.style.padding = "12px";
    isi.style.borderRadius = "8px";
    isi.style.minHeight = "420px";
    if (!window.undoStackKitab.length) window.undoStackKitab = [isi.innerHTML];
    tombol.textContent = "✓ Selesai Mengedit";
    if (menuBar) menuBar.style.display = "grid";
    if (tombolSimpan) tombolSimpan.style.display = "inline-flex";
    if (tombolReset) tombolReset.style.display = "inline-flex";
    if (btnBeranda) btnBeranda.classList.remove("active");
    if (btnSisipkan) btnSisipkan.classList.remove("active");
    if (panelBeranda) panelBeranda.classList.remove("open");
    if (panelSisipkan) panelSisipkan.classList.remove("open");
    const status = document.getElementById("statusSimpanKitab");
    if (status) status.textContent = "Editor Aktif. Klik menu BERANDA atau SISIPKAN untuk memunculkan alat.";
  } else {
    simpanDokumenKitabSekarang(true);
    isi.contentEditable = "false";
    isi.style.outline = "none";
    isi.style.padding = "0";
    tombol.textContent = "✎ Aktifkan Editor";
    if (menuBar) menuBar.style.display = "none";
    if (panelBeranda) panelBeranda.classList.remove("open");
    if (panelSisipkan) panelSisipkan.classList.remove("open");
    if (tombolSimpan) tombolSimpan.style.display = "none";
    if (tombolReset) tombolReset.style.display = "none";
  }
}


function dapatkanParagrafKursorKitab() {
  const isi = document.getElementById("isiHalamanArab");
  const sel = window.getSelection();
  if (isi && sel && sel.rangeCount) {
    let node = sel.getRangeAt(0).startContainer;
    if (node.nodeType === 3) node = node.parentElement;
    if (node && isi.contains(node)) {
      const paragraf = node.closest("p, div");
      if (paragraf && paragraf !== isi && isi.contains(paragraf)) {
        window.paragrafAktifKitab = paragraf;
        return paragraf;
      }
    }
  }
  if (window.paragrafAktifKitab && document.body.contains(window.paragrafAktifKitab)) {
    return window.paragrafAktifKitab;
  }
  return null;
}


function terapkanSpanGayaKitab(properti, nilai) {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) { alert("Aktifkan Editor terlebih dahulu."); return; }
  const range = pulihkanSeleksiKitab();
  const sel = window.getSelection();
  if (range && sel && !sel.isCollapsed) {
    const span = document.createElement("span");
    span.style[properti] = nilai;
    try {
      const konten = range.extractContents();
      span.appendChild(konten);
      range.insertNode(span);
      sel.removeAllRanges();
      const newRange = document.createRange();
      newRange.selectNodeContents(span);
      sel.addRange(newRange);
      window.rentangSeleksiKitab = newRange.cloneRange();
    } catch (e) {
      const p = dapatkanParagrafKursorKitab();
      if (p) p.style[properti] = nilai;
    }
  } else {
    const p = dapatkanParagrafKursorKitab();
    if (!p) { alert("Letakkan kursor atau blok teks di dalam kitab terlebih dahulu."); return; }
    p.style[properti] = nilai;
    p.querySelectorAll("span").forEach(function(sp) { sp.style[properti] = nilai; });
  }
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


function terapkanFontKitabManual(namaFont) { terapkanSpanGayaKitab("fontFamily", namaFont); }
function terapkanUkuranHurufManual(ukuran) {
  const angka = Math.min(72, Math.max(10, Number(ukuran) || 23));
  terapkanSpanGayaKitab("fontSize", angka + "px");
}
function terapkanWarnaTeksKitab(warna) {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) { alert("Aktifkan Editor terlebih dahulu."); return; }
  pulihkanSeleksiKitab();
  const sel = window.getSelection ? window.getSelection() : null;
  const selText = sel ? sel.toString() : "";

  try {
    document.execCommand("styleWithCSS", false, true);
    document.execCommand("foreColor", false, warna);
  } catch (_) {}

  // Override warna span bersarang di dalam seleksi (memperbaiki kasus Bismillah merah sulit diubah hitam)
  if (sel && sel.rangeCount > 0) {
    const range = sel.getRangeAt(0);
    const parent = range.commonAncestorContainer.nodeType === 1
      ? range.commonAncestorContainer
      : range.commonAncestorContainer.parentElement;
    if (parent && isi.contains(parent)) {
      const hex = String(warna || "").toLowerCase();
      const isRed = /#a00000|#b91c1c|#dc2626|#ef4444|#ff0000|#8b0000|red/.test(hex);
      const isMatanText = isRed && /\(.*\)|\(.*\)/.test(selText || parent.textContent || "");
      parent.querySelectorAll("span, font, b, strong, em, u").forEach(function(sp) {
        if (sel.containsNode(sp, true)) {
          sp.style.setProperty("color", warna, "important");
          if (sp.tagName === "FONT") sp.removeAttribute("color");
          if (isMatanText) sp.setAttribute("data-matan", "1");
          else sp.removeAttribute("data-matan");
        }
      });
      if (parent.tagName === "SPAN") {
        parent.style.color = warna;
        if (isMatanText) parent.setAttribute("data-matan", "1");
        else parent.removeAttribute("data-matan");
      }
    }
  }
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


function terapkanGayaTeksKitab(jenis) {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) { alert("Aktifkan Editor terlebih dahulu."); return; }
  pulihkanSeleksiKitab();
  document.execCommand("styleWithCSS", false, true);
  document.execCommand(jenis, false, null);
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


function aturPerataanParagrafKitab(perataan) {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) { alert("Aktifkan Editor terlebih dahulu."); return; }
  rapikanParagrafKanvasKitab();
  const paragraf = dapatkanParagrafKursorKitab();
  if (!paragraf) { alert("Letakkan kursor pada baris/paragraf yang ingin diatur terlebih dahulu."); return; }
  paragraf.style.textAlign = perataan;
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


function aturSpasiParagrafKitab(properti, nilai) {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) return;
  rapikanParagrafKanvasKitab();
  const paragraf = dapatkanParagrafKursorKitab();
  if (!paragraf) { alert("Letakkan kursor pada paragraf yang ingin diatur terlebih dahulu."); return; }
  paragraf.style[properti] = nilai;
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


function sisipkanTeksArabKitab(teks) {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) { alert("Aktifkan Editor terlebih dahulu."); return; }
  pulihkanSeleksiKitab();
  document.execCommand("insertText", false, " " + teks + " ");
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


function sisipkanKaligrafiKitab(tombol, teksAsli) {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) { alert("Aktifkan Editor terlebih dahulu."); return; }
  const svgAsli = tombol ? tombol.querySelector("svg") : null;
  if (!svgAsli) { sisipkanTeksArabKitab(teksAsli); return; }
  const svgKlon = svgAsli.cloneNode(true);
  svgKlon.setAttribute("aria-label", teksAsli || "");
  svgKlon.style.display = "inline-block";
  svgKlon.style.verticalAlign = "middle";
  svgKlon.style.height = "1.55em";
  svgKlon.style.width = "auto";
  svgKlon.style.margin = "0 3px";
  pulihkanSeleksiKitab();
  document.execCommand("insertHTML", false, `<span class="mz-kaligrafi-inline" contenteditable="false" style="display:inline-block;vertical-align:middle;">${svgKlon.outerHTML}</span>&nbsp;`);
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


let timerSimpanDokumenKitab = null;
window.dokumenKitabBelumTersimpan = false;


document.addEventListener("input", function(event) {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) return;
  if (!isi.contains(event.target) && event.target !== isi) return;
  rapikanParagrafKanvasKitab();
  simpanPosisiKursorKitab();
  jadwalkanSimpanDokumenKitab();
});


function jadwalkanSimpanDokumenKitab(lewatiCatatUndo) {
  if (!lewatiCatatUndo) catatRiwayatUndoKitab();
  window.dokumenKitabBelumTersimpan = true;
  clearTimeout(timerSimpanDokumenKitab);
  const status = document.getElementById("statusSimpanKitab");
  if (status) status.textContent = "Menunggu penyimpanan otomatis...";
  timerSimpanDokumenKitab = setTimeout(function() {
    simpanDokumenKitabSekarang(false);
  }, 900);
}


function simpanDokumenKitabSekarang(tampilkanNotif) {
  clearTimeout(timerSimpanDokumenKitab);
  timerSimpanDokumenKitab = null;
  const isi = document.getElementById("isiHalamanArab");
  const idKitab = window.idKitabAktif || window.idKitabHalamanAktif;
  const nomorHalaman = window.nomorHalamanAktif || (window.daftarHalamanAktif && window.daftarHalamanAktif[window.indexHalamanAktif]);
  if (!isi || !idKitab || !nomorHalaman) return;
  if (typeof mzStripSearchHighlights === "function") mzStripSearchHighlights(isi);
  const kontenHTML = isi.innerHTML;
  // Simpan instan ke perangkat agar halaman baru & tanpa batas selalu aman (offline/online)
  try {
    const localData = mzGetLocalPages(idKitab);
    if (!localData.pages.includes(Number(nomorHalaman))) {
      localData.pages.push(Number(nomorHalaman));
    }
    localData.contents[String(nomorHalaman)] = kontenHTML;
    mzSaveLocalPages(idKitab, localData);
    window.cacheHalamanKitab = window.cacheHalamanKitab || Object.create(null);
    window.cacheHalamanKitab[String(idKitab) + "|" + String(nomorHalaman)] = kontenHTML;
  } catch (e) {}
  const status = document.getElementById("statusSimpanKitab");
  if (status) status.textContent = "Menyimpan perubahan halaman...";
  window.dokumenKitabBelumTersimpan = false;
  google.script.run
    .withSuccessHandler(function(res) {
      if (window.cacheHalamanKitab) {
        const kunci = String(idKitab) + "|" + String(nomorHalaman);
        window.cacheHalamanKitab[kunci] = kontenHTML;
      }
      if (status) {
        status.textContent = (res && res.pesan) ? res.pesan + " (" + new Date().toLocaleTimeString("id-ID") + ")" : "Perubahan tersimpan.";
      }
    })
    .withFailureHandler(function(err) {
      window.dokumenKitabBelumTersimpan = true;
      if (status) status.textContent = "Gagal menyimpan: " + err.message;
      if (tampilkanNotif) alert("Gagal menyimpan halaman: " + err.message);
    })
    .simpanDokumenEditingKitab({ idKitab: idKitab, nomorHalaman: nomorHalaman, konten: kontenHTML });
}


function pulihkanNaskahAsliKitab() {
  const yakin = confirm("Kembalikan halaman ini ke naskah asli hasil impor DOCX? Perubahan editan di halaman ini akan diganti naskah asli.");
  if (!yakin) return;
  renderHalamanKitab(true);
  setTimeout(function() { simpanDokumenKitabSekarang(false); }, 1200);
}


window.addEventListener("visibilitychange", function() {
  if (document.visibilityState === "hidden" && window.dokumenKitabBelumTersimpan) {
    simpanDokumenKitabSekarang(false);
  }
});


/* =========================================================
   PENGATUR UKURAN SHAPES MANUAL 8 ARAH
========================================================= */
window.shapeTerpilihKitab = null;
function buatHtmlPeganganShape() {
  const titik = ["n", "s", "e", "w", "nw", "ne", "sw", "se"].map(function(arah) {
    return `<span class="mz-rh" data-dir="${arah}" contenteditable="false" title="Tarik untuk mengubah ukuran"></span>`;
  }).join("");
  return titik + `<button type="button" class="mz-shape-del-btn" contenteditable="false" title="Hapus Bingkai">✕ Hapus</button>`;
}


function pastikanPeganganShapeLengkap(kotak) {
  if (!kotak) return;
  kotak.querySelectorAll(".mz-shape-resizer").forEach(function(el) { el.remove(); });
  if (kotak.querySelectorAll(".mz-rh").length < 8 || !kotak.querySelector(".mz-shape-del-btn")) {
    kotak.querySelectorAll(".mz-rh, .mz-shape-del-btn").forEach(function(el) { el.remove(); });
    kotak.insertAdjacentHTML("beforeend", buatHtmlPeganganShape());
  }
}


document.addEventListener("pointerdown", function(event) {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.modeEditorKitabAktif) return;
  const btnHapus = event.target.closest(".mz-shape-del-btn");
  if (btnHapus) {
    event.preventDefault();
    event.stopPropagation();
    const kotak = btnHapus.closest(".mz-shape-box");
    if (kotak) {
      kotak.remove();
      window.shapeTerpilihKitab = null;
      const mini = document.getElementById("mzShapeControlMini");
      if (mini) mini.style.display = "none";
      catatRiwayatUndoKitab();
      jadwalkanSimpanDokumenKitab();
    }
    return;
  }
  const pegangan = event.target.closest(".mz-rh");
  if (pegangan) {
    event.preventDefault();
    event.stopPropagation();
    const kotak = pegangan.closest(".mz-shape-box");
    if (!kotak) return;
    const arah = pegangan.dataset.dir || "se";
    const startX = event.clientX;
    const startY = event.clientY;
    const rectAwal = kotak.getBoundingClientRect();
    const startW = rectAwal.width;
    const startH = rectAwal.height;
    const maxW = isi.clientWidth || 600;
    if (pegangan.setPointerCapture) { try { pegangan.setPointerCapture(event.pointerId); } catch (e) {} }
    function saatDitarik(e) {
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      let lebarBaru = startW;
      let tinggiBaru = startH;
      if (arah.includes("e")) lebarBaru = startW + dx * 1.4;
      else if (arah.includes("w")) lebarBaru = startW - dx * 1.4;
      if (arah.includes("s")) tinggiBaru = startH + dy;
      else if (arah.includes("n")) tinggiBaru = startH - dy;
      if (arah.includes("e") || arah.includes("w")) {
        lebarBaru = Math.max(85, Math.min(maxW, lebarBaru));
        kotak.style.width = Math.round(lebarBaru) + "px";
      }
      if (arah.includes("n") || arah.includes("s")) {
        tinggiBaru = Math.max(36, tinggiBaru);
        kotak.style.height = Math.round(tinggiBaru) + "px";
        kotak.style.minHeight = Math.round(tinggiBaru) + "px";
      }
    }
    function selesaiTarik(e) {
      if (pegangan.releasePointerCapture) { try { pegangan.releasePointerCapture(e.pointerId); } catch (err) {} }
      document.removeEventListener("pointermove", saatDitarik);
      document.removeEventListener("pointerup", selesaiTarik);
      catatRiwayatUndoKitab();
      jadwalkanSimpanDokumenKitab();
    }
    document.addEventListener("pointermove", saatDitarik);
    document.addEventListener("pointerup", selesaiTarik);
    return;
  }
  const kotakShape = event.target.closest("#isiHalamanArab .mz-shape-box");
  document.querySelectorAll("#isiHalamanArab .mz-shape-box").forEach(function(el) { el.classList.remove("mz-shape-selected"); });
  if (kotakShape) {
    pastikanPeganganShapeLengkap(kotakShape);
    kotakShape.classList.add("mz-shape-selected");
    window.shapeTerpilihKitab = kotakShape;
    tampilkanKontrolMiniShape(kotakShape);
  } else if (!event.target.closest("#mzShapeControlMini")) {
    window.shapeTerpilihKitab = null;
    const mini = document.getElementById("mzShapeControlMini");
    if (mini) mini.style.display = "none";
  }
});


function tampilkanKontrolMiniShape(kotak) {
  let mini = document.getElementById("mzShapeControlMini");
  const panelShapes = document.getElementById("subPanelShapes");
  if (!panelShapes) return;
  if (!mini) {
    mini = document.createElement("div");
    mini.id = "mzShapeControlMini";
    mini.innerHTML = `
      <span>Lebar:</span>
      <input type="range" id="sliderLebarShape" min="20" max="100" value="100" oninput="ubahLebarShapeTerpilih(this.value)">
      <span id="labelLebarShape">100%</span>
      <button type="button" onclick="resetUkuranShapeTerpilih()" style="padding:4px 8px;border-radius:7px;border:1px solid #e4c786;background:rgba(228,199,134,0.18);color:#f5e8c8;font-weight:bold;cursor:pointer;">↺ Reset</button>
      <button type="button" onclick="hapusShapeTerpilih()" style="padding:4px 8px;border-radius:7px;border:1px solid #ff8a8a;background:rgba(160,0,0,0.35);color:#ffd1d1;font-weight:bold;cursor:pointer;">✕ Hapus</button>
    `;
    panelShapes.appendChild(mini);
  }
  panelShapes.style.display = "block";
  mini.style.display = "flex";
}


function ubahLebarShapeTerpilih(persen) {
  const kotak = window.shapeTerpilihKitab;
  if (!kotak) return;
  kotak.style.width = persen + "%";
  const lbl = document.getElementById("labelLebarShape");
  if (lbl) lbl.textContent = persen + "%";
  jadwalkanSimpanDokumenKitab();
}


function resetUkuranShapeTerpilih() {
  const kotak = window.shapeTerpilihKitab;
  if (!kotak) return;
  kotak.style.width = "100%";
  kotak.style.height = "auto";
  kotak.style.minHeight = "54px";
  const slider = document.getElementById("sliderLebarShape");
  const lbl = document.getElementById("labelLebarShape");
  if (slider) slider.value = 100;
  if (lbl) lbl.textContent = "100%";
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}


function hapusShapeTerpilih() {
  const kotak = window.shapeTerpilihKitab;
  if (!kotak) return;
  kotak.remove();
  window.shapeTerpilihKitab = null;
  const mini = document.getElementById("mzShapeControlMini");
  if (mini) mini.style.display = "none";
  catatRiwayatUndoKitab();
  jadwalkanSimpanDokumenKitab();
}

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
      mzSyncTopEditorBtns();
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
