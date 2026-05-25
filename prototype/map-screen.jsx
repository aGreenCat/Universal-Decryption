/* global React, PUZZLES, PUZZLE_TOTAL */

// Fixed star-chart positions for the 10 puzzles. Layout forms a meandering arc
// so the eye flows naturally left-to-right across the chart.
const MAP_LAYOUT = [
  { x: 0.10, y: 0.56 },
  { x: 0.20, y: 0.30 },
  { x: 0.30, y: 0.62 },
  { x: 0.41, y: 0.38 },
  { x: 0.50, y: 0.22 },
  { x: 0.55, y: 0.60 },
  { x: 0.66, y: 0.40 },
  { x: 0.74, y: 0.66 },
  { x: 0.83, y: 0.30 },
  { x: 0.92, y: 0.54 },
];

// status helpers
function statusFor(i, solved) {
  if (solved.has(i)) return "done";
  if (i >= PUZZLES.length) return "locked";
  // current = first unsolved real puzzle
  for (let k = 0; k < PUZZLES.length; k++) {
    if (!solved.has(k)) return k === i ? "current" : "locked";
  }
  return "locked";
}

function MapScreen({ solved, onEnter, onReset }) {
  const [tip, setTip] = React.useState(null); // { i, x, y } for hover preview
  const [size, setSize] = React.useState({ w: window.innerWidth, h: 600 });
  const mapRef = React.useRef(null);

  React.useEffect(() => {
    const fit = () => {
      const el = mapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setSize({ w: r.width, h: r.height });
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  const nodes = MAP_LAYOUT.map((p, i) => ({
    ...p,
    i,
    status: statusFor(i, solved),
    px: p.x * size.w,
    py: p.y * size.h,
  }));

  return (
    <div className="screen">
      <div className="topbar">
        <div className="brand">UNIVERSAL&nbsp;<b>DECRYPTION</b></div>
        <div className="row" style={{ gap: 18 }}>
          <span className="chip">{solved.size} / {PUZZLE_TOTAL} decoded</span>
          {solved.size > 0 && (
            <button data-ship-hover onClick={onReset}>reset</button>
          )}
        </div>
      </div>

      <div className="map" ref={mapRef}>
        <svg className="lines">
          {nodes.map((n, i) => {
            if (i === 0) return null;
            const a = nodes[i - 1], b = n;
            const lit = a.status === "done" && (b.status === "done" || b.status === "current");
            return (
              <line key={i} x1={a.px} y1={a.py} x2={b.px} y2={b.py}
                    stroke={lit ? "#7ee8e0" : "rgba(241,238,224,0.12)"}
                    strokeWidth={lit ? 1.4 : 1}
                    strokeDasharray={lit ? "0" : "2 7"} />
            );
          })}
        </svg>

        {nodes.map((n) => {
          const real = n.i < PUZZLES.length;
          const enterable = n.status === "current" || n.status === "done";
          const p = real ? PUZZLES[n.i] : null;
          const labelText =
            n.status === "done" ? p.word :
            n.status === "current" ? "unlocked" :
            "locked";
          return (
            <React.Fragment key={n.i}>
              <button
                data-ship-hover
                className={"node " + n.status}
                style={{ left: n.px, top: n.py }}
                disabled={!enterable}
                onMouseEnter={() => setTip({ i: n.i, x: n.px, y: n.py })}
                onMouseLeave={() => setTip(null)}
                onFocus={() => setTip({ i: n.i, x: n.px, y: n.py })}
                onBlur={() => setTip(null)}
                onClick={() => enterable && real && onEnter(n.i)}
              >
                {String(n.i + 1).padStart(2, "0")}
                <span className="node-label">{labelText}</span>
              </button>
            </React.Fragment>
          );
        })}

        {tip && (() => {
          const n = nodes[tip.i];
          const p = PUZZLES[tip.i];
          // tooltip flips to the left if there's no room on the right
          const flipLeft = n.px > size.w - 320;
          const totalLetters = p ? p.word.length : 0;
          const enumStr = p ? p.enumeration.join(",") : "";
          // per-puzzle difficulty rating (1–5 stars)
          const DIFFICULTY = {
            SPACETIME:   [1, "Very Easy"],
            TRANSIT:     [1, "Very Easy"],
            SUPERNOVA:   [2, "Easy"],
            SPECTRA:     [2, "Easy"],
            GRAVITY:     [3, "Medium"],
            TELESCOPE:   [3, "Medium"],
            ASTERISM:    [3, "Medium"],
            SUNSPOT:     [4, "Hard"],
            NEUTRONSTAR: [4, "Hard"],
            ASTRONOMY:   [5, "Very Hard"],
          };
          const [stars, label] = (p && DIFFICULTY[p.word]) || [3, "Medium"];
          const difficulty = "★".repeat(stars) + "☆".repeat(5 - stars) + " " + label;
          return (
            <div className="tooltip" style={{
              left: flipLeft ? n.px - 280 : n.px + 36,
              top: n.py
            }}>
              {p ? (
                <>
                  <div className="t-title">
                    {n.status === "done" ? p.vignette.title : `Puzzle ${String(n.i + 1).padStart(2,"0")}`}
                  </div>
                  <div className="t-sub">
                    {n.status === "done" ? "decoded" :
                     n.status === "current" ? "unlocked · click to enter" :
                     "locked"}
                  </div>
                  <div className="t-meta">
                    <span className="chip">({enumStr})</span>
                    <span className="chip">{difficulty}</span>
                  </div>
                  {n.status !== "current" && (
                    <div className="t-hint">
                      {n.status === "done"
                        ? p.vignette.subtitle
                        : "solve the previous puzzle to unlock"}
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="t-title">Unknown</div>
                  <div className="t-sub">deep field</div>
                  <div className="t-hint">further reaches of the chart — coming later</div>
                </>
              )}
            </div>
          );
        })()}
      </div>

      <div className="map-foot">
        <span>hover a star to preview</span>
        <span>·</span>
        <span>click an unlocked star to enter</span>
      </div>
    </div>
  );
}

window.MapScreen = MapScreen;
