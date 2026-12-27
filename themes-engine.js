/* =====================================================================
   SANTRI AI — 4-THEME ENGINE & AMBIENT CANVAS (GAYA PUSAT KREATOR)
   - Tema valid: jarvis, jawa, arab, kutub
   - Mode valid: dark, light
   - Animasi partikel di #pkAmbientCanvas menyesuaikan tema & mode aktif
   ===================================================================== */
(function () {
  var THEMES = ["jarvis", "jawa", "arab", "kutub"];
  var MODES = ["dark", "light"];
  var STORAGE_CFG = "pk_theme_cfg_v1";
  var STORAGE_TEMA = "mzai_tema";
  var STORAGE_MODE = "mzai_submode";

  var THEME_COLORS = {
    jarvis: { dark: "#020812", light: "#e8f2fc" },
    jawa:   { dark: "#180d07", light: "#f4e6d2" },
    arab:   { dark: "#061812", light: "#f4ecda" },
    kutub:  { dark: "#240816", light: "#e6f3fb" }
  };

  function normalizeTheme(name) {
    var t = String(name || "").toLowerCase().trim();
    if (t === "digital" || t === "kreator") return "jarvis";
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

  function applyThemeState() {
    if (!document.body) return;
    document.body.setAttribute("data-theme", state.theme);
    document.body.setAttribute("data-submode", state.mode);
    document.body.style.removeProperty("background-image");

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta && THEME_COLORS[state.theme]) {
      meta.setAttribute("content", THEME_COLORS[state.theme][state.mode] || "#020812");
    }

    try {
      localStorage.setItem(STORAGE_TEMA, state.theme);
      localStorage.setItem(STORAGE_MODE, state.mode);
      localStorage.setItem(STORAGE_CFG, JSON.stringify({ theme: state.theme, mode: state.mode }));
    } catch (e) {}

    if (typeof window.perbaruiWarnaSvgTema === "function") {
      window.perbaruiWarnaSvgTema(state.theme, state.mode);
    }
    rebuildParticles();
  }

  window.pkSetTheme = function (theme) {
    state.theme = normalizeTheme(theme);
    applyThemeState();
    return state.theme;
  };

  window.pkSetMode = function (mode) {
    state.mode = normalizeMode(mode);
    applyThemeState();
    return state.mode;
  };

  window.pkToggleMode = function () {
    state.mode = state.mode === "dark" ? "light" : "dark";
    applyThemeState();
    return state.mode;
  };

  window.pkCycleTheme = function () {
    var idx = THEMES.indexOf(state.theme);
    state.theme = THEMES[(idx + 1) % THEMES.length];
    applyThemeState();
    return state.theme;
  };

  window.pkGetThemeConfig = function () {
    return { theme: state.theme, mode: state.mode };
  };

  /* ===== MESIN PARTIKEL KANVAS (#pkAmbientCanvas) ===== */
  var canvas = null;
  var ctx = null;
  var width = 0;
  var height = 0;
  var particles = [];
  var rafId = null;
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
        type: "pulse",
        horiz: horiz,
        x: Math.random() * width,
        y: Math.random() * height,
        len: 42 + Math.random() * 78,
        speed: (0.7 + Math.random() * 1.4) * (Math.random() > 0.5 ? 1 : -1),
        alpha: 0.28 + Math.random() * 0.45
      };
    }
    if (t === "jawa") {
      return {
        type: Math.random() > 0.72 ? "leaf" : "dust",
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.4 + Math.random() * 3.2,
        vx: -0.25 + Math.random() * 0.5,
        vy: 0.18 + Math.random() * 0.55,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.03,
        alpha: 0.22 + Math.random() * 0.45
      };
    }
    if (t === "arab") {
      return {
        type: "mote",
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.2 + Math.random() * 2.8,
        vx: 0.35 + Math.random() * 0.65,
        vy: -0.15 + Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.2 + Math.random() * 0.48
      };
    }
    /* kutub */
    return {
      type: state.mode === "dark" ? "petal" : "snow",
      x: Math.random() * width,
      y: Math.random() * height,
      r: 2.2 + Math.random() * 4.2,
      vx: -0.35 + Math.random() * 0.7,
      vy: 0.35 + Math.random() * 0.75,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.025,
      alpha: 0.26 + Math.random() * 0.5
    };
  }

  function rebuildParticles() {
    if (!canvas || !width || !height) return;
    var count = state.theme === "jarvis" ? 20 : 28;
    particles = [];
    for (var i = 0; i < count; i++) {
      particles.push(makeParticle());
    }
  }

  function drawFrame() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    var isLight = state.mode === "light";

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      if (p.type === "pulse") {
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
          ctx.lineWidth = 1.6;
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
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x, p.y + p.len);
          ctx.stroke();
        }
      } else if (p.type === "leaf") {
        p.x += p.vx + Math.sin(p.rot) * 0.25;
        p.y += p.vy;
        p.rot += p.vrot;
        if (p.y > height + 16) { p.y = -16; p.x = Math.random() * width; }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = (isLight ? "rgba(154, 52, 18, " : "rgba(217, 119, 6, ") + p.alpha + ")";
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 2.1, p.r * 0.9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (p.type === "dust") {
        p.x += p.vx;
        p.y += p.vy * 0.45;
        if (p.y > height + 8) p.y = -8;
        if (p.x > width + 8) p.x = -8;
        if (p.x < -8) p.x = width + 8;
        ctx.fillStyle = (isLight ? "rgba(180, 83, 9, " : "rgba(251, 191, 36, ") + p.alpha + ")";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.75, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === "mote") {
        p.phase += 0.02;
        p.x += p.vx;
        p.y += p.vy + Math.sin(p.phase) * 0.15;
        if (p.x > width + 10) { p.x = -10; p.y = Math.random() * height; }
        ctx.fillStyle = (isLight ? "rgba(161, 98, 7, " : "rgba(250, 204, 21, ") + (p.alpha * (0.7 + 0.3 * Math.sin(p.phase))) + ")";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === "petal") {
        p.x += p.vx + Math.sin(p.rot) * 0.3;
        p.y += p.vy;
        p.rot += p.vrot;
        if (p.y > height + 16) { p.y = -16; p.x = Math.random() * width; }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = "rgba(244, 114, 182, " + p.alpha + ")";
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 1.45, p.r * 0.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (p.type === "snow") {
        p.x += p.vx + Math.sin(p.rot) * 0.2;
        p.y += p.vy;
        p.rot += p.vrot;
        if (p.y > height + 12) { p.y = -12; p.x = Math.random() * width; }
        ctx.fillStyle = "rgba(255, 255, 255, " + Math.min(0.9, p.alpha + 0.2) + ")";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 0.72, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    rafId = window.requestAnimationFrame(drawFrame);
  }

  function init() {
    canvas = document.getElementById("pkAmbientCanvas");
    if (canvas && canvas.getContext) {
      ctx = canvas.getContext("2d");
      resizeCanvas();
      window.addEventListener("resize", function () {
        resizeCanvas();
        rebuildParticles();
      });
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
