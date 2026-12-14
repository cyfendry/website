/*
 * Concept motion for the three creative territories. Canvas only, no dependencies.
 * data-motion="thread" | "field" | "mesh" on a <canvas>. Respects prefers-reduced-motion
 * by drawing a single still frame. Pauses when off screen.
 */
(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setup(canvas) {
    const kind = canvas.dataset.motion;
    const color = canvas.dataset.color || "#53D5C3";
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), visible = true, t = 0;
    let mx = -9999, my = -9999;

    function resize() {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    // Field: drifting nodes that link to near neighbours and lean toward the pointer.
    const nodes = Array.from({ length: 90 }, (_, i) => ({
      x: Math.random(), y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00035, vy: (Math.random() - 0.5) * 0.00035,
      r: Math.random() < 0.12 ? 2.4 : 1.2,
    }));

    function hex(a) {
      const n = parseInt(color.slice(1), 16);
      return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
    }

    function drawThread() {
      // A few long, fine strands that braid together across the canvas.
      ctx.clearRect(0, 0, w, h);
      const strands = 7;
      for (let s = 0; s < strands; s++) {
        const v = s / (strands - 1);
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const u = i / 120;
          const x = u * w;
          const pinch = Math.sin(u * Math.PI);
          const y = h * 0.5 + (v - 0.5) * h * 0.7 * (1 - pinch * 0.85) + Math.sin(u * 5 + t * 0.6 + v * 2) * h * 0.06 * pinch;
          i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.strokeStyle = hex(s === 3 ? 0.95 : 0.35);
        ctx.lineWidth = s === 3 ? 1.6 : 1;
        ctx.stroke();
      }
    }

    function drawField() {
      ctx.clearRect(0, 0, w, h);
      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > 1) n.vx *= -1;
        if (n.y < 0 || n.y > 1) n.vy *= -1;
        const dx = mx - n.x * w, dy = my - n.y * h, d = Math.hypot(dx, dy);
        if (d < 160) { n.x += (dx / d) * 0.0006; n.y += (dy / d) * 0.0006; }
      }
      const max = Math.min(w, h) * 0.22;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const d = Math.hypot((a.x - b.x) * w, (a.y - b.y) * h);
          if (d < max) {
            ctx.strokeStyle = hex(0.28 * (1 - d / max));
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x * w, a.y * h); ctx.lineTo(b.x * w, b.y * h); ctx.stroke();
          }
        }
      }
      for (const n of nodes) {
        ctx.fillStyle = hex(n.r > 2 ? 1 : 0.7);
        ctx.beginPath(); ctx.arc(n.x * w, n.y * h, n.r, 0, Math.PI * 2); ctx.fill();
      }
    }

    function drawMesh() {
      // The existing Cyfendry wave mesh, flattened to 2D: folding strands plus cross lines.
      ctx.clearRect(0, 0, w, h);
      const rows = 22, cols = 9;
      const pt = (u, v) => {
        const x = w * (0.05 + u * 1.05) - v * w * 0.18;
        const fold = Math.sin(u * 3.1 + v * 1.7 + t * 0.35) * h * 0.13 + Math.sin(u * 7.3 - v * 2.2 + t * 0.5) * h * 0.03;
        const y = h * (0.18 + v * 0.62) + fold * (0.55 + v * 0.6) - u * h * 0.12;
        return [x, y];
      };
      for (let j = 0; j < rows; j++) {
        const v = j / (rows - 1);
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) { const [x, y] = pt(i / 60, v); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.strokeStyle = hex(0.18 + 0.5 * Math.sin(v * Math.PI));
        ctx.lineWidth = 1; ctx.stroke();
      }
      for (let i = 0; i < cols; i++) {
        const u = (i + 0.5) / cols;
        ctx.beginPath();
        for (let j = 0; j <= 30; j++) { const [x, y] = pt(u, j / 30); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.strokeStyle = hex(0.12); ctx.stroke();
      }
    }

    const draw = { thread: drawThread, field: drawField, mesh: drawMesh }[kind];
    function frame() {
      if (visible) { t += 0.016; draw(); }
      if (!reduce) requestAnimationFrame(frame);
    }
    resize();
    window.addEventListener("resize", resize);
    canvas.parentElement.addEventListener("pointermove", (e) => {
      const r = canvas.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top;
    });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
    if (reduce) { t = 2; draw(); } else frame();
  }

  document.querySelectorAll("canvas[data-motion]").forEach(setup);
})();
