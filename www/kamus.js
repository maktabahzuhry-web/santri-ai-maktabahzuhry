/* =========================================================
   MODUL 07: KAMUS DIGITAL (MU'JAM ZUHRY) & KNOWLEDGE GRAPH
   - Pencarian Arab (gundul/berharakat), Indonesia, Akar Kata & Fan Ilmu
   - Kurasi Status: Draf Santri -> Terverifikasi Ustadz/Admin
   - Peta Keterkaitan Konsep (Knowledge Graph antar istilah/akar/kitab)
   - Sinkron penuh ke Google Drive: Maktabah_Zuhry_DB/Kamus_Santri
========================================================= */
window.MZAI_MODULES = window.MZAI_MODULES || {};

const MZ_KAMUS_STARTER = [
  { id: "KMS_01", kataArab: "طَهَارَةٌ", kataGundul: "طهارة", akarKata: "ط ه ر", fanIlmu: "Fikih", arti: "Bersuci dari hadas dan najis", relasi: "وُضُوءٌ, نَجَاسَةٌ, مَاءٌ مُطْلَقٌ", sumberKitab: "Fathul Qarib", status: "Terverifikasi" },
  { id: "KMS_02", kataArab: "مَاءٌ مُطْلَقٌ", kataGundul: "ماء مطلق", akarKata: "م و ه / ط ل ق", fanIlmu: "Fikih", arti: "Air suci yang menyucikan tanpa ikatan sifat tertentu", relasi: "طَهَارَةٌ, قُلَّتَانِ", sumberKitab: "Fathul Qarib", status: "Terverifikasi" },
  { id: "KMS_03", kataArab: "قُلَّتَانِ", kataGundul: "قلتان", akarKata: "ق ل ل", fanIlmu: "Fikih", arti: "Ukuran dua kullah air (±500 rithl Baghdadi / ±216 liter)", relasi: "نَجَاسَةٌ, مَاءٌ مُطْلَقٌ", sumberKitab: "Fathul Qarib", status: "Terverifikasi" },
  { id: "KMS_04", kataArab: "دِبَاغٌ", kataGundul: "دباغ", akarKata: "د ب غ", fanIlmu: "Fikih", arti: "Penyamakan kulit bangkai agar menjadi suci", relasi: "نَجَاسَةٌ, جِلْدٌ, طَهَارَةٌ", sumberKitab: "Fathul Qarib", status: "Terverifikasi" },
  { id: "KMS_05", kataArab: "اجْتِهَادٌ", kataGundul: "اجتهاد", akarKata: "ج ه د", fanIlmu: "Ushul Fiqh", arti: "Mengerahkan segenap kemampuan pakar fikih untuk menggali hukum syara'", relasi: "قِيَاسٌ, فَتْوَى, تَرْجِيحٌ", sumberKitab: "Ushul Fiqh", status: "Terverifikasi" },
  { id: "KMS_06", kataArab: "تَرْجِيحٌ", kataGundul: "ترجيح", akarKata: "ر ج ح", fanIlmu: "Ushul Fiqh", arti: "Menguatkan salah satu dalil atau pendapat yang lebih kuat", relasi: "اجْتِهَادٌ, مُقَارَنَةٌ", sumberKitab: "Bahtsul Masail", status: "Terverifikasi" }
];

window.mzKamusCache = MZ_KAMUS_STARTER.slice();

window.MZAI_MODULES.kamus = function(content) {
  content.innerHTML = `
    <div class="bahtsul-header">
      <h2>MU'JAM ZUHRY (KAMUS DIGITAL)</h2>
      <p>Kamus Turats, Akar Kata &amp; Peta Keterkaitan Konsep</p>
      <div class="line"></div>
      <p>Pencarian lintas Arab–Indonesia–Akar Kata beserta kurasi Draf Santri hingga Verifikasi Ustadz.</p>
    </div>

    <div class="question-box">
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin:10px 0;">
        <input id="cariKamusInput" type="text" dir="auto" placeholder="Cari kata Arab, arti Indonesia, atau akar kata (mis. ط ه ر)..." style="flex:2;min-width:200px;padding:12px;border-radius:8px;border:1px solid rgba(228,199,134,.35);background:rgba(0,0,0,.28);color:#f5f0e5;" oninput="renderDaftarKamus()">
        <select id="filterFanKamus" style="flex:1;min-width:140px;padding:12px;border-radius:8px;border:1px solid rgba(228,199,134,.35);background:#0c2d23;color:#f5f0e5;" onchange="renderDaftarKamus()">
          <option value="">Semua Fan Ilmu</option>
          <option value="Fikih">Fikih</option>
          <option value="Ushul Fiqh">Ushul Fiqh</option>
          <option value="Nahwu">Nahwu / Sharaf</option>
          <option value="Hadis">Hadis</option>
          <option value="Tafsir">Tafsir</option>
          <option value="Aqidah">Aqidah</option>
        </select>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
        <button type="button" class="start-button" style="padding:9px 14px;font-size:13px;" onclick="muatKamusDariDrive()">☁️ Sinkron dari Google Drive</button>
        <button type="button" class="start-button" style="padding:9px 14px;font-size:13px;" onclick="tampilkanFormTambahKamus()">➕ Tambah Entri Baru</button>
        <button type="button" class="start-button" style="padding:9px 14px;font-size:13px;" onclick="eksporKamusPDF()">📄 Ekspor PDF Kamus</button>
      </div>
      <div id="statusKamus" style="font-size:13px;color:var(--gold);margin-top:8px;">Menampilkan data kamus bawaan + siap sinkron Google Drive.</div>
    </div>

    <div id="formTambahKamusWrap" class="question-box" style="display:none;margin-top:14px;border:1px solid rgba(228,199,134,.45);border-radius:12px;padding:14px;">
      <strong style="color:var(--gold);font-family:Cinzel,serif;">TAMBAH ENTRI KAMUS BARU</strong>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;margin-top:10px;">
        <input id="kmsArab" type="text" dir="rtl" placeholder="Kata Arab berharakat..." style="padding:10px;border-radius:8px;background:rgba(0,0,0,.3);color:#f5f0e5;border:1px solid rgba(228,199,134,.35);font-family:Amiri,serif;font-size:18px;">
        <input id="kmsAkar" type="text" dir="rtl" placeholder="Akar kata (mis. ط ه ر)..." style="padding:10px;border-radius:8px;background:rgba(0,0,0,.3);color:#f5f0e5;border:1px solid rgba(228,199,134,.35);">
        <input id="kmsArti" type="text" placeholder="Arti / definisi Indonesia..." style="padding:10px;border-radius:8px;background:rgba(0,0,0,.3);color:#f5f0e5;border:1px solid rgba(228,199,134,.35);">
        <input id="kmsRelasi" type="text" dir="auto" placeholder="Relasi konsep (pisah koma)..." style="padding:10px;border-radius:8px;background:rgba(0,0,0,.3);color:#f5f0e5;border:1px solid rgba(228,199,134,.35);">
        <input id="kmsSumber" type="text" placeholder="Sumber kitab (mis. Fathul Qarib)..." style="padding:10px;border-radius:8px;background:rgba(0,0,0,.3);color:#f5f0e5;border:1px solid rgba(228,199,134,.35);">
        <select id="kmsFan" style="padding:10px;border-radius:8px;background:#0c2d23;color:#f5f0e5;border:1px solid rgba(228,199,134,.35);">
          <option value="Fikih">Fikih</option>
          <option value="Ushul Fiqh">Ushul Fiqh</option>
          <option value="Nahwu">Nahwu</option>
          <option value="Hadis">Hadis</option>
          <option value="Tafsir">Tafsir</option>
          <option value="Aqidah">Aqidah</option>
        </select>
      </div>
      <div style="margin-top:10px;display:flex;gap:8px;">
        <button type="button" class="start-button" style="padding:8px 14px;font-size:13px;" onclick="simpanEntriKamusBaru()">💾 Simpan ke Drive (Draf)</button>
        <button type="button" class="start-button" style="padding:8px 14px;font-size:13px;" onclick="document.getElementById('formTambahKamusWrap').style.display='none'">Tutup</button>
      </div>
    </div>

    <div id="daftarKamusContainer" style="margin-top:14px;"></div>
    <div id="knowledgeGraphKamus" class="question-box" style="margin-top:18px;border:1px solid rgba(228,199,134,.4);border-radius:12px;padding:14px;">
      <strong style="color:var(--gold);font-family:Cinzel,serif;">🕸️ PETA KETERKAITAN KONSEP (KNOWLEDGE GRAPH)</strong>
      <div id="isiKnowledgeGraphKamus" style="margin-top:10px;font-size:13px;opacity:.92;">Klik tombol <strong>Lihat Relasi</strong> pada salah satu entri kamus untuk melihat jejaring istilah terkait.</div>
    </div>
  `;
  renderDaftarKamus();
};

function normAkarKamus(t) {
  const s = String(t || "").toLowerCase();
  return window.MZEditorTools ? window.MZEditorTools.hapusHarakat(s) : s;
}

function tampilkanFormTambahKamus() {
  const el = document.getElementById("formTambahKamusWrap");
  if (el) el.style.display = el.style.display === "none" ? "block" : "none";
}

function renderDaftarKamus() {
  const wadah = document.getElementById("daftarKamusContainer");
  if (!wadah) return;
  const q = normAkarKamus((document.getElementById("cariKamusInput")?.value || "").trim());
  const fan = (document.getElementById("filterFanKamus")?.value || "").trim();

  const hasil = (window.mzKamusCache || []).filter(function(item) {
    if (fan && String(item.fanIlmu || "") !== fan) return false;
    if (!q) return true;
    const blob = normAkarKamus([item.kataArab, item.kataGundul, item.akarKata, item.arti, item.relasi, item.sumberKitab].join(" "));
    return blob.includes(q);
  });

  if (!hasil.length) {
    wadah.innerHTML = '<div class="agent-card"><p>Tidak ada entri kamus yang cocok dengan pencarian.</p></div>';
    return;
  }

  wadah.innerHTML = hasil.map(function(it) {
    const badge = it.status === "Terverifikasi"
      ? '<span style="background:#1c6b4d;color:#fff;padding:2px 8px;border-radius:99px;font-size:11px;">✓ Terverifikasi</span>'
      : '<span style="background:#8a6933;color:#fff;padding:2px 8px;border-radius:99px;font-size:11px;">Draf Santri</span>';
    return `
      <div class="agent-card" style="margin-top:10px;text-align:left;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <strong dir="rtl" style="font-family:Amiri,serif;font-size:24px;color:var(--gold);">${escapeHTML(it.kataArab || it.kata || "")}</strong>
          ${badge}
        </div>
        <p style="margin:4px 0;font-size:14px;"><strong>Arti:</strong> ${escapeHTML(it.arti || "-")}</p>
        <p style="margin:2px 0;font-size:12px;opacity:.88;">
          <strong>Akar:</strong> ${escapeHTML(it.akarKata || "-")} &bull;
          <strong>Fan:</strong> ${escapeHTML(it.fanIlmu || "Umum")} &bull;
          <strong>Sumber:</strong> ${escapeHTML(it.sumberKitab || "-")}
        </p>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
          <button type="button" class="start-button mz-kms-btn-relasi" data-id="${escapeHTML(it.id || "")}" style="padding:5px 10px;font-size:12px;">🕸️ Lihat Relasi</button>
          <button type="button" class="start-button mz-kms-btn-audio" data-id="${escapeHTML(it.id || "")}" style="padding:5px 10px;font-size:12px;">🔊 Audio</button>
          ${it.status !== "Terverifikasi" ? `<button type="button" class="start-button mz-kms-btn-verif" data-id="${escapeHTML(it.id || "")}" style="padding:5px 10px;font-size:12px;">✓ Verifikasi (Ustadz)</button>` : ""}
        </div>
      </div>`;
  }).join("");

  wadah.querySelectorAll(".mz-kms-btn-relasi").forEach(function(btn) {
    btn.onclick = function() { tampilkanRelasiKamus(btn.dataset.id); };
  });
  wadah.querySelectorAll(".mz-kms-btn-audio").forEach(function(btn) {
    btn.onclick = function() {
      const target = (window.mzKamusCache || []).find(function(x) { return x.id === btn.dataset.id; });
      if (target && window.MZEditorTools) {
        window.MZEditorTools.bacaAudio((target.kataArab || "") + " — " + (target.arti || ""), { peran: "moderator" });
      }
    };
  });
  wadah.querySelectorAll(".mz-kms-btn-verif").forEach(function(btn) {
    btn.onclick = function() { verifikasiEntriKamusUI(btn.dataset.id); };
  });
}

function tampilkanRelasiKamus(id) {
  const target = (window.mzKamusCache || []).find(function(x) { return x.id === id; });
  const box = document.getElementById("isiKnowledgeGraphKamus");
  if (!target || !box) return;
  const rels = String(target.relasi || "").split(/[,،]+/).map(function(s) { return s.trim(); }).filter(Boolean);
  const chips = rels.length
    ? rels.map(function(r) {
        return '<span class="mz-kms-relasi-chip" data-term="' + escapeHTML(r) + '" style="display:inline-block;padding:6px 12px;margin:4px;border-radius:99px;border:1px solid var(--gold);background:rgba(20,91,67,.45);cursor:pointer;font-family:Amiri,serif;font-size:17px;">' + escapeHTML(r) + '</span>';
      }).join('<span style="opacity:.7;">↔</span>')
    : '<span style="opacity:.75;">Belum ada relasi tercatat.</span>';
  box.innerHTML =
    '<div style="text-align:center;">' +
    '<div style="display:inline-block;padding:10px 18px;border-radius:12px;border:2px solid var(--gold);background:rgba(228,199,134,.15);font-family:Amiri,serif;font-size:24px;color:var(--gold);">' + escapeHTML(target.kataArab) + '</div>' +
    '<div style="margin:6px 0;font-size:12px;opacity:.85;">Akar Kata: ' + escapeHTML(target.akarKata || "-") + ' &bull; Sumber: ' + escapeHTML(target.sumberKitab || "-") + '</div>' +
    '<div style="margin:8px 0;">⬇️ terhubung dengan ⬇️</div>' +
    '<div>' + chips + '</div></div>';
  box.querySelectorAll(".mz-kms-relasi-chip").forEach(function(chip) {
    chip.onclick = function() {
      const inp = document.getElementById("cariKamusInput");
      if (inp) inp.value = chip.dataset.term || "";
      renderDaftarKamus();
    };
  });
}

function muatKamusDariDrive() {
  const st = document.getElementById("statusKamus");
  if (!window.MZEditorTools) return;
  window.MZEditorTools.ambilDaftarKamus(st)
    .then(function(res) {
      const dariDrive = (res && res.entri) || [];
      const merged = dariDrive.concat(MZ_KAMUS_STARTER);
      const seen = new Set();
      window.mzKamusCache = merged.filter(function(item) {
        const k = item.id || item.kataArab;
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      });
      if (st) st.textContent = "Tersinkron! Total " + window.mzKamusCache.length + " entri kamus (" + dariDrive.length + " dari Google Drive).";
      renderDaftarKamus();
    })
    .catch(function(e) {
      if (st) st.textContent = "Belum bisa memuat dari Drive (" + (e.message || e) + "). Menampilkan kamus bawaan.";
    });
}

function simpanEntriKamusBaru() {
  const arab = (document.getElementById("kmsArab")?.value || "").trim();
  const arti = (document.getElementById("kmsArti")?.value || "").trim();
  const st = document.getElementById("statusKamus");
  if (!arab || !arti) {
    if (st) st.textContent = "Kata Arab dan arti Indonesia wajib diisi.";
    return;
  }
  const entri = {
    id: "KMS_" + Date.now(),
    kataArab: arab,
    kataGundul: window.MZEditorTools ? window.MZEditorTools.hapusHarakat(arab) : arab,
    akarKata: (document.getElementById("kmsAkar")?.value || "").trim(),
    arti: arti,
    relasi: (document.getElementById("kmsRelasi")?.value || "").trim(),
    sumberKitab: (document.getElementById("kmsSumber")?.value || "Umum").trim(),
    fanIlmu: (document.getElementById("kmsFan")?.value || "Fikih").trim(),
    status: "Draf"
  };
  window.mzKamusCache.unshift(entri);
  renderDaftarKamus();
  document.getElementById("formTambahKamusWrap").style.display = "none";
  if (window.MZEditorTools) {
    window.MZEditorTools.simpanEntriKamus(entri, st);
  }
}

function verifikasiEntriKamusUI(id) {
  const target = (window.mzKamusCache || []).find(function(x) { return x.id === id; });
  if (!target) return;
  target.status = "Terverifikasi";
  renderDaftarKamus();
  const st = document.getElementById("statusKamus");
  if (window.google && google.script && google.script.run && typeof google.script.run.verifikasiEntriKamusDrive === "function") {
    google.script.run
      .withSuccessHandler(function(res) {
        if (res && res.updated === false) {
          target.status = "Draf";
          renderDaftarKamus();
          if (st) st.textContent = res.pesan || "Entri tidak ditemukan di Google Drive; status dikembalikan ke Draf.";
          return;
        }
        if (st) st.textContent = "Entri kamus diverifikasi & tersimpan di Google Drive.";
      })
      .withFailureHandler(function(e) {
        target.status = "Draf";
        renderDaftarKamus();
        if (st) st.textContent = "Gagal simpan status verifikasi: " + (e.message || e);
      })
      .verifikasiEntriKamusDrive(id, (function() {
        try {
          const p = JSON.parse(localStorage.getItem("mzai_profil_pengguna_v1") || "{}");
          const r = localStorage.getItem("mz_user_role_v1") || "Ustadz";
          return p.nama ? (p.nama + " (" + r + ")") : r;
        } catch (e) { return "Ustadz"; }
      })());
  } else if (st) {
    st.textContent = "Status diubah menjadi Terverifikasi (lokal sesi ini).";
  }
}

function eksporKamusPDF() {
  const html = (window.mzKamusCache || []).map(function(it) {
    return '<div class="turn"><h3 dir="rtl" class="arab">' + escapeHTML(it.kataArab) + '</h3>' +
      '<p><strong>Arti:</strong> ' + escapeHTML(it.arti) + '<br>' +
      '<strong>Akar Kata:</strong> ' + escapeHTML(it.akarKata || "-") + ' | <strong>Fan:</strong> ' + escapeHTML(it.fanIlmu || "-") + ' | <strong>Sumber:</strong> ' + escapeHTML(it.sumberKitab || "-") + '</p></div>';
  }).join("");
  window.MZEditorTools && window.MZEditorTools.eksporCetakPDF("Mu'jam Zuhry — Kamus Digital Santri AI", html, { isHtml: true });
}

window.tampilkanFormTambahKamus = tampilkanFormTambahKamus;
window.renderDaftarKamus = renderDaftarKamus;
window.tampilkanRelasiKamus = tampilkanRelasiKamus;
window.muatKamusDariDrive = muatKamusDariDrive;
window.simpanEntriKamusBaru = simpanEntriKamusBaru;
window.verifikasiEntriKamusUI = verifikasiEntriKamusUI;
window.eksporKamusPDF = eksporKamusPDF;


/* =========================================================
   DRAWER KAMUS (MU'JAM) — BUKA LANGSUNG DI HALAMAN BACA
   (Baca Kitab, Pencarian Ibarat, & Baca Arsip tanpa pindah halaman)
========================================================= */
function pastikanModalKamus() {
  if (document.getElementById("mzKamusDrawerBackdrop")) return;
  const wrap = document.createElement("div");
  wrap.id = "mzKamusDrawerBackdrop";
  wrap.innerHTML =
    '<div id="mzKamusDrawerPanel">' +
    '  <div id="mzKamusDrawerHeader">' +
    '    <h3>📖 MU\'JAM ZUHRY (KAMUS CEPAT)</h3>' +
    '    <button type="button" class="start-button" style="width:auto!important;min-width:74px!important;height:34px!important;padding:0 12px!important;" onclick="tutupDrawerKamus()">Tutup ✕</button>' +
    '  </div>' +
    '  <div id="mzKamusDrawerBody"></div>' +
    '</div>';
  wrap.addEventListener("click", function(e) {
    if (e.target === wrap) tutupDrawerKamus();
  });
  document.body.appendChild(wrap);
}

function bukaDrawerKamus(kataAwal) {
  pastikanModalKamus();
  const body = document.getElementById("mzKamusDrawerBody");
  let terpilih = String(kataAwal || "").trim();
  if (!terpilih && window.getSelection) {
    terpilih = String(window.getSelection().toString() || "").trim();
  }
  if (body) {
    // Gunakan ID terpisah di dalam drawer agar tidak bentrok dengan halaman Kamus
    body.innerHTML =
      '<div class="question-box" style="margin-top:0;">' +
      '  <input id="drawerCariKamusInput" type="text" dir="auto" placeholder="Cari kata Arab, arti Indonesia, atau akar kata..." style="width:100%;padding:12px;border-radius:8px;border:1px solid rgba(228,199,134,.35);background:rgba(0,0,0,.28);color:#f5f0e5;">' +
      '  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">' +
      '    <button type="button" class="start-button" style="padding:8px 12px;font-size:12px;width:auto!important;" id="drawerBtnSyncKamus">☁️ Sinkron Drive</button>' +
      '    <button type="button" class="start-button" style="padding:8px 12px;font-size:12px;width:auto!important;" id="drawerBtnBukaPenuh">↗ Buka Halaman Penuh</button>' +
      '  </div>' +
      '</div>' +
      '<div id="drawerDaftarKamus" style="margin-top:10px;"></div>';

    const inp = document.getElementById("drawerCariKamusInput");
    const listBox = document.getElementById("drawerDaftarKamus");
    function renderDrawer() {
      const q = normAkarKamus((inp && inp.value || "").trim());
      const rows = (window.mzKamusCache || []).filter(function(item) {
        if (!q) return true;
        return normAkarKamus([item.kataArab, item.kataGundul, item.akarKata, item.arti, item.relasi, item.sumberKitab].join(" ")).includes(q);
      });
      if (!rows.length) {
        listBox.innerHTML = '<div class="agent-card"><p>Tidak ada entri kamus yang cocok.</p></div>';
        return;
      }
      listBox.innerHTML = rows.slice(0, 20).map(function(it) {
        return '<div class="agent-card" style="margin-top:8px;text-align:left;padding:12px;">' +
          '<strong dir="rtl" style="font-family:Amiri,serif;font-size:22px;color:var(--gold);">' + escapeHTML(it.kataArab || "") + '</strong>' +
          '<p style="margin:4px 0;font-size:13px;">' + escapeHTML(it.arti || "-") + '</p>' +
          '<p style="margin:0;font-size:11px;opacity:.8;">Akar: ' + escapeHTML(it.akarKata || "-") + ' &bull; ' + escapeHTML(it.fanIlmu || "Umum") + ' &bull; ' + escapeHTML(it.sumberKitab || "-") + '</p>' +
          '</div>';
      }).join("");
    }
    if (inp) {
      if (terpilih) inp.value = terpilih;
      inp.oninput = renderDrawer;
    }
    const btnSync = document.getElementById("drawerBtnSyncKamus");
    if (btnSync) btnSync.onclick = function() {
      if (window.MZEditorTools) {
        window.MZEditorTools.ambilDaftarKamus().then(function(res) {
          const dariDrive = (res && res.entri) || [];
          const seen = new Set();
          window.mzKamusCache = dariDrive.concat(MZ_KAMUS_STARTER).filter(function(item) {
            const k = item.id || item.kataArab;
            if (seen.has(k)) return false;
            seen.add(k);
            return true;
          });
          renderDrawer();
        }).catch(function() {});
      }
    };
    const btnPenuh = document.getElementById("drawerBtnBukaPenuh");
    if (btnPenuh) btnPenuh.onclick = function() { tutupDrawerKamus(); if (typeof openPage === "function") openPage("kamus"); };
    renderDrawer();
  }
  const modal = document.getElementById("mzKamusDrawerBackdrop");
  if (modal) modal.classList.add("open");
}

function tutupDrawerKamus() {
  const modal = document.getElementById("mzKamusDrawerBackdrop");
  if (modal) modal.classList.remove("open");
}

window.bukaDrawerKamus = bukaDrawerKamus;
window.tutupDrawerKamus = tutupDrawerKamus;

// Otomatis pasang tombol "📖 Kamus / Mu'jam" di tampilan Baca Kitab, Ibarat, dan Arsip
(function observeKamusButtons() {
  if (window.__mzKamusBtnObserver) return;
  function pasang() {
    // 1. Di Ruang Baca Kitab (#mzReaderSantriBar)
    const readerBar = document.getElementById("mzReaderSantriBar");
    if (readerBar && !readerBar.querySelector(".mz-btn-kamus-inline")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "start-button mz-btn-kamus-inline";
      btn.textContent = "🔎 Cari di Kamus";
      btn.onclick = function() { bukaDrawerKamus(); };
      readerBar.insertBefore(btn, readerBar.firstChild);
    }
    // 2. Di Pencarian Ibarat (#hasilIbarat / #statusIbarat)
    const ibarahArea = document.getElementById("hasilIbarat") || document.getElementById("statusIbarat");
    if (ibarahArea && ibarahArea.parentNode && !document.getElementById("mzBtnKamusIbarah")) {
      const b = document.createElement("button");
      b.id = "mzBtnKamusIbarah";
      b.type = "button";
      b.className = "start-button mz-btn-kamus-inline";
      b.style.cssText = "margin:8px 0!important;max-width:220px!important;";
      b.textContent = "📖 Buka Mu'jam / Kamus";
      b.onclick = function() { bukaDrawerKamus(); };
      ibarahArea.parentNode.insertBefore(b, ibarahArea);
    }
    // 3. Di Baca Arsip (#bacaArsip)
    const arsipBaca = document.getElementById("bacaArsip");
    if (arsipBaca && arsipBaca.children.length > 0 && !arsipBaca.querySelector(".mz-btn-kamus-inline")) {
      const ba = document.createElement("button");
      ba.type = "button";
      ba.className = "start-button mz-btn-kamus-inline";
      ba.style.cssText = "margin:8px 0 8px 8px!important;max-width:220px!important;";
      ba.textContent = "📖 Buka Mu'jam / Kamus";
      ba.onclick = function() { bukaDrawerKamus(); };
      arsipBaca.insertBefore(ba, arsipBaca.firstChild);
    }
  }
  let __mzKamusObsTimer = null;
  window.__mzKamusBtnObserver = new MutationObserver(function() {
    if (__mzKamusObsTimer) return;
    __mzKamusObsTimer = setTimeout(function() {
      __mzKamusObsTimer = null;
      pasang();
    }, 180);
  });
  window.__mzKamusBtnObserver.observe(document.body, { childList: true, subtree: true });
})();
