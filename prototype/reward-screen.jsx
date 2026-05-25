/* global React, PUZZLES */

function BurstRays() {
  const rays = [];
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    const x = 600 + Math.cos(a) * 600;
    const y = 600 + Math.sin(a) * 600;
    rays.push(
      <line key={i} x1="600" y1="600" x2={x} y2={y}
            stroke={i % 3 === 0 ? "rgba(255,214,107,0.6)" : "rgba(126,232,224,0.4)"}
            strokeWidth="1.2" />
    );
  }
  return (
    <svg className="burst-rays" viewBox="0 0 1200 1200">
      {rays}
    </svg>
  );
}

function Sparks() {
  const sparks = React.useMemo(() => Array.from({ length: 24 }).map(() => {
    const a = Math.random() * Math.PI * 2;
    const d = 80 + Math.random() * 280;
    return {
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      dx: Math.cos(a) * d,
      dy: Math.sin(a) * d,
      delay: Math.random() * 400,
    };
  }), []);
  return (
    <>
      {sparks.map((s, i) => (
        <span key={i} className="spark" style={{
          left: s.x, top: s.y,
          animationDelay: `${s.delay}ms`,
          "--dx": `${s.dx}px`, "--dy": `${s.dy}px`,
        }} />
      ))}
    </>
  );
}

function Reward({ puzzleIndex, onNext, onMap, hasNext }) {
  const p = PUZZLES[puzzleIndex];

  // keyboard for the reward popup
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); hasNext ? onNext() : onMap(); }
      if (e.key === "Escape") onMap();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onNext, onMap, hasNext]);

  return (
    <>
      <div className="reward-veil">
        <BurstRays />
        <Sparks />
      </div>
      <div className="vignette" role="dialog" aria-label={`Vignette ${p.vignette.title}`}>
        <div className="vignette-head">
          <span className="chip cool">decoded · puzzle {String(puzzleIndex + 1).padStart(2, "0")}</span>
          <span className="chip">vignette {puzzleIndex + 1} of {PUZZLES.length}</span>
        </div>

        <h2>✦ {p.vignette.title}</h2>
        <div className="v-sub">{p.vignette.subtitle}</div>

        <div className="v-body">{p.vignette.body}</div>

        <div className="v-image">{p.vignette.caption.toUpperCase()}</div>

        <div className="vignette-foot">
          <span className="chip" style={{ border: "none", padding: 0 }}>
            ↘ added to your log
          </span>
          <div className="v-actions">
            <button className="btn-pill" onClick={onMap} data-ship-hover>back to map</button>
            {hasNext
              ? <button className="btn-pill primary" onClick={onNext} data-ship-hover>next puzzle ✦</button>
              : <button className="btn-pill primary" onClick={onMap} data-ship-hover>finish ✦</button>}
          </div>
        </div>
      </div>
    </>
  );
}

window.Reward = Reward;
