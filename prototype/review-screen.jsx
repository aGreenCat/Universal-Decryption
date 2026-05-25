/* global React, PUZZLES, annotateClue */

// Review screen — shown when the user opens an already-solved puzzle from the
// map. Read-only: clue is fully annotated, answer is revealed in solved-style
// cells, and the vignette is inlined below.

function Review({ puzzleIndex, onBack }) {
  const puzzle = PUZZLES[puzzleIndex];
  const n = puzzle.word.length;
  const enumeration = puzzle.enumeration || [n];
  const enumStr = enumeration.join(",");
  const groups = (() => {
    const out = [];
    let i = 0;
    for (const len of enumeration) {
      out.push(Array.from({ length: len }, (_, k) => i + k));
      i += len;
    }
    return out;
  })();

  React.useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onBack(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onBack]);

  return (
    <div className="screen">
      <div className="topbar">
        <button data-ship-hover onClick={onBack}>← back to map</button>
        <div className="row" style={{ gap: 14 }}>
          <span className="chip cool">decoded · puzzle {String(puzzleIndex + 1).padStart(2, "0")} / 10</span>
          <span className="chip">({enumStr})</span>
        </div>
      </div>

      <div className="solver">
        <div className="col" style={{ gap: 16 }}>
          <div className="panel">
            <div className="panel-label">decoded transmission</div>
            <div className="clue">
              {annotateClue(puzzle.clue, puzzle.annotations, {
                definition: true, indicators: true, fodders: true,
              })}
              <span className="count">({enumStr})</span>
            </div>
          </div>

          <div className="panel">
            <div className="panel-label">full parsing</div>
            <div className="breakdown">
              <div className="tier unlocked t1">
                <div className="tier-head">
                  <div className="name">tier 1 · <b>definition</b></div>
                </div>
                <div className="tier-body">
                  <div className="anno-card">
                    <span className="anno anno-definition">{puzzle.annotations.definition.text}</span>
                    <span className="anno-note">— {puzzle.annotations.definition.note}</span>
                  </div>
                </div>
              </div>

              <div className="tier unlocked t2">
                <div className="tier-head">
                  <div className="name">tier 2 · <b>indicators</b></div>
                </div>
                <div className="tier-body">
                  <ul className="anno-list">
                    {puzzle.annotations.indicators.map((x, i) => (
                      <li key={i}>
                        <span className="anno anno-indicator">{x.text}</span>
                        <span className="anno-note"> {x.note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="tier unlocked t3">
                <div className="tier-head">
                  <div className="name">tier 3 · <b>fodders</b></div>
                </div>
                <div className="tier-body">
                  <ul className="anno-list">
                    {puzzle.annotations.fodders.map((x, i) => (
                      <li key={i}>
                        <span className="anno anno-fodder">{x.text}</span>
                        <span className="anno-note"> {x.note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="panel">
            <div className="panel-label" style={{ textAlign: "center" }}>answer</div>
            <div className="cells-wrap">
              <div className={"cells" + (groups.length > 1 ? " stacked" : "")}>
                {groups.map((group, gi) => (
                  <div key={gi} className="cell-group">
                    {group.map((i) => (
                      <div key={i} className="cell solved" data-ship-hover>
                        {puzzle.word[i]}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="panel review-vignette">
            <div className="panel-label">collected vignette</div>
            <h2 className="rv-title">✦ {puzzle.vignette.title}</h2>
            <div className="rv-sub">{puzzle.vignette.subtitle}</div>
            <p className="rv-body">{puzzle.vignette.body}</p>
            <div className="rv-image">{puzzle.vignette.caption.toUpperCase()}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

window.Review = Review;
