// Shared helpers for the course web apps. Classic script (works from file://): defines `Kit`.
const Kit = (() => {
  const lang = () => document.documentElement.lang || "fr";

  // CSS custom property, read every frame so that light/dark switches are followed.
  const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  // Number with `digits` decimals; decimal comma in French. Never prints "-0".
  function fmt(x, digits = 2) {
    if (!Number.isFinite(x)) return "—";
    let s = x.toFixed(digits);
    if (/^-0(\.0*)?$/.test(s)) s = s.slice(1);
    return lang() === "fr" ? s.replace(".", ",") : s;
  }

  // Number with n significant figures (fixed notation), decimal comma in French.
  function sig(x, n = 3) {
    if (!Number.isFinite(x) || x === 0) return fmt(x, n - 1);
    return fmt(x, Math.max(0, n - 1 - Math.floor(Math.log10(Math.abs(x)))));
  }

  // Size the canvas backing store to its CSS size × devicePixelRatio; drawing stays in CSS pixels.
  function fitCanvas(canvas) {
    const ctx = canvas.getContext("2d");
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    window.addEventListener("resize", resize);
    resize();
    return ctx;
  }

  function arrow(ctx, x0, y0, x1, y1, color, width = 3) {
    const len = Math.hypot(x1 - x0, y1 - y0);
    if (len < 2) return;
    const a = Math.atan2(y1 - y0, x1 - x0);
    const head = Math.min(4 * width, len * 0.5);
    ctx.strokeStyle = ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1 - head * 0.8 * Math.cos(a), y1 - head * 0.8 * Math.sin(a));
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - head * Math.cos(a - 0.4), y1 - head * Math.sin(a - 0.4));
    ctx.lineTo(x1 - head * Math.cos(a + 0.4), y1 - head * Math.sin(a + 0.4));
    ctx.closePath();
    ctx.fill();
  }

  // <input type=range id=ID> + <span id=ID-val>: keeps the label in sync. Returns () => value.
  function slider(id, format) {
    const el = document.getElementById(id);
    const out = document.getElementById(id + "-val");
    const update = () => { if (out) out.textContent = format(parseFloat(el.value)); };
    el.addEventListener("input", update);
    update();
    const get = () => parseFloat(el.value);
    get.set = (v) => { el.value = v; update(); };
    get.reset = () => get.set(el.defaultValue);
    return get;
  }

  // Keyboard shortcuts: { r: fn, Space: fn } (letter keys are case-insensitive). Ignored while typing.
  function keys(map) {
    document.addEventListener("keydown", (e) => {
      if (e.target.matches("input[type=text], input[type=number], textarea")) return;
      if (e.key.startsWith("Arrow") && e.target.matches("input, select")) return;   // sliders keep their arrows
      if (e.code === "Space" && e.target.matches("button, input")) return;          // Space already clicks them
      const f = map[e.code] || map[e.key.toLowerCase()];
      if (f) { e.preventDefault(); f(e); }
    });
  }

  // requestAnimationFrame loop; step(dt) gets seconds, clamped so a background tab does not jump.
  function loop(step) {
    let last = performance.now();
    const frame = (now) => {
      step(Math.min((now - last) / 1000, 0.05));
      last = now;
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  return { lang, css, fmt, sig, fitCanvas, arrow, slider, keys, loop };
})();
