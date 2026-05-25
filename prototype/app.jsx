/* global React, ReactDOM, Starfield, ShipCursor, MapScreen, Solver, Review, Reward, PUZZLES */

const STORAGE_KEY = "universal-decryption-solved-v3";

function loadSolved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return new Set(Array.isArray(arr) ? arr : []);
  } catch (e) {
    return new Set();
  }
}
function saveSolved(s) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...s])); } catch (e) {}
}

function App() {
  const [view, setView] = React.useState("map"); // "map" | "solver" | "reward"
  const [activeIdx, setActiveIdx] = React.useState(0);
  const [solved, setSolved] = React.useState(loadSolved);
  const [showFinale, setShowFinale] = React.useState(false);

  // persist
  React.useEffect(() => { saveSolved(solved); }, [solved]);

  const enterPuzzle = (i) => {
    setActiveIdx(i);
    setView(solved.has(i) ? "review" : "solver");
  };
  const onSolved = (i) => {
    setSolved(prev => {
      const next = new Set(prev);
      next.add(i);
      return next;
    });
    setActiveIdx(i);
    setView("reward");
  };
  const backToMap = () => setView("map");
  const goNext = () => {
    const next = activeIdx + 1;
    if (next < PUZZLES.length) {
      setActiveIdx(next);
      setView("solver");
    } else {
      setView("map");
      setShowFinale(true);
    }
  };
  const reset = () => {
    if (!confirm("Reset all progress?")) return;
    setSolved(new Set());
    setShowFinale(false);
    setView("map");
  };

  // check for finale when all real puzzles done (returning to map after final solve)
  React.useEffect(() => {
    if (view === "map" && solved.size === PUZZLES.length && !showFinale) {
      // only show finale if user landed on map after the last reward
      // (avoid showing it on every reload — only first time)
      const flagKey = "universal-decryption-finale-seen-v3";
      if (!localStorage.getItem(flagKey)) {
        setShowFinale(true);
        localStorage.setItem(flagKey, "1");
      }
    }
  }, [view, solved.size, showFinale]);

  return (
    <>
      <Starfield />
      <ShipCursor />

      {view === "map" && <MapScreen solved={solved} onEnter={enterPuzzle} onReset={reset} />}
      {view === "solver" && (
        <Solver
          key={activeIdx}
          puzzleIndex={activeIdx}
          onBack={backToMap}
          onSolved={onSolved}
        />
      )}
      {view === "review" && (
        <Review
          key={"review-" + activeIdx}
          puzzleIndex={activeIdx}
          onBack={backToMap}
        />
      )}
      {view === "reward" && (
        <Reward
          puzzleIndex={activeIdx}
          onNext={goNext}
          onMap={backToMap}
          hasNext={activeIdx + 1 < PUZZLES.length}
        />
      )}

      {showFinale && (
        <div className="finale">
          <h1>✦ Decoded.</h1>
          <p>
            Ten clues, ten fragments of a sky. The chart is full —
            you've decoded the whole set. Stay a while on the map, or wipe it and run it again from a colder start.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
            <button className="btn-pill" onClick={() => setShowFinale(false)} data-ship-hover>
              stay on the chart
            </button>
            <button className="btn-pill primary" onClick={reset} data-ship-hover>
              reset & replay
            </button>
          </div>
        </div>
      )}
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
