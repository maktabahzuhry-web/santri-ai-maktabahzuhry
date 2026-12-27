/* =========================================================
   MODUL 03: BAHTSUL MASAIL AI
   (DEWAN ENAM AGEN + MODERATOR + AUDIO MULTI-SUARA + DRIVE DB)
========================================================= */
window.MZAI_MODULES = window.MZAI_MODULES || {};
window.mzBahtsulSesiTerakhir = [];

window.MZAI_MODULES.bahtsul = function(content) {
  content.innerHTML = `
    <div class="bahtsul-header">
      <h2>BAHTSUL MASAIL AI</h2>
      <p>Majelis Munaqasyah Ilmiah Digital</p>
      <div class="line"></div>
      <p>Debat ilmiah antar agen AI dipandu Moderator dengan suara audio berbeda.</p>
    </div>

    <div class="question-box">
      <label for="masalah">MASALAH YANG AKAN DIBAHAS</label>
      <textarea id="masalah"
        placeholder="Tuliskan pertanyaan atau persoalan fikih yang akan dimusyawarahkan..."></textarea>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;">
        <button id="btnMulaiMusyawarah" class="start-button" onclick="startDiscussion()">
          ✦ MULAI MUSYAWARAH (6 AGEN)
        </button>
        <button type="button" class="start-button" onclick="startDebatCepatModerator()">
          🎙️ DEBAT CEPAT (MODERATOR + AI A vs AI B)
        </button>
      </div>
    </div>

    <div id="panelKontrolAudioBahtsul" class="question-box" style="margin-top:14px;border:1px solid rgba(228,199,134,.45);border-radius:12px;padding:12px;">
      <strong style="color:var(--gold);font-family:Cinzel,serif;">🔊 KONTROL AUDIO DEBAT & ARSIP DRIVE</strong>
      <p style="font-size:12px;opacity:.88;margin:4px 0 10px;">
        Moderator AI, AI A, dan AI B membacakan jawabannya bergiliran dengan <em>pitch</em> &amp; <em>rate</em> berbeda agar terdengar seperti debat sungguhan.
      </p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;">
        <button type="button" class="start-button" style="padding:8px 14px;font-size:13px;" onclick="putarSemuaAudioBahtsul()">▶ Putar Semua Debat (Multi-Suara)</button>
        <button type="button" class="start-button" style="padding:8px 14px;font-size:13px;" onclick="stopAudioBahtsul()">⏹ Stop Audio</button>
        <button type="button" class="start-button" style="padding:8px 14px;font-size:13px;" onclick="simpanHasilBahtsulKeDrive()">☁️ Simpan ke Drive</button>
        <button type="button" class="start-button" style="padding:8px 14px;font-size:13px;" onclick="eksporPdfBahtsul()">📄 Ekspor PDF</button>
        <button type="button" class="start-button" style="padding:8px 14px;font-size:13px;" onclick="eksporWordBahtsul()">📝 Ekspor Word</button>
      </div>
      <div id="statusAudioBahtsul" style="font-size:13px;color:var(--gold);margin-top:8px;">Audio siap.</div>
    </div>

    <h3 style="color:var(--gold);font-family:Cinzel,serif">DEWAN ENAM AGEN</h3>
    <div class="agent-grid">
      <div class="agent-card"><strong>01. MODERATOR</strong><p>Membuka, memandu giliran AI A/B, dan menyimpulkan (pitch 1.00 / rate 0.94).</p></div>
      <div class="agent-card"><strong>02. AHLI FIKIH (AI A)</strong><p>Menganalisis kaidah &amp; pendapat fikih (pitch 0.78 / rate 0.90).</p></div>
      <div class="agent-card"><strong>03. PENELITI TURATS (AI B)</strong><p>Menelusuri ibarat &amp; komparasi kitab klasik (pitch 1.24 / rate 1.04).</p></div>
      <div class="agent-card"><strong>04. ANALIS DALIL (AI C)</strong><p>Mengkaji dalil Al-Qur'an &amp; hadis (pitch 0.90 / rate 1.08).</p></div>
      <div class="agent-card"><strong>05. NAQID (AI D)</strong><p>Menguji argumen &amp; menyampaikan sanggahan (pitch 1.14 / rate 0.92).</p></div>
      <div class="agent-card"><strong>06. TIM TARJIH (AI E)</strong><p>Menyusun perbandingan &amp; kesimpulan (pitch 0.74 / rate 1.05).</p></div>
    </div>

    <div id="discussionStatus" class="discussion-status">
      Status: Menunggu persoalan untuk dibahas.
    </div>
    <div id="panelisKustomBahtsul" style="margin-top:14px;"></div>
    <div id="discussionResult"></div>
  `;
  if (typeof renderPanelisKustomBahtsul === "function") renderPanelisKustomBahtsul();
};

function renderPanelisKustomBahtsul() {
  const box = document.getElementById("panelisKustomBahtsul");
  if (!box || !window.MZEditorTools) return;
  const list = window.MZEditorTools.getPanelisKustom();
  if (!list.length) { box.innerHTML = ""; return; }
  box.innerHTML = '<div class="question-box" style="padding:12px;"><strong style="color:var(--gold);font-size:12px;">🧑‍⚖️ PANELIS KUSTOM AKTIF (' + list.length + ')</strong><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">' +
    list.map(function(p) {
      return '<span style="padding:5px 10px;border-radius:99px;border:1px solid rgba(228,199,134,.4);font-size:12px;background:rgba(20,91,67,.35);">' +
        escapeHTML(p.nama || "Panelis") + ' — ' + escapeHTML(p.fokus || "Umum") + '</span>';
    }).join("") + '</div></div>';
}
window.renderPanelisKustomBahtsul = renderPanelisKustomBahtsul;

function pemetaanPeranAudioBahtsul(nomorSesi, namaAgen) {
  const n = String(namaAgen || "").toLowerCase();
  if (nomorSesi === 1 || n.includes("moderator")) return "moderator";
  if (nomorSesi === 2 || n.includes("fikih") || n.includes("ai a")) return "agenA";
  if (nomorSesi === 3 || n.includes("turats") || n.includes("muqarin") || n.includes("ai b")) return "agenB";
  if (nomorSesi === 4 || n.includes("dalil") || n.includes("ushul")) return "agenC";
  if (nomorSesi === 5 || n.includes("naqid") || n.includes("kritikus")) return "agenD";
  return "agenE";
}

function buatKartuSesiBahtsul(item, peranKey, idx) {
  const card = document.createElement("div");
  card.className = "agent-card mz-bahtsul-turn-card";
  card.id = "mzBahtsulTurn_" + idx;
  card.style.marginTop = "14px";
  card.style.transition = "border-color .2s, box-shadow .2s";

  const header = document.createElement("div");
  header.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;";

  const title = document.createElement("strong");
  title.textContent = item.nama || item.speaker || "Agen AI";

  const btnDengar = document.createElement("button");
  btnDengar.type = "button";
  btnDengar.className = "start-button";
  btnDengar.style.cssText = "padding:6px 12px;font-size:12px;";
  btnDengar.textContent = "🔊 Dengarkan";
  btnDengar.onclick = function() {
    sorotKartuBahtsul(idx);
    window.MZEditorTools && window.MZEditorTools.bacaAudio(item.isi || item.message || "", {
      peran: peranKey,
      speaker: title.textContent,
      statusEl: "statusAudioBahtsul"
    });
  };

  header.appendChild(title);
  header.appendChild(btnDengar);

  const content = document.createElement("div");
  content.className = "markdown-output";
  content.innerHTML = renderMarkdown(item.isi || item.message || "");

  card.appendChild(header);
  card.appendChild(content);
  return card;
}

function sorotKartuBahtsul(idxAktif) {
  document.querySelectorAll(".mz-bahtsul-turn-card").forEach(function(el, i) {
    if (i === idxAktif) {
      el.style.borderColor = "#f5d994";
      el.style.boxShadow = "0 0 18px rgba(245,217,148,.45)";
      el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else {
      el.style.borderColor = "";
      el.style.boxShadow = "";
    }
  });
}

function startDiscussion() {
  const masalah = document.getElementById("masalah").value.trim();
  const status = document.getElementById("discussionStatus");
  const output = document.getElementById("discussionResult");
  const button = document.getElementById("btnMulaiMusyawarah");

  if (!masalah) {
    status.textContent = "Silakan tuliskan persoalan terlebih dahulu.";
    return;
  }

  let preferensiKeilmuan = {};
  try {
    const tersimpan = localStorage.getItem("mzai_preferensi_keilmuan_v1");
    if (tersimpan) preferensiKeilmuan = JSON.parse(tersimpan);
    if (window.MZEditorTools) {
      preferensiKeilmuan.aiConfig = window.MZEditorTools.getAIConfig();
      preferensiKeilmuan.pendampingAI = window.MZEditorTools.getPendampingAI();
      preferensiKeilmuan.panelisKustom = window.MZEditorTools.getPanelisKustom();
    }
  } catch (error) {
    console.error("Gagal membaca preferensi:", error);
  }

  button.disabled = true;
  button.textContent = "SEDANG BERMUSYAWARAH...";
  output.innerHTML = "";
  window.mzBahtsulSesiTerakhir = [];

  const hasilSesi = [];
  let providerSebelumnya = "";
  let nomorSesi = 1;

  function jalankanBerikutnya() {
    status.textContent =
      "Sedang menjalankan sesi " + nomorSesi +
      " dari 6. Hasil sesi sebelumnya sudah dapat dibaca.";

    google.script.run
      .withSuccessHandler(function(data) {
        if (!data || !data.berhasil) {
          status.textContent = "Sesi " + nomorSesi + " belum berhasil diselesaikan.";
          button.disabled = false;
          button.textContent = "✦ COBA LAGI";
          return;
        }
        providerSebelumnya = data.providerInternal || "";
        const peranKey = pemetaanPeranAudioBahtsul(nomorSesi, data.nama);
        const item = {
          nama: data.nama,
          speaker: data.nama,
          isi: data.isi,
          message: data.isi,
          peran: peranKey
        };
        hasilSesi.push(item);
        window.mzBahtsulSesiTerakhir = hasilSesi.slice();

        output.appendChild(buatKartuSesiBahtsul(item, peranKey, hasilSesi.length - 1));

        if (nomorSesi === 6) {
          const lastCard = output.lastElementChild;
          if (lastCard) {
            lastCard.style.borderColor = "var(--gold)";
            lastCard.style.boxShadow = "0 0 22px rgba(228,199,134,.35)";
            const badge = document.createElement("div");
            badge.style.cssText = "font-size:11px;font-weight:700;letter-spacing:1.2px;color:var(--gold);margin-bottom:8px;";
            badge.textContent = "✦ HASIL AKHIR MUSYAWARAH";
            lastCard.insertBefore(badge, lastCard.firstChild);
          }
          status.textContent = "Musyawarah selesai. Klik 'Putar Semua Debat (Multi-Suara)' untuk mendengarkan atau simpan ke Google Drive.";
          button.disabled = false;
          button.textContent = "✦ MULAI MUSYAWARAH LAGI";
          return;
        }
        nomorSesi++;
        jalankanBerikutnya();
      })
      .withFailureHandler(function(error) {
        status.textContent = "Terjadi kesalahan pada sesi " + nomorSesi + ": " + (error.message || error);
        button.disabled = false;
        button.textContent = "✦ COBA MUSYAWARAH LAGI";
      })
      .jalankanSatuSesiBahtsul(
        masalah,
        nomorSesi,
        hasilSesi,
        providerSebelumnya,
        preferensiKeilmuan
      );
  }

  jalankanBerikutnya();
}

async function startDebatCepatModerator() {
  const masalah = (document.getElementById("masalah")?.value || "").trim();
  const status = document.getElementById("discussionStatus");
  const output = document.getElementById("discussionResult");
  if (!masalah) {
    if (status) status.textContent = "Silakan tuliskan persoalan terlebih dahulu.";
    return;
  }
  if (!window.MZEditorTools) return;

  status.textContent = "Menghubungi Moderator AI, AI A, dan AI B...";
  output.innerHTML = "";
  window.mzBahtsulSesiTerakhir = [];

  try {
    const res = await window.MZEditorTools.debatAI(masalah, "syafii", "muqarin");
    const turns = (res && (res.turns || res.data || res.hasil)) || [];
    if (!Array.isArray(turns) || !turns.length) {
      throw new Error("Respons debat kosong dari Worker.");
    }
    turns.forEach(function(t, i) {
      const peranKey = t.peran || pemetaanPeranAudioBahtsul(i + 1, t.speaker || t.nama || "");
      const item = {
        nama: t.speaker || t.nama || ("Pembicara " + (i + 1)),
        speaker: t.speaker || t.nama || ("Pembicara " + (i + 1)),
        isi: t.message || t.isi || "",
        message: t.message || t.isi || "",
        peran: peranKey
      };
      window.mzBahtsulSesiTerakhir.push(item);
      output.appendChild(buatKartuSesiBahtsul(item, peranKey, i));
    });
    status.textContent = "Debat selesai! Memulai pemutaran audio multi-suara...";
    putarSemuaAudioBahtsul();
  } catch (err) {
    status.textContent = "Endpoint debat cepat Worker belum aktif (" + (err.message || err) + "). Gunakan tombol 'Mulai Musyawarah (6 Agen)'.";
  }
}

function putarSemuaAudioBahtsul() {
  const turns = window.mzBahtsulSesiTerakhir || [];
  if (!turns.length) {
    const st = document.getElementById("statusAudioBahtsul");
    if (st) st.textContent = "Belum ada hasil musyawarah untuk diputar.";
    return;
  }
  window.MZEditorTools.putarDebatAudio(turns, "statusAudioBahtsul", {
    onTurnStart: function(idx) { sorotKartuBahtsul(idx); },
    onEnd: function() { sorotKartuBahtsul(-1); }
  });
}

function stopAudioBahtsul() {
  if (window.MZEditorTools) window.MZEditorTools.stopAudio("statusAudioBahtsul");
  sorotKartuBahtsul(-1);
}

function simpanHasilBahtsulKeDrive() {
  const masalah = (document.getElementById("masalah")?.value || "Musyawarah_Bahtsul").trim();
  const turns = window.mzBahtsulSesiTerakhir || [];
  const statusEl = document.getElementById("statusAudioBahtsul");
  if (!turns.length) {
    if (statusEl) statusEl.textContent = "Belum ada hasil musyawarah untuk disimpan.";
    return;
  }
  const transkripTxt =
    "PERSOALAN:\n" + masalah + "\n" +
    "WAKTU: " + new Date().toLocaleString("id-ID") + "\n" +
    "========================================\n\n" +
    turns.map(function(t, i) {
      return "[" + (i + 1) + "] " + (t.nama || t.speaker) + ":\n" + (t.isi || t.message) + "\n";
    }).join("\n----------------------------------------\n\n");

  const payloadJson = {
    sumber: "Bahtsul_Masail_AI",
    masalah: masalah,
    waktu: new Date().toISOString(),
    turns: turns
  };
  const judul = masalah.slice(0, 60);
  Promise.all([
    window.MZEditorTools.simpanKeDrive("Arsip_Musyawarah", judul, transkripTxt, statusEl),
    window.MZEditorTools.simpanJsonKeDrive("Arsip_Musyawarah", judul, payloadJson, statusEl)
  ]).then(function(res) {
    if (statusEl) statusEl.textContent = "Transkrip debat tersimpan di Google Drive (Maktabah_Zuhry_DB/Arsip_Musyawarah): " + (res[0]?.namaFile || judul);
  }).catch(function(err) {
    if (statusEl) statusEl.textContent = "Gagal simpan ke Google Drive: " + (err.message || err);
  });
}

window.startDiscussion = startDiscussion;
window.startDebatCepatModerator = startDebatCepatModerator;
window.putarSemuaAudioBahtsul = putarSemuaAudioBahtsul;
window.stopAudioBahtsul = stopAudioBahtsul;
window.simpanHasilBahtsulKeDrive = simpanHasilBahtsulKeDrive;


function bangunHtmlTranskripBahtsul() {
  const masalah = (document.getElementById("masalah")?.value || "Musyawarah Bahtsul Masail").trim();
  const turns = window.mzBahtsulSesiTerakhir || [];
  const head = '<div class="turn"><h3>PERSOALAN</h3><p>' + escapeHTML(masalah) + '</p></div>';
  const body = turns.map(function(t, i) {
    return '<div class="turn"><h3>[' + (i + 1) + '] ' + escapeHTML(t.nama || t.speaker || "Agen AI") + '</h3><div>' + renderMarkdown(t.isi || t.message || "") + '</div></div>';
  }).join("");
  return head + body;
}
function eksporPdfBahtsul() {
  if (!(window.mzBahtsulSesiTerakhir || []).length) { alert("Belum ada hasil musyawarah untuk diekspor."); return; }
  const masalah = (document.getElementById("masalah")?.value || "Hasil Bahtsul Masail").trim().slice(0, 80);
  window.MZEditorTools && window.MZEditorTools.eksporCetakPDF("Bahtsul Masail: " + masalah, bangunHtmlTranskripBahtsul(), { isHtml: true });
}
function eksporWordBahtsul() {
  if (!(window.mzBahtsulSesiTerakhir || []).length) { alert("Belum ada hasil musyawarah untuk diekspor."); return; }
  const masalah = (document.getElementById("masalah")?.value || "Hasil Bahtsul Masail").trim().slice(0, 80);
  window.MZEditorTools && window.MZEditorTools.eksporWordDoc("Bahtsul Masail: " + masalah, bangunHtmlTranskripBahtsul());
}
window.eksporPdfBahtsul = eksporPdfBahtsul;
window.eksporWordBahtsul = eksporWordBahtsul;
