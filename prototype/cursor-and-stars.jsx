/* global React */

// ─────────────────────────────────────────────────────────────
// STARFIELD — 3 parallax depth layers + drifting nebula blobs.
// Each layer follows the mouse at a different rate (far = slow,
// near = fast). Pointer position is smoothly lerped so the effect
// feels like floating, not jittery 1:1 tracking.
// ─────────────────────────────────────────────────────────────
function Starfield() {
  const canvasRef = React.useRef(null);
  const nebulaRef = React.useRef(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const nebula = nebulaRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf, dpr = Math.min(2, window.devicePixelRatio || 1);
    let stars = [];

    // Parallax targets (in viewport-center coords, -0.5 to 0.5) and lerped values.
    // mx/my = mouse position normalized. cx/cy = smoothed.
    let mx = 0, my = 0;
    let cx = 0, cy = 0;

    // Layer parallax strengths (in px) — far/mid/near
    const LAYER_SHIFT = [10, 28, 60];

    const resize = () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      // Density tuned to area. Each star gets a layer; distribution roughly
      // half far, third mid, sixth near.
      const target = Math.floor((w * h) / 3600);
      stars = Array.from({ length: target }).map(() => {
        const r = Math.random();
        const layer = r < 0.55 ? 0 : r < 0.88 ? 1 : 2;
        const size =
          layer === 0 ? Math.random() * 0.7 + 0.2 :
          layer === 1 ? Math.random() * 1.0 + 0.6 :
                        Math.random() * 1.4 + 1.1;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: size,
          twk: Math.random() * 1.4 + 0.4,
          ph: Math.random() * Math.PI * 2,
          // gentle drift; nearer layers drift faster
          vx: (Math.random() - 0.5) * (0.01 + layer * 0.015),
          vy: (Math.random() - 0.5) * (0.01 + layer * 0.015),
          layer,
          warm: Math.random() < 0.08,
        };
      });
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e) => {
      mx = (e.clientX / window.innerWidth) - 0.5;
      my = (e.clientY / window.innerHeight) - 0.5;
    };
    window.addEventListener("mousemove", onMove);

    // device tilt / touch — keep something happening on no-mouse devices
    let driftT = 0;

    let t0 = performance.now();
    const tick = (t) => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      const dt = Math.min(0.04, (t - t0) / 1000); t0 = t;

      // Lerp smoothed cursor toward target; add a tiny ambient drift
      // so the field never freezes when the mouse is still.
      driftT += dt;
      const ambX = Math.sin(driftT * 0.18) * 0.04;
      const ambY = Math.cos(driftT * 0.22) * 0.04;
      cx += ((mx + ambX) - cx) * 0.06;
      cy += ((my + ambY) - cy) * 0.06;

      // Nebula gets the slowest shift (~30% of layer 0).
      if (nebula) {
        const nx = -cx * 18, ny = -cy * 14;
        nebula.style.transform = `translate3d(${nx}px, ${ny}px, 0)`;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(dpr, dpr);

      for (const s of stars) {
        s.x += s.vx; s.y += s.vy;
        if (s.x < -10) s.x = w + 10;
        if (s.x > w + 10) s.x = -10;
        if (s.y < -10) s.y = h + 10;
        if (s.y > h + 10) s.y = -10;

        // parallax offset — opposite to cursor (cursor right => stars left)
        const off = LAYER_SHIFT[s.layer];
        const ox = -cx * off;
        const oy = -cy * off;

        const a = 0.4 + 0.6 * Math.abs(Math.sin(t / 1000 * s.twk + s.ph));
        const r = s.r * (1 + a * 0.4);
        const baseAlpha = s.layer === 2 ? 1 : s.layer === 1 ? 0.9 : 0.7;
        const alpha = a * baseAlpha;

        if (s.warm) {
          ctx.fillStyle = `rgba(255, 214, 107, ${alpha})`;
        } else {
          ctx.fillStyle = `rgba(241, 238, 224, ${alpha})`;
        }
        ctx.beginPath();
        ctx.arc(s.x + ox, s.y + oy, r, 0, Math.PI * 2);
        ctx.fill();

        // soft halo on the closest, brightest stars only
        if (s.layer === 2 && a > 0.85) {
          ctx.fillStyle = s.warm
            ? `rgba(255, 214, 107, ${alpha * 0.18})`
            : `rgba(126, 232, 224, ${alpha * 0.18})`;
          ctx.beginPath();
          ctx.arc(s.x + ox, s.y + oy, r * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div className="starfield">
      <div className="nebula" ref={nebulaRef} />
      <canvas ref={canvasRef} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SHIP CURSOR — follows mouse, rotates toward direction of motion
// ─────────────────────────────────────────────────────────────
function ShipCursor() {
  const ref = React.useRef(null);
  const [hover, setHover] = React.useState(false);
  const [moving, setMoving] = React.useState(false);

  React.useEffect(() => {
    const ship = ref.current;
    if (!ship) return;
    let x = window.innerWidth / 2, y = window.innerHeight / 2;
    let tx = x, ty = y;
    let rot = 0, trot = 0;
    let raf;
    let movingNow = false;

    const onMove = (e) => {
      tx = e.clientX; ty = e.clientY;
      const target = e.target;
      const interactive =
        target && (target.closest("[data-ship-hover]") || target.closest("button, a"));
      setHover(!!interactive);
    };
    window.addEventListener("mousemove", onMove);
    // hide on tab away
    const onLeave = () => { ship.style.opacity = 0; };
    const onEnter = () => { ship.style.opacity = 1; };
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    const tick = () => {
      const dx = tx - x, dy = ty - y;
      x += dx * 0.28; y += dy * 0.28;
      const speed = Math.abs(dx) + Math.abs(dy);
      // rotate toward motion direction
      if (speed > 0.5) {
        trot = Math.atan2(dy, dx) + Math.PI / 2;
      }
      const isMoving = speed > 1.5;
      if (isMoving !== movingNow) {
        movingNow = isMoving;
        setMoving(isMoving);
      }
      // shortest-path interpolation
      let d = trot - rot;
      while (d > Math.PI) d -= 2 * Math.PI;
      while (d < -Math.PI) d += 2 * Math.PI;
      rot += d * 0.18;
      ship.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${rot}rad)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  return (
    <div ref={ref} className={"ship" + (hover ? " hover" : "") + (moving ? " moving" : "")}>
      <svg viewBox="0 0 36 36">
        <g strokeLinejoin="round" strokeLinecap="round">
          {/* outer hull */}
          <path d="M18 3 L26 26 L18 22 L10 26 Z"
                fill="rgba(126,232,224,0.16)"
                stroke="#7ee8e0" strokeWidth="1.4" />
          {/* thrust */}
          <path className="thrust" d="M14 24 L18 33 L22 24"
                fill="none" stroke="rgba(255, 214, 107, 0.8)" strokeWidth="1.2"
                strokeDasharray="2 3" />
        </g>
      </svg>
    </div>
  );
}

window.Starfield = Starfield;
window.ShipCursor = ShipCursor;
