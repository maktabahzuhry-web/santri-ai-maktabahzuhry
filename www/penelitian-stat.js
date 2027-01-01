/* =========================================================
   PENELITIAN v103: LAB STATISTIK OFFLINE & ANGKET R&D
   1. Lab Statistik (Deskriptif, Uji-t Paired/Independen, N-Gain,
      Korelasi Pearson + Regresi Linear, Cronbach's Alpha, Grafik Canvas)
   2. Pembuat Angket & Validasi Ahli R&D (Skala Likert 1-4 / 1-5,
      multi-responden offline, persentase kelayakan, ekspor CSV,
      kirim matriks skor langsung ke Cronbach's Alpha)
========================================================= */
(function initPenelitianV103() {
  const KUNCI_ANGKET = "mzai_penelitian_angket_v103";

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; }
  }
  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function toast(m) {
    if (typeof mzShowToast === "function") mzShowToast(m);
    else alert(m);
  }
  function fmt(n, d) {
    if (!Number.isFinite(n)) return "-";
    return n.toFixed(d == null ? 3 : d);
  }
  function parseNums(txt) {
    return String(txt || "")
      .replace(/;/g, ",")
      .split(/[\s,]+/)
      .map(function (s) { return s.trim().replace(",", "."); })
      .filter(Boolean)
      .map(Number)
      .filter(Number.isFinite);
  }
  function mean(arr) {
    if (!arr.length) return NaN;
    return arr.reduce(function (a, b) { return a + b; }, 0) / arr.length;
  }
  function variance(arr, sample) {
    if (arr.length < (sample ? 2 : 1)) return NaN;
    const m = mean(arr);
    const ss = arr.reduce(function (s, x) { return s + (x - m) * (x - m); }, 0);
    return ss / (sample ? arr.length - 1 : arr.length);
  }
  function std(arr, sample) {
    return Math.sqrt(variance(arr, sample !== false));
  }
  function median(arr) {
    if (!arr.length) return NaN;
    const s = arr.slice().sort(function (a, b) { return a - b; });
    const mid = Math.floor(s.length / 2);
    return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
  }
  function modes(arr) {
    if (!arr.length) return "-";
    const cnt = {};
    let best = 0;
    arr.forEach(function (x) {
      const k = String(x);
      cnt[k] = (cnt[k] || 0) + 1;
      if (cnt[k] > best) best = cnt[k];
    });
    if (best <= 1) return "Tidak ada";
    return Object.keys(cnt).filter(function (k) { return cnt[k] === best; }).slice(0, 4).join(", ");
  }

  // Regularized incomplete beta approximation for two-tailed Student-t p-value
  function lnGamma(z) {
    const p = [676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7];
    if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lnGamma(1 - z);
    z -= 1;
    let x = 0.99999999999980993;
    for (let i = 0; i < p.length; i++) x += p[i] / (z + i + 1);
    const t = z + p.length - 0.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  }
  function betaCF(x, a, b) {
    let c = 1, d = 1 - (a + b) * x / (a + 1);
    if (Math.abs(d) < 1e-30) d = 1e-30;
    d = 1 / d;
    let h = d;
    for (let m = 1; m <= 120; m++) {
      let m2 = 2 * m;
      let aa = m * (b - m) * x / ((a - 1 + m2) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30;
      c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30;
      d = 1 / d; h *= d * c;
      aa = -(a + m) * (a + b + m) * x / ((a + m2) * (a + 1 + m2));
      d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30;
      c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30;
      d = 1 / d;
      const del = d * c;
      h *= del;
      if (Math.abs(del - 1) < 1e-10) break;
    }
    return h;
  }
  function regBeta(x, a, b) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    const bt = Math.exp(lnGamma(a + b) - lnGamma(a) - lnGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    if (x < (a + 1) / (a + b + 2)) return bt * betaCF(x, a, b) / a;
    return 1 - bt * betaCF(1 - x, b, a) / b;
  }
  function tPValue2Tailed(tVal, df) {
    if (!Number.isFinite(tVal) || !Number.isFinite(df) || df <= 0) return NaN;
    const x = df / (df + tVal * tVal);
    return Math.max(0, Math.min(1, regBeta(x, df / 2, 0.5)));
  }

  function clearAllCmdActive(activeId) {
    [
      "mzPnCmdKoleksi","mzPnCmdPusat","mzPnCmdLab","mzPnCmdRef",
      "mzPnCmdPustaka","mzPnCmdDraf","mzPnCmdMatriks","mzPnCmdOnline",
      "mzPnCmdBackup","mzPnCmdMulti","mzPnCmdPeta","mzPnCmdPublik",
      "mzPnCmdStudio","mzPnCmdStatistik","mzPnCmdAngket"
    ].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.classList.toggle("is-active", id === activeId);
    });
  }

  window.mzPnBukaV103Panel = function (mode) {
    const grid = document.querySelector(".mz-exp-root .mz-exp-grid");
    const searchBar = document.getElementById("mzPnSearchBar");
    const wrap = document.getElementById("mzPnInlineToolWrap");
    const titleEl = document.getElementById("mzPnInlineToolTitle");
    const statusEl = document.getElementById("statusPenelitian");
    const bodyEl = document.getElementById("isiModulPenelitian");
    const bc = document.getElementById("mzPnBreadcrumb");
    if (!wrap || !bodyEl) return;

    if (grid) { grid.classList.add("mz-pn-grid-hidden"); grid.style.setProperty("display", "none", "important"); }
    if (searchBar) searchBar.style.display = "none";
    wrap.style.setProperty("display", "flex", "important");
    wrap.scrollTop = 0;

    if (mode === "statistik") {
      clearAllCmdActive("mzPnCmdStatistik");
      if (titleEl) titleEl.textContent = "LAB STATISTIK OFFLINE (JAMOVI LITE)";
      if (statusEl) statusEl.textContent = "DESKRIPTIF · UJI-T · N-GAIN R&D · KORELASI & REGRESI · CRONBACH ALPHA";
      if (bc) bc.innerHTML = '<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Lab Statistik</strong>';
      renderStatistikPanel(bodyEl);
    } else if (mode === "angket") {
      clearAllCmdActive("mzPnCmdAngket");
      if (titleEl) titleEl.textContent = "PEMBUAT ANGKET & VALIDASI AHLI R&D";
      if (statusEl) statusEl.textContent = "SKALA LIKERT 1-4 / 1-5 · REKAP KELAYAKAN OTOMATIS · EKSPOR CSV";
      if (bc) bc.innerHTML = '<span>🏠 Penelitian</span><span class="mz-win11-sep">›</span><strong>Angket &amp; Validasi R&amp;D</strong>';
      renderAngketPanel(bodyEl);
    }
  };

  /* -------------------- 1. LAB STATISTIK -------------------- */
  function renderStatistikPanel(bodyEl) {
    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card">
        <div class="mz-pn-pro-toolbar" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
          <select id="mzStatMode" onchange="mzPnStatSwitchMode()" style="max-width:260px;padding:6px 10px;border-radius:9px;">
            <option value="deskriptif">1. Statistik Deskriptif (1 Kelompok)</option>
            <option value="paired">2. Uji-t Berpasangan (Pre-test vs Post-test)</option>
            <option value="indep">3. Uji-t Independen (Kontrol vs Eksperimen)</option>
            <option value="ngain">4. N-Gain Score (Efektivitas R&amp;D)</option>
            <option value="korelasi">5. Korelasi Pearson &amp; Regresi Linear</option>
            <option value="alpha">6. Reliabilitas Cronbach's Alpha (Matriks CSV)</option>
            <option value="anova">7. One-Way ANOVA (2+ Kelompok, pisah baris kosong)</option>
            <option value="validitas">8. Validitas Butir (r-hitung vs r-tabel, Matriks CSV)</option>
            <option value="normalitas">9. Uji Normalitas (Skewness, Kurtosis &amp; Jarque-Bera)</option>
            <option value="mannwhitney">10. Uji Mann-Whitney U (Non-Parametrik 2 Kelompok)</option>
            <option value="chisquare">11. Uji Chi-Square (χ² Tabel Kontingensi)</option>
            <option value="wilcoxon">12. Uji Wilcoxon Signed-Rank (Berpasangan)</option>
            <option value="kruskal">13. Uji Kruskal-Wallis H (2+ Kelompok)</option>
            <option value="spearman">14. Korelasi Rank Spearman (ρ, Non-Parametrik)</option>
            <option value="regmulti">15. Regresi Linear Berganda (X1, X2... → Y)</option>
            <option value="levene">16. Uji Homogenitas Levene (2+ Kelompok)</option>
            <option value="asumsi">17. Uji Asumsi Klasik (VIF, Tolerance &amp; Durbin-Watson)</option>
          </select>
          <label class="mz-exp-cover-reset-btn" style="cursor:pointer;padding:6px 10px;font-size:11.5px;">
            📂 Impor CSV
            <input type="file" accept=".csv,.txt" style="display:none;" onchange="mzPnStatImportCsv(this)">
          </label>
          <button type="button" class="is-gold" onclick="mzPnStatHitung()">⚡ Hitung &amp; Grafik</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnStatSalinHasil()">📋 Salin Tabel</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnStatUnduhGrafik()">🖼 Unduh Grafik</button>
          <button type="button" class="mz-pn-act-btn is-primary" onclick="mzPnStatAutoUjiAI()" title="AI mendeteksi data, memilih uji paling tepat, menghitung &amp; menyusun Narasi Bab IV lengkap">✦ Uji Otomatis AI</button>
          <select id="mzStatScriptLang" onchange="if(this.value){mzPnStatBuatSkrip(this.value);this.value='';}" title="Hasilkan skrip 100% eksak untuk uji lanjutan di SPSS, R, atau Python/Colab" style="width:auto;padding:5px 8px;border-radius:8px;font-size:11.5px;"><option value="">⚙ Skrip Eksak…</option><option value="spss">SPSS Syntax (.sps)</option><option value="python">Python / Colab (.py)</option><option value="r">R Script (.R)</option></select>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;margin-bottom:10px;">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;">
            <strong id="mzStatLblA">Data A / Pre-test / Nilai (pisahkan spasi, koma, atau enter)</strong>
            <textarea id="mzStatA" rows="5" placeholder="Contoh: 60 65 70 68 72 64 58 75"></textarea>
          </label>
          <label id="mzStatWrapB" style="display:none;flex-direction:column;gap:4px;font-size:12px;">
            <strong id="mzStatLblB">Data B / Post-test / Kelompok 2</strong>
            <textarea id="mzStatB" rows="5" placeholder="Contoh: 82 86 90 85 88 80 78 92"></textarea>
          </label>
          <label id="mzStatWrapMax" style="display:none;flex-direction:column;gap:4px;font-size:12px;max-width:200px;">
            <strong>Skor Ideal / Maksimum</strong>
            <input id="mzStatMax" type="number" value="100" min="1" step="any">
          </label>
        </div>

        <div style="margin-bottom:8px;">
          <input id="mzStatTujuan" type="text" placeholder="Tujuan penelitian (opsional untuk Uji AI, mis. 'Apakah metode talaqqi meningkatkan hafalan?')" style="width:100%;padding:7px 10px;border-radius:8px;font-size:12px;">
        </div>
        <div id="mzStatOut" style="margin-top:8px;"></div>
        <div id="mzStatAiOut" style="margin-top:10px;display:none;"></div>
        <div style="margin-top:12px;overflow-x:auto;">
          <canvas id="mzStatCanvas" width="640" height="240" style="width:100%;max-width:680px;border-radius:12px;border:1px solid var(--mz-lux-edge,rgba(201,161,72,.28));background:#0c1c17;display:none;"></canvas>
        </div>
      </div>
    `;
    window.mzPnStatSwitchMode();
  }

  window.mzPnStatSwitchMode = function () {
    const mode = (document.getElementById("mzStatMode") || {}).value || "deskriptif";
    const lblA = document.getElementById("mzStatLblA");
    const lblB = document.getElementById("mzStatLblB");
    const wrapB = document.getElementById("mzStatWrapB");
    const wrapMax = document.getElementById("mzStatWrapMax");
    if (mode === "deskriptif") {
      if (lblA) lblA.textContent = "Data Nilai (pisahkan spasi, koma, atau enter)";
      if (wrapB) wrapB.style.display = "none";
      if (wrapMax) wrapMax.style.display = "none";
    } else if (mode === "paired") {
      if (lblA) lblA.textContent = "Data Pre-test (X1)";
      if (lblB) lblB.textContent = "Data Post-test (X2)";
      if (wrapB) wrapB.style.display = "flex";
      if (wrapMax) wrapMax.style.display = "none";
    } else if (mode === "indep") {
      if (lblA) lblA.textContent = "Kelompok 1 (Kontrol)";
      if (lblB) lblB.textContent = "Kelompok 2 (Eksperimen)";
      if (wrapB) wrapB.style.display = "flex";
      if (wrapMax) wrapMax.style.display = "none";
    } else if (mode === "ngain") {
      if (lblA) lblA.textContent = "Data Pre-test";
      if (lblB) lblB.textContent = "Data Post-test";
      if (wrapB) wrapB.style.display = "flex";
      if (wrapMax) wrapMax.style.display = "flex";
    } else if (mode === "korelasi") {
      if (lblA) lblA.textContent = "Variabel Bebas (X)";
      if (lblB) lblB.textContent = "Variabel Terikat (Y)";
      if (wrapB) wrapB.style.display = "flex";
      if (wrapMax) wrapMax.style.display = "none";
    } else if (mode === "alpha") {
      if (lblA) lblA.textContent = "Matriks Skor Responden × Butir (1 baris = 1 responden, pisah koma/tab/spasi)";
      if (wrapB) wrapB.style.display = "none";
      if (wrapMax) wrapMax.style.display = "none";
    }
  };

  window.mzPnStatImportCsv = async function (inputEl) {
    const file = inputEl && inputEl.files && inputEl.files[0];
    if (!file) return;
    const text = await file.text();
    const lines = text.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    const mode = (document.getElementById("mzStatMode") || {}).value || "deskriptif";
    const elA = document.getElementById("mzStatA");
    const elB = document.getElementById("mzStatB");
    if (mode === "alpha") {
      if (elA) elA.value = lines.join("\n");
      toast("CSV matriks dimuat (" + lines.length + " baris).");
    } else {
      const colA = [], colB = [];
      lines.forEach(function (line) {
        const parts = line.split(/[,;\t]+/).map(function (s) { return s.trim(); });
        const n1 = Number((parts[0] || "").replace(",", "."));
        if (Number.isFinite(n1)) colA.push(n1);
        if (parts.length > 1) {
          const n2 = Number((parts[1] || "").replace(",", "."));
          if (Number.isFinite(n2)) colB.push(n2);
        }
      });
      if (elA) elA.value = colA.join(" ");
      if (elB && colB.length) elB.value = colB.join(" ");
      toast("CSV dimuat: Kolom A=" + colA.length + (colB.length ? ", Kolom B=" + colB.length : "") + " data.");
    }
    inputEl.value = "";
  };

  function drawBarChart(labels, values, title) {
    const c = document.getElementById("mzStatCanvas");
    if (!c) return;
    c.style.display = "block";
    const ctx = c.getContext("2d");
    const W = c.width, H = c.height;
    ctx.fillStyle = "#0c1c17";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#e8c97a";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText(title, 20, 26);

    const maxV = Math.max.apply(null, values.map(function (v) { return Math.abs(v); }).concat([1]));
    const padL = 48, padR = 24, padT = 46, padB = 38;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    ctx.strokeStyle = "rgba(232,201,122,0.35)";
    ctx.beginPath();
    ctx.moveTo(padL, padT + plotH);
    ctx.lineTo(W - padR, padT + plotH);
    ctx.stroke();

    const step = plotW / Math.max(1, values.length);
    const barW = Math.min(64, step * 0.62);
    values.forEach(function (v, i) {
      const h = (Math.max(0, v) / maxV) * plotH;
      const x = padL + i * step + (step - barW) / 2;
      const y = padT + plotH - h;
      const grad = ctx.createLinearGradient(0, y, 0, padT + plotH);
      grad.addColorStop(0, "#e8c97a");
      grad.addColorStop(1, "#2a7f62");
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, barW, h);
      ctx.fillStyle = "#f4f1e6";
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(fmt(v, 2), x + barW / 2, Math.max(padT - 4, y - 5));
      ctx.fillStyle = "rgba(244,241,230,0.8)";
      ctx.font = "11px sans-serif";
      ctx.fillText(labels[i], x + barW / 2, H - 14);
    });
    ctx.textAlign = "left";
  }

  function renderResultTable(title, rows, interp) {
    const tr = rows.map(function (r) {
      return `<tr><td style="padding:7px 10px;border-bottom:1px solid rgba(255,255,255,.12);"><b>${esc(r[0])}</b></td><td style="padding:7px 10px;border-bottom:1px solid rgba(255,255,255,.12);">${esc(r[1])}</td></tr>`;
    }).join("");
    window.__mzStatPlainText = title + "\n" + rows.map(function (r) { return r[0] + ": " + r[1]; }).join("\n") + (interp ? "\nInterpretasi: " + interp : "");
    return `
      <div style="border-radius:12px;border:1px solid var(--mz-lux-edge,rgba(201,161,72,.3));padding:12px;background:var(--mz-lux-card,rgba(0,0,0,.2));">
        <div style="font-weight:800;color:var(--mz-lux-accent,#e0b85a);margin-bottom:8px;">${esc(title)}</div>
        <table style="width:100%;border-collapse:collapse;font-size:12.5px;">${tr}</table>
        ${interp ? `<div style="margin-top:8px;font-size:12px;line-height:1.45;opacity:.9;"><b>Interpretasi:</b> ${esc(interp)}</div>` : ""}
      </div>
    `;
  }

  window.mzPnStatHitung = function () {
    const mode = (document.getElementById("mzStatMode") || {}).value || "deskriptif";
    const out = document.getElementById("mzStatOut");
    const rawA = (document.getElementById("mzStatA") || {}).value || "";
    const rawB = (document.getElementById("mzStatB") || {}).value || "";
    if (!out) return;

    if (mode === "deskriptif") {
      const a = parseNums(rawA);
      if (a.length < 2) { out.innerHTML = "Masukkan minimal 2 angka valid."; return; }
      const m = mean(a), sd = std(a, true), v = variance(a, true);
      const minV = Math.min.apply(null, a), maxV = Math.max.apply(null, a);
      out.innerHTML = renderResultTable("Hasil Statistik Deskriptif", [
        ["Jumlah Data (N)", a.length],
        ["Mean (Rata-rata)", fmt(m, 3)],
        ["Median", fmt(median(a), 3)],
        ["Modus", modes(a)],
        ["Minimum / Maksimum", fmt(minV, 2) + " / " + fmt(maxV, 2)],
        ["Rentang (Range)", fmt(maxV - minV, 2)],
        ["Variansi Sampel (s²)", fmt(v, 3)],
        ["Standar Deviasi (SD)", fmt(sd, 3)],
        ["Standard Error (SE)", fmt(sd / Math.sqrt(a.length), 3)]
      ], "Rata-rata data sebesar " + fmt(m, 2) + " dengan sebaran SD = " + fmt(sd, 2) + ".");
      drawBarChart(["Min", "Median", "Mean", "Max", "SD"], [minV, median(a), m, maxV, sd], "Ringkasan Statistik Deskriptif");
    } else if (mode === "paired") {
      const a = parseNums(rawA), b = parseNums(rawB);
      if (a.length < 2 || a.length !== b.length) {
        out.innerHTML = "Data Pre-test dan Post-test harus berpasangan (jumlah sama, minimal 2 data).";
        return;
      }
      const d = b.map(function (v, i) { return v - a[i]; });
      const md = mean(d), sd = std(d, true), se = sd / Math.sqrt(d.length);
      const tVal = se === 0 ? 0 : md / se;
      const df = d.length - 1;
      const pVal = tPValue2Tailed(tVal, df);
      const cohenD = sd === 0 ? 0 : md / sd;
      const sig = pVal < 0.05 ? "Signifikan (p < 0,05): terdapat perbedaan bermakna antara Pre-test dan Post-test." : "Tidak signifikan (p ≥ 0,05).";
      out.innerHTML = renderResultTable("Hasil Uji-t Berpasangan (Paired Sample t-test)", [
        ["N Pasangan", d.length],
        ["Mean Pre-test", fmt(mean(a), 3)],
        ["Mean Post-test", fmt(mean(b), 3)],
        ["Selisih Rata-rata (Post - Pre)", fmt(md, 3)],
        ["SD Selisih", fmt(sd, 3)],
        ["Nilai t (df=" + df + ")", fmt(tVal, 3)],
        ["p-value (2-tailed)", fmt(pVal, 4)],
        ["Ukuran Efek (Cohen's d)", fmt(cohenD, 3)]
      ], sig);
      drawBarChart(["Pre-test", "Post-test", "Selisih"], [mean(a), mean(b), Math.max(0, md)], "Perbandingan Mean Pre-test vs Post-test");
    } else if (mode === "indep") {
      const a = parseNums(rawA), b = parseNums(rawB);
      if (a.length < 2 || b.length < 2) { out.innerHTML = "Masing-masing kelompok minimal 2 data."; return; }
      const m1 = mean(a), m2 = mean(b), v1 = variance(a, true), v2 = variance(b, true);
      const n1 = a.length, n2 = b.length;
      const se = Math.sqrt(v1 / n1 + v2 / n2);
      const tVal = se === 0 ? 0 : (m2 - m1) / se;
      const num = Math.pow(v1 / n1 + v2 / n2, 2);
      const den = Math.pow(v1 / n1, 2) / (n1 - 1) + Math.pow(v2 / n2, 2) / (n2 - 1);
      const df = den === 0 ? (n1 + n2 - 2) : num / den;
      const pVal = tPValue2Tailed(tVal, df);
      const sp = Math.sqrt(((n1 - 1) * v1 + (n2 - 1) * v2) / (n1 + n2 - 2));
      const d = sp === 0 ? 0 : (m2 - m1) / sp;
      const sig = pVal < 0.05 ? "Signifikan (p < 0,05): rata-rata kedua kelompok berbeda bermakna." : "Tidak signifikan (p ≥ 0,05).";
      out.innerHTML = renderResultTable("Hasil Uji-t Independen (Welch's t-test)", [
        ["N Kelompok 1 / 2", n1 + " / " + n2],
        ["Mean Kelompok 1 (SD)", fmt(m1, 3) + " (" + fmt(Math.sqrt(v1), 2) + ")"],
        ["Mean Kelompok 2 (SD)", fmt(m2, 3) + " (" + fmt(Math.sqrt(v2), 2) + ")"],
        ["Selisih Mean (K2 - K1)", fmt(m2 - m1, 3)],
        ["Nilai t (df=" + fmt(df, 1) + ")", fmt(tVal, 3)],
        ["p-value (2-tailed)", fmt(pVal, 4)],
        ["Cohen's d", fmt(d, 3)]
      ], sig);
      drawBarChart(["Kelompok 1", "Kelompok 2"], [m1, m2], "Perbandingan Mean Dua Kelompok");
    } else if (mode === "ngain") {
      const pre = parseNums(rawA), post = parseNums(rawB);
      const maxS = Number((document.getElementById("mzStatMax") || {}).value || 100);
      if (pre.length < 1 || pre.length !== post.length || !Number.isFinite(maxS)) {
        out.innerHTML = "Pre-test dan Post-test harus memiliki jumlah data sama dan Skor Ideal valid.";
        return;
      }
      const gains = pre.map(function (p, i) {
        const den = maxS - p;
        return den <= 0 ? 0 : (post[i] - p) / den;
      });
      const mg = mean(gains);
      const pct = mg * 100;
      const kat = mg >= 0.7 ? "Tinggi" : (mg >= 0.3 ? "Sedang" : "Rendah");
      const efekt = pct > 76 ? "Efektif" : (pct >= 56 ? "Cukup Efektif" : (pct >= 40 ? "Kurang Efektif" : "Tidak Efektif"));
      out.innerHTML = renderResultTable("Hasil N-Gain Score (Standar R&D)", [
        ["Jumlah Sampel (N)", gains.length],
        ["Skor Ideal Maksimum", maxS],
        ["Mean Pre-test / Post-test", fmt(mean(pre), 2) + " / " + fmt(mean(post), 2)],
        ["Rata-rata N-Gain (g)", fmt(mg, 3)],
        ["Kategori Peningkatan", kat],
        ["Persentase N-Gain (%)", fmt(pct, 1) + "%"],
        ["Tafsiran Efektivitas", efekt]
      ], "Peningkatan belajar masuk kategori " + kat + " (" + efekt + ").");
      drawBarChart(["Pre-test", "Post-test", "N-Gain %"], [mean(pre), mean(post), Math.max(0, pct)], "Grafik Pre-test, Post-test & N-Gain (%)");
    } else if (mode === "korelasi") {
      const x = parseNums(rawA), y = parseNums(rawB);
      if (x.length < 3 || x.length !== y.length) { out.innerHTML = "Masukkan minimal 3 pasangan data X dan Y dengan jumlah sama."; return; }
      const n = x.length, mx = mean(x), my = mean(y);
      let sxy = 0, sxx = 0, syy = 0;
      for (let i = 0; i < n; i++) {
        const dx = x[i] - mx, dy = y[i] - my;
        sxy += dx * dy; sxx += dx * dx; syy += dy * dy;
      }
      const r = (sxx === 0 || syy === 0) ? 0 : sxy / Math.sqrt(sxx * syy);
      const r2 = r * r;
      const b = sxx === 0 ? 0 : sxy / sxx;
      const a = my - b * mx;
      const df = n - 2;
      const tVal = Math.abs(r) >= 1 ? 999 : r * Math.sqrt(df / (1 - r2));
      const pVal = tPValue2Tailed(tVal, df);
      const ar = Math.abs(r);
      const kuat = ar >= 0.8 ? "Sangat Kuat" : (ar >= 0.6 ? "Kuat" : (ar >= 0.4 ? "Sedang" : (ar >= 0.2 ? "Rendah" : "Sangat Rendah")));
      out.innerHTML = renderResultTable("Korelasi Pearson & Regresi Linear Sederhana", [
        ["N Pasangan", n],
        ["Koefisien Korelasi (r)", fmt(r, 3) + " (" + kuat + ")"],
        ["Koefisien Determinasi (R²)", fmt(r2, 3) + " (" + fmt(r2 * 100, 1) + "%)"],
        ["Nilai t (df=" + df + ")", fmt(tVal, 3)],
        ["p-value (2-tailed)", fmt(pVal, 4)],
        ["Persamaan Regresi", "Y = " + fmt(a, 3) + " + " + fmt(b, 3) + "X"]
      ], pVal < 0.05 ? "Terdapat hubungan signifikan (" + kuat + ") antara X dan Y." : "Hubungan belum signifikan secara statistik (p ≥ 0,05).");
      drawBarChart(["|r|", "R²", "Mean X", "Mean Y"], [Math.abs(r), r2, mx, my], "Ringkasan Korelasi & Mean");
    } else if (mode === "alpha") {
      const lines = rawA.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
      const mat = lines.map(function (l) { return parseNums(l); }).filter(function (r) { return r.length >= 2; });
      if (mat.length < 2) { out.innerHTML = "Masukkan minimal 2 responden dan 2 butir per baris (contoh: 4 5 4 3)."; return; }
      const k = mat[0].length;
      const clean = mat.filter(function (r) { return r.length === k; });
      if (clean.length < 2) { out.innerHTML = "Setiap baris responden harus memiliki jumlah butir yang sama (" + k + " butir)."; return; }
      let sumItemVar = 0;
      const itemMeans = [], itemLabels = [];
      for (let j = 0; j < k; j++) {
        const col = clean.map(function (r) { return r[j]; });
        sumItemVar += variance(col, true);
        itemMeans.push(mean(col));
        itemLabels.push("B" + (j + 1));
      }
      const totals = clean.map(function (r) { return r.reduce(function (a, b) { return a + b; }, 0); });
      const totalVar = variance(totals, true);
      const alpha = totalVar === 0 ? 0 : (k / (k - 1)) * (1 - sumItemVar / totalVar);
      const kat = alpha >= 0.9 ? "Sangat Tinggi (Sangat Reliabel)" : (alpha >= 0.7 ? "Tinggi (Reliabel)" : (alpha >= 0.6 ? "Cukup Reliabel" : "Rendah (Perlu Revisi Butir)"));
      out.innerHTML = renderResultTable("Uji Reliabilitas Cronbach's Alpha", [
        ["Jumlah Responden (N)", clean.length],
        ["Jumlah Butir (k)", k],
        ["Jumlah Variansi Butir", fmt(sumItemVar, 3)],
        ["Variansi Skor Total", fmt(totalVar, 3)],
        ["Cronbach's Alpha (α)", fmt(alpha, 3)],
        ["Kategori Reliabilitas", kat]
      ], "Nilai α = " + fmt(alpha, 3) + " — instrumen " + (alpha >= 0.6 ? "layak diandalkan." : "perlu diperbaiki/direvisi."));
      drawBarChart(itemLabels.slice(0, 12), itemMeans.slice(0, 12), "Rata-rata Skor per Butir (Maks 12 Butir)");
    }
  };

  window.mzPnStatSalinHasil = function () {
    const txt = window.__mzStatPlainText || "";
    if (!txt) { toast("Hitung statistik terlebih dahulu."); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { toast("Tabel hasil disalin!"); });
    } else {
      prompt("Salin tabel hasil:", txt);
    }
  };

  window.mzPnStatUnduhGrafik = function () {
    const c = document.getElementById("mzStatCanvas");
    if (!c || c.style.display === "none") { toast("Buat grafik terlebih dahulu."); return; }
    const a = document.createElement("a");
    a.download = "grafik-statistik-santri-ai.png";
    a.href = c.toDataURL("image/png");
    a.click();
  };

  /* -------------------- 2. ANGKET & VALIDASI AHLI R&D -------------------- */
  function getAngketList() {
    const arr = loadJson(KUNCI_ANGKET, null);
    if (Array.isArray(arr)) return arr;
    const def = [{
      id: "ang_default_1",
      judul: "Validasi Ahli Media (Contoh R&D)",
      skala: 4,
      butir: [
        "Tampilan antarmuka rapi, jelas, dan mudah dibaca.",
        "Navigasi antar fitur intuitif dan responsif.",
        "Desain visual mendukung fokus dan kenyamanan belajar."
      ],
      respons: []
    }];
    saveJson(KUNCI_ANGKET, def);
    return def;
  }

  let angketAktifIdx = 0;
  let angketPrevMode = "card";   // "card" | "scroll"
  let angketPrevWidth = "phone"; // "phone" | "full"
  let angketPrevDark = false;
  let angketPrevStep = 0;

  function getAngketWorkerBase() {
    try {
      const cfg = window.MZ_APP_CONFIG || {};
      const u = String(cfg.workerUrl || localStorage.getItem("mz_worker_url") || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").trim();
      return u.replace(/\/+$/, "");
    } catch (_) {
      return "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev";
    }
  }

  function normAngketButir(b, idx) {
    if (typeof b === "string") {
      return { teks: b, tipe: "likert", wajib: true, opsi: ["Sangat Baik", "Baik", "Cukup", "Kurang"] };
    }
    return {
      teks: (b && b.teks) ? String(b.teks) : ("Pernyataan " + (idx + 1)),
      tipe: (b && b.tipe) ? String(b.tipe) : "likert",
      wajib: b ? b.wajib !== false : true,
      opsi: (b && Array.isArray(b.opsi) && b.opsi.length) ? b.opsi.map(String) : ["Pilihan 1", "Pilihan 2", "Pilihan 3"]
    };
  }

  function ensureAngketObj(cur) {
    if (!cur) return null;
    if (!cur.id) cur.id = "ang_" + Date.now();
    if (!cur.deskripsi) cur.deskripsi = "";
    if (!cur.tema) cur.tema = "jawa";
    if (!cur.skala) cur.skala = 4;
    if (!Array.isArray(cur.respons)) cur.respons = [];
    if (!Array.isArray(cur.butir)) cur.butir = [];
    return cur;
  }

  function angketButirTeks(b) {
    return typeof b === "string" ? b : ((b && b.teks) || "");
  }

  function buildAngketPreviewHtml(cur) {
    if (!cur) return '<div style="padding:20px;text-align:center;opacity:.7;">Pilih atau buat instrumen angket.</div>';
    const tema = cur.tema || "jawa";
    const palettes = {
      jawa:   { bg: "#f4ece0", card: "#fffdf8", ink: "#2b1b12", muted: "#6c5240", acc: "#7c3e17", accFg: "#fff8ee", bd: "rgba(124,62,23,.22)", soft: "rgba(124,62,23,.09)" },
      arab:   { bg: "#eef5f0", card: "#fbfffc", ink: "#10291c", muted: "#3c614d", acc: "#0e6b43", accFg: "#f7fff9", bd: "rgba(14,107,67,.22)", soft: "rgba(14,107,67,.09)" },
      jarvis: { bg: "#edf4fb", card: "#ffffff", ink: "#0d2138", muted: "#425f7c", acc: "#0b66c3", accFg: "#f5fbff", bd: "rgba(11,102,195,.22)", soft: "rgba(11,102,195,.09)" },
      kutub:  { bg: "#f0f4f8", card: "#fcfeff", ink: "#142230", muted: "#4d6173", acc: "#2b4c6f", accFg: "#f7fbff", bd: "rgba(43,76,111,.22)", soft: "rgba(43,76,111,.09)" }
    };
    const darkPalettes = {
      jawa:   { bg: "#140f0c", card: "#1f1814", ink: "#f5ece1", muted: "#c7b29e", acc: "#d99a52", accFg: "#1a1008", bd: "rgba(217,154,82,.26)", soft: "rgba(217,154,82,.14)" },
      arab:   { bg: "#0b1510", card: "#14241c", ink: "#ecf7f0", muted: "#9ec1ad", acc: "#34c381", accFg: "#081c12", bd: "rgba(52,195,129,.26)", soft: "rgba(52,195,129,.14)" },
      jarvis: { bg: "#08121d", card: "#112236", ink: "#eaf4ff", muted: "#96b4d2", acc: "#38a3ff", accFg: "#061726", bd: "rgba(56,163,255,.26)", soft: "rgba(56,163,255,.14)" },
      kutub:  { bg: "#0d141b", card: "#182430", ink: "#eef4f9", muted: "#a4b7c7", acc: "#82b1d9", accFg: "#0d1a26", bd: "rgba(130,177,217,.26)", soft: "rgba(130,177,217,.14)" }
    };
    const p = (angketPrevDark ? darkPalettes : palettes)[tema] || palettes.jawa;
    const items = cur.butir.map(normAngketButir);
    const skala = Number(cur.skala) || 4;
    const scLbls = {
      4: ["STS", "TS", "S", "SS"],
      5: ["STS", "TS", "N", "S", "SS"],
      7: ["1", "2", "3", "4", "5", "6", "7"]
    }[skala] || Array.from({ length: skala }, (_, i) => String(i + 1));

    const renderQ = function (q, i) {
      let ctrl = "";
      if (q.tipe === "likert") {
        ctrl = `<div style="display:grid;grid-template-columns:repeat(${Math.min(skala,7)},1fr);gap:5px;">` +
          Array.from({ length: skala }, (_, k) =>
            `<div style="border:1.5px solid ${k === skala - 1 ? p.acc : p.bd};background:${k === skala - 1 ? p.acc : p.bg};color:${k === skala - 1 ? p.accFg : p.ink};border-radius:9px;padding:7px 2px;text-align:center;font-size:11px;font-weight:700;">${k + 1}<div style="font-size:9px;font-weight:500;opacity:.85;">${esc(scLbls[k] || "")}</div></div>`
          ).join("") + `</div>`;
      } else if (q.tipe === "radio" || q.tipe === "checkbox") {
        const ico = q.tipe === "radio" ? "○" : "☐";
        ctrl = `<div style="display:flex;flex-direction:column;gap:5px;">` +
          (q.opsi || []).map((o, oi) =>
            `<div style="border:1.2px solid ${oi === 0 ? p.acc : p.bd};background:${oi === 0 ? p.soft : p.bg};border-radius:9px;padding:7px 10px;font-size:11.5px;display:flex;align-items:center;gap:7px;"><span>${oi === 0 ? (q.tipe === "radio" ? "◉" : "☑") : ico}</span><span>${esc(o)}</span></div>`
          ).join("") + `</div>`;
      } else if (q.tipe === "textarea") {
        ctrl = `<div style="border:1.2px solid ${p.bd};background:${p.bg};border-radius:9px;padding:8px 10px;font-size:11px;color:${p.muted};min-height:48px;">Tulis jawaban panjang...</div>`;
      } else {
        ctrl = `<div style="border:1.2px solid ${p.bd};background:${p.bg};border-radius:9px;padding:8px 10px;font-size:11px;color:${p.muted};">Tulis jawaban singkat...</div>`;
      }
      return `<div style="background:${p.card};border:1.3px solid ${p.bd};border-radius:13px;padding:12px;margin-bottom:9px;box-shadow:0 6px 18px rgba(0,0,0,.07);">
        <div style="font-size:9.5px;font-weight:800;color:${p.acc};text-transform:uppercase;letter-spacing:.5px;margin-bottom:3px;">Pertanyaan ${i + 1}</div>
        <div style="font-size:12.5px;font-weight:700;line-height:1.45;margin-bottom:8px;">${esc(q.teks)}${q.wajib ? '<span style="color:#d13b3b;"> *</span>' : ''}</div>
        ${ctrl}
      </div>`;
    };

    let bodyHtml = "";
    const pct = items.length ? Math.round((Math.min(angketPrevStep, items.length) / Math.max(1, items.length)) * 100) : 100;
    if (angketPrevMode === "card" && items.length) {
      if (angketPrevStep > items.length) angketPrevStep = 0;
      if (angketPrevStep === 0) {
        bodyHtml = `<div style="background:${p.card};border:1.3px solid ${p.bd};border-top:4px solid ${p.acc};border-radius:14px;padding:16px;box-shadow:0 10px 24px rgba(0,0,0,.09);">
          <div style="font-size:16px;font-weight:800;line-height:1.3;margin-bottom:6px;">${esc(cur.judul || "Judul Angket")}</div>
          <div style="font-size:11.5px;color:${p.muted};line-height:1.5;margin-bottom:12px;white-space:pre-line;">${esc(cur.deskripsi || "Pengantar singkat untuk responden penelitian Anda.")}</div>
          <div style="font-size:10.5px;font-weight:700;margin-bottom:4px;">Nama / Inisial Responden</div>
          <div style="border:1.2px solid ${p.bd};background:${p.bg};border-radius:9px;padding:8px 10px;font-size:11px;color:${p.muted};margin-bottom:12px;">mis. Ahmad / Siswa 01</div>
          <div style="text-align:right;"><button type="button" onclick="mzPnAngketPrevStep(1)" style="border:none;border-radius:10px;padding:8px 14px;background:${p.acc};color:${p.accFg};font-size:11.5px;font-weight:700;cursor:pointer;">Mulai Mengisi →</button></div>
        </div>`;
      } else {
        const qi = angketPrevStep - 1;
        bodyHtml = renderQ(items[qi], qi) +
          `<div style="display:flex;justify-content:space-between;gap:8px;margin-top:8px;">
            <button type="button" onclick="mzPnAngketPrevStep(${angketPrevStep - 1})" style="border:1.2px solid ${p.bd};background:${p.card};color:${p.ink};border-radius:9px;padding:6px 11px;font-size:11px;font-weight:700;cursor:pointer;">← Kembali</button>
            <button type="button" onclick="mzPnAngketPrevStep(${angketPrevStep < items.length ? angketPrevStep + 1 : 0})" style="border:none;background:${p.acc};color:${p.accFg};border-radius:9px;padding:6px 12px;font-size:11px;font-weight:700;cursor:pointer;">${angketPrevStep < items.length ? "Lanjut →" : "Kirim ✓"}</button>
          </div>`;
      }
    } else {
      bodyHtml = `<div style="background:${p.card};border:1.3px solid ${p.bd};border-top:4px solid ${p.acc};border-radius:14px;padding:14px;margin-bottom:10px;">
        <div style="font-size:15px;font-weight:800;margin-bottom:4px;">${esc(cur.judul || "Judul Angket")}</div>
        <div style="font-size:11px;color:${p.muted};line-height:1.45;white-space:pre-line;">${esc(cur.deskripsi || "Pengantar singkat untuk responden penelitian Anda.")}</div>
      </div>` + (items.length ? items.map(renderQ).join("") : `<div style="font-size:11.5px;color:${p.muted};text-align:center;padding:18px;">Belum ada butir pertanyaan.</div>`) +
      `<div style="text-align:right;margin-top:8px;"><span style="display:inline-block;border-radius:10px;padding:7px 14px;background:${p.acc};color:${p.accFg};font-size:11.5px;font-weight:700;">Kirim Jawaban ✓</span></div>`;
    }

    return `<div style="background:${p.bg};color:${p.ink};border-radius:16px;padding:14px;min-height:360px;border:1.5px solid ${p.bd};transition:all .2s;${angketPrevWidth === "phone" ? "max-width:360px;margin:0 auto;" : "width:100%;"}">
      <div style="display:flex;align-items:center;justify-content:space-between;font-size:10px;font-weight:700;color:${p.muted};margin-bottom:8px;">
        <span>● Santri AI · Angket Online</span>
        <span>${items.length} butir · ${tema}</span>
      </div>
      <div style="height:5px;background:${p.soft};border-radius:99px;overflow:hidden;margin-bottom:12px;">
        <div style="height:100%;width:${Math.max(10, angketPrevMode === "card" ? pct : 65)}%;background:${p.acc};border-radius:99px;transition:width .25s;"></div>
      </div>
      ${bodyHtml}
      <div style="text-align:center;font-size:9.5px;color:${p.muted};margin-top:12px;opacity:.8;">Pratinjau Live · Tampilan asli untuk responden</div>
    </div>`;
  }

  function refreshAngketPreview() {
    const pv = document.getElementById("mzAngPreviewBody");
    if (!pv) return;
    const cur = ensureAngketObj(getAngketList()[angketAktifIdx]);
    pv.innerHTML = buildAngketPreviewHtml(cur);
  }

  function renderAngketPanel(bodyEl) {
    const list = getAngketList();
    if (angketAktifIdx >= list.length) angketAktifIdx = 0;
    const cur = ensureAngketObj(list[angketAktifIdx]);
    const opts = list.map(function (a, i) {
      return `<option value="${i}"${i === angketAktifIdx ? " selected" : ""}>${esc(a.judul)} (${(a.respons || []).length} resp)</option>`;
    }).join("");

    const butirRows = cur ? cur.butir.map(function (raw, bi) {
      const q = normAngketButir(raw, bi);
      const vals = (cur.respons || []).map(function (r) { return r.skor ? Number(r.skor[bi]) : NaN; }).filter(Number.isFinite).filter(function (n) { return n > 0; });
      const avg = vals.length ? mean(vals) : 0;
      const pct = vals.length ? (avg / cur.skala) * 100 : 0;
      const showOpsi = q.tipe === "radio" || q.tipe === "checkbox";
      return `
        <div class="mz-ang-item-card">
          <div class="mz-ang-item-head">
            <span class="mz-ang-item-num">${bi + 1}</span>
            <input type="text" class="mz-ang-item-txt" value="${esc(q.teks)}" placeholder="Tulis pertanyaan / pernyataan..." oninput="mzPnAngketEditButir(${bi},'teks',this.value)">
            <button type="button" class="mz-ang-mini-btn" title="Naik" onclick="mzPnAngketMoveButir(${bi},-1)">↑</button>
            <button type="button" class="mz-ang-mini-btn" title="Turun" onclick="mzPnAngketMoveButir(${bi},1)">↓</button>
            <button type="button" class="mz-ang-mini-btn is-del" title="Hapus" onclick="mzPnAngketHapusButir(${bi})">✕</button>
          </div>
          <div class="mz-ang-item-meta">
            <select onchange="mzPnAngketEditButir(${bi},'tipe',this.value)" title="Tipe soal">
              <option value="likert"${q.tipe === "likert" ? " selected" : ""}>Likert (1–${cur.skala})</option>
              <option value="radio"${q.tipe === "radio" ? " selected" : ""}>Pilihan Ganda</option>
              <option value="checkbox"${q.tipe === "checkbox" ? " selected" : ""}>Checkbox</option>
              <option value="text"${q.tipe === "text" ? " selected" : ""}>Isian Singkat</option>
              <option value="textarea"${q.tipe === "textarea" ? " selected" : ""}>Isian Panjang</option>
            </select>
            <label class="mz-ang-wajib"><input type="checkbox"${q.wajib ? " checked" : ""} onchange="mzPnAngketEditButir(${bi},'wajib',this.checked)"> Wajib</label>
            <span class="mz-ang-stat">${q.tipe === "likert" && vals.length ? ("Rata: <b>" + fmt(avg, 2) + "</b> (" + fmt(pct, 1) + "%)") : ""}</span>
          </div>
          ${showOpsi ? `<div class="mz-ang-opsi-wrap"><label>Opsi pilihan (pisahkan dengan tanda koma):</label><input type="text" value="${esc((q.opsi || []).join(", "))}" placeholder="Pilihan 1, Pilihan 2, Pilihan 3" oninput="mzPnAngketEditButir(${bi},'opsi',this.value)"></div>` : ""}
        </div>
      `;
    }).join("") : "";

    let rekapHtml = "";
    if (cur && cur.respons.length && cur.butir.length) {
      const likertIdxs = cur.butir.map((b, i) => normAngketButir(b, i).tipe === "likert" ? i : -1).filter((i) => i >= 0);
      if (likertIdxs.length) {
        let sum = 0, cnt = 0;
        cur.respons.forEach(function (r) {
          likertIdxs.forEach(function (i) {
            const v = Number((r.skor || [])[i] || 0);
            if (v > 0) { sum += v; cnt++; }
          });
        });
        const maxTotal = cnt * cur.skala;
        const pct = maxTotal ? (sum / maxTotal) * 100 : 0;
        const kat = pct >= 81 ? "Sangat Layak" : (pct >= 61 ? "Layak" : (pct >= 41 ? "Cukup Layak" : "Kurang Layak"));
        rekapHtml = `
          <div class="mz-ang-rekap">
            <b>Rekap Kelayakan R&amp;D:</b> ${sum} / ${maxTotal} = <b>${fmt(pct, 1)}%</b> — <b>${kat}</b>
            <span style="opacity:.85;">(${cur.respons.length} responden · ${cur.butir.length} butir · skala 1–${cur.skala})</span>
          </div>
        `;
      }
    }

    const linkBanner = (cur && cur.onlineUrl) ? `
      <div class="mz-ang-link-box">
        <div class="mz-ang-link-url">🔗 <a href="${esc(cur.onlineUrl)}" target="_blank" rel="noopener">${esc(cur.onlineUrl)}</a></div>
        <div style="display:flex;gap:5px;flex-wrap:wrap;">
          <button type="button" class="mz-ang-mini-btn" onclick="mzPnAngketSalinLink()">Salin</button>
          <button type="button" class="mz-ang-mini-btn" onclick="mzPnAngketBagikanWa()">WhatsApp</button>
          <button type="button" class="mz-ang-mini-btn" onclick="mzPnAngketBukaLink()">↗ Buka</button>
        </div>
      </div>
    ` : "";

    bodyEl.innerHTML = `
      <div class="mz-pn-pro-card">
        <div class="mz-pn-pro-toolbar" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;align-items:center;">
          <select id="mzAngSel" onchange="mzPnAngketPilih(this.value)" style="max-width:230px;padding:6px 10px;border-radius:9px;">${opts}</select>
          <button type="button" class="is-gold" onclick="mzPnAngketBaru()">＋ Baru</button>
          <button type="button" class="mz-exp-cover-edit-btn" onclick="mzPnAngketPublikasiOnline()">🔗 Publikasikan Link</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnAngketTarikOnline()">🔄 Tarik Respons</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnAngketIsiModal()">✍ Isi Manual</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnAngketKirimStatistik()">📐 Uji Alpha</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnAngketEksporCsv()">⬇ CSV</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnAngketEksporHtml()">📤 File HTML</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnAngketImporKode()">📥 Impor Kode</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnAngketNarasiBab4()">✦ Narasi Bab IV</button>
          <button type="button" class="mz-exp-cover-reset-btn" onclick="mzPnAngketHapus()">🗑 Hapus</button>
        </div>

        <div class="mz-ang-split">
          <!-- SPLIT KIRI: EDITOR -->
          <div class="mz-ang-left">
            <div class="mz-ang-meta-card">
              <div style="display:flex;flex-direction:column;gap:7px;">
                <label class="mz-ang-lbl">Judul Angket
                  <input type="text" value="${esc(cur ? cur.judul : "")}" placeholder="mis. Angket Respons Siswa" oninput="mzPnAngketEditMeta('judul',this.value)">
                </label>
                <label class="mz-ang-lbl">Deskripsi / Pengantar Responden
                  <textarea rows="2" placeholder="Mohon isi pertanyaan berikut dengan jujur sesuai pengalaman Anda..." oninput="mzPnAngketEditMeta('deskripsi',this.value)">${esc(cur ? cur.deskripsi : "")}</textarea>
                </label>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
                  <label class="mz-ang-lbl">Skala Likert
                    <select onchange="mzPnAngketEditMeta('skala',Number(this.value))">
                      <option value="4"${cur && cur.skala == 4 ? " selected" : ""}>1 – 4 (STS–SS)</option>
                      <option value="5"${cur && cur.skala == 5 ? " selected" : ""}>1 – 5 (STS–SS)</option>
                      <option value="7"${cur && cur.skala == 7 ? " selected" : ""}>1 – 7</option>
                    </select>
                  </label>
                  <label class="mz-ang-lbl">Tema Tampilan Web
                    <select onchange="mzPnAngketEditMeta('tema',this.value)">
                      <option value="jawa"${cur && cur.tema === "jawa" ? " selected" : ""}>Jawa (Klasik)</option>
                      <option value="arab"${cur && cur.tema === "arab" ? " selected" : ""}>Arab (Zamrud)</option>
                      <option value="jarvis"${cur && cur.tema === "jarvis" ? " selected" : ""}>Jarvis (Biru)</option>
                      <option value="kutub"${cur && cur.tema === "kutub" ? " selected" : ""}>Kutub (Elegan)</option>
                    </select>
                  </label>
                </div>
              </div>
              ${linkBanner}
            </div>

            ${rekapHtml}

            <div style="display:flex;align-items:center;justify-content:space-between;margin:10px 0 6px;">
              <div style="font-size:12px;font-weight:800;color:var(--mz-lux-accent,#7c3e17);">Daftar Butir Pertanyaan (${cur ? cur.butir.length : 0})</div>
              <button type="button" class="mz-ang-mini-btn" onclick="mzPnAngketTambahButir()">＋ Tambah Butir</button>
            </div>
            ${butirRows || '<div style="font-size:12px;opacity:.75;padding:12px;text-align:center;">Belum ada butir pertanyaan.</div>'}
          </div>

          <!-- SPLIT KANAN: LIVE PREVIEW -->
          <div class="mz-ang-right">
            <div class="mz-ang-prev-bar">
              <div style="font-size:11.5px;font-weight:800;">👁 Pratinjau Tampilan Angket</div>
              <div style="display:flex;gap:4px;flex-wrap:wrap;">
                <button type="button" class="mz-ang-mini-btn${angketPrevMode === "card" ? " is-active" : ""}" onclick="mzPnAngketPrevToggle('mode','card')">Kartu</button>
                <button type="button" class="mz-ang-mini-btn${angketPrevMode === "scroll" ? " is-active" : ""}" onclick="mzPnAngketPrevToggle('mode','scroll')">Gulir</button>
                <button type="button" class="mz-ang-mini-btn${angketPrevWidth === "phone" ? " is-active" : ""}" onclick="mzPnAngketPrevToggle('width','phone')">HP</button>
                <button type="button" class="mz-ang-mini-btn${angketPrevWidth === "full" ? " is-active" : ""}" onclick="mzPnAngketPrevToggle('width','full')">Penuh</button>
                <button type="button" class="mz-ang-mini-btn${angketPrevDark ? " is-active" : ""}" onclick="mzPnAngketPrevToggle('dark')">${angketPrevDark ? "☀" : "🌙"}</button>
              </div>
            </div>
            <div id="mzAngPreviewBody" class="mz-ang-prev-body">
              ${buildAngketPreviewHtml(cur)}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  window.mzPnAngketPrevStep = function (st) {
    angketPrevStep = Math.max(0, Number(st) || 0);
    refreshAngketPreview();
  };
  window.mzPnAngketPrevToggle = function (kind, val) {
    if (kind === "mode") angketPrevMode = val;
    else if (kind === "width") angketPrevWidth = val;
    else if (kind === "dark") angketPrevDark = !angketPrevDark;
    const b = document.getElementById("isiModulPenelitian");
    if (b) renderAngketPanel(b);
  };
  window.mzPnAngketEditMeta = function (field, val) {
    const list = getAngketList();
    const cur = ensureAngketObj(list[angketAktifIdx]);
    if (!cur) return;
    cur[field] = val;
    saveJson(KUNCI_ANGKET, list);
    if (field === "skala" || field === "tema") {
      const b = document.getElementById("isiModulPenelitian");
      if (b) renderAngketPanel(b);
    } else {
      refreshAngketPreview();
    }
  };
  window.mzPnAngketEditButir = function (bi, field, val) {
    const list = getAngketList();
    const cur = ensureAngketObj(list[angketAktifIdx]);
    if (!cur || bi < 0 || bi >= cur.butir.length) return;
    const q = normAngketButir(cur.butir[bi], bi);
    if (field === "opsi") {
      q.opsi = String(val || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
      if (!q.opsi.length) q.opsi = ["Pilihan 1"];
    } else {
      q[field] = val;
    }
    cur.butir[bi] = q;
    saveJson(KUNCI_ANGKET, list);
    if (field === "tipe") {
      const b = document.getElementById("isiModulPenelitian");
      if (b) renderAngketPanel(b);
    } else {
      refreshAngketPreview();
    }
  };
  window.mzPnAngketMoveButir = function (bi, dir) {
    const list = getAngketList();
    const cur = ensureAngketObj(list[angketAktifIdx]);
    if (!cur) return;
    const ni = bi + dir;
    if (ni < 0 || ni >= cur.butir.length) return;
    const tmp = cur.butir[bi]; cur.butir[bi] = cur.butir[ni]; cur.butir[ni] = tmp;
    cur.respons.forEach(function (r) {
      if (Array.isArray(r.skor)) { const t = r.skor[bi]; r.skor[bi] = r.skor[ni]; r.skor[ni] = t; }
    });
    saveJson(KUNCI_ANGKET, list);
    renderAngketPanel(document.getElementById("isiModulPenelitian"));
  };
  window.mzPnAngketPilih = function (idx) {
    angketAktifIdx = Number(idx) || 0;
    angketPrevStep = 0;
    const b = document.getElementById("isiModulPenelitian");
    if (b) renderAngketPanel(b);
  };
  window.mzPnAngketBaru = function () {
    const judul = (prompt("Judul Instrumen (mis. Angket Respons Siswa / Validasi Ahli Materi):") || "").trim();
    if (!judul) return;
    const sk = (prompt("Skala Likert maksimum (4, 5, atau 7):", "4") || "4").trim();
    const skala = sk === "5" ? 5 : (sk === "7" ? 7 : 4);
    const list = getAngketList();
    list.unshift({
      id: "ang_" + Date.now().toString(36),
      judul: judul,
      deskripsi: "Mohon isi pertanyaan berikut sesuai pengalaman Anda.",
      tema: "jawa",
      skala: skala,
      butir: [{ teks: "Pernyataan 1", tipe: "likert", wajib: true, opsi: [] }],
      respons: []
    });
    saveJson(KUNCI_ANGKET, list);
    angketAktifIdx = 0;
    angketPrevStep = 0;
    renderAngketPanel(document.getElementById("isiModulPenelitian"));
  };
  window.mzPnAngketTambahButir = function () {
    const list = getAngketList();
    const cur = ensureAngketObj(list[angketAktifIdx]);
    if (!cur) return;
    cur.butir.push({ teks: "Pertanyaan " + (cur.butir.length + 1), tipe: "likert", wajib: true, opsi: ["Pilihan 1", "Pilihan 2", "Pilihan 3"] });
    saveJson(KUNCI_ANGKET, list);
    renderAngketPanel(document.getElementById("isiModulPenelitian"));
  };
  window.mzPnAngketHapusButir = function (bi) {
    const list = getAngketList();
    const cur = ensureAngketObj(list[angketAktifIdx]);
    if (!cur) return;
    cur.butir.splice(bi, 1);
    cur.respons.forEach(function (r) { if (Array.isArray(r.skor)) r.skor.splice(bi, 1); });
    saveJson(KUNCI_ANGKET, list);
    renderAngketPanel(document.getElementById("isiModulPenelitian"));
  };
  window.mzPnAngketHapus = function () {
    const list = getAngketList();
    if (!list[angketAktifIdx] || !confirm("Hapus instrumen ini beserta seluruh respons?")) return;
    list.splice(angketAktifIdx, 1);
    if (!list.length) {
      list.push({ id: "ang_" + Date.now().toString(36), judul: "Instrumen Baru", deskripsi: "", tema: "jawa", skala: 4, butir: [{ teks: "Pernyataan 1", tipe: "likert", wajib: true }], respons: [] });
    }
    saveJson(KUNCI_ANGKET, list);
    angketAktifIdx = 0;
    renderAngketPanel(document.getElementById("isiModulPenelitian"));
  };

  window.mzPnAngketPublikasiOnline = async function () {
    const list = getAngketList();
    const cur = ensureAngketObj(list[angketAktifIdx]);
    if (!cur || !cur.butir.length) { toast("Tambahkan minimal 1 butir sebelum publikasi."); return; }
    toast("Menerbitkan tautan online gratis...");
    try {
      const base = getAngketWorkerBase();
      const payload = {
        id: cur.onlineId || cur.id,
        judul: cur.judul,
        deskripsi: cur.deskripsi || "",
        tema: cur.tema || "jawa",
        skala: Number(cur.skala) || 4,
        butir: cur.butir.map(normAngketButir)
      };
      const usr = (typeof window.mzPnGetUser === "function") ? window.mzPnGetUser() : null;
      const hdrs = { "Content-Type": "application/json" };
      if (usr && usr.token) hdrs["Authorization"] = "Bearer " + usr.token;
      const r = await fetch(base + "/api/angket/publish", {
        method: "POST",
        headers: hdrs,
        body: JSON.stringify(payload)
      });
      const d = await r.json().catch(function () { return {}; });
      if (r.status === 401 && typeof window.mzPnHandleAuth401 === "function") {
        window.mzPnHandleAuth401(d.error || "Sesi Google berakhir. Login ulang untuk publikasi angket.");
      }
      if (!r.ok || !d.ok) throw new Error(d.error || ("HTTP " + r.status));
      cur.onlineId = d.id;
      cur.onlineUrl = d.url;
      cur.onlinePublishedAt = new Date().toISOString();
      saveJson(KUNCI_ANGKET, list);
      renderAngketPanel(document.getElementById("isiModulPenelitian"));
      try { if (navigator.clipboard) navigator.clipboard.writeText(d.url); } catch (_) {}
      toast("Link aktif & disalin: " + d.url);
    } catch (e) {
      toast("Gagal publikasi: " + e.message + " (pastikan worker.js terbaru sudah di-deploy).");
    }
  };

  window.mzPnAngketTarikOnline = async function () {
    const list = getAngketList();
    const cur = ensureAngketObj(list[angketAktifIdx]);
    if (!cur) return;
    const id = cur.onlineId || cur.id;
    toast("Menarik respons online...");
    try {
      const base = getAngketWorkerBase();
      const usr = (typeof window.mzPnGetUser === "function") ? window.mzPnGetUser() : null;
      const hdrs = {};
      if (usr && usr.token) hdrs["Authorization"] = "Bearer " + usr.token;
      const r = await fetch(base + "/api/angket/responses/" + encodeURIComponent(id) + "?t=" + Date.now(), { headers: hdrs });
      const d = await r.json().catch(function () { return {}; });
      if (r.status === 401 && typeof window.mzPnHandleAuth401 === "function") {
        window.mzPnHandleAuth401(d.error || "Sesi Google berakhir. Login ulang untuk menarik respons angket.");
      }
      if (!r.ok || !d.ok) throw new Error(d.error || ("HTTP " + r.status));
      const existing = new Set((cur.respons || []).map(function (x) { return x.rid || (x.nama + "|" + x.waktu); }));
      let added = 0;
      (d.responses || []).forEach(function (item) {
        const key = item.rid || (item.nama + "|" + item.waktu);
        if (!existing.has(key)) {
          cur.respons.push(item);
          existing.add(key);
          added++;
        }
      });
      saveJson(KUNCI_ANGKET, list);
      renderAngketPanel(document.getElementById("isiModulPenelitian"));
      toast(added ? (added + " respons baru berhasil ditarik!") : ("Sudah sinkron (total " + (d.total || 0) + " respons online)."));
    } catch (e) {
      toast("Gagal menarik respons: " + e.message);
    }
  };

  window.mzPnAngketSalinLink = function () {
    const cur = getAngketList()[angketAktifIdx];
    if (!cur || !cur.onlineUrl) return;
    try { navigator.clipboard.writeText(cur.onlineUrl); toast("Link disalin!"); }
    catch (_) { prompt("Salin tautan angket:", cur.onlineUrl); }
  };
  window.mzPnAngketBagikanWa = function () {
    const cur = getAngketList()[angketAktifIdx];
    if (!cur || !cur.onlineUrl) return;
    const txt = "Assalamu'alaikum. Mohon kesediaannya mengisi angket *" + cur.judul + "* melalui tautan berikut:\n" + cur.onlineUrl;
    window.open("https://wa.me/?text=" + encodeURIComponent(txt), "_blank");
  };
  window.mzPnAngketBukaLink = function () {
    const cur = getAngketList()[angketAktifIdx];
    if (!cur || !cur.onlineUrl) return;
    try {
      if (window.AndroidLauncher && typeof window.AndroidLauncher.openExternal === "function") {
        window.AndroidLauncher.openExternal(cur.onlineUrl);
        return;
      }
    } catch (_) {}
    window.open(cur.onlineUrl, "_blank");
  };

  window.mzPnAngketIsiModal = function () {
    const list = getAngketList();
    const cur = ensureAngketObj(list[angketAktifIdx]);
    if (!cur || !cur.butir.length) { toast("Tambahkan butir terlebih dahulu."); return; }
    const old = document.getElementById("mzPnAngketModal");
    if (old) old.remove();
    const rows = cur.butir.map(function (raw, bi) {
      const q = normAngketButir(raw, bi);
      let opts = "";
      if (q.tipe === "likert") {
        for (let s = 1; s <= cur.skala; s++) {
          opts += `<label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;font-size:12px;"><input type="radio" name="mzAngQ${bi}" value="${s}"${s === cur.skala ? " checked" : ""}> ${s}</label>`;
        }
      } else if (q.tipe === "radio") {
        opts = (q.opsi || []).map(function (o, oi) {
          return `<label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;font-size:12px;"><input type="radio" name="mzAngQ${bi}" value="${esc(o)}"${oi === 0 ? " checked" : ""}> ${esc(o)}</label>`;
        }).join("");
      } else {
        opts = `<input type="text" id="mzAngQTxt${bi}" placeholder="Jawaban..." style="width:100%;padding:6px 8px;border-radius:7px;">`;
      }
      return `<div style="padding:8px;border:1px solid var(--mz-border,rgba(128,128,128,.25));border-radius:9px;">
        <div style="font-size:12.5px;margin-bottom:5px;"><b>${bi + 1}.</b> ${esc(q.teks)}</div>
        <div style="display:flex;gap:14px;flex-wrap:wrap;">${opts}</div>
      </div>`;
    }).join("");
    const modal = document.createElement("div");
    modal.id = "mzPnAngketModal";
    modal.className = "mz-exp-modal-bg";
    modal.innerHTML = `<div class="mz-exp-modal" style="max-width:540px;width:94vw;">
      <div class="mz-exp-modal-head"><strong>✍ Isi Respons: ${esc(cur.judul)}</strong><button type="button" class="mz-exp-close-x" onclick="document.getElementById('mzPnAngketModal')?.remove()">✕</button></div>
      <div class="mz-exp-modal-body" style="display:flex;flex-direction:column;gap:8px;max-height:70vh;overflow-y:auto;">
        <label>Nama / Kode Responden<input id="mzAngRespNama" placeholder="mis. Validator 1 / Siswa 01"></label>
        ${rows}
        <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:6px;">
          <button type="button" class="mz-exp-cover-reset-btn" onclick="document.getElementById('mzPnAngketModal')?.remove()">Batal</button>
          <button type="button" class="mz-exp-cover-edit-btn" onclick="mzPnAngketSimpanRespons()">💾 Simpan Respons</button>
        </div>
      </div>
    </div>`;
    modal.addEventListener("click", function (ev) { if (ev.target === modal) modal.remove(); });
    document.body.appendChild(modal);
  };
  window.mzPnAngketSimpanRespons = function () {
    const list = getAngketList();
    const cur = ensureAngketObj(list[angketAktifIdx]);
    if (!cur) return;
    const nama = ((document.getElementById("mzAngRespNama") || {}).value || ("Responden " + (cur.respons.length + 1))).trim();
    const skor = [];
    const jawaban = cur.butir.map(function (raw, bi) {
      const q = normAngketButir(raw, bi);
      if (q.tipe === "likert") {
        const checked = document.querySelector('input[name="mzAngQ' + bi + '"]:checked');
        const v = checked ? Number(checked.value) : cur.skala;
        skor.push(v);
        return { teks: q.teks, tipe: q.tipe, nilai: v };
      }
      skor.push(null);
      if (q.tipe === "radio") {
        const checked = document.querySelector('input[name="mzAngQ' + bi + '"]:checked');
        return { teks: q.teks, tipe: q.tipe, nilai: checked ? checked.value : "" };
      }
      const el = document.getElementById("mzAngQTxt" + bi);
      return { teks: q.teks, tipe: q.tipe, nilai: el ? el.value : "" };
    });
    cur.respons.push({ nama: nama, skor: skor, jawaban: jawaban, waktu: new Date().toISOString() });
    saveJson(KUNCI_ANGKET, list);
    document.getElementById("mzPnAngketModal")?.remove();
    renderAngketPanel(document.getElementById("isiModulPenelitian"));
    toast("Respons tersimpan (" + nama + ").");
  };
  window.mzPnAngketEksporCsv = function () {
    const cur = ensureAngketObj(getAngketList()[angketAktifIdx]);
    if (!cur) { toast("Belum ada angket aktif."); return; }
    const escCsv = function (s) {
      return '"' + String(s == null ? "" : s).replace(/"/g, '""') + '"';
    };
    const header = ["Responden", "Waktu"].concat(cur.butir.map(function (b, i) {
      return "B" + (i + 1) + "_" + angketButirTeks(b).slice(0, 28).replace(/["\r\n,]+/g, " ").trim();
    }));
    const rows = cur.respons.length
      ? cur.respons.map(function (r) {
          const cols = cur.butir.map(function (_, i) {
            if (r.jawaban && r.jawaban[i] !== undefined) {
              const v = r.jawaban[i].nilai;
              return escCsv(Array.isArray(v) ? v.join("; ") : (v ?? ""));
            }
            return r.skor && r.skor[i] != null ? r.skor[i] : "";
          });
          return [escCsv(r.nama || ""), escCsv(r.waktu || "")].concat(cols).join(",");
        })
      : [];
    const csvText = "\uFEFF" + [header.map(escCsv).join(",")].concat(rows).join("\r\n");
    const safeName = "angket-" + String(cur.judul || "instrumen").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 32) + (rows.length ? "" : "-template") + ".csv";

    // Helper: unduh via global mzTriggerSmartDownload (loading + notif folder)
    let triggered = false;
    const blob = new Blob([csvText], { type: "text/csv;charset=utf-8;" });
    if (typeof window.mzTriggerSmartDownload === "function") {
      triggered = true;
      window.mzTriggerSmartDownload(blob, safeName, "CSV Spreadsheet");
    }
    const objUrl = URL.createObjectURL(blob);
    try {
      const a = document.createElement("a");
      a.href = objUrl;
      a.download = safeName;
      a.rel = "noopener";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      triggered = true;
      setTimeout(function () {
        try { a.remove(); } catch (_) {}
        try { URL.revokeObjectURL(objUrl); } catch (_) {}
      }, 2500);
    } catch (_) {}

    // Fallback: tampilkan modal unduh/salin agar tetap bisa disimpan ke folder pada APK Android WebView
    const isNativeWV = Boolean(window.Capacitor || window.AndroidLauncher || /\bwv\b/i.test(navigator.userAgent || ""));
    if (!triggered || isNativeWV || !rows.length) {
      try { document.getElementById("mzPnCsvModal")?.remove(); } catch (_) {}
      const modal = document.createElement("div");
      modal.id = "mzPnCsvModal";
      modal.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,0.58);display:flex;align-items:center;justify-content:center;padding:16px;";
      const infoNote = rows.length
        ? "File <b>" + safeName + "</b> siap disimpan (" + rows.length + " responden)."
        : "Saat ini masih <b>0 responden</b>, jadi yang dibuat adalah <b>template CSV</b> berisi kolom semua butir angket agar bisa langsung diisi di Excel.";
      modal.innerHTML =
        '<div style="width:min(540px,100%);background:#fff;color:#222;border-radius:16px;padding:18px;box-shadow:0 20px 60px rgba(0,0,0,0.35);font-family:inherit;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
        '<strong style="font-size:15px;">⬇ Ekspor CSV Angket</strong>' +
        '<button type="button" id="mzPnCsvClose" style="border:none;background:none;font-size:20px;cursor:pointer;color:#666;">×</button></div>' +
        '<div style="font-size:12.5px;line-height:1.5;margin-bottom:10px;color:#444;">' + infoNote + '</div>' +
        '<textarea id="mzPnCsvPreview" readonly style="width:100%;height:130px;border:1px solid #d5c7cd;border-radius:10px;padding:8px;font-size:11.5px;font-family:monospace;box-sizing:border-box;background:#faf6f8;color:#222;"></textarea>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;justify-content:flex-end;">' +
        '<button type="button" id="mzPnCsvCopy" style="padding:8px 14px;border-radius:10px;border:1px solid #8a1f4b;background:#fff;color:#8a1f4b;font-weight:700;cursor:pointer;">📋 Salin Isi CSV</button>' +
        '<button type="button" id="mzPnCsvSave" style="padding:8px 14px;border-radius:10px;border:none;background:#8a1f4b;color:#fff;font-weight:700;cursor:pointer;">⬇ Unduh File CSV</button>' +
        '</div></div>';
      document.body.appendChild(modal);
      const ta = modal.querySelector("#mzPnCsvPreview");
      if (ta) ta.value = csvText.replace(/^\uFEFF/, "");
      modal.querySelector("#mzPnCsvClose").onclick = function () { modal.remove(); };
      modal.onclick = function (ev) { if (ev.target === modal) modal.remove(); };
      modal.querySelector("#mzPnCsvCopy").onclick = function () {
        const plain = csvText.replace(/^\uFEFF/, "");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(plain).then(function () { toast("Isi CSV disalin!"); }).catch(function () {
            if (ta) { ta.select(); try { document.execCommand("copy"); toast("Isi CSV disalin!"); } catch (_) {} }
          });
        } else if (ta) {
          ta.select(); try { document.execCommand("copy"); toast("Isi CSV disalin!"); } catch (_) {}
        }
      };
      modal.querySelector("#mzPnCsvSave").onclick = async function () {
        if (typeof window.mzTriggerSmartDownload === "function") {
          await window.mzTriggerSmartDownload(blob, safeName, "CSV Spreadsheet");
          return;
        }
        if (typeof window.showSaveFilePicker === "function") {
          try {
            const handle = await window.showSaveFilePicker({
              suggestedName: safeName,
              types: [{ description: "CSV Spreadsheet", accept: { "text/csv": [".csv"] } }]
            });
            const writable = await handle.createWritable();
            await writable.write(blob);
            await writable.close();
            toast("File CSV tersimpan ke folder pilihan!");
            return;
          } catch (err) {
            if (err && err.name === "AbortError") return;
          }
        }
        try {
          const u2 = URL.createObjectURL(blob);
          const a2 = document.createElement("a");
          a2.href = u2;
          a2.download = safeName;
          document.body.appendChild(a2);
          a2.click();
          setTimeout(function () { try { a2.remove(); URL.revokeObjectURL(u2); } catch (_) {} }, 2500);
          toast("Mengunduh " + safeName + "...");
        } catch (_) {
          toast("WebView memblokir unduhan langsung. Gunakan tombol Salin Isi CSV.");
        }
      };
    } else {
      toast("File CSV diunduh: " + safeName);
    }
  };
  window.mzPnAngketKirimStatistik = function () {
    const cur = ensureAngketObj(getAngketList()[angketAktifIdx]);
    if (!cur || cur.respons.length < 2) {
      toast("Minimal butuh 2 responden untuk uji Cronbach's Alpha.");
      return;
    }
    const likertIdxs = cur.butir.map(function (b, i) { return normAngketButir(b, i).tipe === "likert" ? i : -1; }).filter(function (i) { return i >= 0; });
    if (likertIdxs.length < 2) {
      toast("Minimal butuh 2 butir bertipe Likert untuk uji Cronbach's Alpha.");
      return;
    }
    const matrix = cur.respons.map(function (r) {
      return likertIdxs.map(function (i) { return (r.skor && Number(r.skor[i]) > 0) ? r.skor[i] : ""; }).join(" ");
    }).join("\n");
    window.mzPnBukaV103Panel("statistik");
    const sel = document.getElementById("mzStatMode");
    const elA = document.getElementById("mzStatA");
    if (sel) sel.value = "alpha";
    window.mzPnStatSwitchMode();
    if (elA) elA.value = matrix;
    window.mzPnStatHitung();
    toast("Data angket dikirim ke Uji Reliabilitas Cronbach's Alpha!");
  };
})();


/* =========================================================
   PENELITIAN v104:
   - Semantic Scholar Related Papers (Paper Serupa)
   - Scite-style Sikap Sitasi AI (Mendukung/Netral/Menyanggah)
   - Ekspor LaTeX (.tex) Siap Overleaf
   - One-Way ANOVA & Validitas Butir (r-hitung vs r-tabel)
   - Generator Narasi Bab IV (Statistik & Angket R&D)
========================================================= */
(function initPenelitianV104() {
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function texEsc(s) {
    return String(s == null ? "" : s)
      .replace(/\\/g, "\\textbackslash{}")
      .replace(/([&%$#_{}])/g, "\\$1")
      .replace(/~/g, "\\textasciitilde{}")
      .replace(/\^/g, "\\textasciicircum{}");
  }
  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; }
  }
  function toast(m) {
    if (typeof mzShowToast === "function") mzShowToast(m);
    else alert(m);
  }
  function fmt(n, d) {
    return Number.isFinite(n) ? n.toFixed(d == null ? 3 : d) : "-";
  }
  function parseNums(txt) {
    return String(txt || "").replace(/;/g, ",").split(/[\s,]+/).map(function (s) {
      return s.trim().replace(",", ".");
    }).filter(Boolean).map(Number).filter(Number.isFinite);
  }
  function mean(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : NaN; }
  function lnGamma(z) {
    const p = [676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7];
    if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lnGamma(1 - z);
    z -= 1; let x = 0.99999999999980993;
    for (let i = 0; i < p.length; i++) x += p[i] / (z + i + 1);
    const t = z + p.length - 0.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  }
  function betaCF(x, a, b) {
    let c = 1, d = 1 - (a + b) * x / (a + 1);
    if (Math.abs(d) < 1e-30) d = 1e-30; d = 1 / d; let h = d;
    for (let m = 1; m <= 120; m++) {
      let m2 = 2 * m, aa = m * (b - m) * x / ((a - 1 + m2) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30;
      c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30;
      d = 1 / d; h *= d * c;
      aa = -(a + m) * (a + b + m) * x / ((a + m2) * (a + 1 + m2));
      d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30;
      c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30;
      d = 1 / d; const del = d * c; h *= del;
      if (Math.abs(del - 1) < 1e-10) break;
    }
    return h;
  }
  function regBeta(x, a, b) {
    if (x <= 0) return 0; if (x >= 1) return 1;
    const bt = Math.exp(lnGamma(a + b) - lnGamma(a) - lnGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    return x < (a + 1) / (a + b + 2) ? bt * betaCF(x, a, b) / a : 1 - bt * betaCF(1 - x, b, a) / b;
  }
  function fPValue(F, d1, d2) {
    if (!Number.isFinite(F) || F < 0 || d1 <= 0 || d2 <= 0) return NaN;
    const x = d2 / (d2 + d1 * F);
    return Math.max(0, Math.min(1, regBeta(x, d2 / 2, d1 / 2)));
  }

  // Approximate critical r (two-tailed, alpha = 0.05) using t_crit ~ 1.96 + ...
  function rCrit05(n) {
    const df = n - 2;
    if (df <= 1) return 0.997;
    if (df === 2) return 0.950;
    if (df === 3) return 0.878;
    if (df === 4) return 0.811;
    if (df === 5) return 0.754;
    const tCrit = 1.96 + 2.37 / df + 2.82 / (df * df);
    return tCrit / Math.sqrt(tCrit * tCrit + df);
  }

  /* ---- 1. Semantic Scholar Related Papers ---- */
  window.mzPnCariSerupaS2 = async function (doi) {
    const out = document.getElementById("mzPnOnlineResults");
    if (!doi || !out) return;
    toast("Mencari paper serupa di Semantic Scholar...");
    try {
      const url = "https://api.semanticscholar.org/graph/v1/paper/DOI:" + encodeURIComponent(doi) + "/recommendations?limit=8&fields=title,authors,year,venue,citationCount,externalIds,openAccessPdf,abstract";
      const res = await fetch(url);
      if (!res.ok) throw new Error("Semantic Scholar HTTP " + res.status);
      const data = await res.json();
      const papers = data.recommendedPapers || [];
      if (!papers.length) { toast("Belum ada rekomendasi paper serupa untuk DOI ini."); return; }
      const hits = papers.map(function (p) {
        const d = (p.externalIds && p.externalIds.DOI) ? String(p.externalIds.DOI).toLowerCase() : "";
        return {
          sumberApi: "Semantic Scholar",
          judul: p.title || "Tanpa Judul",
          penulis: (p.authors || []).map(function (a) { return a.name; }).filter(Boolean).join(", ") || "Penulis",
          jurnal: p.venue || "-",
          tahun: p.year || "-",
          volHal: "",
          doi: d,
          url: (p.openAccessPdf && p.openAccessPdf.url) || (d ? "https://doi.org/" + d : ""),
          abstrak: p.abstract || "",
          sitasi: typeof p.citationCount === "number" ? p.citationCount : null
        };
      });
      window.__mzPnOnlineHits = hits;
      const statsEl = document.getElementById("mzPnOnlineStats");
      if (statsEl) statsEl.innerHTML = "🔗 <b>Semantic Scholar</b>: " + hits.length + " paper serupa untuk DOI <code>" + esc(doi) + "</code>";
      out.innerHTML = hits.map(function (h, i) {
        return `<div class="mz-pn-online-card" style="padding:11px 12px;margin-bottom:9px;border-radius:12px;border:1px solid var(--mz-lux-edge,rgba(201,161,72,.28));background:var(--mz-lux-card,rgba(0,0,0,.18));">
          <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:3px;">
            <span style="font-size:10px;font-weight:800;padding:2px 7px;border-radius:99px;border:1px solid var(--mz-lux-accent,#c9a148);color:var(--mz-lux-accent,#e0b85a);">SEMANTIC SCHOLAR</span>
            ${h.sitasi !== null ? `<span style="font-size:10.5px;opacity:.82;">💬 ${Number(h.sitasi).toLocaleString("id-ID")} sitasi</span>` : ""}
          </div>
          <div style="font-weight:800;font-size:13.5px;">${esc(h.judul)}</div>
          <div style="font-size:11.5px;opacity:.84;margin:3px 0;">${esc(h.penulis)} · <b>${esc(h.jurnal)}</b> (${esc(h.tahun)})</div>
          ${h.doi ? `<div style="font-size:10.5px;opacity:.75;margin-bottom:6px;">DOI: ${esc(h.doi)}</div>` : ""}
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="mz-exp-cover-edit-btn" onclick="mzPnSimpanOnlineHit(${i})">＋ Simpan ke Pustaka</button>
            ${h.url ? `<a href="${esc(h.url)}" target="_blank" rel="noopener" class="mz-exp-cover-reset-btn" style="text-decoration:none;display:inline-flex;align-items:center;padding:5px 10px;font-size:11.5px;">📄 Buka PDF / Sumber</a>` : ""}
          </div>
        </div>`;
      }).join("");
    } catch (e) {
      toast("Gagal memuat Semantic Scholar: " + (e.message || e));
    }
  };

  /* ---- 2. Scite-style Sikap Sitasi AI ---- */
  window.mzPnCekSikapSitasiAI = async function () {
    const klaim = (prompt("Tulis klaim / argumen penelitian Anda:") || "").trim();
    if (!klaim) return;
    const kutipan = (prompt("Tempel kutipan / temuan dari jurnal rujukan:") || "").trim();
    if (!kutipan) return;
    const promptAI = "Anda adalah pemeriksa sitasi ilmiah (gaya Scite.ai). Bandingkan KLAIM PENELITIAN dengan KUTIPAN RUJUKAN.\n"
      + "Jawab ringkas dalam bahasa Indonesia:\n"
      + "1. STATUS: pilih satu — [MENDUKUNG], [NETRAL], atau [MENYANGGAH]\n"
      + "2. ALASAN: 2 kalimat singkat yang jelas.\n"
      + "3. SARAN PENULISAN: 1 kalimat sitasi siap pakai.\n\n"
      + "KLAIM: " + klaim + "\nKUTIPAN: " + kutipan;
    if (window.MZAIHub && typeof window.MZAIHub.ask === "function") {
      toast("Menganalisis sikap sitasi...");
      try {
        const res = await window.MZAIHub.ask(promptAI);
        alert("⚖️ ANALISIS SIKAP SITASI (SCITE LITE)\n\n" + res);
      } catch (e) {
        alert("Gagal analisis AI: " + (e.message || e));
      }
    } else {
      alert("Mesin AI belum aktif. Pastikan koneksi AI di Pengaturan sudah siap.");
    }
  };

  /* ---- 3. Ekspor LaTeX (.tex) Siap Overleaf ---- */
  window.mzPnEksporLatex = function () {
    const d = loadJson("mzai_penelitian_draf_v1", {});
    const arts = loadJson("mzai_artikel_jurnal_v1", []);
    const title = (d.judul || "Judul Artikel Ilmiah").trim();
    const author = (d.penulis || "Peneliti Maktabah Zuhry").trim();
    const secs = [
      ["Pendahuluan", d.s1],
      ["Kajian Pustaka", d.s2],
      ["Metodologi Penelitian", d.s3],
      ["Hasil dan Pembahasan", d.s4],
      ["Kesimpulan", d.s5]
    ].filter(function (s) { return s[1] && String(s[1]).trim(); }).map(function (s) {
      return "\\section{" + texEsc(s[0]) + "}\n" + texEsc(s[1]) + "\n";
    }).join("\n");

    const refs = arts.slice(0, 20).map(function (a, i) {
      return "\\bibitem{ref" + (i + 1) + "} " + texEsc(a.penulis || "Penulis") + " (" + texEsc(a.tahun || "-") + "). \\textit{" + texEsc(a.judul) + "}. " + texEsc(a.jurnal || "") + (a.doi ? ". DOI: " + texEsc(a.doi) : "") + ".";
    }).join("\n");

    const tex = [
      "\\documentclass[12pt,a4paper]{article}",
      "\\usepackage[utf8]{inputenc}",
      "\\usepackage[margin=2.5cm]{geometry}",
      "\\usepackage{hyperref}",
      "\\title{" + texEsc(title) + "}",
      "\\author{" + texEsc(author) + "}",
      "\\date{\\today}",
      "\\begin{document}",
      "\\maketitle",
      d.abstrak ? ("\\begin{abstract}\n" + texEsc(d.abstrak) + "\n\\end{abstract}") : "",
      secs || "\\section{Pendahuluan}\nTulis isi artikel di sini.\n",
      "\\begin{thebibliography}{99}",
      refs || "\\bibitem{ref1} Tambahkan referensi dari pustaka Santri AI.",
      "\\end{thebibliography}",
      "\\end{document}"
    ].filter(Boolean).join("\n\n");

    const blob = new Blob([tex], { type: "application/x-tex;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40) + ".tex";
    a.click();
    toast("File LaTeX (.tex) siap diunggah ke Overleaf!");
  };

  /* ---- 4. Extend Statistik: One-Way ANOVA & Validitas Butir ---- */
  const origSwitch = window.mzPnStatSwitchMode;
  window.mzPnStatSwitchMode = function () {
    if (typeof origSwitch === "function") origSwitch();
    const mode = (document.getElementById("mzStatMode") || {}).value || "";
    const lblA = document.getElementById("mzStatLblA");
    const wrapB = document.getElementById("mzStatWrapB");
    const wrapMax = document.getElementById("mzStatWrapMax");
    if (mode === "anova") {
      if (lblA) lblA.textContent = "Masukkan 2+ kelompok (pisahkan tiap kelompok dengan baris kosong atau '|')";
      if (wrapB) wrapB.style.display = "none";
      if (wrapMax) wrapMax.style.display = "none";
    } else if (mode === "validitas") {
      if (lblA) lblA.textContent = "Matriks Skor Responden × Butir (1 baris = 1 responden, pisah spasi/koma)";
      if (wrapB) wrapB.style.display = "none";
      if (wrapMax) wrapMax.style.display = "none";
    }
  };

  const origHitung = window.mzPnStatHitung;
  window.mzPnStatHitung = function () {
    const mode = (document.getElementById("mzStatMode") || {}).value || "";
    const out = document.getElementById("mzStatOut");
    const rawA = (document.getElementById("mzStatA") || {}).value || "";
    if (mode === "anova" && out) {
      const groups = rawA.split(/\n\s*\n|\|/).map(function (g) { return parseNums(g); }).filter(function (g) { return g.length >= 2; });
      if (groups.length < 2) { out.innerHTML = "Masukkan minimal 2 kelompok (masing-masing minimal 2 angka), pisahkan dengan baris kosong atau tanda '|'."; return; }
      const all = [].concat.apply([], groups);
      const gm = mean(all), N = all.length, k = groups.length;
      let ssB = 0, ssW = 0;
      groups.forEach(function (g) {
        const m = mean(g);
        ssB += g.length * Math.pow(m - gm, 2);
        g.forEach(function (v) { ssW += Math.pow(v - m, 2); });
      });
      const dfB = k - 1, dfW = N - k;
      const msB = ssB / dfB, msW = ssW / dfW;
      const F = msW === 0 ? 0 : msB / msW;
      const pVal = fPValue(F, dfB, dfW);
      const txt = "One-Way ANOVA\nKelompok (k): " + k + " | Total N: " + N + "\nSS Between: " + fmt(ssB, 3) + " (df=" + dfB + ", MS=" + fmt(msB, 3) + ")\nSS Within: " + fmt(ssW, 3) + " (df=" + dfW + ", MS=" + fmt(msW, 3) + ")\nNilai F: " + fmt(F, 3) + "\np-value: " + fmt(pVal, 4);
      window.__mzStatPlainText = txt;
      out.innerHTML = `<div style="border-radius:12px;border:1px solid var(--mz-lux-edge,rgba(201,161,72,.3));padding:12px;background:var(--mz-lux-card,rgba(0,0,0,.2));font-size:12.5px;">
        <div style="font-weight:800;color:var(--mz-lux-accent,#e0b85a);margin-bottom:6px;">Hasil One-Way ANOVA</div>
        <div>Jumlah Kelompok: <b>${k}</b> · Total N: <b>${N}</b></div>
        <div>SS Between: <b>${fmt(ssB, 3)}</b> (df=${dfB}, MS=${fmt(msB, 3)})</div>
        <div>SS Within: <b>${fmt(ssW, 3)}</b> (df=${dfW}, MS=${fmt(msW, 3)})</div>
        <div>Nilai F: <b>${fmt(F, 3)}</b> · p-value: <b>${fmt(pVal, 4)}</b></div>
        <div style="margin-top:6px;"><b>Interpretasi:</b> ${pVal < 0.05 ? "Signifikan (p < 0,05): terdapat perbedaan bermakna antar kelompok." : "Tidak signifikan (p ≥ 0,05)."}</div>
      </div>`;
      return;
    }
    if (mode === "validitas" && out) {
      const mat = rawA.split(/\r?\n/).map(function (l) { return parseNums(l); }).filter(function (r) { return r.length >= 2; });
      if (mat.length < 3) { out.innerHTML = "Masukkan minimal 3 responden dengan minimal 2 butir per baris."; return; }
      const k = mat[0].length;
      const clean = mat.filter(function (r) { return r.length === k; });
      const n = clean.length;
      if (n < 3) { out.innerHTML = "Jumlah butir tiap responden harus sama (" + k + " butir)."; return; }
      const totals = clean.map(function (r) { return r.reduce(function (a, b) { return a + b; }, 0); });
      const mt = mean(totals);
      const rc = rCrit05(n);
      const rows = [];
      let validCount = 0;
      for (let j = 0; j < k; j++) {
        const col = clean.map(function (r) { return r[j]; });
        const mc = mean(col);
        let sxy = 0, sxx = 0, syy = 0;
        for (let i = 0; i < n; i++) {
          const dx = col[i] - mc, dy = totals[i] - mt;
          sxy += dx * dy; sxx += dx * dx; syy += dy * dy;
        }
        const r = (sxx === 0 || syy === 0) ? 0 : sxy / Math.sqrt(sxx * syy);
        const ok = r > rc;
        if (ok) validCount++;
        rows.push([j + 1, r, ok]);
      }
      window.__mzStatPlainText = "Validitas Butir (N=" + n + ", r-tabel=" + fmt(rc, 3) + ")\n" + rows.map(function (x) { return "Butir " + x[0] + ": r=" + fmt(x[1], 3) + " (" + (x[2] ? "VALID" : "REVISI") + ")"; }).join("\n");
      out.innerHTML = `<div style="border-radius:12px;border:1px solid var(--mz-lux-edge,rgba(201,161,72,.3));padding:12px;background:var(--mz-lux-card,rgba(0,0,0,.2));font-size:12.5px;">
        <div style="font-weight:800;color:var(--mz-lux-accent,#e0b85a);margin-bottom:6px;">Validitas Butir (r-hitung vs r-tabel α=0,05)</div>
        <div style="margin-bottom:6px;">N = <b>${n}</b> · r-tabel ≈ <b>${fmt(rc, 3)}</b> · Valid: <b>${validCount}/${k}</b> butir</div>
        ${rows.map(function (x) {
          return `<div style="margin:2px 0;">Butir ${x[0]}: r = <b>${fmt(x[1], 3)}</b> — <b style="color:${x[2] ? "#16a34a" : "#f59e0b"};">${x[2] ? "VALID" : "REVISI"}</b></div>`;
        }).join("")}
      </div>`;
      return;
    }
    if (typeof origHitung === "function") origHitung();
  };

  /* ---- 5. Generator Narasi Bab IV (Statistik & Angket R&D) ---- */
  async function generateNarasi(dataRingkas) {
    const fallback = "Berdasarkan hasil pengolahan data penelitian (" + dataRingkas.replace(/\n/g, "; ") + "), temuan ini menunjukkan kecenderungan hasil yang dapat dijadikan dasar pembahasan empiris dan pengambilan kesimpulan penelitian.";
    if (window.MZAIHub && typeof window.MZAIHub.ask === "function") {
      try {
        toast("Menyusun draf narasi Bab IV...");
        const p = "Tuliskan 1–2 paragraf narasi formal Bahasa Indonesia akademik untuk BAB IV (Hasil & Pembahasan) artikel jurnal / skripsi berdasarkan data berikut. Gunakan gaya lugas, objektif, dan jangan mengarang angka tambahan.\n\n" + dataRingkas;
        const res = await window.MZAIHub.ask(p);
        alert("📝 DRAF NARASI BAB IV\n\n" + res);
        return;
      } catch (e) {}
    }
    alert("📝 DRAF NARASI BAB IV (Mode Offline)\n\n" + fallback);
  }

  window.mzPnStatNarasiBab4 = function () {
    const txt = window.__mzStatPlainText || "";
    if (!txt) { toast("Jalankan 'Hitung & Grafik' terlebih dahulu."); return; }
    generateNarasi(txt);
  };

  window.mzPnAngketNarasiBab4 = function () {
    const list = loadJson("mzai_penelitian_angket_v103", []);
    const sel = document.getElementById("mzAngSel");
    const idx = sel ? (Number(sel.value) || 0) : 0;
    const cur = list[idx];
    if (!cur || !cur.respons.length) { toast("Isi minimal 1 respons angket terlebih dahulu."); return; }
    let sum = 0, maxTotal = cur.respons.length * cur.butir.length * cur.skala;
    cur.respons.forEach(function (r) { for (let i = 0; i < cur.butir.length; i++) sum += Number(r.skor[i] || 0); });
    const pct = maxTotal ? ((sum / maxTotal) * 100).toFixed(1) : "0.0";
    const kat = Number(pct) >= 81 ? "Sangat Layak" : (Number(pct) >= 61 ? "Layak" : (Number(pct) >= 41 ? "Cukup Layak" : "Kurang Layak"));
    generateNarasi("Instrumen: " + cur.judul + "\nResponden: " + cur.respons.length + "\nJumlah Butir: " + cur.butir.length + "\nSkala Likert: 1-" + cur.skala + "\nSkor Total: " + sum + "/" + maxTotal + " (" + pct + "%)\nKategori: " + kat);
  };
})();


/* =========================================================
   PENELITIAN v105:
   - Impor Jurnal OJS Lokal via OAI-PMH (XML oai_dc)
   - Uji Normalitas (Skewness, Kurtosis, Jarque-Bera)
   - Uji Non-Parametrik Mann-Whitney U (U, z, p-value)
   - Ekspor File Angket HTML Mandiri + Impor Kode Respons MZA1
   - Fix safe-guard & konsistensi tombol di seluruh panel
========================================================= */
(function initPenelitianV105() {
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function loadJson(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (e) { return fb; }
  }
  function saveJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function toast(m) {
    if (typeof mzShowToast === "function") mzShowToast(m);
    else alert(m);
  }
  function fmt(n, d) {
    return Number.isFinite(n) ? n.toFixed(d == null ? 3 : d) : "-";
  }
  function parseNums(txt) {
    return String(txt || "").replace(/;/g, ",").split(/[\s,]+/).map(function (s) {
      return s.trim().replace(",", ".");
    }).filter(Boolean).map(Number).filter(Number.isFinite);
  }
  function mean(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : NaN; }
  function stdPop(a) {
    const m = mean(a);
    return Math.sqrt(a.reduce(function (s, x) { return s + (x - m) * (x - m); }, 0) / a.length);
  }
  // Standard normal CDF approximation (Abramowitz & Stegun 26.2.17)
  function normCdf(z) {
    const x = Math.abs(z);
    const t = 1 / (1 + 0.2316419 * x);
    const d = 0.3989422804014327 * Math.exp(-0.5 * x * x);
    const p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return z >= 0 ? 1 - p : p;
  }

  /* ---- 1. Impor Jurnal OJS Lokal via OAI-PMH ---- */
  window.mzPnImporOaiOjs = async function () {
    const base = (prompt("Masukkan URL OAI-PMH jurnal OJS (contoh: https://ejournal.kampus.ac.id/index.php/namajurnal/oai):") || "").trim();
    if (!base) return;
    if (!/^https?:\/\//i.test(base)) { toast("URL harus diawali http:// atau https://"); return; }
    const out = document.getElementById("mzPnOnlineResults");
    const statsEl = document.getElementById("mzPnOnlineStats");
    if (out) out.innerHTML = "⏳ Menarik metadata XML dari endpoint OAI-PMH...";
    try {
      const sep = base.indexOf("?") === -1 ? "?" : "&";
      const url = base + sep + "verb=ListRecords&metadataPrefix=oai_dc";
      const res = await fetch(url);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const xmlText = await res.text();
      const parser = new DOMParser();
      const xml = parser.parseFromString(xmlText, "application/xml");
      const recs = Array.from(xml.getElementsByTagName("record"));
      if (!recs.length) {
        if (out) out.innerHTML = "Tidak ditemukan entri artikel pada endpoint OAI-PMH tersebut (pastikan oai = On dan CORS terbuka).";
        return;
      }
      const getTags = function (el, local) {
        const list = Array.from(el.getElementsByTagName("dc:" + local));
        if (list.length) return list.map(function (x) { return (x.textContent || "").trim(); }).filter(Boolean);
        return Array.from(el.getElementsByTagNameNS("*", local)).map(function (x) { return (x.textContent || "").trim(); }).filter(Boolean);
      };
      const hits = recs.slice(0, 15).map(function (r) {
        const titles = getTags(r, "title");
        const creators = getTags(r, "creator");
        const dates = getTags(r, "date");
        const descs = getTags(r, "description");
        const ids = getTags(r, "identifier");
        const sources = getTags(r, "source");
        const doiRaw = ids.find(function (x) { return /^10\.|doi\.org/i.test(x); }) || "";
        const doi = doiRaw.replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, "").trim().toLowerCase();
        const urlLink = ids.find(function (x) { return /^https?:\/\//i.test(x); }) || "";
        const yrMatch = (dates[0] || "").match(/\b(19|20)\d{2}\b/);
        return {
          sumberApi: "OAI-PMH OJS",
          judul: titles[0] || "Tanpa Judul",
          penulis: creators.join(", ") || "Penulis",
          jurnal: sources[0] || base.replace(/^https?:\/\//i, "").split("/")[0],
          tahun: yrMatch ? yrMatch[0] : (dates[0] || "-"),
          volHal: "",
          doi: doi,
          url: urlLink,
          abstrak: descs[0] || "",
          sitasi: null
        };
      });
      window.__mzPnOnlineHits = hits;
      if (statsEl) statsEl.innerHTML = "🏛 <b>OAI-PMH OJS</b>: Berhasil menarik <b>" + hits.length + "</b> artikel dari jurnal lokal.";
      if (out) {
        out.innerHTML = hits.map(function (h, i) {
          return `<div class="mz-pn-online-card" style="padding:11px 12px;margin-bottom:9px;border-radius:12px;border:1px solid var(--mz-lux-edge,rgba(201,161,72,.28));background:var(--mz-lux-card,rgba(0,0,0,.18));">
            <span style="font-size:10px;font-weight:800;padding:2px 7px;border-radius:99px;border:1px solid var(--mz-lux-accent,#c9a148);color:var(--mz-lux-accent,#e0b85a);">OAI-PMH OJS</span>
            <div style="font-weight:800;font-size:13.5px;margin-top:4px;">${esc(h.judul)}</div>
            <div style="font-size:11.5px;opacity:.84;margin:3px 0;">${esc(h.penulis)} · <b>${esc(h.jurnal)}</b> (${esc(h.tahun)})</div>
            ${h.doi ? `<div style="font-size:10.5px;opacity:.75;margin-bottom:6px;">DOI: ${esc(h.doi)}</div>` : ""}
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="mz-exp-cover-edit-btn" onclick="mzPnSimpanOnlineHit(${i})">＋ Simpan ke Pustaka</button>
              ${h.url ? `<a href="${esc(h.url)}" target="_blank" rel="noopener" class="mz-exp-cover-reset-btn" style="text-decoration:none;display:inline-flex;align-items:center;padding:5px 10px;font-size:11.5px;">📄 Buka Artikel</a>` : ""}
            </div>
          </div>`;
        }).join("");
      }
    } catch (e) {
      if (out) out.innerHTML = "Gagal menarik OAI-PMH (" + esc(e.message || e) + "). Umumnya karena server jurnal memblokir CORS browser; gunakan <b>Cari Global</b> atau <b>Garuda</b> sebagai alternatif.";
    }
  };

  /* ---- 2. Extend Statistik: Normalitas & Mann-Whitney U ---- */
  const prevSwitch = window.mzPnStatSwitchMode;
  window.mzPnStatSwitchMode = function () {
    if (typeof prevSwitch === "function") prevSwitch();
    const mode = (document.getElementById("mzStatMode") || {}).value || "";
    const lblA = document.getElementById("mzStatLblA");
    const lblB = document.getElementById("mzStatLblB");
    const wrapB = document.getElementById("mzStatWrapB");
    const wrapMax = document.getElementById("mzStatWrapMax");
    if (mode === "normalitas") {
      if (lblA) lblA.textContent = "Data Nilai Sampel (minimal 4 angka, pisah spasi/koma)";
      if (wrapB) wrapB.style.display = "none";
      if (wrapMax) wrapMax.style.display = "none";
    } else if (mode === "mannwhitney") {
      if (lblA) lblA.textContent = "Kelompok 1 (Kontrol)";
      if (lblB) lblB.textContent = "Kelompok 2 (Eksperimen)";
      if (wrapB) wrapB.style.display = "flex";
      if (wrapMax) wrapMax.style.display = "none";
    }
  };

  const _prevStatSwitch2 = window.mzPnStatSwitchMode;
  window.mzPnStatSwitchMode = function () {
    if (typeof _prevStatSwitch2 === "function") _prevStatSwitch2();
    const mode = (document.getElementById("mzStatMode") || {}).value || "";
    const lblA = document.getElementById("mzStatLblA");
    const lblB = document.getElementById("mzStatLblB");
    const wrapB = document.getElementById("mzStatWrapB");
    const wrapMax = document.getElementById("mzStatWrapMax");
    if (mode === "chisquare") {
      if (lblA) lblA.textContent = "Tabel Kontingensi (1 baris = 1 kategori baris, kolom dipisah spasi/koma/tab)";
      if (wrapB) wrapB.style.display = "none";
      if (wrapMax) wrapMax.style.display = "none";
    } else if (mode === "wilcoxon") {
      if (lblA) lblA.textContent = "Data Pre-test / Sebelum";
      if (lblB) lblB.textContent = "Data Post-test / Sesudah";
      if (wrapB) wrapB.style.display = "flex";
      if (wrapMax) wrapMax.style.display = "none";
    } else if (mode === "kruskal" || mode === "levene") {
      if (lblA) lblA.textContent = "Data Kelompok (tiap kelompok dipisah 1 baris kosong)";
      if (wrapB) wrapB.style.display = "none";
      if (wrapMax) wrapMax.style.display = "none";
    } else if (mode === "spearman") {
      if (lblA) lblA.textContent = "Variabel X (pisahkan spasi, koma, atau enter)";
      if (lblB) lblB.textContent = "Variabel Y (jumlah sama dengan X)";
      if (wrapB) wrapB.style.display = "flex";
      if (wrapMax) wrapMax.style.display = "none";
    } else if (mode === "regmulti" || mode === "asumsi") {
      if (lblA) lblA.textContent = "Matriks Data (tiap baris: X1 X2 ... Y, kolom terakhir = Y)";
      if (wrapB) wrapB.style.display = "none";
      if (wrapMax) wrapMax.style.display = "none";
    }
  };

  function mzGammaLn(z) {
    const c = [76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,0.1208650973866179e-2,-0.5395239384953e-5];
    let x = z, y = z, tmp = x + 5.5;
    tmp -= (x + 0.5) * Math.log(tmp);
    let ser = 1.000000000190015;
    for (let j = 0; j <= 5; j++) ser += c[j] / ++y;
    return -tmp + Math.log(2.5066282746310005 * ser / x);
  }
  function mzChiSqP(x, df) {
    if (x <= 0 || df <= 0) return 1;
    // Regularized upper incomplete gamma via series/continued fraction
    const a = df / 2, xx = x / 2;
    if (xx < a + 1) {
      let sum = 1 / a, del = sum, ap = a;
      for (let n = 1; n <= 200; n++) {
        ap++; del *= xx / ap; sum += del;
        if (Math.abs(del) < Math.abs(sum) * 1e-10) break;
      }
      return Math.max(0, Math.min(1, 1 - sum * Math.exp(-xx + a * Math.log(xx) - mzGammaLn(a))));
    }
    let b = xx + 1 - a, c = 1 / 1e-30, d = 1 / b, h = d;
    for (let i = 1; i <= 200; i++) {
      const an = -i * (i - a);
      b += 2;
      d = an * d + b; if (Math.abs(d) < 1e-30) d = 1e-30;
      c = b + an / c; if (Math.abs(c) < 1e-30) c = 1e-30;
      d = 1 / d;
      const del = d * c; h *= del;
      if (Math.abs(del - 1) < 1e-10) break;
    }
    return Math.max(0, Math.min(1, Math.exp(-xx + a * Math.log(xx) - mzGammaLn(a)) * h));
  }
  function mzAssignRanks(vals) {
    const idx = vals.map(function (v, i) { return { v: v, i: i }; }).sort(function (a, b) { return a.v - b.v; });
    const ranks = new Array(vals.length);
    let i = 0;
    while (i < idx.length) {
      let j = i;
      while (j + 1 < idx.length && idx[j + 1].v === idx[i].v) j++;
      const avg = (i + j + 2) / 2;
      for (let k = i; k <= j; k++) ranks[idx[k].i] = avg;
      i = j + 1;
    }
    return ranks;
  }
  function mzSplitGroups(raw) {
    return String(raw || "").trim().split(/\n\s*\n+/).map(function (blk) {
      return parseNums(blk);
    }).filter(function (g) { return g.length > 0; });
  }
  function mzInvertMatrix(M) {
    const n = M.length;
    const A = M.map(function (row, i) {
      return row.slice().concat(M.map(function (_, j) { return i === j ? 1 : 0; }));
    });
    for (let i = 0; i < n; i++) {
      let piv = i;
      for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[piv][i])) piv = r;
      if (Math.abs(A[piv][i]) < 1e-12) return null;
      const tmp = A[i]; A[i] = A[piv]; A[piv] = tmp;
      const div = A[i][i];
      for (let c = 0; c < 2 * n; c++) A[i][c] /= div;
      for (let r = 0; r < n; r++) {
        if (r === i) continue;
        const fac = A[r][i];
        for (let c = 0; c < 2 * n; c++) A[r][c] -= fac * A[i][c];
      }
    }
    return A.map(function (row) { return row.slice(n); });
  }
  function mzRenderStatBox(title, lines, concl) {
    return `<div style="border-radius:12px;border:1px solid var(--pk-border-strong,var(--pk-border));padding:12px;background:var(--pk-surface-2);color:var(--pk-ink);font-size:12.5px;line-height:1.55;">
      <div style="font-weight:800;color:var(--pk-accent);margin-bottom:6px;">${title}</div>
      ${lines.map(function (l) { return "<div>" + l + "</div>"; }).join("")}
      ${concl ? '<div style="margin-top:6px;"><b>Kesimpulan:</b> ' + concl + "</div>" : ""}
    </div>`;
  }

  window.mzPnStatBuatSkrip = function (lang) {
    const mode = (document.getElementById("mzStatMode") || {}).value || "deskriptif";
    const rawA = ((document.getElementById("mzStatA") || {}).value || "").trim();
    const rawB = ((document.getElementById("mzStatB") || {}).value || "").trim();
    const out = document.getElementById("mzStatAiOut");
    const aNums = parseNums(rawA);
    const bNums = parseNums(rawB);
    let code = "", fname = "analisis_santri_ai." + (lang === "spss" ? "sps" : (lang === "r" ? "R" : "py"));

    if (lang === "python") {
      code = "# Skrip Analisis Statistik Eksak — Santri AI (Google Colab / Python)\n" +
        "# Uji dipilih: " + mode + "\n" +
        "import numpy as np\nfrom scipy import stats\n\n" +
        "data_a = np.array([" + aNums.join(", ") + "], dtype=float)\n" +
        (bNums.length ? "data_b = np.array([" + bNums.join(", ") + "], dtype=float)\n" : "") + "\n" +
        "print('N =', len(data_a), '| Mean =', round(data_a.mean(), 4), '| SD =', round(data_a.std(ddof=1), 4))\n" +
        "if len(data_a) >= 3:\n    sw, p_sw = stats.shapiro(data_a)\n    print(f'Shapiro-Wilk: W={sw:.4f}, p={p_sw:.4f}')\n" +
        (mode === "paired" && bNums.length ? "t, p = stats.ttest_rel(data_a, data_b)\nw, pw = stats.wilcoxon(data_a, data_b)\nprint(f'Paired t={t:.4f}, p={p:.4f} | Wilcoxon W={w:.4f}, p={pw:.4f}')\n" : "") +
        (mode === "indep" && bNums.length ? "t, p = stats.ttest_ind(data_a, data_b, equal_var=False)\nu, pu = stats.mannwhitneyu(data_a, data_b)\nprint(f'Welch t={t:.4f}, p={p:.4f} | Mann-Whitney U={u:.4f}, p={pu:.4f}')\n" : "") +
        (mode === "korelasi" || mode === "spearman" ? (bNums.length ? "r, pr = stats.pearsonr(data_a, data_b)\nrho, ps = stats.spearmanr(data_a, data_b)\nprint(f'Pearson r={r:.4f} (p={pr:.4f}) | Spearman rho={rho:.4f} (p={ps:.4f}')\n" : "") : "");
    } else if (lang === "r") {
      code = "# Skrip Analisis Statistik Eksak — Santri AI (R / RStudio)\n" +
        "# Uji dipilih: " + mode + "\n\n" +
        "a <- c(" + aNums.join(", ") + ")\n" +
        (bNums.length ? "b <- c(" + bNums.join(", ") + ")\n" : "") +
        "summary(a); sd(a)\n" +
        "if (length(a) >= 3) print(shapiro.test(a))\n" +
        (mode === "paired" && bNums.length ? "print(t.test(a, b, paired=TRUE))\nprint(wilcox.test(a, b, paired=TRUE))\n" : "") +
        (mode === "indep" && bNums.length ? "print(t.test(a, b))\nprint(wilcox.test(a, b))\n" : "") +
        (bNums.length && (mode === "korelasi" || mode === "spearman") ? "print(cor.test(a, b, method='pearson'))\nprint(cor.test(a, b, method='spearman'))\n" : "");
    } else {
      const rows = (bNums.length ? aNums.map(function (v, i) { return v + " " + (bNums[i] != null ? bNums[i] : ""); }) : aNums.map(String)).join("\n");
      code = "* Sintaks SPSS Eksak — Santri AI (File > New > Syntax).\n" +
        "DATA LIST FREE / varA" + (bNums.length ? " varB" : "") + ".\n" +
        "BEGIN DATA.\n" + rows + "\nEND DATA.\n\n" +
        "DESCRIPTIVES VARIABLES=varA" + (bNums.length ? " varB" : "") + ".\n" +
        "EXAMINE VARIABLES=varA /PLOT NPPLOT.\n" +
        (mode === "paired" && bNums.length ? "T-TEST PAIRS=varA WITH varB (PAIRED).\nNPAR TESTS /WILCOXON=varA WITH varB (PAIRED).\n" : "") +
        (mode === "korelasi" && bNums.length ? "CORRELATIONS /VARIABLES=varA varB /PRINT=TWOTAIL.\nNONPAR CORR /VARIABLES=varA varB /PRINT=SPEARMAN.\n" : "") +
        "EXECUTE.\n";
    }

    if (out) {
      out.style.display = "block";
      out.innerHTML = '<div class="mz-pn-mx-ai-out"><div class="mz-pn-mx-ai-head"><strong>⚙ Skrip Eksak ' + esc(lang.toUpperCase()) + ' (' + esc(fname) + ')</strong>' +
        '<div style="display:flex;gap:6px;">' +
        '<button type="button" class="mz-pn-mx-btn is-primary" onclick="navigator.clipboard?.writeText(document.getElementById(\'mzStatScriptPre\')?.textContent||\'\');toast(\'Skrip disalin!\')">Salin</button>' +
        '<button type="button" class="mz-pn-mx-btn" onclick="this.closest(\'.mz-pn-mx-ai-out\').parentElement.style.display=\'none\'">Tutup</button></div></div>' +
        '<pre id="mzStatScriptPre" style="margin:0;padding:10px;border-radius:8px;background:var(--pk-bg);border:1px solid var(--pk-border);overflow-x:auto;font-size:11.5px;line-height:1.45;">' + esc(code) + '</pre></div>';
    }
    toast("Skrip " + lang.toUpperCase() + " siap disalin!");
  };

  window.mzPnStatAutoUjiAI = async function () {
    const mode = (document.getElementById("mzStatMode") || {}).value || "otomatis";
    const rawA = (document.getElementById("mzStatA") || {}).value || "";
    const rawB = (document.getElementById("mzStatB") || {}).value || "";
    const tujuan = (document.getElementById("mzStatTujuan") || {}).value || "";
    const out = document.getElementById("mzStatAiOut");
    if (!rawA.trim()) {
      toast("Masukkan data angka / tabel di kolom Data A terlebih dahulu.");
      return;
    }

    // POLA HIBRIDA: Jalankan kalkulator eksak JS LOKAL terlebih dahulu agar angka 100% akurat!
    try {
      if (typeof window.mzPnStatHitung === "function") window.mzPnStatHitung();
    } catch (e) {}
    const hasilLokal = window.__mzStatPlainText || "";

    if (out) {
      out.style.display = "block";
      out.innerHTML = '<div style="padding:12px;border-radius:10px;border:1px solid var(--pk-border);background:var(--pk-surface-2);font-size:12px;"><em>⏳ Mode Hibrida: angka eksak sudah dihitung lokal. AI sedang memverifikasi asumsi, keputusan hipotesis &amp; menyusun Narasi Bab IV...</em></div>';
    }

    const prompt = "Anda adalah pakar metodologi penelitian & statistik akademik (Mode Hibrida Anti-Halusinasi).\n" +
      "ATURAN KETAT:\n" +
      "- JANGAN PERNAH mengubah, menebak ulang, atau mengarang angka statistik (t, F, p-value, R², VIF, Durbin-Watson, W, H, U, χ², ρ, Mean, SD) yang sudah tercantum di HASIL HITUNG LOKAL JS di bawah.\n" +
      "- Kutip angka dari HASIL HITUNG LOKAL JS secara persis (verbatim).\n\n" +
      "Mode uji: " + mode + "\n" +
      (tujuan ? "Tujuan Penelitian: " + tujuan + "\n" : "") +
      (hasilLokal ? ("HASIL HITUNG LOKAL JS (SUMBER KEBENARAN ANGKA 100%):\n" + hasilLokal.slice(0, 2200) + "\n\n") : "") +
      "DATA A (sampel ringkas):\n" + rawA.slice(0, 2200) + "\n" +
      (rawB.trim() ? ("DATA B (sampel ringkas):\n" + rawB.slice(0, 1500) + "\n") : "") +
      "\nSajikan dalam 5 bagian singkat & tajam berbahasa Indonesia:\n" +
      "1. **Validasi Jenis Uji & Asumsi** (apakah uji ini tepat? apa asumsi yang perlu dicek?)\n" +
      "2. **Ringkasan Angka Kunci** (salin persis dari hasil hitung lokal JS)\n" +
      "3. **Keputusan Hipotesis** (α = 0,05: H₀ diterima / ditolak)\n" +
      "4. **Narasi Bab IV Siap Salin** (1–2 paragraf akademik rapi format jurnal/skripsi)\n" +
      "5. **Langkah Lanjutan** (apakah perlu post-hoc, SPSS/Python/R, atau uji alternatif)";

    try {
      let raw = "";
      if (typeof window.MZApiBridge !== "undefined" && typeof window.MZApiBridge.tanyaAI === "function") {
        const res = await window.MZApiBridge.tanyaAI(prompt, { maxTokens: 1200 });
        raw = String((res && (res.jawaban || res.hasil || res.text || res)) || "").trim();
      } else if (typeof window.mzAskAiGlobal === "function") {
        raw = String(await window.mzAskAiGlobal(prompt) || "").trim();
      } else {
        throw new Error("Jembatan AI belum siap. Pastikan koneksi Worker aktif.");
      }
      if (out) {
        out.innerHTML = '<div class="mz-pn-mx-ai-out"><div class="mz-pn-mx-ai-head"><strong>✦ Analisis Hibrida Terverifikasi &amp; Narasi Bab IV</strong>' +
          '<button type="button" class="mz-pn-mx-btn" onclick="this.closest(\'.mz-pn-mx-ai-out\').parentElement.style.display=\'none\'">Tutup</button></div>' +
          '<div class="mz-pn-mx-ai-body markdown-output">' + (window.mzRenderMd ? window.mzRenderMd(raw) : esc(raw).replace(/\n/g, "<br>")) + '</div></div>';
      }
    } catch (e) {
      if (out) out.innerHTML = '<div style="padding:10px;border-radius:10px;color:#b71c1c;border:1px solid rgba(183,28,28,.35);background:var(--pk-surface-2);font-size:12px;">Gagal menjalankan Uji Otomatis AI: ' + esc(e.message || e) + '</div>';
    }
  };

  const prevHitung = window.mzPnStatHitung;
  window.mzPnStatHitung = function () {
    const mode = (document.getElementById("mzStatMode") || {}).value || "";
    const out = document.getElementById("mzStatOut");
    const rawA = (document.getElementById("mzStatA") || {}).value || "";
    const rawB = (document.getElementById("mzStatB") || {}).value || "";

    if (mode === "normalitas" && out) {
      const a = parseNums(rawA);
      if (a.length < 4) { out.innerHTML = "Masukkan minimal 4 angka valid untuk uji normalitas."; return; }
      const n = a.length, m = mean(a), sd = stdPop(a);
      if (sd === 0) { out.innerHTML = "Semua nilai identik (SD = 0)."; return; }
      const skew = a.reduce(function (s, x) { return s + Math.pow((x - m) / sd, 3); }, 0) / n;
      const kurt = (a.reduce(function (s, x) { return s + Math.pow((x - m) / sd, 4); }, 0) / n) - 3;
      const jb = (n / 6) * (skew * skew + (kurt * kurt) / 4);
      // Chi-square df=2 survival function is exactly exp(-x / 2)
      const pVal = Math.exp(-jb / 2);
      const ok = pVal >= 0.05;
      window.__mzStatPlainText = "Uji Normalitas (Jarque-Bera)\nN: " + n + "\nSkewness: " + fmt(skew, 3) + "\nExcess Kurtosis: " + fmt(kurt, 3) + "\nNilai JB: " + fmt(jb, 3) + "\np-value: " + fmt(pVal, 4) + "\nStatus: " + (ok ? "NORMAL (p >= 0,05)" : "TIDAK NORMAL (p < 0,05)");
      out.innerHTML = `<div style="border-radius:12px;border:1px solid var(--mz-lux-edge,rgba(201,161,72,.3));padding:12px;background:var(--mz-lux-card,rgba(0,0,0,.2));font-size:12.5px;">
        <div style="font-weight:800;color:var(--mz-lux-accent,#e0b85a);margin-bottom:6px;">Uji Normalitas (Skewness, Kurtosis &amp; Jarque-Bera)</div>
        <div>N = <b>${n}</b> · Skewness = <b>${fmt(skew, 3)}</b> · Excess Kurtosis = <b>${fmt(kurt, 3)}</b></div>
        <div>Nilai JB = <b>${fmt(jb, 3)}</b> · p-value = <b>${fmt(pVal, 4)}</b></div>
        <div style="margin-top:6px;"><b>Kesimpulan:</b> ${ok ? "<span style='color:#16a34a;font-weight:700;'>Data Berdistribusi Normal (p ≥ 0,05)</span> — cocok lanjut Uji-t / ANOVA." : "<span style='color:#f59e0b;font-weight:700;'>Data Tidak Normal (p < 0,05)</span> — disarankan pakai Uji Mann-Whitney U."}</div>
      </div>`;
      return;
    }

    if (mode === "mannwhitney" && out) {
      const a = parseNums(rawA), b = parseNums(rawB);
      if (a.length < 2 || b.length < 2) { out.innerHTML = "Masing-masing kelompok minimal 2 data."; return; }
      const n1 = a.length, n2 = b.length;
      const pooled = a.map(function (v) { return { v: v, g: 1 }; }).concat(b.map(function (v) { return { v: v, g: 2 }; }));
      pooled.sort(function (x, y) { return x.v - y.v; });
      // Assign average ranks for ties
      let i = 0;
      while (i < pooled.length) {
        let j = i;
        while (j + 1 < pooled.length && pooled[j + 1].v === pooled[i].v) j++;
        const avgRank = (i + j + 2) / 2;
        for (let k = i; k <= j; k++) pooled[k].r = avgRank;
        i = j + 1;
      }
      const R1 = pooled.filter(function (x) { return x.g === 1; }).reduce(function (s, x) { return s + x.r; }, 0);
      const U1 = n1 * n2 + (n1 * (n1 + 1)) / 2 - R1;
      const U2 = n1 * n2 - U1;
      const U = Math.min(U1, U2);
      const mu = (n1 * n2) / 2;
      const sigma = Math.sqrt((n1 * n2 * (n1 + n2 + 1)) / 12);
      const z = sigma === 0 ? 0 : (U - mu) / sigma;
      const pVal = Math.max(0, Math.min(1, 2 * (1 - normCdf(Math.abs(z)))));
      const sig = pVal < 0.05;
      window.__mzStatPlainText = "Uji Mann-Whitney U\nN1: " + n1 + " | N2: " + n2 + "\nU1: " + fmt(U1, 1) + " | U2: " + fmt(U2, 1) + " | U: " + fmt(U, 1) + "\nz: " + fmt(z, 3) + "\np-value (2-tailed): " + fmt(pVal, 4);
      out.innerHTML = `<div style="border-radius:12px;border:1px solid var(--mz-lux-edge,rgba(201,161,72,.3));padding:12px;background:var(--mz-lux-card,rgba(0,0,0,.2));font-size:12.5px;">
        <div style="font-weight:800;color:var(--mz-lux-accent,#e0b85a);margin-bottom:6px;">Uji Non-Parametrik Mann-Whitney U</div>
        <div>N1 = <b>${n1}</b> · N2 = <b>${n2}</b> · Rank Sum R1 = <b>${fmt(R1, 1)}</b></div>
        <div>U1 = <b>${fmt(U1, 1)}</b> · U2 = <b>${fmt(U2, 1)}</b> · U = <b>${fmt(U, 1)}</b></div>
        <div>Nilai z = <b>${fmt(z, 3)}</b> · p-value (2-tailed) ≈ <b>${fmt(pVal, 4)}</b></div>
        <div style="margin-top:6px;"><b>Interpretasi:</b> ${sig ? "Signifikan (p < 0,05): terdapat perbedaan bermakna antara kedua kelompok." : "Tidak signifikan (p ≥ 0,05)."}</div>
      </div>`;
      return;
    }

    if (mode === "chisquare" && out) {
      const mat = String(rawA || "").trim().split(/\n+/).map(function (ln) {
        return ln.trim().split(/[\s,;|\t]+/).map(Number).filter(function (v) { return !isNaN(v) && v >= 0; });
      }).filter(function (r) { return r.length >= 2; });
      if (mat.length < 2) { out.innerHTML = "Masukkan tabel kontingensi minimal 2 baris × 2 kolom."; return; }
      const cols = Math.min.apply(null, mat.map(function (r) { return r.length; }));
      const rows = mat.map(function (r) { return r.slice(0, cols); });
      const rowSums = rows.map(function (r) { return r.reduce(function (s, v) { return s + v; }, 0); });
      const colSums = [];
      for (let c = 0; c < cols; c++) colSums.push(rows.reduce(function (s, r) { return s + r[c]; }, 0));
      const grand = rowSums.reduce(function (s, v) { return s + v; }, 0);
      if (grand <= 0) { out.innerHTML = "Total frekuensi harus lebih dari 0."; return; }
      let chi2 = 0;
      for (let r = 0; r < rows.length; r++) {
        for (let c = 0; c < cols; c++) {
          const exp = (rowSums[r] * colSums[c]) / grand;
          if (exp > 0) chi2 += Math.pow(rows[r][c] - exp, 2) / exp;
        }
      }
      const df = (rows.length - 1) * (cols - 1);
      const pVal = mzChiSqP(chi2, df);
      const cramer = Math.sqrt(chi2 / (grand * Math.max(1, Math.min(rows.length - 1, cols - 1))));
      const sig = pVal < 0.05;
      window.__mzStatPlainText = "Uji Chi-Square\nTabel: " + rows.length + "x" + cols + " (N=" + grand + ")\nChi-Square: " + fmt(chi2, 3) + "\ndf: " + df + "\np-value: " + fmt(pVal, 4) + "\nCramer's V: " + fmt(cramer, 3);
      out.innerHTML = mzRenderStatBox("Uji Chi-Square (χ² Independensi)", [
        "Ukuran Tabel = <b>" + rows.length + " × " + cols + "</b> · Total N = <b>" + grand + "</b>",
        "χ² hitung = <b>" + fmt(chi2, 3) + "</b> · df = <b>" + df + "</b> · p-value ≈ <b>" + fmt(pVal, 4) + "</b>",
        "Effect Size (Cramér's V) = <b>" + fmt(cramer, 3) + "</b>"
      ], sig ? "Signifikan (p < 0,05): terdapat hubungan bermakna antar kedua variabel." : "Tidak signifikan (p ≥ 0,05): tidak ada bukti hubungan bermakna.");
      return;
    }

    if (mode === "wilcoxon" && out) {
      const a = parseNums(rawA), b = parseNums(rawB);
      const n = Math.min(a.length, b.length);
      if (n < 3) { out.innerHTML = "Masukkan minimal 3 pasang data pada Data A &amp; Data B."; return; }
      const diffs = [];
      for (let i = 0; i < n; i++) {
        const d = b[i] - a[i];
        if (d !== 0) diffs.push({ d: d, ad: Math.abs(d) });
      }
      if (!diffs.length) { out.innerHTML = "Seluruh pasangan bernilai identik (selisih = 0)."; return; }
      const ranks = mzAssignRanks(diffs.map(function (x) { return x.ad; }));
      let wPos = 0, wNeg = 0;
      diffs.forEach(function (x, i) { if (x.d > 0) wPos += ranks[i]; else wNeg += ranks[i]; });
      const W = Math.min(wPos, wNeg);
      const nr = diffs.length;
      const mu = nr * (nr + 1) / 4;
      const sd = Math.sqrt(nr * (nr + 1) * (2 * nr + 1) / 24);
      const z = sd === 0 ? 0 : (W - mu) / sd;
      const pVal = Math.max(0, Math.min(1, 2 * (1 - normCdf(Math.abs(z)))));
      const sig = pVal < 0.05;
      window.__mzStatPlainText = "Uji Wilcoxon Signed-Rank\nN pasangan aktif: " + nr + "\nW+: " + fmt(wPos, 1) + " | W-: " + fmt(wNeg, 1) + " | W: " + fmt(W, 1) + "\nz: " + fmt(z, 3) + "\np-value: " + fmt(pVal, 4);
      out.innerHTML = mzRenderStatBox("Uji Non-Parametrik Wilcoxon Signed-Rank", [
        "N pasangan = <b>" + n + "</b> (tanpa selisih nol = <b>" + nr + "</b>)",
        "W+ = <b>" + fmt(wPos, 1) + "</b> · W− = <b>" + fmt(wNeg, 1) + "</b> · W = <b>" + fmt(W, 1) + "</b>",
        "z = <b>" + fmt(z, 3) + "</b> · p-value (2-tailed) ≈ <b>" + fmt(pVal, 4) + "</b>"
      ], sig ? "Signifikan (p < 0,05): terdapat perbedaan bermakna sebelum &amp; sesudah." : "Tidak signifikan (p ≥ 0,05).");
      return;
    }

    if (mode === "kruskal" && out) {
      const groups = mzSplitGroups(rawA);
      if (groups.length < 2) { out.innerHTML = "Pisahkan minimal 2 kelompok dengan 1 baris kosong."; return; }
      const pooled = [];
      groups.forEach(function (g, gi) { g.forEach(function (v) { pooled.push({ v: v, g: gi }); }); });
      const N = pooled.length;
      if (N < 4) { out.innerHTML = "Total data terlalu sedikit."; return; }
      const ranks = mzAssignRanks(pooled.map(function (x) { return x.v; }));
      const sumR = groups.map(function () { return 0; });
      pooled.forEach(function (x, i) { sumR[x.g] += ranks[i]; });
      let term = 0;
      groups.forEach(function (g, gi) { term += (sumR[gi] * sumR[gi]) / g.length; });
      const H = (12 / (N * (N + 1))) * term - 3 * (N + 1);
      const df = groups.length - 1;
      const pVal = mzChiSqP(Math.max(0, H), df);
      const sig = pVal < 0.05;
      window.__mzStatPlainText = "Uji Kruskal-Wallis H\nKelompok: " + groups.length + " | N total: " + N + "\nH: " + fmt(H, 3) + "\ndf: " + df + "\np-value: " + fmt(pVal, 4);
      out.innerHTML = mzRenderStatBox("Uji Non-Parametrik Kruskal-Wallis H", [
        "Jumlah Kelompok = <b>" + groups.length + "</b> · Total N = <b>" + N + "</b>",
        "Statistik H = <b>" + fmt(H, 3) + "</b> · df = <b>" + df + "</b> · p-value ≈ <b>" + fmt(pVal, 4) + "</b>"
      ], sig ? "Signifikan (p < 0,05): minimal ada satu kelompok berbeda bermakna." : "Tidak signifikan (p ≥ 0,05).");
      return;
    }

    if (mode === "spearman" && out) {
      const a = parseNums(rawA), b = parseNums(rawB);
      const n = Math.min(a.length, b.length);
      if (n < 3) { out.innerHTML = "Masukkan minimal 3 pasang data pada Data A &amp; Data B."; return; }
      const rx = mzAssignRanks(a.slice(0, n));
      const ry = mzAssignRanks(b.slice(0, n));
      const mx = mean(rx), my = mean(ry);
      let num = 0, dx = 0, dy = 0;
      for (let i = 0; i < n; i++) {
        const vx = rx[i] - mx, vy = ry[i] - my;
        num += vx * vy; dx += vx * vx; dy += vy * vy;
      }
      const rho = (dx === 0 || dy === 0) ? 0 : num / Math.sqrt(dx * dy);
      const tVal = Math.abs(rho) >= 1 ? 99 : rho * Math.sqrt((n - 2) / Math.max(1e-9, 1 - rho * rho));
      const pVal = Math.max(0, Math.min(1, 2 * (1 - normCdf(Math.abs(tVal)))));
      const sig = pVal < 0.05;
      window.__mzStatPlainText = "Korelasi Rank Spearman\nN: " + n + "\nrho: " + fmt(rho, 4) + "\nt-hitung: " + fmt(tVal, 3) + "\np-value: " + fmt(pVal, 4);
      out.innerHTML = mzRenderStatBox("Korelasi Rank Spearman (ρ)", [
        "N = <b>" + n + "</b> · Koefisien ρ = <b>" + fmt(rho, 4) + "</b>",
        "t-hitung ≈ <b>" + fmt(tVal, 3) + "</b> · p-value (2-tailed) ≈ <b>" + fmt(pVal, 4) + "</b>"
      ], sig ? "Signifikan (p < 0,05): hubungan monoton bermakna (" + (rho > 0 ? "positif" : "negatif") + ")." : "Tidak signifikan (p ≥ 0,05).");
      return;
    }

    if (mode === "regmulti" && out) {
      const rows = String(rawA || "").trim().split(/\n+/).map(function (ln) {
        return ln.trim().split(/[\s,;|\t]+/).map(Number).filter(function (v) { return !isNaN(v); });
      }).filter(function (r) { return r.length >= 3; });
      if (rows.length < 4) { out.innerHTML = "Masukkan minimal 4 baris data dengan format: <code>X1 X2 Y</code>."; return; }
      const pCols = rows[0].length - 1;
      const X = rows.map(function (r) { return [1].concat(r.slice(0, pCols)); });
      const Y = rows.map(function (r) { return r[pCols]; });
      const n = rows.length, k = pCols + 1;
      const XtX = Array.from({ length: k }, function () { return new Array(k).fill(0); });
      const XtY = new Array(k).fill(0);
      for (let i = 0; i < n; i++) {
        for (let a = 0; a < k; a++) {
          XtY[a] += X[i][a] * Y[i];
          for (let b = 0; b < k; b++) XtX[a][b] += X[i][a] * X[i][b];
        }
      }
      const inv = mzInvertMatrix(XtX);
      if (!inv) { out.innerHTML = "Matriks singular (terjadi multikolinearitas sempurna antar variabel X)."; return; }
      const beta = inv.map(function (row) { return row.reduce(function (s, v, j) { return s + v * XtY[j]; }, 0); });
      const yBar = mean(Y);
      let sse = 0, sst = 0;
      for (let i = 0; i < n; i++) {
        const yHat = X[i].reduce(function (s, v, j) { return s + v * beta[j]; }, 0);
        sse += Math.pow(Y[i] - yHat, 2);
        sst += Math.pow(Y[i] - yBar, 2);
      }
      const r2 = sst === 0 ? 0 : Math.max(0, 1 - sse / sst);
      const adjR2 = n > k ? 1 - ((1 - r2) * (n - 1) / (n - k)) : r2;
      const eq = "Y = " + fmt(beta[0], 3) + beta.slice(1).map(function (b, idx) {
        return (b >= 0 ? " + " : " − ") + fmt(Math.abs(b), 3) + "·X" + (idx + 1);
      }).join("");
      window.__mzStatPlainText = "Regresi Linear Berganda\nN: " + n + " | Prediktor: " + pCols + "\nPersamaan: " + eq + "\nR^2: " + fmt(r2, 4) + " | Adjusted R^2: " + fmt(adjR2, 4);
      out.innerHTML = mzRenderStatBox("Regresi Linear Berganda (OLS)", [
        "N = <b>" + n + "</b> · Jumlah prediktor X = <b>" + pCols + "</b>",
        "Persamaan: <code>" + eq + "</code>",
        "R² = <b>" + fmt(r2, 4) + "</b> (" + fmt(r2 * 100, 1) + "%) · Adjusted R² = <b>" + fmt(adjR2, 4) + "</b>"
      ], "Model menjelaskan <b>" + fmt(r2 * 100, 1) + "%</b> variasi variabel Y. Gunakan <b>✦ Uji Otomatis AI</b> untuk uji parsial (t) &amp; Narasi Bab IV.");
      return;
    }

    if (mode === "levene" && out) {
      const groups = mzSplitGroups(rawA).filter(function (g) { return g.length >= 2; });
      if (groups.length < 2) { out.innerHTML = "Masukkan minimal 2 kelompok (masing-masing ≥ 2 angka), dipisah 1 baris kosong."; return; }
      const zGroups = groups.map(function (g) {
        const m = mean(g);
        return g.map(function (v) { return Math.abs(v - m); });
      });
      const allZ = zGroups.reduce(function (acc, g) { return acc.concat(g); }, []);
      const N = allZ.length, k = zGroups.length;
      const zBar = mean(allZ);
      let ssb = 0, ssw = 0;
      zGroups.forEach(function (zg) {
        const gm = mean(zg);
        ssb += zg.length * Math.pow(gm - zBar, 2);
        zg.forEach(function (z) { ssw += Math.pow(z - gm, 2); });
      });
      const df1 = k - 1, df2 = N - k;
      const F = ssw === 0 ? 0 : (ssb / df1) / (ssw / df2);
      const pVal = mzChiSqP(F * df1, df1);
      const hom = pVal >= 0.05;
      window.__mzStatPlainText = "Uji Homogenitas Levene\nKelompok: " + k + " | N: " + N + "\nF: " + fmt(F, 3) + " | df1=" + df1 + ", df2=" + df2 + "\np-value: " + fmt(pVal, 4);
      out.innerHTML = mzRenderStatBox("Uji Homogenitas Varians (Levene)", [
        "Jumlah Kelompok = <b>" + k + "</b> · N total = <b>" + N + "</b>",
        "F hitung = <b>" + fmt(F, 3) + "</b> · df = (" + df1 + ", " + df2 + ") · p-value ≈ <b>" + fmt(pVal, 4) + "</b>"
      ], hom ? "<span style='color:#16a34a;font-weight:700;'>Varians Homogen (p ≥ 0,05)</span> — asumsi homogenitas terpenuhi." : "<span style='color:#f59e0b;font-weight:700;'>Varians Tidak Homogen (p < 0,05)</span> — pertimbangkan uji non-parametrik.");
      return;
    }

    if (mode === "asumsi" && out) {
      const rows = String(rawA || "").trim().split(/\n+/).map(function (ln) {
        return ln.trim().split(/[\s,;|\t]+/).map(Number).filter(function (v) { return !isNaN(v); });
      }).filter(function (r) { return r.length >= 3; });
      if (rows.length < 5) { out.innerHTML = "Masukkan minimal 5 baris data dengan format: <code>X1 X2 ... Y</code>."; return; }
      const pCols = rows[0].length - 1;
      const X = rows.map(function (r) { return [1].concat(r.slice(0, pCols)); });
      const Y = rows.map(function (r) { return r[pCols]; });
      const n = rows.length, k = pCols + 1;
      const XtX = Array.from({ length: k }, function () { return new Array(k).fill(0); });
      const XtY = new Array(k).fill(0);
      for (let i = 0; i < n; i++) {
        for (let a = 0; a < k; a++) {
          XtY[a] += X[i][a] * Y[i];
          for (let b = 0; b < k; b++) XtX[a][b] += X[i][a] * X[i][b];
        }
      }
      const inv = mzInvertMatrix(XtX);
      if (!inv) { out.innerHTML = "Matriks singular — multikolinearitas sempurna terdeteksi (VIF = ∞)."; return; }
      const beta = inv.map(function (row) { return row.reduce(function (s, v, j) { return s + v * XtY[j]; }, 0); });
      const res = Y.map(function (yv, i) { return yv - X[i].reduce(function (s, v, j) { return s + v * beta[j]; }, 0); });

      // Durbin-Watson exact
      let dwNum = 0, dwDen = 0;
      for (let i = 0; i < res.length; i++) {
        dwDen += res[i] * res[i];
        if (i > 0) dwNum += Math.pow(res[i] - res[i - 1], 2);
      }
      const dw = dwDen === 0 ? 2 : (dwNum / dwDen);

      // VIF & Tolerance per predictor Xj via auxiliary OLS regression
      const vifLines = [];
      let allVifOk = true;
      for (let j = 0; j < pCols; j++) {
        const xj = rows.map(function (r) { return r[j]; });
        const xjBar = mean(xj);
        const Xo = rows.map(function (r) { return [1].concat(r.slice(0, pCols).filter(function (_, idx) { return idx !== j; })); });
        const ko = Xo[0].length;
        const XtXo = Array.from({ length: ko }, function () { return new Array(ko).fill(0); });
        const XtYo = new Array(ko).fill(0);
        for (let i = 0; i < n; i++) {
          for (let a = 0; a < ko; a++) {
            XtYo[a] += Xo[i][a] * xj[i];
            for (let b = 0; b < ko; b++) XtXo[a][b] += Xo[i][a] * Xo[i][b];
          }
        }
        const invO = mzInvertMatrix(XtXo);
        let r2j = 0;
        if (invO) {
          const bO = invO.map(function (row) { return row.reduce(function (s, v, jj) { return s + v * XtYo[jj]; }, 0); });
          let sse = 0, sst = 0;
          for (let i = 0; i < n; i++) {
            const yh = Xo[i].reduce(function (s, v, jj) { return s + v * bO[jj]; }, 0);
            sse += Math.pow(xj[i] - yh, 2);
            sst += Math.pow(xj[i] - xjBar, 2);
          }
          r2j = sst === 0 ? 0 : Math.max(0, Math.min(0.999999, 1 - sse / sst));
        }
        const tol = Math.max(0.0001, 1 - r2j);
        const vif = 1 / tol;
        if (vif >= 10) allVifOk = false;
        vifLines.push("X" + (j + 1) + ": Tolerance = <b>" + fmt(tol, 3) + "</b> · VIF = <b>" + fmt(vif, 3) + "</b> " + (vif < 10 ? "<span style='color:#16a34a;'>(Aman &lt; 10)</span>" : "<span style='color:#dc2626;'>(Tinggi ≥ 10!)</span>"));
      }
      const dwOk = dw >= 1.5 && dw <= 2.5;
      window.__mzStatPlainText = "Uji Asumsi Klasik Regresi\nN: " + n + " | Prediktor: " + pCols + "\nDurbin-Watson: " + fmt(dw, 3) + "\n" + vifLines.map(function (l) { return l.replace(/<[^>]+>/g, ""); }).join("\n");
      out.innerHTML = mzRenderStatBox("Uji Asumsi Klasik (VIF, Tolerance & Durbin-Watson)", [
        "N = <b>" + n + "</b> · Jumlah prediktor X = <b>" + pCols + "</b>",
        "Durbin-Watson (Autokorelasi) = <b>" + fmt(dw, 3) + "</b> " + (dwOk ? "<span style='color:#16a34a;'>(Bebas autokorelasi ≈ 2)</span>" : "<span style='color:#f59e0b;'>(Indikasi autokorelasi)</span>")
      ].concat(vifLines), (allVifOk && dwOk) ? "Seluruh asumsi multikolinearitas &amp; autokorelasi <b>terpenuhi</b>." : "Periksa variabel dengan VIF tinggi atau nilai Durbin-Watson di luar 1,5–2,5.");
      return;
    }

    if (typeof prevHitung === "function") prevHitung();
  };

  /* ---- 3. Ekspor HTML Angket Mandiri & Impor Kode MZA1 ---- */
  window.mzPnAngketEksporHtml = function () {
    const list = loadJson("mzai_penelitian_angket_v103", []);
    const sel = document.getElementById("mzAngSel");
    const idx = sel ? (Number(sel.value) || 0) : 0;
    const cur = list[idx];
    if (!cur || !cur.butir.length) { toast("Pilih instrumen dengan minimal 1 butir."); return; }
    const qHtml = cur.butir.map(function (b, bi) {
      let radios = "";
      for (let s = 1; s <= cur.skala; s++) {
        radios += '<label style="margin-right:12px;display:inline-flex;align-items:center;gap:4px;"><input type="radio" name="q' + bi + '" value="' + s + '"' + (s === cur.skala ? " checked" : "") + '>' + s + '</label>';
      }
      return '<div style="padding:12px;margin-bottom:10px;border:1px solid #d6c59a;border-radius:10px;background:#fff;">'
        + '<div style="margin-bottom:6px;font-weight:600;">' + (bi + 1) + '. ' + esc(b) + '</div><div>' + radios + '</div></div>';
    }).join("");
    const html = '<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
      + '<title>' + esc(cur.judul) + '</title>'
      + '<style>body{font-family:system-ui,sans-serif;max-width:640px;margin:20px auto;padding:0 14px;background:#f7f4ec;color:#1d2621}button{background:#1d4d3e;color:#fff;border:0;padding:10px 18px;border-radius:9px;font-weight:700;cursor:pointer}textarea{width:100%;box-sizing:border-box;padding:10px;border-radius:8px;border:1px solid #c9a148;margin-top:8px}</style>'
      + '</head><body><h2>' + esc(cur.judul) + '</h2><p>Skala penilaian: 1 (Terendah) sampai ' + cur.skala + ' (Tertinggi).</p>'
      + '<div style="margin-bottom:12px;"><label>Nama / Kode Responden:<br><input id="nm" style="width:100%;padding:8px;border-radius:8px;border:1px solid #ccc;box-sizing:border-box" placeholder="mis. Validator 1"></label></div>'
      + qHtml
      + '<button type="button" onclick="buatKode()">Buat Kode Respons</button>'
      + '<div id="out" style="display:none;margin-top:14px;"><b>Kirim kode berikut ke peneliti (WhatsApp / Salin ke Santri AI → Impor Kode):</b><textarea id="kode" rows="3" readonly></textarea></div>'
      + '<script>function buatKode(){var n=(document.getElementById("nm").value||"Responden").trim();var s=[];for(var i=0;i<' + cur.butir.length + ';i++){var c=document.querySelector("input[name=q"+i+"]:checked");s.push(c?Number(c.value):' + cur.skala + ');}var raw=JSON.stringify({nama:n,skor:s});var b="MZA1:"+btoa(unescape(encodeURIComponent(raw)));document.getElementById("kode").value=b;document.getElementById("out").style.display="block";}<\/script></body></html>';
    const blob = new Blob([html], { type: "text/html;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "angket-mandiri-" + cur.judul.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 32) + ".html";
    a.click();
    toast("File HTML angket siap dikirim ke responden!");
  };

  window.mzPnAngketImporKode = function () {
    const raw = (prompt("Tempel kode respons responden (diawali MZA1:...):") || "").trim();
    if (!raw) return;
    if (!raw.startsWith("MZA1:")) { toast("Kode harus diawali MZA1:"); return; }
    try {
      const jsonStr = decodeURIComponent(escape(atob(raw.slice(5).trim())));
      const data = JSON.parse(jsonStr);
      if (!data || !Array.isArray(data.skor)) throw new Error("Format tidak valid");
      const list = loadJson("mzai_penelitian_angket_v103", []);
      const sel = document.getElementById("mzAngSel");
      const idx = sel ? (Number(sel.value) || 0) : 0;
      const cur = list[idx];
      if (!cur) return;
      cur.respons.push({
        nama: String(data.nama || ("Responden " + (cur.respons.length + 1))).trim(),
        skor: data.skor.map(Number),
        waktu: new Date().toISOString()
      });
      saveJson("mzai_penelitian_angket_v103", list);
      if (typeof window.mzPnAngketPilih === "function") window.mzPnAngketPilih(idx);
      toast("Respons dari '" + (data.nama || "Responden") + "' berhasil diimpor!");
    } catch (e) {
      toast("Gagal membaca kode MZA1: " + (e.message || e));
    }
  };
})();

function mzPnBukaPanelOcr() {
  if (typeof mzPnTutupPanelInline === "function") mzPnTutupPanelInline();
  const prev = document.getElementById("mzPnPreviewScroll");
  const pTitle = document.getElementById("mzPnPreviewTitle");
  if (!prev) return;
  if (pTitle) pTitle.textContent = "OCR / PEMBACA HALAMAN AI";

  const activeArt = (typeof mzPnGetActiveArticle === "function")
    ? mzPnGetActiveArticle()
    : (window.mzPnSelectedArticle || null);
  const judulAktif = (activeArt && (activeArt.judul || activeArt.JUDUL)) || "";

  if (typeof window.buatHtmlPanelOcrKitabMaktabah === "function") {
    prev.innerHTML =
      '<div class="mz-exp-ocr-header">' +
        '<h3>OCR / PEMBACA HALAMAN AI</h3>' +
        '<div class="mz-exp-ocr-subtitle">' +
          (judulAktif ? (typeof escapeHTML === "function" ? escapeHTML(judulAktif) : judulAktif) : "Upload Foto atau PDF Artikel / Kitab") +
        '</div>' +
      '</div>' +
      window.buatHtmlPanelOcrKitabMaktabah();
    const inpJudul = document.getElementById("ocrJudulKitab");
    if (inpJudul && judulAktif) inpJudul.value = judulAktif;
  } else {
    prev.innerHTML = '<div class="mz-exp-empty-preview"><strong>Panel OCR belum siap</strong><p>Pastikan maktabah.js sudah termuat.</p></div>';
  }
  const btnOcr = document.getElementById("mzPnCmdOcr");
  if (btnOcr) {
    document.querySelectorAll("#mzPnRoot .mz-exp-cmd.is-active, .mz-pn-explorer .mz-exp-cmd.is-active").forEach(function(b) {
      b.classList.remove("is-active");
    });
    btnOcr.classList.add("is-active");
  }
}
window.mzPnBukaPanelOcr = mzPnBukaPanelOcr;


