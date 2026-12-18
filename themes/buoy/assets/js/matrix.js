// Matrix "digital rain" background. Runs only in dark mode, honours reduced
// motion, and pauses when the tab is hidden.
(function () {
  const canvas = document.getElementById("matrix-rain");
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  const dark = matchMedia("(prefers-color-scheme: dark)");
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  const glyphs = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789<>=+*:".split("");
  const size = 16;
  let cols = 0, drops = [], timer = null, dpr = 1;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.ceil(innerWidth / size);
    drops = Array.from({ length: n }, (_, i) => drops[i] ?? Math.random() * -innerHeight / size);
    cols = n;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, innerWidth, innerHeight);
  }

  function frame() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.08)";          // fade previous frames -> trails
    ctx.fillRect(0, 0, innerWidth, innerHeight);
    ctx.font = size + 'px "JetBrains Mono", monospace';
    for (let i = 0; i < cols; i++) {
      const y = drops[i] * size;
      const ch = glyphs[(Math.random() * glyphs.length) | 0];
      ctx.fillStyle = Math.random() > 0.975 ? "#d6ffe0" : "#00ff41"; // occasional bright head
      ctx.fillText(ch, i * size, y);
      if (y > innerHeight && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }

  function start() {
    stop();
    if (!dark.matches || document.hidden) return;
    resize();
    if (still.matches) { for (let k = 0; k < 60; k++) frame(); return; } // static frame only
    timer = setInterval(frame, 55);
  }
  function stop() { if (timer) clearInterval(timer); timer = null; }

  addEventListener("resize", () => { if (dark.matches) resize(); });
  document.addEventListener("visibilitychange", start);
  dark.addEventListener("change", start);
  still.addEventListener("change", start);
  start();
})();
