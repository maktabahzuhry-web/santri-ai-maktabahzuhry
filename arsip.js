/* =========================================================
   MODUL 05: ARSIP MUSYAWARAH, OCR DOKUMEN & DATABASE GOOGLE DRIVE
========================================================= */
window.MZAI_MODULES = window.MZAI_MODULES || {};
window.MZAI_MODULES.arsip = function(content) {
  content.innerHTML = `
    <div class="bahtsul-header">
      <h2>ARSIP MUSYAWARAH</h2>
      <p>Pusat Dokumentasi Kajian Ilmiah</p>
      <div class="line"></div>
      <p>Dokumentasi musyawarah dan diskusi lintas disiplin ilmu.</p>
    </div>

    <div class="question-box">
      <label for="cariArsip">PENCARIAN SELURUH ARSIP</label>
      <input
        id="cariArsip"
        type="text"
        placeholder="Cari judul, pembahasan, atau istilah Arab..."
        style="width:100%;padding:14px"
        onkeydown="if(event.key==='Enter') jalankanCariArsip()">
      <button class="start-button" onclick="jalankanCariArsip()">
        CARI ARSIP
      </button>
    </div>

    <div class="question-box" style="margin-top:18px;">
      <label style="color:var(--gold);font-family:Cinzel,serif;font-weight:bold;">📷 FOTO RUJUKAN / DOKUMEN ARSIP (AI OCR → TEKS)</label>
      <p style="font-size:13px;opacity:.9;margin:6px 0 12px;">
        Ubah foto catatan musyawarah atau rujukan menjadi teks editable yang bisa disalin, dibacakan, dan disimpan langsung ke Google Drive (<code>Maktabah_Zuhry_DB/Arsip_Musyawarah</code>).
      </p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin:10px 0;">
        <input id="ocrJudulArsip" type="text" placeholder="Judul rujukan / arsip..." style="flex:2;min-width:180px;padding:10px;border-radius:8px;border:1px solid rgba(228,199,134,.35);background:rgba(0,0,0,.25);color:#f5f0e5;">
        <select id="ocrKategoriArsip" style="flex:1;min-width:160px;padding:10px;border-radius:8px;border:1px solid rgba(228,199,134,.35);background:#0c2d23;color:#f5f0e5;">
          <option value="Musyawarah Riil">Musyawarah Riil</option>
          <option value="Musyawarah Antar AI">Musyawarah Antar AI</option>
          <option value="Diskusi Keilmuan">Diskusi Keilmuan</option>
          <option value="Nasihat Spiritual">Nasihat Spiritual</option>
        </select>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin:10px 0;">
        <label class="start-button" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
          📷 Foto Rujukan
          <input type="file" accept="image/*" capture="environment" style="display:none" onchange="jalankanOcrDokumenArsip(this.files[0])">
        </label>
        <label class="start-button" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
          🖼️ Pilih Gambar Dokumen
          <input type="file" accept="image/*" style="display:none" onchange="jalankanOcrDokumenArsip(this.files[0])">
        </label>
      </div>
      <div class="mz-ocr-preview-wrap" style="display:none;margin-bottom:10px;padding:8px;border-radius:10px;border:1px dashed rgba(228,199,134,.4);background:rgba(0,0,0,.25);text-align:center;"><img id="previewOcrArsip" alt="Pratinjau dokumen" style="max-width:100%;max-height:220px;border-radius:8px;display:none;margin:0 auto;"></div>
      <div id="statusOcrArsip" style="font-size:13px;color:var(--gold);margin-bottom:8px;">Status: Siap memindai foto dokumen rujukan.</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;"><button type="button" class="start-button" style="padding:6px 10px;font-size:12px;" onclick="MZEditorTools && MZEditorTools.rapikanTeksOCR('hasilOcrArsip','statusOcrArsip')">🧹 Rapikan Spasi</button><button type="button" class="start-button" style="padding:6px 10px;font-size:12px;" onclick="MZEditorTools && MZEditorTools.bersihkanArtefakOCR('hasilOcrArsip','statusOcrArsip')">✨ Hapus Karakter Aneh</button></div>
      <textarea id="hasilOcrArsip" dir="auto" placeholder="Teks hasil OCR rujukan akan muncul di sini..." style="width:100%;min-height:170px;padding:12px;border-radius:10px;border:1px solid rgba(228,199,134,.35);background:rgba(0,0,0,.35);color:#f5f0e5;font-size:16px;line-height:1.8;"></textarea>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
        <button type="button" class="start-button" style="padding:10px 14px;font-size:13px;" onclick="MZEditorTools && MZEditorTools.salinTeks('hasilOcrArsip','statusOcrArsip')">📋 Salin Teks</button>
        <button type="button" class="start-button" style="padding:10px 14px;font-size:13px;" onclick="MZEditorTools && MZEditorTools.bacaAudio('hasilOcrArsip',{peran:'moderator',statusEl:'statusOcrArsip'})">🔊 Baca Audio</button>
        <button type="button" class="start-button" style="padding:10px 14px;font-size:13px;" onclick="simpanOcrArsipKeDrive()">☁️ Simpan ke Google Drive</button>
        <button type="button" class="start-button" style="padding:10px 14px;font-size:13px;" onclick="muatDaftarDriveArsip()">📂 Lihat File Drive</button>
        <button type="button" class="start-button" style="padding:10px 14px;font-size:13px;" onclick="MZEditorTools && MZEditorTools.eksporCetakPDF(document.getElementById('ocrJudulArsip').value||'Arsip Santri AI', document.getElementById('hasilOcrArsip').value, {isHtml:false})">📄 Ekspor PDF</button>
        <button type="button" class="start-button" style="padding:10px 14px;font-size:13px;" onclick="MZEditorTools && MZEditorTools.eksporWordDoc(document.getElementById('ocrJudulArsip').value||'Arsip Santri AI', document.getElementById('hasilOcrArsip').value)">📝 Ekspor Word</button>
      </div>
      <div id="daftarDriveArsip" style="margin-top:12px;"></div>
    </div>

    <h3 style="color:var(--gold);font-family:Cinzel,serif">
      KATEGORI ARSIP
    </h3>
    <div class="agent-grid">
      <div class="agent-card" onclick="pilihKategoriArsip('Musyawarah Riil')">
        <strong>MUSYAWARAH RIIL</strong>
        <p>Dokumentasi musyawarah nyata.</p>
      </div>
      <div class="agent-card" onclick="pilihKategoriArsip('Musyawarah Antar AI')">
        <strong>MUSYAWARAH ANTAR AI</strong>
        <p>Diskusi dan perdebatan antaragen AI.</p>
      </div>
      <div class="agent-card" onclick="pilihKategoriArsip('Diskusi Keilmuan')">
        <strong>DISKUSI KEILMUAN</strong>
        <p>Kajian berbagai cabang ilmu.</p>
      </div>
      <div class="agent-card" onclick="pilihKategoriArsip('Nasihat Spiritual')">
        <strong>NASIHAT SPIRITUAL</strong>
        <p>Hikmah, akhlak, dan pembinaan ruhani.</p>
      </div>
    </div>
    <div id="statusArsip" class="discussion-status">
      Silakan pilih kategori atau cari arsip.
    </div>
    <div id="hasilArsip"></div>
    <div id="bacaArsip"></div>
  `;
};

function jalankanOcrDokumenArsip(file) {
  if (!file || !window.MZEditorTools) return;
  window.MZEditorTools.tampilkanPreviewGambar(file, "previewOcrArsip");
  window.MZEditorTools.ocrKeTarget(file, "hasilOcrArsip", {
    lang: "ara+ind",
    statusEl: "statusOcrArsip"
  });
}

function simpanOcrArsipKeDrive() {
  const judul = (document.getElementById("ocrJudulArsip")?.value || "Arsip_OCR").trim();
  const kategori = (document.getElementById("ocrKategoriArsip")?.value || "Musyawarah Riil").trim();
  const teks = (document.getElementById("hasilOcrArsip")?.value || "").trim();
  const statusEl = document.getElementById("statusOcrArsip");
  if (!teks) {
    if (statusEl) statusEl.textContent = "Teks hasil OCR masih kosong.";
    return;
  }
  const konten = "JUDUL: " + judul + "\nKATEGORI: " + kategori + "\nTANGGAL: " + new Date().toLocaleString("id-ID") + "\n\n" + teks;
  window.MZEditorTools.simpanKeDrive("Arsip_Musyawarah", judul, konten, statusEl);
}

function muatDaftarDriveArsip() {
  const statusEl = document.getElementById("statusOcrArsip");
  const wadah = document.getElementById("daftarDriveArsip");
  if (!window.MZEditorTools || !wadah) return;
  wadah.innerHTML = "";
  window.MZEditorTools.ambilDaftarDrive("Arsip_Musyawarah", statusEl)
    .then(function(res) {
      const files = (res && res.files) || [];
      if (!files.length) {
        wadah.innerHTML = '<p style="font-size:13px;opacity:.8;">Belum ada file di Maktabah_Zuhry_DB/Arsip_Musyawarah.</p>';
        return;
      }
      files.slice(0, 12).forEach(function(f) {
        const row = document.createElement("div");
        row.className = "agent-card";
        row.style.marginTop = "8px";
        row.style.padding = "10px 12px";
        row.innerHTML = '<strong style="font-size:14px;">' + escapeHTML(f.namaFile) + '</strong><p style="font-size:12px;opacity:.8;margin:4px 0;">' + escapeHTML(f.diperbarui || "") + '</p>';
        const btn = document.createElement("button");
        btn.className = "start-button";
        btn.style.cssText = "padding:6px 12px;font-size:12px;";
        btn.textContent = "Buka ke Editor";
        btn.onclick = function() {
          window.MZEditorTools.bacaFileDrive(f.fileId, statusEl).then(function(d) {
            const ta = document.getElementById("hasilOcrArsip");
            if (ta && d && d.isi) ta.value = d.isi;
          });
        };
        row.appendChild(btn);
        wadah.appendChild(row);
      });
    })
    .catch(function() {});
}


function mzRenderArsipLokal(filterKata, filterKategori) {
  const area = document.getElementById("hasilArsip");
  if (!area) return 0;
  let list = [];
  try { list = JSON.parse(localStorage.getItem("mzai_arsip_lokal_v1") || "[]"); } catch (e) {}
  const k = String(filterKata || "").toLowerCase().trim();
  const cat = String(filterKategori || "").toLowerCase().trim();
  const cocok = list.filter(function(it) {
    const matchCat = !cat || String(it.kategori || "").toLowerCase() === cat;
    const matchKata = !k || (String(it.judul || "") + " " + String(it.masalah || "") + " " + String(it.isiTeks || "")).toLowerCase().includes(k);
    return matchCat && matchKata;
  });
  if (!cocok.length) return 0;

  let wrap = document.getElementById("mzArsipLokalWrap");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.id = "mzArsipLokalWrap";
    wrap.style.marginBottom = "14px";
    area.prepend(wrap);
  }
  wrap.innerHTML = `<h4 style="color:var(--pk-accent,var(--gold));margin:6px 0 8px;font-family:Cinzel,serif;">ARSIP TERSIMPAN (${cocok.length})</h4>` +
    cocok.map(function(it) {
      return `<div class="agent-card" style="margin-bottom:10px;padding:12px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
          <div>
            <strong>${escapeHTML(it.judul || "Tanpa Judul")}</strong>
            <div style="font-size:11.5px;opacity:.8;margin-top:2px;">${escapeHTML(it.kategori || "")} · ${escapeHTML(it.sumber || "")} · ${escapeHTML(it.tanggal || "")}</div>
          </div>
          <div style="display:flex;gap:6px;">
            <button type="button" class="start-button" style="padding:5px 10px;font-size:11.5px;" onclick="mzBukaArsipLokal('${escapeHTML(it.id)}')">📖 Baca</button>
            <button type="button" class="start-button" style="padding:5px 10px;font-size:11.5px;" onclick="mzHapusArsipLokal('${escapeHTML(it.id)}')">🗑</button>
          </div>
        </div>
        <div id="mzIsiArsipLokal_${escapeHTML(it.id)}" style="display:none;margin-top:10px;padding:12px;border-radius:10px;background:radial-gradient(circle at 50% 50%, #fbf6ea 0%, #f4ead5 75%, #ecdfc4 100%);color:#29251e;border:1px solid #9a783e;line-height:1.7;">${it.isiHtml || escapeHTML(it.isiTeks || "").replace(/\n/g, "<br>")}</div>
      </div>`;
    }).join("");
  return cocok.length;
}
window.mzBukaArsipLokal = function(id) {
  const el = document.getElementById("mzIsiArsipLokal_" + id);
  if (!el) return;
  el.style.display = (el.style.display === "none" || !el.style.display) ? "block" : "none";
};
window.mzHapusArsipLokal = function(id) {
  if (!confirm("Hapus arsip ini?")) return;
  let list = [];
  try { list = JSON.parse(localStorage.getItem("mzai_arsip_lokal_v1") || "[]"); } catch (e) {}
  list = list.filter(function(it) { return it.id !== id; });
  try { localStorage.setItem("mzai_arsip_lokal_v1", JSON.stringify(list)); } catch (e) {}
  const el = document.getElementById("mzIsiArsipLokal_" + id);
  if (el && el.parentElement) el.parentElement.remove();
};

function pilihKategoriArsip(kategori) {
  const status = document.getElementById("statusArsip");
  if (status) {
    status.textContent = "Memuat arsip kategori " + kategori + "...";
  }
  const jmlLokal = mzRenderArsipLokal("", kategori);
  if (jmlLokal && status) status.textContent = "Menampilkan " + jmlLokal + " arsip tersimpan (" + kategori + ").";
  mzRenderArsipLokal(kata, "");
  google.script.run
    .withSuccessHandler(function(hasil) {
      tampilkanHasilArsip(hasil);
      mzRenderArsipLokal(kata, "");
      mzRenderArsipLokal("", kategori);
    })
    .withFailureHandler(function(error) {
      if (status) status.textContent = "Terjadi kesalahan: " + error.message;
    })
    .cariArsipMusyawarah("", kategori);
}

function jalankanCariArsip() {
  const input = document.getElementById("cariArsip");
  const status = document.getElementById("statusArsip");
  const kata = input ? input.value.trim() : "";
  if (!kata) {
    status.textContent = "Masukkan kata pencarian terlebih dahulu.";
    return;
  }
  status.textContent = "Sedang mencari arsip...";
  google.script.run
    .withSuccessHandler(function(hasil) {
      tampilkanHasilArsip(hasil);
      // Ikut tampilkan file OCR/dokumen yang tersimpan di Google Drive (Arsip_Musyawarah)
      if (window.MZEditorTools && typeof window.MZEditorTools.ambilDaftarDrive === "function") {
        window.MZEditorTools.ambilDaftarDrive("Arsip_Musyawarah").then(function(res) {
          const files = ((res && res.files) || []).filter(function(f) {
            return String(f.namaFile || "").toLowerCase().includes(kata.toLowerCase());
          });
          if (!files.length) return;
          const area = document.getElementById("hasilArsip");
          if (!area) return;
          const hdr = document.createElement("h4");
          hdr.style.cssText = "color:var(--gold);margin-top:18px;font-family:Cinzel,serif;";
          hdr.textContent = "HASIL DARI GOOGLE DRIVE (" + files.length + ")";
          area.appendChild(hdr);
          files.slice(0, 10).forEach(function(f) {
            const card = document.createElement("div");
            card.className = "agent-card";
            card.style.marginTop = "8px";
            const t = document.createElement("strong");
            t.textContent = f.namaFile;
            const d = document.createElement("p");
            d.style.cssText = "font-size:12px;opacity:.8;";
            d.textContent = f.diperbarui || "";
            const b = document.createElement("button");
            b.className = "start-button";
            b.textContent = "BUKA KE EDITOR OCR";
            b.onclick = function() {
              window.MZEditorTools.bacaFileDrive(f.fileId, document.getElementById("statusOcrArsip")).then(function(data) {
                const ta = document.getElementById("hasilOcrArsip");
                if (ta && data && data.isi) {
                  ta.value = data.isi;
                  ta.scrollIntoView({ behavior: "smooth", block: "center" });
                }
              });
            };
            card.appendChild(t);
            card.appendChild(d);
            card.appendChild(b);
            area.appendChild(card);
          });
        }).catch(function() {});
      }
    })
    .withFailureHandler(function(error) {
      status.textContent = "Terjadi kesalahan: " + error.message;
    })
    .cariArsipMusyawarah(kata, "");
}

function tampilkanHasilArsip(hasil) {
  const area = document.getElementById("hasilArsip");
  const status = document.getElementById("statusArsip");
  if (!area) return;
  area.innerHTML = "";
  if (!hasil || hasil.length === 0) {
    status.textContent = "Belum ditemukan arsip yang sesuai.";
    return;
  }
  status.textContent = "Ditemukan " + hasil.length + " arsip.";
  hasil.forEach(function(arsip) {
    const kartu = document.createElement("div");
    kartu.className = "agent-card";
    kartu.style.marginTop = "12px";

    const judul = document.createElement("strong");
    judul.textContent = arsip.judul;

    const kategori = document.createElement("p");
    kategori.textContent = arsip.kategori;

    const nomor = document.createElement("p");
    nomor.textContent = arsip.id;

    const tombol = document.createElement("button");
    tombol.className = "start-button";
    tombol.textContent = "BUKA ARSIP";
    tombol.onclick = function() {
      bukaArsipMusyawarah(arsip.id);
    };

    kartu.appendChild(judul);
    kartu.appendChild(kategori);
    kartu.appendChild(nomor);
    kartu.appendChild(tombol);
    area.appendChild(kartu);
  });
}

function bukaArsipMusyawarah(idArsip) {
  const area = document.getElementById("bacaArsip");
  const status = document.getElementById("statusArsip");
  status.textContent = "Sedang membuka arsip " + idArsip + "...";
  area.innerHTML = "";

  google.script.run
    .withSuccessHandler(function(hasil) {
      if (!hasil || !hasil.berhasil) {
        status.textContent = "Arsip tidak ditemukan.";
        return;
      }
      const metadata = hasil.metadata;
      const judul = document.createElement("h3");
      judul.textContent = metadata.judul;
      judul.style.color = "var(--gold)";

      const info = document.createElement("p");
      info.textContent = metadata.id + " | " + metadata.kategori + " | " + metadata.bidangIlmu;

      const tombolSalin = document.createElement("button");
      tombolSalin.className = "start-button";
      tombolSalin.textContent = "SALIN SELURUH TEKS";

      const teks = document.createElement("textarea");
      teks.value = hasil.isi;
      teks.readOnly = true;
      teks.setAttribute("dir", "auto");
      teks.style.cssText =
        "width:100%;min-height:450px;padding:15px;margin-top:12px;font-size:17px;line-height:1.8;white-space:pre-wrap;user-select:text;-webkit-user-select:text;border-radius:10px;background:rgba(0,0,0,.35);color:#f5f0e5;border:1px solid rgba(228,199,134,.35);";

      tombolSalin.onclick = async function() {
        try {
          await navigator.clipboard.writeText(teks.value);
          tombolSalin.textContent = "TEKS BERHASIL DISALIN";
        } catch (error) {
          teks.focus();
          teks.select();
          document.execCommand("copy");
          tombolSalin.textContent = "SILAKAN PERIKSA HASIL SALIN";
        }
      };

      area.innerHTML = "";
      area.appendChild(judul);
      area.appendChild(info);
      area.appendChild(tombolSalin);
      area.appendChild(teks);
      status.textContent = "Arsip berhasil dibuka.";
    })
    .withFailureHandler(function(error) {
      status.textContent = "Gagal membuka arsip: " + error.message;
    })
    .ambilArsipMusyawarah(idArsip);
}

window.jalankanOcrDokumenArsip = jalankanOcrDokumenArsip;
window.simpanOcrArsipKeDrive = simpanOcrArsipKeDrive;
window.muatDaftarDriveArsip = muatDaftarDriveArsip;
window.pilihKategoriArsip = pilihKategoriArsip;
window.jalankanCariArsip = jalankanCariArsip;
window.tampilkanHasilArsip = tampilkanHasilArsip;
window.bukaArsipMusyawarah = bukaArsipMusyawarah;
