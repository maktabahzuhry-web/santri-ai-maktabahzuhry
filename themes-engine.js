/* =====================================================================
   SANTRI AI — 4-THEME 3D GATEWAY + MOUNTAIN ENGINE (v24)
   - Semua 4 tema memiliki pegunungan 3D berlapis + gerbang/portal 3D
   - Tanpa sinar/gelap di lubang portal/pintu & tanpa bulan di tema Jepang
   ===================================================================== */
(function () {
  var THEMES = ["jarvis", "jawa", "arab", "jepang"];
  var MODES = ["dark", "light"];
  var STORAGE_CFG = "pk_theme_cfg_v1";
  var STORAGE_TEMA = "mzai_tema";
  var STORAGE_MODE = "mzai_submode";

  var THEME_COLORS = {
    jarvis: { dark: "#020814", light: "#dbeeff" },
    jawa:   { dark: "#180c06", light: "#f3e2c8" },
    arab:   { dark: "#041711", light: "#f3ead5" },
    jepang: { dark: "#1e081a", light: "#ffd9e6" }
  };

  function normalizeTheme(name) {
    var t = String(name || "").toLowerCase().trim();
    if (t === "digital" || t === "kreator") return "jarvis";
    if (t === "kutub" || t === "sakura") return "jepang";
    return THEMES.indexOf(t) !== -1 ? t : "jarvis";
  }

  function normalizeMode(mode) {
    var m = String(mode || "").toLowerCase().trim();
    if (m === "normal") return "light";
    return MODES.indexOf(m) !== -1 ? m : "dark";
  }

  function readSavedConfig() {
    var tema = localStorage.getItem(STORAGE_TEMA);
    var mode = localStorage.getItem(STORAGE_MODE);
    try {
      var raw = JSON.parse(localStorage.getItem(STORAGE_CFG) || "null");
      if (raw && typeof raw === "object") {
        if (!tema && raw.theme) tema = raw.theme;
        if (!mode && raw.mode) mode = raw.mode;
      }
    } catch (e) {}
    try {
      var params = new URLSearchParams(window.location.search);
      if (params.get("theme")) tema = params.get("theme");
      if (params.get("mode")) mode = params.get("mode");
    } catch (e) {}
    return {
      theme: normalizeTheme(tema || "jarvis"),
      mode: normalizeMode(mode || "dark")
    };
  }

  var state = readSavedConfig();

  function buildSceneSvg(theme, mode) {
    var isLight = mode === "light";

    /* A. JARVIS: Pegunungan Digital 3D + Cincin Portal Berputar Berlawanan (tanpa sinar/gelap di tengah) */
    if (theme === "jarvis") {
      var ringStroke = isLight ? "#0284c7" : "#38bdf8";
      var ringStroke2 = isLight ? "#0369a1" : "#22d3ee";
      var mBack = isLight ? "#93c5fd" : "#0b2545";
      var mMid = isLight ? "#60a5fa" : "#071b36";
      var mFront = isLight ? "#3b82f6" : "#031024";
      var ridge = isLight ? "#0284c7" : "#38bdf8";
      return '' +
        '<svg class="pk-scene-svg" viewBox="0 0 1200 1000" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">' +
          '<!-- Pegunungan Digital 3D Berlapis -->' +
          '<polygon points="0,840 190,560 390,780 600,510 830,770 1020,545 1200,790 1200,1000 0,1000" fill="' + mBack + '" opacity="' + (isLight ? "0.28" : "0.72") + '"/>' +
          '<polyline points="0,840 190,560 390,780 600,510 830,770 1020,545 1200,790" fill="none" stroke="' + ridge + '" stroke-width="2" opacity="0.42"/>' +
          '<polygon points="0,900 240,650 480,860 760,620 980,840 1200,680 1200,1000 0,1000" fill="' + mMid + '" opacity="' + (isLight ? "0.32" : "0.84") + '"/>' +
          '<polyline points="0,900 240,650 480,860 760,620 980,840 1200,680" fill="none" stroke="' + ringStroke2 + '" stroke-width="1.6" opacity="0.38"/>' +
          '<polygon points="0,960 340,790 640,940 960,770 1200,920 1200,1000 0,1000" fill="' + mFront + '" opacity="' + (isLight ? "0.22" : "0.90") + '"/>' +
          '<!-- Cincin Portal Berputar Berlawanan (lubang bersih tanpa sinar/gelap) -->' +
          '<g class="pk-rot-cw" style="transform-origin:600px 470px">' +
            '<circle cx="600" cy="470" r="310" fill="none" stroke="' + ringStroke + '" stroke-width="4.5" stroke-dasharray="90 32 40 24" opacity="0.54"/>' +
            '<circle cx="600" cy="470" r="285" fill="none" stroke="' + ringStroke2 + '" stroke-width="1.8" stroke-dasharray="14 14" opacity="0.62"/>' +
          '</g>' +
          '<g class="pk-rot-ccw" style="transform-origin:600px 470px">' +
            '<circle cx="600" cy="470" r="245" fill="none" stroke="' + ringStroke2 + '" stroke-width="5.5" stroke-dasharray="60 40 120 26" opacity="0.60"/>' +
            '<circle cx="600" cy="470" r="222" fill="none" stroke="' + ringStroke + '" stroke-width="1.6" stroke-dasharray="8 10" opacity="0.56"/>' +
          '</g>' +
          '<g class="pk-rot-cw-fast" style="transform-origin:600px 470px">' +
            '<circle cx="600" cy="470" r="176" fill="none" stroke="' + ringStroke + '" stroke-width="3.8" stroke-dasharray="28 22" opacity="0.66"/>' +
          '</g>' +
        '</svg>';
    }

    /* B. JAWA: Gunung Jawa (Muria/Merapi) 3D + Gapura Candi Menara Kudus (tanpa sinar pintu) */
    if (theme === "jawa") {
      var brickMain = isLight ? "#9a4b26" : "#6b2b12";
      var brickDark = isLight ? "#6e2f12" : "#3a1406";
      var brickEdge = isLight ? "#d88a55" : "#d97706";
      var jMtn1 = isLight ? "#c99768" : "#3d1e0e";
      var jMtn2 = isLight ? "#b07645" : "#291207";
      var jMtn3 = isLight ? "#8f562b" : "#1c0b04";
      return '' +
        '<svg class="pk-scene-svg" viewBox="0 0 1200 1000" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">' +
          '<defs>' +
            '<linearGradient id="jwBrickL" x1="0" y1="0" x2="1" y2="0">' +
              '<stop offset="0%" stop-color="' + brickDark + '"/>' +
              '<stop offset="68%" stop-color="' + brickMain + '"/>' +
              '<stop offset="100%" stop-color="' + brickEdge + '"/>' +
            '</linearGradient>' +
            '<linearGradient id="jwBrickR" x1="0" y1="0" x2="1" y2="0">' +
              '<stop offset="0%" stop-color="' + brickEdge + '"/>' +
              '<stop offset="32%" stop-color="' + brickMain + '"/>' +
              '<stop offset="100%" stop-color="' + brickDark + '"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<!-- Pegunungan Jawa 3D Berlapis -->' +
          '<path d="M0,780 Q210,500 420,690 Q600,455 780,685 Q990,490 1200,760 L1200,1000 L0,1000 Z" fill="' + jMtn1 + '" opacity="' + (isLight ? "0.34" : "0.78") + '"/>' +
          '<path d="M0,850 Q280,620 560,800 T1200,740 L1200,1000 L0,1000 Z" fill="' + jMtn2 + '" opacity="' + (isLight ? "0.38" : "0.86") + '"/>' +
          '<path d="M0,920 Q360,780 740,890 T1200,840 L1200,1000 L0,1000 Z" fill="' + jMtn3 + '" opacity="' + (isLight ? "0.30" : "0.92") + '"/>' +
          '<!-- Gapura Candi Menara Kudus 3D Kiri (tanpa sinar pintu) -->' +
          '<g opacity="' + (isLight ? "0.58" : "0.84") + '">' +
            '<rect x="260" y="760" width="235" height="240" fill="url(#jwBrickL)"/>' +
            '<rect x="295" y="610" width="200" height="150" fill="url(#jwBrickL)"/>' +
            '<rect x="330" y="485" width="165" height="125" fill="url(#jwBrickL)"/>' +
            '<rect x="362" y="375" width="133" height="110" fill="url(#jwBrickL)"/>' +
            '<rect x="392" y="285" width="103" height="90" fill="url(#jwBrickL)"/>' +
            '<polygon points="420,285 495,285 495,220" fill="url(#jwBrickL)"/>' +
            '<rect x="248" y="750" width="250" height="14" fill="' + brickEdge + '" opacity="0.58"/>' +
            '<rect x="283" y="600" width="215" height="12" fill="' + brickEdge + '" opacity="0.58"/>' +
            '<rect x="318" y="476" width="180" height="11" fill="' + brickEdge + '" opacity="0.58"/>' +
            '<rect x="350" y="366" width="148" height="10" fill="' + brickEdge + '" opacity="0.58"/>' +
          '</g>' +
          '<!-- Gapura Candi Menara Kudus 3D Kanan -->' +
          '<g opacity="' + (isLight ? "0.58" : "0.84") + '">' +
            '<rect x="705" y="760" width="235" height="240" fill="url(#jwBrickR)"/>' +
            '<rect x="705" y="610" width="200" height="150" fill="url(#jwBrickR)"/>' +
            '<rect x="705" y="485" width="165" height="125" fill="url(#jwBrickR)"/>' +
            '<rect x="705" y="375" width="133" height="110" fill="url(#jwBrickR)"/>' +
            '<rect x="705" y="285" width="103" height="90" fill="url(#jwBrickR)"/>' +
            '<polygon points="780,285 705,285 705,220" fill="url(#jwBrickR)"/>' +
            '<rect x="702" y="750" width="250" height="14" fill="' + brickEdge + '" opacity="0.58"/>' +
            '<rect x="702" y="600" width="215" height="12" fill="' + brickEdge + '" opacity="0.58"/>' +
            '<rect x="702" y="476" width="180" height="11" fill="' + brickEdge + '" opacity="0.58"/>' +
            '<rect x="702" y="366" width="148" height="10" fill="' + brickEdge + '" opacity="0.58"/>' +
          '</g>' +
        '</svg>';
    }

    /* C. ARAB: Pegunungan & Bukit Pasir Arab 3D + Gerbang Pintu Masjid 3D (tanpa sinar pintu) */
    if (theme === "arab") {
      var archStroke = isLight ? "#92400e" : "#facc15";
      var wallTone = isLight ? "#d9c398" : "#073425";
      var aMtn1 = isLight ? "#d4b483" : "#0d3b2b";
      var aMtn2 = isLight ? "#bfa06c" : "#08291d";
      var aDune = isLight ? "#a6854f" : "#041c13";
      return '' +
        '<svg class="pk-scene-svg" viewBox="0 0 1200 1000" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">' +
          '<!-- Pegunungan Batu & Bukit Pasir Arab 3D -->' +
          '<polygon points="0,780 180,565 360,720 560,515 790,715 1010,540 1200,740 1200,1000 0,1000" fill="' + aMtn1 + '" opacity="' + (isLight ? "0.42" : "0.72") + '"/>' +
          '<path d="M0,840 Q300,660 640,810 T1200,745 L1200,1000 L0,1000 Z" fill="' + aMtn2 + '" opacity="' + (isLight ? "0.46" : "0.84") + '"/>' +
          '<path d="M0,910 Q380,800 760,910 T1200,860 L1200,1000 L0,1000 Z" fill="' + aDune + '" opacity="' + (isLight ? "0.38" : "0.92") + '"/>' +
          '<!-- Gerbang Pintu Masjid Berlapis 3D (tanpa sinar di tengah) -->' +
          '<path d="M235,1000 V440 Q235,155 600,72 Q965,155 965,440 V1000" fill="none" stroke="' + archStroke + '" stroke-width="10" opacity="' + (isLight ? "0.34" : "0.42") + '"/>' +
          '<path d="M290,1000 V460 Q290,205 600,128 Q910,205 910,460 V1000" fill="' + wallTone + '" opacity="0.16"/>' +
          '<path d="M290,1000 V460 Q290,205 600,128 Q910,205 910,460 V1000" fill="none" stroke="' + archStroke + '" stroke-width="6" opacity="' + (isLight ? "0.42" : "0.52") + '"/>' +
          '<path d="M358,1000 V495 Q358,265 600,192 Q842,265 842,495 V1000" fill="none" stroke="' + archStroke + '" stroke-width="3.5" opacity="' + (isLight ? "0.34" : "0.44") + '"/>' +
          '<path d="M430,1000 V530 Q430,330 600,265 Q770,330 770,530 V1000" fill="none" stroke="' + archStroke + '" stroke-width="2.5" opacity="0.48"/>' +
          '<g transform="translate(600,200)" fill="none" stroke="' + archStroke + '" stroke-width="2.5" opacity="0.48">' +
            '<rect x="-26" y="-26" width="52" height="52"/>' +
            '<rect x="-26" y="-26" width="52" height="52" transform="rotate(45)"/>' +
          '</g>' +
        '</svg>';
    }

    /* D. JEPANG: Gunung Fuji 3D + Gapura Torii 3D (TANPA bulan / sinar matahari) */
    var toriiMain = isLight ? "#be185d" : "#9d174d";
    var toriiTop = isLight ? "#9d174d" : "#6b0e38";
    var toriiHi = "#f472b6";
    return '' +
      '<svg class="pk-scene-svg" viewBox="0 0 1200 1000" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">' +
        '<defs>' +
          '<linearGradient id="jpFuji" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="' + (isLight ? "#ffffff" : "#fce7f3") + '"/>' +
            '<stop offset="28%" stop-color="' + (isLight ? "#ffe4f0" : "#f9a8d4") + '"/>' +
            '<stop offset="35%" stop-color="' + (isLight ? "#db5b92" : "#831843") + '"/>' +
            '<stop offset="100%" stop-color="' + (isLight ? "#9d174d" : "#2d071d") + '"/>' +
          '</linearGradient>' +
          '<linearGradient id="jpPillar" x1="0" y1="0" x2="1" y2="0">' +
            '<stop offset="0%" stop-color="' + toriiTop + '"/>' +
            '<stop offset="45%" stop-color="' + toriiMain + '"/>' +
            '<stop offset="100%" stop-color="' + toriiHi + '"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<!-- Gunung Fuji 3D -->' +
        '<polygon points="180,820 520,420 600,432 680,420 1020,820" fill="url(#jpFuji)" opacity="' + (isLight ? "0.72" : "0.86") + '"/>' +
        '<!-- Bukit kabut berlapis -->' +
        '<path d="M0,760 Q320,600 620,740 T1200,680 L1200,1000 L0,1000 Z" fill="' + (isLight ? "#f472b6" : "#3a0b28") + '" opacity="' + (isLight ? "0.28" : "0.62") + '"/>' +
        '<path d="M0,870 Q400,760 800,880 T1200,820 L1200,1000 L0,1000 Z" fill="' + (isLight ? "#ec4899" : "#230619") + '" opacity="' + (isLight ? "0.24" : "0.84") + '"/>' +
        '<!-- Gapura Torii 3D -->' +
        '<g opacity="' + (isLight ? "0.62" : "0.82") + '">' +
          '<rect x="378" y="340" width="46" height="660" fill="url(#jpPillar)" rx="6"/>' +
          '<rect x="776" y="340" width="46" height="660" fill="url(#jpPillar)" rx="6"/>' +
          '<rect x="295" y="425" width="610" height="32" fill="url(#jpPillar)" rx="5"/>' +
          '<path d="M225,315 Q600,368 975,315 L955,358 Q600,404 245,358 Z" fill="' + toriiTop + '"/>' +
          '<path d="M240,315 Q600,362 960,315 L956,332 Q600,378 244,332 Z" fill="' + toriiHi + '" opacity="0.52"/>' +
          '<rect x="576" y="365" width="48" height="70" fill="' + toriiTop + '" rx="4"/>' +
        '</g>' +
      '</svg>';
  }

  function renderAtmosphereScene() {
    var atm = document.querySelector(".atmosphere");
    if (!atm) return;
    atm.innerHTML = buildSceneSvg(state.theme, state.mode);
  }

  function applyThemeState() {
    if (!document.body) return;
    document.body.setAttribute("data-theme", state.theme);
    document.body.setAttribute("data-submode", state.mode);
    document.body.style.removeProperty("background-image");

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta && THEME_COLORS[state.theme]) {
      meta.setAttribute("content", THEME_COLORS[state.theme][state.mode] || "#020814");
    }

    try {
      localStorage.setItem(STORAGE_TEMA, state.theme);
      localStorage.setItem(STORAGE_MODE, state.mode);
      localStorage.setItem(STORAGE_CFG, JSON.stringify({ theme: state.theme, mode: state.mode }));
    } catch (e) {}

    if (typeof window.perbaruiWarnaSvgTema === "function") {
      window.perbaruiWarnaSvgTema(state.theme, state.mode);
    }
    renderAtmosphereScene();
    rebuildParticles();
  }

  window.pkSetTheme = function (theme) { state.theme = normalizeTheme(theme); applyThemeState(); return state.theme; };
  window.pkSetMode = function (mode) { state.mode = normalizeMode(mode); applyThemeState(); return state.mode; };
  window.pkToggleMode = function () { state.mode = state.mode === "dark" ? "light" : "dark"; applyThemeState(); return state.mode; };
  window.pkCycleTheme = function () { var idx = THEMES.indexOf(state.theme); state.theme = THEMES[(idx + 1) % THEMES.length]; applyThemeState(); return state.theme; };
  window.pkGetThemeConfig = function () { return { theme: state.theme, mode: state.mode }; };

  /* ===== MESIN PARTIKEL KANVAS (#pkAmbientCanvas) ===== */
  var canvas = null, ctx = null, width = 0, height = 0, particles = [], rafId = null;
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resizeCanvas() {
    if (!canvas) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makeParticle() {
    var t = state.theme;
    if (t === "jarvis") {
      var horiz = Math.random() > 0.45;
      return {
        type: "bolt",
        horiz: horiz,
        x: Math.random() * width,
        y: Math.random() * height,
        len: 55 + Math.random() * 110,
        speed: (1.1 + Math.random() * 1.9) * (Math.random() > 0.5 ? 1 : -1),
        alpha: 0.42 + Math.random() * 0.45
      };
    }
    if (t === "jawa") {
      return {
        type: "leaf",
        x: Math.random() * width,
        y: Math.random() * height,
        r: 2.8 + Math.random() * 4.2,
        vx: -0.35 + Math.random() * 0.7,
        vy: 0.35 + Math.random() * 0.78,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.032,
        alpha: 0.36 + Math.random() * 0.48
      };
    }
    if (t === "arab") {
      return {
        type: "sand",
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.4 + Math.random() * 3.0,
        vx: 0.42 + Math.random() * 0.85,
        vy: 0.25 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.30 + Math.random() * 0.50
      };
    }
    return {
      type: "sakura",
      x: Math.random() * width,
      y: Math.random() * height,
      r: 3.0 + Math.random() * 4.8,
      vx: -0.5 + Math.random() * 1.0,
      vy: 0.42 + Math.random() * 0.92,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.03,
      alpha: state.mode === "light" ? (0.56 + Math.random() * 0.38) : (0.42 + Math.random() * 0.48)
    };
  }

  function rebuildParticles() {
    if (!canvas || !width || !height) return;
    var count = state.theme === "jarvis" ? 24 : (state.theme === "jepang" ? 36 : (state.theme === "arab" ? 42 : 26));
    particles = [];
    for (var i = 0; i < count; i++) particles.push(makeParticle());
  }

  function drawFrame() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    var isLight = state.mode === "light";

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      if (p.type === "bolt") {
        var col = isLight ? "rgba(2, 132, 199, " : "rgba(34, 211, 238, ";
        if (p.horiz) {
          p.x += p.speed;
          if (p.x > width + p.len) p.x = -p.len;
          if (p.x < -p.len) p.x = width + p.len;
          var g = ctx.createLinearGradient(p.x, p.y, p.x + p.len, p.y);
          g.addColorStop(0, col + "0)");
          g.addColorStop(0.5, col + p.alpha + ")");
          g.addColorStop(1, col + "0)");
          ctx.strokeStyle = g;
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.len, p.y);
          ctx.stroke();
        } else {
          p.y += p.speed;
          if (p.y > height + p.len) p.y = -p.len;
          if (p.y < -p.len) p.y = height + p.len;
          var gv = ctx.createLinearGradient(p.x, p.y, p.x, p.y + p.len);
          gv.addColorStop(0, col + "0)");
          gv.addColorStop(0.5, col + p.alpha + ")");
          gv.addColorStop(1, col + "0)");
          ctx.strokeStyle = gv;
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x, p.y + p.len);
          ctx.stroke();
        }
      } else if (p.type === "leaf") {
        p.x += p.vx + Math.sin(p.rot) * 0.35;
        p.y += p.vy;
        p.rot += p.vrot;
        if (p.y > height + 18) { p.y = -18; p.x = Math.random() * width; }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = (isLight ? "rgba(154, 52, 18, " : "rgba(217, 119, 6, ") + p.alpha + ")";
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 1.9, p.r * 0.85, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (p.type === "sand") {
        p.phase += 0.024;
        p.x += p.vx + Math.sin(p.phase) * 0.25;
        p.y += p.vy;
        if (p.y > height + 10) { p.y = -10; p.x = Math.random() * width; }
        if (p.x > width + 10) p.x = -10;
        ctx.fillStyle = (isLight ? "rgba(180, 110, 20, " : "rgba(250, 204, 21, ") + (p.alpha * (0.65 + 0.35 * Math.sin(p.phase))) + ")";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === "sakura") {
        p.x += p.vx + Math.sin(p.rot) * 0.42;
        p.y += p.vy;
        p.rot += p.vrot;
        if (p.y > height + 18) { p.y = -18; p.x = Math.random() * width; }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = (isLight ? "rgba(255, 255, 255, " : "rgba(244, 114, 182, ") + p.alpha + ")";
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 1.45, p.r * 0.82, 0, 0, Math.PI * 2);
        ctx.fill();
        if (isLight) {
          ctx.strokeStyle = "rgba(219, 39, 119, " + (p.alpha * 0.5) + ")";
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
        ctx.restore();
      }
    }
    rafId = window.requestAnimationFrame(drawFrame);
  }

  function init() {
    canvas = document.getElementById("pkAmbientCanvas");
    if (canvas && canvas.getContext) {
      ctx = canvas.getContext("2d");
      resizeCanvas();
      window.addEventListener("resize", function () { resizeCanvas(); rebuildParticles(); });
    }
    applyThemeState();
    if (!reducedMotion && ctx && !rafId) {
      rafId = window.requestAnimationFrame(drawFrame);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
