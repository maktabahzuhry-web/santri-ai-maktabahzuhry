/* =========================================================
   SINKRONISASI KATALOG ARTIKEL BERSAMA (HUGGING FACE)
   - Publik baca: GET /api/artikel/indeks (semua pengguna)
   - Kontributor tulis: POST /api/artikel/simpan (login Google, tanpa kode akses)
   ========================================================= */
(function () {
  const KUNCI_ARTIKEL = "mzai_artikel_jurnal_v1";
  const KUNCI_GTOK = "mz_google_id_token";
  const KUNCI_GUSER = "mz_google_user";

  function safeSaveGoogleSession(tok, pay) {
    const email = (pay && pay.email) || "";
    const name = (pay && pay.name) || (email ? email.split("@")[0] : "Pengguna");
    const usrObj = { email: email, name: name };
    window.__mzSessionAuth = { token: tok, email: email, name: name, loginAt: Date.now() };
    try {
      localStorage.setItem(KUNCI_GTOK, tok);
      localStorage.setItem(KUNCI_GUSER, JSON.stringify(usrObj));
      localStorage.setItem("mz_google_login_at", String(Date.now()));
    } catch (e) {
      // localStorage penuh (biasanya akibat sampul PNG lama yang besar) — bersihkan cache sampul lama lalu coba ulang
      try {
        localStorage.removeItem("mzai_book_covers_v1");
        localStorage.setItem(KUNCI_GTOK, tok);
        localStorage.setItem(KUNCI_GUSER, JSON.stringify(usrObj));
        localStorage.setItem("mz_google_login_at", String(Date.now()));
      } catch (e2) {
        // Tetap simpan di sessionStorage & memori sesi agar login tidak pernah macet
        try {
          sessionStorage.setItem(KUNCI_GTOK, tok);
          sessionStorage.setItem(KUNCI_GUSER, JSON.stringify(usrObj));
        } catch (e3) {}
      }
    }
    try {
      const btn = document.getElementById("mzPnBtnAuthHF");
      if (btn) btn.textContent = "✓ " + String(name || email || "Login").slice(0, 12);
    } catch (e) {}
    try {
      document.querySelectorAll("#mzPnGoogleModal, #mzLoginGate").forEach(function (el) { el.remove(); });
    } catch (e) {}
    try {
      if (typeof window.perbaruiStatusAkunGoogleMZAI === "function") window.perbaruiStatusAkunGoogleMZAI();
    } catch (e) {}
  }

  // Tangkap hasil login Google dari redirect (#id_token=...) supaya tidak pernah layar putih di APK WebView
  (function captureGoogleRedirectToken() {
    try {
      const h = String(window.location.hash || "");
      if (h.indexOf("id_token=") === -1) return;
      const params = new URLSearchParams(h.replace(/^#/, ""));
      const tok = params.get("id_token");
      if (!tok) return;
      const part = tok.split(".")[1];
      let b64 = part.replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      const pay = JSON.parse(decodeURIComponent(escape(atob(b64))));
      safeSaveGoogleSession(tok, pay);
      try { history.replaceState(null, "", window.location.pathname + window.location.search); } catch (e) {}
      setTimeout(function () {
        safeSaveGoogleSession(tok, pay);
        if (typeof mzShowToast === "function") mzShowToast("Berhasil login: " + (pay.email || "Google"));
      }, 200);
    } catch (e) {}
  })();

  window.mzPnSimpanTokenManual = function (tok) {
    const clean = String(tok || "").trim();
    if (!clean || clean.split(".").length < 3) {
      alert("Kode login tidak valid. Pastikan salinan kode lengkap.");
      return false;
    }
    const pay = parseJwtPayload(clean);
    if (!pay || !pay.email) {
      alert("Kode login tidak bisa dibaca.");
      return false;
    }
    safeSaveGoogleSession(clean, pay);
    if (typeof mzShowToast === "function") mzShowToast("Berhasil login: " + pay.email);
    return true;
  };

  window.addEventListener("message", function (ev) {
    if (!ev || !ev.data || ev.data.type !== "mz_google_token" || !ev.data.id_token) return;
    try {
      const allowedOrigin = new URL(workerBase()).origin;
      if (ev.origin && ev.origin !== allowedOrigin) return;
    } catch (e) { return; }
    window.mzPnSimpanTokenManual(ev.data.id_token);
  });

  function workerBase() {
    const cfg = window.MZ_CONFIG || {};
    return String(cfg.WORKER_API_URL || "https://santri-ai-maktabahzuhry.maktabahzuhry.workers.dev").replace(/\/+$/, "");
  }

  function parseJwtPayload(tok) {
    try {
      const part = String(tok || "").split(".")[1];
      if (!part) return null;
      let b64 = part.replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      return JSON.parse(decodeURIComponent(escape(atob(b64))));
    } catch (e) { return null; }
  }

  window.mzPnGetUser = function () {
    try {
      const tok = localStorage.getItem(KUNCI_GTOK) || sessionStorage.getItem(KUNCI_GTOK) || (window.__mzSessionAuth && window.__mzSessionAuth.token) || "";
      const rawUsr = localStorage.getItem(KUNCI_GUSER) || sessionStorage.getItem(KUNCI_GUSER) || "";
      const usr = rawUsr ? JSON.parse(rawUsr) : (window.__mzSessionAuth || null);
      if (!tok || !usr || !usr.email) return null;
      const pay = parseJwtPayload(tok);
      if (pay && pay.exp && Date.now() / 1000 > Number(pay.exp) + 60) {
        localStorage.removeItem(KUNCI_GTOK);
        localStorage.removeItem(KUNCI_GUSER);
    localStorage.removeItem("mz_google_login_at");
        return null;
      }
      return { token: tok, email: usr.email, name: usr.name || usr.email.split("@")[0] };
    } catch (e) { return null; }
  };

  window.mzPnLogoutUser = function () {
    localStorage.removeItem(KUNCI_GTOK);
    localStorage.removeItem(KUNCI_GUSER);
    if (typeof mzShowToast === "function") mzShowToast("Keluar dari akun kontributor.");
    const btn = document.getElementById("mzPnBtnAuthHF");
    if (btn) btn.textContent = "☁ Login";
    if (typeof window.perbaruiStatusAkunGoogleMZAI === "function") window.perbaruiStatusAkunGoogleMZAI();
  };

  window.mzPnHandleAuth401 = function (msg) {
    const loginAt = Number(localStorage.getItem("mz_google_login_at") || 0);
    if (loginAt && Date.now() - loginAt < 30000) {
      if (typeof mzShowToast === "function") mzShowToast(msg || "Sinkronisasi cloud gagal sementara (401). Cek GOOGLE_CLIENT_ID di Worker.");
      return;
    }
    try {
      localStorage.removeItem(KUNCI_GTOK);
      localStorage.removeItem(KUNCI_GUSER);
      localStorage.removeItem("mz_google_login_at");
    } catch (e) {}
    const btn = document.getElementById("mzPnBtnAuthHF");
    if (btn) btn.textContent = "☁ Login";
    if (typeof window.perbaruiStatusAkunGoogleMZAI === "function") {
      try { window.perbaruiStatusAkunGoogleMZAI(); } catch (e) {}
    }
    if (typeof mzShowToast === "function") {
      mzShowToast(msg || "Sesi login Google kedaluwarsa. Silakan login ulang.");
    }
    // Jangan paksa popup login berulang kali jika sudah tampil atau user sedang dalam Mode Baca
    if (document.getElementById("mzPnGoogleModal")) return;
    if (sessionStorage.getItem("mz_skip_login_gate") === "1") return;
    if (typeof window.mzPnLoginGoogleHF === "function") {
      window.mzPnLoginGoogleHF();
    }
  };

  window.mzPnLoginGoogleHF = function () {
    const cur = window.mzPnGetUser();
    if (cur) {
      if (confirm("Masuk sebagai " + cur.name + " (" + cur.email + ").\nIngin keluar dari akun kontributor?")) {
        window.mzPnLogoutUser();
      }
      return;
    }
    const cfg = window.MZ_CONFIG || {};
    const clientId = String(cfg.GOOGLE_CLIENT_ID || localStorage.getItem("mz_google_client_id") || "").trim();
    if (!clientId) {
      alert("Google Client ID belum diisi di app-config.js.\nTambahkan GOOGLE_CLIENT_ID di dalam window.MZ_CONFIG lalu refresh paksa.");
      return;
    }

    // Hapus modal lama jika ada
    const old = document.getElementById("mzPnGoogleModal");
    if (old) old.remove();

    const modal = document.createElement("div");
    modal.id = "mzPnGoogleModal";
    modal.style.cssText = "position:fixed;inset:0;z-index:200000;background:rgba(28,16,10,.62);display:flex;align-items:center;justify-content:center;padding:16px;";
    modal.innerHTML =
      '<div style="width:100%;max-width:340px;background:#fffdf8;border:1.5px solid #8a5634;border-radius:16px;padding:20px;text-align:center;color:#2c1810;box-shadow:0 12px 34px rgba(0,0,0,.28);">' +
        '<div style="font-size:15px;font-weight:800;color:#5c240c;margin-bottom:6px;">☁ Login Akun Kontributor</div>' +
        '<div style="font-size:12px;opacity:.82;line-height:1.5;margin-bottom:14px;">Masuk dengan akun Google agar artikel yang kamu tambah/edit otomatis tersimpan ke Hugging Face Dataset.</div>' +
        '<div id="mzPnGsiBtnHost" style="display:flex;flex-direction:column;gap:8px;justify-content:center;min-height:44px;align-items:center;"><span style="font-size:12px;opacity:.7;">Memuat tombol Google...</span></div>' +
        '<div id="mzPnGsiErr" style="font-size:11px;color:#8a2c0f;margin-top:8px;"></div>' +
        '<button type="button" class="mz-exp-cover-reset-btn" style="margin-top:12px;width:100%;" onclick="document.getElementById(\'mzPnGoogleModal\')?.remove()">Tutup</button>' +
      '</div>';
    modal.addEventListener("click", function (ev) { if (ev.target === modal) modal.remove(); });
    document.body.appendChild(modal);


    const isCapacitor = Boolean(window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform())
      || (window.location.hostname === "localhost" && window.location.protocol === "https:");

    const buildRedirectLoginUrl = function () {
      const redir = workerBase() + "/api/auth/callback";
      const nonce = "mz_" + Date.now() + "_" + Math.random().toString(36).slice(2, 10);
      return "https://accounts.google.com/o/oauth2/v2/auth?" +
        "client_id=" + encodeURIComponent(clientId) +
        "&redirect_uri=" + encodeURIComponent(redir) +
        "&response_type=id_token" +
        "&scope=" + encodeURIComponent("openid email profile") +
        "&prompt=select_account" +
        "&nonce=" + encodeURIComponent(nonce);
    };

    const hasNativeBridge = Boolean(window.AndroidLauncher && typeof window.AndroidLauncher.openOwnBrowser === "function");
    if (isCapacitor || hasNativeBridge) {
      const host = document.getElementById("mzPnGsiBtnHost");
      if (host) {
        host.innerHTML =
          '<button type="button" id="mzPnGsiRedirectBtn" class="mz-exp-cover-edit-btn" style="width:100%;padding:10px 14px;font-size:13px;">🔐 Masuk dengan Google</button>' +
          '<div style="font-size:11px;opacity:.75;line-height:1.45;">Login otomatis &amp; aman — jendela akan tertutup sendiri setelah akun Google dipilih.</div>';
        const rb = document.getElementById("mzPnGsiRedirectBtn");
        if (rb) rb.onclick = function () {
          const authUrl = buildRedirectLoginUrl();
          const errEl = document.getElementById("mzPnGsiErr");
          if (hasNativeBridge) {
            try {
              if (errEl) { errEl.style.color = "#0d5c3e"; errEl.textContent = "Membuka jendela login Google..."; }
              window.AndroidLauncher.openOwnBrowser(authUrl);
            } catch (e) {
              window.location.href = authUrl;
            }
          } else {
            // Mode browser/web: gunakan popup OAuth yang mengirim postMessage kembali ke aplikasi
            const pop = window.open(authUrl, "mz_google_oauth", "width=480,height=640,scrollbars=yes,resizable=yes");
            if (!pop || pop.closed || typeof pop.closed === "undefined") {
              window.location.href = authUrl;
            } else if (errEl) {
              errEl.style.color = "#0d5c3e";
              errEl.textContent = "Silakan pilih akun Google pada jendela yang terbuka...";
            }
          }
        };
      }
      return;
    }

    const startGsi = function () {
      const host = document.getElementById("mzPnGsiBtnHost");
      const errEl = document.getElementById("mzPnGsiErr");
      try {
        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: function (resp) {
            if (!resp || !resp.credential) return;
            const pay = parseJwtPayload(resp.credential) || {};
            localStorage.setItem(KUNCI_GTOK, resp.credential);
            localStorage.setItem(KUNCI_GUSER, JSON.stringify({ email: pay.email || "", name: pay.name || "" }));
            localStorage.setItem("mz_google_login_at", String(Date.now()));
            const btn = document.getElementById("mzPnBtnAuthHF");
            if (btn) btn.textContent = "✓ " + (pay.name || pay.email || "Login").slice(0, 12);
            const m = document.getElementById("mzPnGoogleModal");
            if (m) m.remove();
            const gate = document.getElementById("mzLoginGate");
            if (gate) gate.remove();
            if (typeof window.perbaruiStatusAkunGoogleMZAI === "function") window.perbaruiStatusAkunGoogleMZAI();
            if (typeof mzShowToast === "function") mzShowToast("Berhasil login: " + (pay.email || "Google"));
          }
        });
        if (host) {
          host.innerHTML = "";
          window.google.accounts.id.renderButton(host, {
            theme: "outline",
            size: "large",
            shape: "pill",
            text: "signin_with",
            locale: "id"
          });
        }
      } catch (e) {
        if (errEl) errEl.textContent = "Gagal menampilkan tombol Google: " + (e.message || e);
      }
    };

    if (window.google && window.google.accounts && window.google.accounts.id) {
      startGsi();
    } else {
      const s = document.createElement("script");
      s.src = "https://accounts.google.com/gsi/client";
      s.async = true;
      s.onload = startGsi;
      s.onerror = function () {
        const errEl = document.getElementById("mzPnGsiErr");
        if (errEl) errEl.textContent = "Gagal memuat Google Sign-In. Pastikan koneksi internet aktif.";
      };
      document.head.appendChild(s);
    }
  };

  window.mzPnSyncIndeksDariHF = async function (forceRefresh) {
    try {
      const r = await fetch(workerBase() + "/api/artikel/indeks" + (forceRefresh ? "?refresh=1" : ""));
      if (!r.ok) return 0;
      const data = await r.json();
      if (!data || !data.ok || !Array.isArray(data.items) || !data.items.length) return 0;
      let local = [];
      try { local = JSON.parse(localStorage.getItem(KUNCI_ARTIKEL) || "[]") || []; } catch (e) {}
      if (!Array.isArray(local)) local = [];
      let added = 0;
      const byId = new Map(local.map(function (a) { return [a.id, a]; }));
      const byDoi = new Map();
      local.forEach(function (a) {
        const d = String(a.doi || "").toLowerCase().replace(/^https?:\/\/(dx\.)?doi\.org\//i, "").trim();
        if (d) byDoi.set(d, a);
      });
      data.items.forEach(function (rem) {
        if (!rem || !rem.judul) return;
        const d = String(rem.doi || "").toLowerCase().replace(/^https?:\/\/(dx\.)?doi\.org\//i, "").trim();
        const existing = byId.get(rem.id) || (d ? byDoi.get(d) : null);
        if (existing) {
          if (!existing.pdfUrl && rem.pdfUrl) existing.pdfUrl = rem.pdfUrl;
          if (!existing.url && rem.url) existing.url = rem.url;
          if (!existing.abstrak && rem.abstrak) existing.abstrak = rem.abstrak;
        } else {
          local.push(Object.assign({ isi: "" }, rem));
          added++;
        }
      });
      if (added > 0) {
        try { localStorage.setItem(KUNCI_ARTIKEL, JSON.stringify(local)); } catch (e) {}
        if (typeof window.mzPnRenderUlang === "function") window.mzPnRenderUlang();
      }
      return added;
    } catch (e) { return 0; }
  };

  window.mzPnTarikTeksDariHF = async function (artId) {
    if (!artId) return null;
    try {
      const r = await fetch(workerBase() + "/api/artikel/teks?id=" + encodeURIComponent(artId));
      if (!r.ok) return null;
      const data = await r.json().catch(function () { return null; });
      if (!data || !data.ok || !data.pages) return null;
      return data.pages;
    } catch (e) { return null; }
  };

  window.mzPnHapusDariHF = async function (art) {
    if (!art || (!art.id && !art.judul && !art.doi)) return false;
    const user = window.mzPnGetUser();
    if (!user) {
      if (typeof mzShowToast === "function") {
        mzShowToast("Artikel dihapus lokal. Login Google untuk ikut menghapus dari Hugging Face.");
      }
      return false;
    }
    try {
      const r = await fetch(workerBase() + "/api/artikel/hapus", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + user.token
        },
        body: JSON.stringify({ id: art.id || "", judul: art.judul || "", doi: art.doi || "" })
      });
      const data = await r.json().catch(function () { return null; });
      if (r.status === 401 && typeof window.mzPnHandleAuth401 === "function") {
        window.mzPnHandleAuth401((data && data.error) || "Sesi Google kedaluwarsa. Login ulang untuk menghapus artikel.");
        return false;
      }
      if (r.ok && data && data.ok && data.deleted) {
        if (typeof mzShowToast === "function") mzShowToast("☁ Artikel dihapus dari Hugging Face");
        return true;
      }
      if (data && data.error && typeof mzShowToast === "function") {
        mzShowToast("Hapus HF: " + data.error);
      }
    } catch (e) {
      if (typeof mzShowToast === "function") mzShowToast("Hapus HF gagal: " + (e && e.message ? e.message : e));
    }
    return false;
  };

  window.mzPnKirimKeHF = async function (art, halamanTeks) {
    const user = window.mzPnGetUser();
    if (!art || !art.judul) return false;
    if (!user) {
      if (typeof mzShowToast === "function") {
        mzShowToast("Artikel tersimpan lokal. Login Google untuk sinkron ke Hugging Face.");
      }
      return false;
    }
    try {
      const payload = { artikel: art };
      if (halamanTeks && typeof halamanTeks === "object" && Object.keys(halamanTeks).length) {
        payload.halamanTeks = halamanTeks;
      }
      const psHeaders = { "Content-Type": "application/json", "Authorization": "Bearer " + user.token };
      const psBody = JSON.stringify(payload);
      const psLabel = "Upload Artikel: " + String((art && art.judul) || "Artikel").slice(0, 30);
      const r = (typeof window.mzUploadJsonWithProgress === "function")
        ? await window.mzUploadJsonWithProgress(workerBase() + "/api/artikel/simpan", psHeaders, psBody, psLabel)
        : await fetch(workerBase() + "/api/artikel/simpan", { method: "POST", headers: psHeaders, body: psBody });
      const data = await r.json().catch(function () { return null; });
      if (r.status === 401 && typeof window.mzPnHandleAuth401 === "function") {
        window.mzPnHandleAuth401((data && data.error) || "Sesi Google kedaluwarsa. Login ulang untuk menyimpan artikel.");
        return false;
      }
      if (r.ok && data && data.ok) {
        if (typeof mzShowToast === "function") mzShowToast("☁ Tersinkron ke Hugging Face (" + user.email + ")");
        return true;
      }
      if (typeof mzShowToast === "function") {
        mzShowToast("Gagal sync artikel ke HF: " + ((data && data.error) || ("HTTP " + r.status)));
      }
    } catch (e) {
      if (typeof mzShowToast === "function") {
        mzShowToast("Gagal sync artikel ke HF: " + (e && e.message ? e.message : e));
      }
    }
    return false;
  };
})();
