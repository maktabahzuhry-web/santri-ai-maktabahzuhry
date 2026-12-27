/* =========================================================
   MODUL 03: BAHTSUL MASAIL AI (DEWAN ENAM AGEN)
========================================================= */
window.MZAI_MODULES = window.MZAI_MODULES || {};
window.MZAI_MODULES.bahtsul = function(content) {
  content.innerHTML = `
    <div class="bahtsul-header">
      <h2>BAHTSUL MASAIL AI</h2>
      <p>Majelis Munaqasyah Ilmiah Digital</p>
      <div class="line"></div>
      <p>Diskusi ilmiah bersama enam agen AI.</p>
    </div>
    <div class="question-box">
      <label for="masalah">
        MASALAH YANG AKAN DIBAHAS
      </label>
      <textarea id="masalah"
        placeholder="Tuliskan pertanyaan atau persoalan fikih yang akan dimusyawarahkan..."></textarea>
      <button class="start-button" onclick="startDiscussion()">
        ✦ MULAI MUSYAWARAH
      </button>
    </div>
    <h3 style="color:var(--gold);font-family:Cinzel,serif">
      DEWAN ENAM AGEN
    </h3>
    <div class="agent-grid">
      <div class="agent-card">
        <strong>01. MODERATOR</strong>
        <p>Mengatur tahapan diskusi dan menjaga fokus pembahasan.</p>
      </div>
      <div class="agent-card">
        <strong>02. AHLI FIKIH</strong>
        <p>Menganalisis persoalan berdasarkan kaidah dan pembahasan fikih.</p>
      </div>
      <div class="agent-card">
        <strong>03. PENELITI TURATS</strong>
        <p>Menelusuri ibarat dan referensi kitab klasik.</p>
      </div>
      <div class="agent-card">
        <strong>04. ANALIS DALIL</strong>
        <p>Mengkaji dalil Al-Qur'an dan hadis beserta relevansinya.</p>
      </div>
      <div class="agent-card">
        <strong>05. NAQID (KRITIKUS)</strong>
        <p>Menguji argumentasi, menemukan kelemahan, dan menyampaikan sanggahan.</p>
      </div>
      <div class="agent-card">
        <strong>06. TIM TARJIH</strong>
        <p>Menyusun perbandingan pendapat dan rekomendasi kesimpulan.</p>
      </div>
    </div>
    <div id="discussionStatus" class="discussion-status">
      Status: Menunggu persoalan untuk dibahas.
    </div>
    <div id="discussionResult"></div>
  `;
};

function startDiscussion() {
  const masalah = document.getElementById("masalah").value.trim();
  const status = document.getElementById("discussionStatus");
  const output = document.getElementById("discussionResult");
  const button = document.querySelector(".start-button");

  if (!masalah) {
    status.textContent = "Silakan tuliskan persoalan terlebih dahulu.";
    return;
  }

  let preferensiKeilmuan = {};
  try {
    const tersimpan = localStorage.getItem("mzai_preferensi_keilmuan_v1");
    if (tersimpan) {
      preferensiKeilmuan = JSON.parse(tersimpan);
    }
  } catch (error) {
    console.error("Gagal membaca preferensi:", error);
  }

  button.disabled = true;
  button.textContent = "SEDANG BERMUSYAWARAH...";
  output.innerHTML = "";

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
        const item = {
          nama: data.nama,
          isi: data.isi
        };
        hasilSesi.push(item);

        const card = document.createElement("div");
        card.className = "agent-card";
        card.style.marginTop = "14px";
        const title = document.createElement("strong");
        title.textContent = item.nama;
        const content = document.createElement("div");
        content.className = "markdown-output";
        content.innerHTML = renderMarkdown(item.isi);
        card.appendChild(title);
        card.appendChild(content);
        output.appendChild(card);

        if (nomorSesi === 6) {
          const conclusion = document.createElement("div");
          conclusion.className = "discussion-status";
          conclusion.style.marginTop = "20px";
          const heading = document.createElement("h3");
          heading.textContent = "HASIL AKHIR MUSYAWARAH";
          const text = document.createElement("div");
          text.className = "markdown-output";
          text.innerHTML = renderMarkdown(item.isi);
          conclusion.appendChild(heading);
          conclusion.appendChild(text);
          output.appendChild(conclusion);

          status.textContent = "Musyawarah selesai. Seluruh enam sesi telah dilaksanakan.";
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

window.startDiscussion = startDiscussion;
