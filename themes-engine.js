/* =====================================================================
   SANTRI AI — 4-THEME 3D GATEWAY ENGINE & AMBIENT CANVAS (v23)
   - Tema valid: jarvis, jawa, arab, jepang
   - Mode valid: dark, light
   - Adegan 3D SVG dinamis di dalam .atmosphere:
     * jarvis : Pintu portal cincin berputar berlawanan (terang di dark, gelap di light)
                + jaringan aliran listrik memenuhi layar
     * jawa   : Gapura candi bergaya Menara Kudus 3D + sinar hangat di balik pintu
                + dedaunan jatuh memenuhi latar
     * arab   : Gerbang pintu masjid 3D + butiran pasir emas melayang jatuh
     * jepang : Gapura Torii 3D + sakura berguguran + bulan sabit syahdu di mode malam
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

    if (theme === "jarvis") {
      var ringStroke = isLight ? "#0284c7" : "#38bdf8";
      var ringStroke2 = isLight ? "#0369a1" : "#22d3ee";
      var coreInner = isLight
        ? '<stop offset="0%" stop-color="#020b1a" stop-opacity="0.92"/><stop offset="48%" stop-color="#07213d" stop-opacity="0.78"/><stop offset="82%" stop-color="#0ea5e9" stop-opacity="0.22"/><stop offset="100%" stop-color="#0284c7" stop-opacity="0"/>'
        : '<stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/><stop offset="28%" stop-color="#7dd3fc" stop-opacity="0.72"/><stop offset="62%" stop-color="#0284c7" stop-opacity="0.26"/><stop offset="100%" stop-color="#0284c7" stop-opacity="0"/>';
      return '' +
        '<svg class="pk-scene-svg" viewBox="0 0 1200 1000" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">' +
          '<defs>' +
            '<radialGradient id="jvPortalCore" cx="50%" cy="48%" r="40%">' + coreInner + '</radialGradient>' +
            '<radialGradient id="jvRingGlow" cx="50%" cy="48%" r="50%">' +
              '<stop offset="0%" stop-color="' + ringStroke + '" stop-opacity="' + (isLight ? "0.18" : "0.35") + '"/>' +
              '<stop offset="100%" stop-color="' + ringStroke + '" stop-opacity="0"/>' +
            '</radialGradient>' +
          '</defs>' +
          '<circle cx="600" cy="480" r="390" fill="url(#jvRingGlow)"/>' +
          '<circle cx="600" cy="480" r="195" fill="url(#jvPortalCore)"/>' +
          '<g class="pk-rot-cw" style="transform-origin:600px 480px">' +
            '<circle cx="600" cy="480" r="310" fill="none" stroke="' + ringStroke + '" stroke-width="5" stroke-dasharray="90 32 40 24" opacity="0.58"/>' +
            '<circle cx="600" cy="480" r="285" fill="none" stroke="' + ringStroke2 + '" stroke-width="2" stroke-dasharray="14 14" opacity="0.68"/>' +
          '</g>' +
          '<g class="pk-rot-ccw" style="transform-origin:600px 480px">' +
            '<circle cx="600" cy="480" r="245" fill="none" stroke="' + ringStroke2 + '" stroke-width="6" stroke-dasharray="60 40 120 26" opacity="0.66"/>' +
            '<circle cx="600" cy="480" r="222" fill="none" stroke="' + ringStroke + '" stroke-width="1.8" stroke-dasharray="8 10" opacity="0.62"/>' +
          '</g>' +
          '<g class="pk-rot-cw-fast" style="transform-origin:600px 480px">' +
            '<circle cx="600" cy="480" r="176" fill="none" stroke="' + ringStroke + '" stroke-width="4" stroke-dasharray="28 22" opacity="0.72"/>' +
            '<circle cx="600" cy="480" r="154" fill="none" stroke="' + ringStroke2 + '" stroke-width="2" opacity="0.45"/>' +
          '</g>' +
        '</svg>';
    }

    if (theme === "jawa") {
      var brickMain = isLight ? "#9a4b26" : "#6b2b12";
      var brickDark = isLight ? "#6e2f12" : "#3a1406";
      var brickEdge = isLight ? "#d88a55" : "#d97706";
      var lightCore = isLight
        ? '<stop offset="0%" stop-color="#fffdf2" stop-opacity="0.96"/><stop offset="45%" stop-color="#fde68a" stop-opacity="0.58"/><stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>'
        : '<stop offset="0%" stop-color="#fff7d1" stop-opacity="0.95"/><stop offset="35%" stop-color="#fbbf24" stop-opacity="0.65"/><stop offset="75%" stop-color="#d97706" stop-opacity="0.22"/><stop offset="100%" stop-color="#78350f" stop-opacity="0"/>';
      return '' +
        '<svg class="pk-scene-svg" viewBox="0 0 1200 1000" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">' +
          '<defs>' +
            '<radialGradient id="jwDoorLight" cx="50%" cy="62%" r="38%">' + lightCore + '</radialGradient>' +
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
          '<ellipse cx="600" cy="610" rx="340" ry="370" fill="url(#jwDoorLight)"/>' +
          '<!-- Gapura Candi Menara Kudus 3D Kiri -->' +
          '<g opacity="' + (isLight ? "0.62" : "0.86") + '">' +
            '<rect x="260" y="760" width="235" height="240" fill="url(#jwBrickL)"/>' +
            '<rect x="295" y="610" width="200" height="150" fill="url(#jwBrickL)"/>' +
            '<rect x="330" y="485" width="165" height="125" fill="url(#jwBrickL)"/>' +
            '<rect x="362" y="375" width="133" height="110" fill="url(#jwBrickL)"/>' +
            '<rect x="392" y="285" width="103" height="90" fill="url(#jwBrickL)"/>' +
            '<polygon points="420,285 495,285 495,220" fill="url(#jwBrickL)"/>' +
            '<rect x="248" y="750" width="250" height="14" fill="' + brickEdge + '" opacity="0.6"/>' +
            '<rect x="283" y="600" width="215" height="12" fill="' + brickEdge + '" opacity="0.6"/>' +
            '<rect x="318" y="476" width="180" height="11" fill="' + brickEdge + '" opacity="0.6"/>' +
            '<rect x="350" y="366" width="148" height="10" fill="' + brickEdge + '" opacity="0.6"/>' +
          '</g>' +
          '<!-- Gapura Candi Menara Kudus 3D Kanan -->' +
          '<g opacity="' + (isLight ? "0.62" : "0.86") + '">' +
            '<rect x="705" y="760" width="235" height="240" fill="url(#jwBrickR)"/>' +
            '<rect x="705" y="610" width="200" height="150" fill="url(#jwBrickR)"/>' +
            '<rect x="705" y="485" width="165" height="125" fill="url(#jwBrickR)"/>' +
            '<rect x="705" y="375" width="133" height="110" fill="url(#jwBrickR)"/>' +
            '<rect x="705" y="285" width="103" height="90" fill="url(#jwBrickR)"/>' +
            '<polygon points="780,285 705,285 705,220" fill="url(#jwBrickR)"/>' +
            '<rect x="702" y="750" width="250" height="14" fill="' + brickEdge + '" opacity="0.6"/>' +
            '<rect x="702" y="600" width="215" height="12" fill="' + brickEdge + '" opacity="0.6"/>' +
            '<rect x="702" y="476" width="180" height="11" fill="' + brickEdge + '" opacity="0.6"/>' +
            '<rect x="702" y="366" width="148" height="10" fill="' + brickEdge + '" opacity="0.6"/>' +
          '</g>' +
          '<!-- Sinar lantai di balik pintu -->' +
          '<polygon points="495,1000 705,1000 635,660 565,660" fill="url(#jwDoorLight)" opacity="0.55"/>' +
        '</svg>';
    }

    if (theme === "arab") {
      var archStroke = isLight ? "#92400e" : "#facc15";
      var wallTone = isLight ? "#d9c398" : "#073425";
      var innerGlow = isLight
        ? '<stop offset="0%" stop-color="#fffdf4" stop-opacity="0.95"/><stop offset="55%" stop-color="#fde68a" stop-opacity="0.45"/><stop offset="100%" stop-color="#a16207" stop-opacity="0"/>'
        : '<stop offset="0%" stop-color="#fef08a" stop-opacity="0.72"/><stop offset="38%" stop-color="#10b981" stop-opacity="0.34"/><stop offset="100%" stop-color="#041711" stop-opacity="0"/>';
      return '' +
        '<svg class="pk-scene-svg" viewBox="0 0 1200 1000" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">' +
          '<defs>' +
            '<radialGradient id="arDoorGlow" cx="50%" cy="56%" r="42%">' + innerGlow + '</radialGradient>' +
            '<linearGradient id="arWall" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="' + wallTone + '" stop-opacity="0.55"/>' +
              '<stop offset="100%" stop-color="' + wallTone + '" stop-opacity="0.9"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<ellipse cx="600" cy="560" rx="340" ry="380" fill="url(#arDoorGlow)"/>' +
          '<!-- Gerbang Pintu Masjid Berlapis 3D -->' +
          '<path d="M235,1000 V440 Q235,155 600,72 Q965,155 965,440 V1000" fill="none" stroke="' + archStroke + '" stroke-width="10" opacity="' + (isLight ? "0.34" : "0.42") + '"/>' +
          '<path d="M290,1000 V460 Q290,205 600,128 Q910,205 910,460 V1000" fill="url(#arWall)" opacity="0.28"/>' +
          '<path d="M290,1000 V460 Q290,205 600,128 Q910,205 910,460 V1000" fill="none" stroke="' + archStroke + '" stroke-width="6" opacity="' + (isLight ? "0.42" : "0.52") + '"/>' +
          '<path d="M358,1000 V495 Q358,265 600,192 Q842,265 842,495 V1000" fill="none" stroke="' + archStroke + '" stroke-width="3.5" opacity="' + (isLight ? "0.34" : "0.44") + '"/>' +
          '<path d="M430,1000 V530 Q430,330 600,265 Q770,330 770,530 V1000" fill="url(#arDoorGlow)" opacity="0.45"/>' +
          '<path d="M430,1000 V530 Q430,330 600,265 Q770,330 770,530 V1000" fill="none" stroke="' + archStroke + '" stroke-width="2.5" opacity="0.5"/>' +
          '<g transform="translate(600,200)" fill="none" stroke="' + archStroke + '" stroke-width="2.5" opacity="0.5">' +
            '<rect x="-26" y="-26" width="52" height="52"/>' +
            '<rect x="-26" y="-26" width="52" height="52" transform="rotate(45)"/>' +
          '</g>' +
        '</svg>';
    }

    /* jepang: Gapura Torii 3D + Bulan Sabit Syahdu (mode gelap) / Matahari lembut (mode terang) */
    var toriiMain = isLight ? "#be185d" : "#9d174d";
    var toriiTop = isLight ? "#9d174d" : "#6b0e38";
    var toriiHi = isLight ? "#f472b6" : "#f472b6";
    var skyElement = isLight
      ? '<circle cx="600" cy="240" r="165" fill="url(#jpSunGlow)"/><circle cx="600" cy="240" r="68" fill="#ffffff" opacity="0.82"/>'
      : '<!-- Bulan Sabit Syahdu (rembulan ditutupi bayangan bulat) -->' +
        '<circle cx="885" cy="185" r="128" fill="url(#jpMoonGlow)"/>' +
        '<circle cx="885" cy="185" r="56" fill="#fff6fa" opacity="0.96"/>' +
        '<circle cx="909" cy="171" r="52" fill="#1e081a"/>';

    return '' +
      '<svg class="pk-scene-svg" viewBox="0 0 1200 1000" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">' +
        '<defs>' +
          '<radialGradient id="jpMoonGlow" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#fff0f7" stop-opacity="0.55"/>' +
            '<stop offset="55%" stop-color="#f472b6" stop-opacity="0.22"/>' +
            '<stop offset="100%" stop-color="#f472b6" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<radialGradient id="jpSunGlow" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/>' +
            '<stop offset="60%" stop-color="#f9a8d4" stop-opacity="0.35"/>' +
            '<stop offset="100%" stop-color="#f9a8d4" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<linearGradient id="jpPillar" x1="0" y1="0" x2="1" y2="0">' +
            '<stop offset="0%" stop-color="' + toriiTop + '"/>' +
            '<stop offset="45%" stop-color="' + toriiMain + '"/>' +
            '<stop offset="100%" stop-color="' + toriiHi + '"/>' +
          '</linearGradient>' +
        '</defs>' +
        skyElement +
        '<!-- Bukit kabut belakang -->' +
        '<path d="M0,740 Q320,580 620,720 T1200,660 L1200,1000 L0,1000 Z" fill="' + (isLight ? "#f472b6" : "#3a0b28") + '" opacity="' + (isLight ? "0.24" : "0.55") + '"/>' +
        '<!-- Gapura Torii 3D -->' +
        '<g opacity="' + (isLight ? "0.62" : "0.82") + '">' +
          '<rect x="378" y="340" width="46" height="660" fill="url(#jpPillar)" rx="6"/>' +
          '<rect x="776" y="340" width="46" height="660" fill="url(#jpPillar)" rx="6"/>' +
          '<!-- Nuki (palang tengah) -->' +
          '<rect x="295" y="425" width="610" height="32" fill="url(#jpPillar)" rx="5"/>' +
          '<!-- Kasagi (atap melengkung atas) -->' +
          '<path d="M225,315 Q600,368 975,315 L955,358 Q600,404 245,358 Z" fill="' + toriiTop + '"/>' +
          '<path d="M240,315 Q600,362 960,315 L956,332 Q600,378 244,332 Z" fill="' + toriiHi + '" opacity="0.55"/>' +
          '<!-- Gakuzuka (plakat tengah) -->' +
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
