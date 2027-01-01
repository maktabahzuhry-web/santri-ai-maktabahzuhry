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
  const skipSel = ".mz-blok-matan-atas, .mz-garis-pemisah-matan, .mz-catatan-kitab, [data-mz-kotak-matan], script, style";

  // 1. Otomatis warnai SEMUA teks/tanda baca/simbol di dalam tanda kurung (...) menjadi merah maroon (#a00000)
  try {
    const textNodes = [];
    const walker = document.createTreeWalker(isi, NodeFilter.SHOW_TEXT, null);
    let tn;
    while ((tn = walker.nextNode())) {
      const parent = tn.parentElement;
      if (!parent || parent.closest(skipSel)) continue;
      if (parent.hasAttribute && parent.hasAttribute("data-matan")) {
        parent.style.setProperty("color", "#a00000", "important");
        parent.style.setProperty("font-weight", "bold");
        continue;
      }
      if (/\([^()]+\)/.test(tn.nodeValue || "")) {
        textNodes.push(tn);
      }
    }
    textNodes.forEach(function(node) {
      const val = node.nodeValue || "";
      const parts = val.split(/(\([^()]+\))/g);
      if (parts.length <= 1) return;
      const frag = document.createDocumentFragment();
      parts.forEach(function(part) {
        if (!part) return;
        if (/^\([^()]+\)$/.test(part)) {
          const sp = document.createElement("span");
          sp.setAttribute("data-matan", "1");
          sp.style.setProperty("color", "#a00000", "important");
          sp.style.setProperty("font-weight", "bold");
          sp.textContent = part;
          frag.appendChild(sp);
        } else {
          frag.appendChild(document.createTextNode(part));
        }
      });
      if (node.parentNode) node.parentNode.replaceChild(frag, node);
    });
  } catch (_) {}

  // 2. Pastikan span merah lama yang belum berkurung ikut diberi kurung & warna maroon
  isi.querySelectorAll("span, font, b, strong").forEach(function(el) {
    if (el.closest(skipSel)) return;
    if (el.hasAttribute && el.hasAttribute("data-matan")) return;
    const warna = (el.style.color || el.getAttribute("color") || "").toLowerCase();
    const teks = (el.textContent || "").trim();
    if (!teks) return;
    const isMerah =
      warna.includes("a00000") ||
      warna.includes("red") ||
      warna.includes("160, 0, 0") ||
      warna.includes("139, 0, 0") ||
      warna.includes("800000") ||
      warna.includes("128, 0, 0");
    if (isMerah && !/\([^()]+\)/.test(teks)) {
      el.textContent = "(" + teks + ")";
      el.setAttribute("data-matan", "1");
      el.style.setProperty("color", "#a00000", "important");
      el.style.setProperty("font-weight", "bold");
    }
  });

  // 3. Kumpulkan SEMUA isi kurung (...) sesuai urutan asli (termasuk huruf/koma/titik/simbol yang berulang)
  const potonganMatan = [];
  try {
    const walker2 = document.createTreeWalker(isi, NodeFilter.SHOW_TEXT, null);
    let tn2;
    let teksGabung = "";
    while ((tn2 = walker2.nextNode())) {
      const parent = tn2.parentElement;
      if (!parent || parent.closest(skipSel)) continue;
      teksGabung += (tn2.nodeValue || "");
    }
    const reKurung = /\(([^()]+)\)/g;
    let m;
    while ((m = reKurung.exec(teksGabung)) !== null) {
      const bersih = String(m[1] || "").replace(/\s+/g, " ").trim();
      if (bersih) potonganMatan.push(bersih);
    }
  } catch (_) {}

  // Bersihkan kotak matan / garis pemisah lama agar selalu segar 1 kotak utuh tanpa duplikat
  isi.querySelectorAll(".mz-blok-matan-atas, .mz-garis-pemisah-matan").forEach(function(el) {
    el.remove();
  });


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
      window.rentangSeleksiKitab = null;
      window.paragrafAktifKitab = null;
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
    window.rentangSeleksiKitab = null;
    window.paragrafAktifKitab = null;
    jadwalkanSimpanDokumenKitab(true);
  });
}


function simpanPosisiKursorKitab() {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.getSelection) return;
  const sel = window.getSelection();
  if (sel && sel.rangeCount) {
    try {
      const range = sel.getRangeAt(0);
      if (isi.contains(range.commonAncestorContainer)) {
        window.rentangSeleksiKitab = range.cloneRange();
        if (typeof dapatkanParagrafKursorKitab === "function") dapatkanParagrafKursorKitab();
      }
    } catch (_) {}
  }
}


function pulihkanSeleksiKitab() {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || !window.getSelection) return null;
  const x = window.scrollX || window.pageXOffset || 0;
  const y = window.scrollY || window.pageYOffset || 0;
  try { isi.focus({ preventScroll: true }); } catch (_) {}
  const sel = window.getSelection();
  const saved = window.rentangSeleksiKitab;
  if (saved) {
    let valid = false;
    try {
      valid = Boolean(
        saved.commonAncestorContainer &&
        isi.contains(saved.commonAncestorContainer) &&
        saved.startContainer &&
        isi.contains(saved.startContainer) &&
        saved.endContainer &&
        isi.contains(saved.endContainer)
      );
    } catch (_) { valid = false; }
    if (valid) {
      try {
        sel.removeAllRanges();
        sel.addRange(saved);
        window.scrollTo(x, y);
        return sel.rangeCount ? sel.getRangeAt(0) : saved;
      } catch (_) {
        window.rentangSeleksiKitab = null;
      }
    } else {
      window.rentangSeleksiKitab = null;
    }
  }
  window.scrollTo(x, y);
  try {
    if (sel && sel.rangeCount) {
      const liveRange = sel.getRangeAt(0);
      if (isi.contains(liveRange.commonAncestorContainer)) return liveRange;
    }
  } catch (_) {}
  return null;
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
    simpanDokumenKitabSekarang(false, true);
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
    isi.innerHTML = (typeof window.mzRapikanParagrafKitab === "function") ? window.mzRapikanParagrafKitab(htmlKonten) : (htmlKonten || "<p dir='rtl'>Halaman ini belum memiliki teks.</p>");
    rapikanParagrafKanvasKitab();
    prosesTampilanMatanDanSyarah();
    window.undoStackKitab = [isi.innerHTML];
    window.redoStackKitab = [];
    if (typeof window.mzApplyLastLineDots === "function") setTimeout(window.mzApplyLastLineDots, 80);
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

/* ===== PERAPI PARAGRAF OTOMATIS DI MENU BACA KITAB ===== */
window.mzRapikanParagrafKitab = function(rawHtmlOrText) {
  const s = String(rawHtmlOrText || "");
  if (!s.trim()) return "<p dir='auto'>Halaman ini belum memiliki teks.</p>";
  // Bila sudah berupa HTML terformat (<p>, <div>, <table>, <h1>..), biarkan utuh
  if (/<(p|div|table|h[1-6]|ul|ol|blockquote)\b/i.test(s)) return s;
  const cleaned = s
    .replace(/\u200B|\u200C|\u200D|\uFEFF/g, "")
    .replace(/\r/g, "")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
  const lines = cleaned.split("\n");
  const paragraphs = [];
  let buf = "";
  const flush = function() {
    const t = buf.trim();
    if (t) paragraphs.push(t);
    buf = "";
  };
  for (let i = 0; i < lines.length; i++) {
    const ln = lines[i].trim();
    if (!ln) { flush(); continue; }
    const isHeading = /^(باب|فصل|مسألة|فرع|فائدة|تنبيه|خاتمة|Bab|Pasal|Fasal|\d+[\.\)])\s/i.test(ln) && ln.length < 110;
    if (isHeading && buf) flush();
    buf = buf ? (buf + " " + ln) : ln;
    if (isHeading || /[\.\!\?؟۔:]$/.test(ln)) flush();
  }
  flush();
  return paragraphs.map(function(p) {
    const isArab = (p.match(/[\u0600-\u06FF]/g) || []).length >= 3;
    const esc = String(p).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
    return '<p dir="' + (isArab ? "rtl" : "ltr") + '" style="margin:0 0 1em 0;line-height:1.95;text-align:justify;">' + esc + '</p>';
  }).join("");
};


/* ===== PENUH RATA KANAN-KIRI OTOMATIS BARIS TERAKHIR DENGAN TITIK-TITIK (MATAN & SYARAH) ===== */
window.mzApplyLastLineDots = function() {
  const isi = document.getElementById("isiHalamanArab");
  if (!isi || window.modeEditorKitabAktif) return;
  // Bersihkan titik lama terlebih dahulu agar selalu pas saat rotasi portrait/landscape
  isi.querySelectorAll(".mz-lastline-dots").forEach(function(el) { el.remove(); });

  // Hanya paragraf Matan (paling bawah kotak matan) dan SATU paragraf Syarah paling akhir di halaman ini
  const matanP = isi.querySelector(".mz-blok-matan-atas p");
  const syarahPs = Array.from(isi.querySelectorAll("p.mz-paragraf-kitab")).filter(function(el) {
    return !el.closest(".mz-blok-matan-atas, .mz-catatan-kitab, .mz-garis-pemisah-matan") && (el.textContent || "").trim();
  });
  const targets = [];
  if (matanP && (matanP.textContent || "").trim()) targets.push(matanP);
  if (syarahPs.length) targets.push(syarahPs[syarahPs.length - 1]);
  targets.forEach(function(p) {
    if (!p || p.closest(".mz-catatan-kitab, .mz-garis-pemisah-matan")) return;
    const cs = window.getComputedStyle(p);
    const align = String(p.style.textAlign || cs.textAlign || "").toLowerCase();
    // Hanya untuk paragraf rata kanan-kiri (justify) yang memiliki teks
    if (align !== "justify" && align !== "start" && align !== "") return;
    if (!(p.textContent || "").trim()) return;

    const pRect = p.getBoundingClientRect();
    if (!pRect.width) return;
    const padL = parseFloat(cs.paddingLeft) || 0;
    const padR = parseFloat(cs.paddingRight) || 0;
    const innerW = pRect.width - padL - padR;

    const range = document.createRange();
    try {
      range.selectNodeContents(p);
      const rects = Array.from(range.getClientRects()).filter(function(r) {
        return r.width > 1 && r.height > 1;
      });
      if (!rects.length) return;
      // Cari baris paling bawah
      const maxTop = Math.max.apply(null, rects.map(function(r) { return r.top; }));
      const lastRects = rects.filter(function(r) { return Math.abs(r.top - maxTop) < 8; });
      if (!lastRects.length) return;

      const isRtl = (p.getAttribute("dir") || cs.direction || "rtl").toLowerCase() === "rtl";
      const usedLeft = Math.min.apply(null, lastRects.map(function(r) { return r.left; }));
      const usedRight = Math.max.apply(null, lastRects.map(function(r) { return r.right; }));
      const gap = isRtl
        ? (usedLeft - (pRect.left + padL))
        : ((pRect.right - padR) - usedRight);

      // Jika masih ada ruang kosong di akhir baris (> 28px), isi otomatis dengan titik-titik rapi
      if (gap > 28 && gap < innerW - 12) {
        const isMatan = Boolean(p.closest(".mz-blok-matan-atas"));
        const dots = document.createElement("span");
        dots.className = "mz-lastline-dots";
        dots.setAttribute("contenteditable", "false");
        dots.setAttribute("aria-hidden", "true");
        dots.style.cssText =
          "display:inline-block;" +
          "width:" + Math.max(12, Math.floor(gap - 10)) + "px;" +
          "height:0.6em;" +
          "margin:0 6px 0 0;" +
          "vertical-align:baseline;" +
          "pointer-events:none;" +
          "user-select:none;" +
          "border-bottom:2px dotted " + (isMatan ? "rgba(160,0,0,0.48)" : "rgba(138,105,51,0.52)") + ";";
        p.appendChild(dots);
      }
    } catch (_) {}
  });
};

(function bindLastLineDotsResize() {
  if (window.__mzDotsResizeBound) return;
  window.__mzDotsResizeBound = true;
  let t = null;
  const run = function() {
    clearTimeout(t);
    t = setTimeout(function() {
      if (typeof window.mzApplyLastLineDots === "function") window.mzApplyLastLineDots();
    }, 150);
  };
  window.addEventListener("resize", run);
  window.addEventListener("orientationchange", run);
})();
