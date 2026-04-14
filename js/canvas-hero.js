(function () {
  var canvas = document.getElementById("heroCanvas");
  if (!canvas) return;

  var reduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  var host = canvas.parentElement;
  var points = [];
  var w = 0;
  var h = 0;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var frame = 0;
  var rafId = 0;

  var COL = 14;
  var ROW = 10;
  var CONNECT = 110;

  function buildPoints() {
    points = [];
    var cellW = w / COL;
    var cellH = h / ROW;
    var i, j, px, py, jitter;
    for (j = 0; j <= ROW; j++) {
      for (i = 0; i <= COL; i++) {
        jitter = (Math.sin(i * 1.7 + j * 0.9) + 1) * 0.5;
        px = i * cellW + (j % 2) * cellW * 0.22;
        py = j * cellH + jitter * 6;
        points.push({
          x: px,
          y: py,
          ox: px,
          oy: py,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }
  }

  function resize() {
    if (!host) return;
    w = host.clientWidth;
    h = host.clientHeight;
    if (w < 1 || h < 1) return;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildPoints();
  }

  function draw() {
    frame += 0.008;
    ctx.clearRect(0, 0, w, h);

    var g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "rgba(42, 122, 92, 0.04)");
    g.addColorStop(0.5, "rgba(15, 24, 20, 0.02)");
    g.addColorStop(1, "rgba(42, 122, 92, 0.03)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    var i, j, p, q, dx, dy, dist, alpha;
    var green = "42, 122, 92";

    ctx.lineWidth = 1;
    for (i = 0; i < points.length; i++) {
      p = points[i];
      p.x = p.ox + Math.sin(frame * 1.2 + p.phase) * 3.5;
      p.y = p.oy + Math.cos(frame * 1.0 + p.phase * 0.8) * 3.5;
    }

    for (i = 0; i < points.length; i++) {
      p = points[i];
      for (j = i + 1; j < points.length; j++) {
        q = points[j];
        dx = p.x - q.x;
        dy = p.y - q.y;
        dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONNECT) {
          alpha = (1 - dist / CONNECT) * 0.22;
          ctx.strokeStyle = "rgba(" + green + "," + alpha + ")";
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    }

    ctx.fillStyle = "rgba(" + green + ",0.35)";
    for (i = 0; i < points.length; i++) {
      p = points[i];
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.6 + Math.sin(frame * 2 + p.phase) * 0.35, 0, Math.PI * 2);
      ctx.fill();
    }

    rafId = requestAnimationFrame(draw);
  }

  resize();
  if (points.length) draw();

  var ro =
    typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(function () {
          cancelAnimationFrame(rafId);
          resize();
          if (points.length) draw();
        })
      : null;
  if (ro && host) ro.observe(host);

  window.addEventListener(
    "resize",
    function () {
      cancelAnimationFrame(rafId);
      resize();
      if (points.length) draw();
    },
    { passive: true }
  );
})();
