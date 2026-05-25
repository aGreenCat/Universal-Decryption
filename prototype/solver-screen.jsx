/* global React, PUZZLES */

// Walk the clue once and wrap every annotation span in a colored <span>.
// `unlocked` flags control which kinds get highlighted at this moment.
function annotateClue(clue, annotations, unlocked) {
  const spans = [];
  if (unlocked.definition && annotations.definition) {
    spans.push({ kind: "definition", text: annotations.definition.text });
  }
  if (unlocked.indicators) {
    for (const x of annotations.indicators || []) spans.push({ kind: "indicator", text: x.text });
  }
  if (unlocked.fodders) {
    for (const x of annotations.fodders || []) spans.push({ kind: "fodder", text: x.text });
  }
  const ranges = [];
  for (const s of spans) {
    const idx = clue.toLowerCase().indexOf(s.text.toLowerCase());
    if (idx === -1) continue;
    ranges.push({ start: idx, end: idx + s.text.length, kind: s.kind });
  }
  ranges.sort((a, b) => a.start - b.start);
  const out = [];
  let cursor = 0;
  ranges.forEach((r, i) => {
    if (r.start < cursor) return; // overlap — drop
    if (cursor < r.start) out.push(clue.slice(cursor, r.start));
    out.push(
      <span key={i} className={"anno anno-" + r.kind}>
        {clue.slice(r.start, r.end)}
      </span>
    );
    cursor = r.end;
  });
  if (cursor < clue.length) out.push(clue.slice(cursor));
  return out;
}

// Expose for review screen
window.annotateClue = annotateClue;

function Solver({ puzzleIndex, onBack, onSolved }) {
  const puzzle = PUZZLES[puzzleIndex];
  const n = puzzle.word.length;
  const hintLetterIdx = puzzle.letter.index;
  const hintLetter = puzzle.letter.value;

  const [letters, setLetters] = React.useState(() => Array(n).fill(""));
  const [focus, setFocus] = React.useState(0);
  const [tiers, setTiers] = React.useState({ t1: false, t2: false, t3: false, t4: false });
  const [revealedSet, setRevealedSet] = React.useState(() => new Set());
  const [shake, setShake] = React.useState(false);
  const [err, setErr] = React.useState("");
  const [solving, setSolving] = React.useState(false);

  const cellsRef = React.useRef(null);

  // Build the reveal order: the puzzle's marked hint letter first, then
  // word-order (skipping anything already in the queue).
  const revealOrder = React.useMemo(() => {
    const seq = [hintLetterIdx];
    for (let i = 0; i < n; i++) if (i !== hintLetterIdx) seq.push(i);
    return seq;
  }, [hintLetterIdx, n]);

  const revealNextLetter = React.useCallback(() => {
    setTiers(t => ({ ...t, t4: true }));
    let nextIdx = -1;
    for (const idx of revealOrder) {
      if (!revealedSet.has(idx)) { nextIdx = idx; break; }
    }
    if (nextIdx === -1) return;
    const set = new Set(revealedSet); set.add(nextIdx);
    setRevealedSet(set);
    const next = letters.slice();
    next[nextIdx] = puzzle.word[nextIdx];
    setLetters(next);
    if (focus === nextIdx) {
      let p = focus + 1;
      while (p < n && set.has(p)) p++;
      if (p < n) setFocus(p);
    }
  }, [letters, revealedSet, revealOrder, puzzle.word, focus, n]);

  const isGiven = (i) => revealedSet.has(i);
  const allRevealed = revealedSet.size >= n;

  const submit = React.useCallback(() => {
    const guess = letters.join("").toUpperCase();
    if (guess.length < n || letters.some(c => !c)) {
      setErr("answer is incomplete");
      setShake(true);
      setTimeout(() => setShake(false), 400);
      return;
    }
    if (guess === puzzle.word) {
      setSolving(true);
      setTimeout(() => onSolved(puzzleIndex), 700);
    } else {
      setErr("not quite — try again");
      setShake(true);
      setTimeout(() => { setShake(false); setErr(""); }, 1200);
    }
  }, [letters, n, puzzle.word, puzzleIndex, onSolved]);

  React.useEffect(() => {
    const onKey = (e) => {
      if (solving) return;
      if (e.key === "Enter") { e.preventDefault(); submit(); return; }
      if (e.key === "Escape") { e.preventDefault(); onBack(); return; }
      if (e.key === "Backspace") {
        e.preventDefault();
        const next = letters.slice();
        if (next[focus] && !isGiven(focus)) {
          next[focus] = "";
          setLetters(next);
        } else {
          let p = focus - 1;
          while (p >= 0 && isGiven(p)) p--;
          if (p >= 0) { next[p] = ""; setLetters(next); setFocus(p); }
        }
        return;
      }
      if (e.key === "ArrowLeft")  { e.preventDefault(); setFocus(f => Math.max(0, f - 1)); return; }
      if (e.key === "ArrowRight") { e.preventDefault(); setFocus(f => Math.min(n - 1, f + 1)); return; }
      const k = e.key.toUpperCase();
      if (/^[A-Z]$/.test(k)) {
        e.preventDefault();
        if (isGiven(focus)) { setFocus(f => Math.min(n - 1, f + 1)); return; }
        const next = letters.slice();
        next[focus] = k;
        setLetters(next);
        let p = focus + 1;
        while (p < n && isGiven(p)) p++;
        if (p < n) setFocus(p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line
  }, [letters, focus, n, submit, onBack, solving, tiers.t4]);

  const press = (k) => {
    if (solving) return;
    if (k === "⌫") {
      const next = letters.slice();
      if (next[focus] && !isGiven(focus)) {
        next[focus] = "";
        setLetters(next);
      } else {
        let p = focus - 1;
        while (p >= 0 && isGiven(p)) p--;
        if (p >= 0) { next[p] = ""; setLetters(next); setFocus(p); }
      }
      return;
    }
    if (isGiven(focus)) { setFocus(f => Math.min(n - 1, f + 1)); return; }
    const next = letters.slice();
    next[focus] = k;
    setLetters(next);
    let p = focus + 1;
    while (p < n && isGiven(p)) p++;
    if (p < n) setFocus(p);
  };

  // Enumeration grouping for multi-word answers (e.g. NEUTRON STAR)
  const enumeration = puzzle.enumeration || [n];
  const groups = (() => {
    const out = [];
    let i = 0;
    for (const len of enumeration) {
      out.push(Array.from({ length: len }, (_, k) => i + k));
      i += len;
    }
    return out;
  })();
  const enumStr = enumeration.join(",");

  return (
    <div className="screen">
      <div className="topbar">
        <button data-ship-hover onClick={onBack}>← back to map</button>
        <div className="row" style={{ gap: 14 }}>
          <span className="chip">station · {String(puzzleIndex + 1).padStart(2, "0")} / 10</span>
          <span className="chip">({enumStr})</span>
        </div>
      </div>

      <div className="solver">
        <div className="col" style={{ gap: 16 }}>
          <div className="panel">
            <div className="panel-label">incoming transmission</div>
            <div className="clue">
              {annotateClue(puzzle.clue, puzzle.annotations, {
                definition: tiers.t1,
                indicators: tiers.t2,
                fodders:    tiers.t3,
              })}
              <span className="count">({enumStr})</span>
            </div>
          </div>

          <div className="panel">
            <div className="panel-label">cryptic breakdown</div>
            <div className="breakdown">
              <Tier tier={1} name="definition" tone="t1"
                unlocked={tiers.t1}
                onUnlock={() => setTiers(t => ({ ...t, t1: true }))}
              >
                <p className="tier-blurb">
                  The <i>definition</i> is the part of the clue that just means the answer.
                </p>
                <div className="anno-card t1">
                  <span className="anno anno-definition">{puzzle.annotations.definition.text}</span>
                  <span className="anno-note">— {puzzle.annotations.definition.note}</span>
                </div>
              </Tier>

              <Tier tier={2} name="indicators" tone="t2"
                unlocked={tiers.t2}
                disabled={!tiers.t1}
                onUnlock={() => setTiers(t => ({ ...t, t2: true }))}
              >
                <p className="tier-blurb">
                  <i>Indicators</i> are signal words. They tell you HOW to manipulate.
                </p>
                <ul className="anno-list">
                  {puzzle.annotations.indicators.map((x, i) => (
                    <li key={i}>
                      <span className="anno anno-indicator">{x.text}</span>
                      <span className="anno-note"> {x.note}</span>
                    </li>
                  ))}
                </ul>
              </Tier>

              <Tier tier={3} name="fodders" tone="t3"
                unlocked={tiers.t3}
                disabled={!tiers.t2}
                onUnlock={() => setTiers(t => ({ ...t, t3: true }))}
              >
                <p className="tier-blurb">
                  <i>Fodders</i> are the strings you actually transform.
                </p>
                <ul className="anno-list">
                  {puzzle.annotations.fodders.map((x, i) => (
                    <li key={i}>
                      <span className="anno anno-fodder">{x.text}</span>
                      <span className="anno-note"> {x.note}</span>
                    </li>
                  ))}
                </ul>
              </Tier>

              <Tier tier={4} name="reveal letters" tone="t4"
                unlocked={tiers.t4}
                disabled={!tiers.t3}
                onUnlock={revealNextLetter}
                ctaLabel={allRevealed ? "all revealed" : tiers.t4 ? "reveal another" : "reveal"}
                ctaDisabled={allRevealed}
              >
                <div className="anno-card t4">
                  <b>{revealedSet.size}</b> / <b>{n}</b> letters revealed
                  <span className="anno-note">
                    — keep clicking <i>reveal another</i> until the answer surfaces.
                  </span>
                </div>
              </Tier>
            </div>
          </div>
        </div>

        <div className="col">
          <div className="panel">
            <div className="panel-label" style={{ textAlign: "center" }}>your answer</div>
            <div className="cells-wrap">
              <div ref={cellsRef} className={"cells" + (shake ? " shake" : "") + (groups.length > 1 ? " stacked" : "")}>
                {groups.map((group, gi) => (
                  <div key={gi} className="cell-group">
                    {group.map((i) => {
                      const c = letters[i];
                      const cls =
                        "cell" +
                        (focus === i && !solving ? " focused" : "") +
                        (isGiven(i) ? " given" : "") +
                        (solving ? " solved" : "") +
                        (err && shake ? " wrong" : "");
                      return (
                        <div key={i} className={cls}
                             onClick={() => !isGiven(i) && setFocus(i)}
                             data-ship-hover>
                          {c}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
              <div className="err">{err}</div>
            </div>

            <div className="kbd">
              {["QWERTYUIOP","ASDFGHJKL","ZXCVBNM"].map((row, ri) => (
                <div key={ri} className="kbd-row">
                  {ri === 2 && <button className="key wide" onClick={() => press("⌫")} data-ship-hover>⌫ del</button>}
                  {Array.from(row).map((k) => (
                    <button key={k} className="key" onClick={() => press(k)} data-ship-hover>{k}</button>
                  ))}
                  {ri === 2 && <button className="key wide submit" onClick={submit} data-ship-hover>↵ submit</button>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Tier({ tier, name, tone, unlocked, disabled, onUnlock, children, ctaLabel = "reveal", ctaDisabled = false }) {
  return (
    <div className={"tier " + (unlocked ? "unlocked " + tone : disabled ? "disabled" : "locked")}>
      <div className="tier-head">
        <div className="name">
          tier {tier} · <b>{name}</b>
          {disabled && <span className="tier-pre">  · solve previous tier first</span>}
        </div>
        {unlocked && tier !== 4
          ? <span className="name" style={{ opacity: 0.7 }}>revealed</span>
          : <button onClick={onUnlock} disabled={disabled || ctaDisabled} data-ship-hover>{ctaLabel}</button>}
      </div>
      {unlocked && <div className="tier-body">{children}</div>}
    </div>
  );
}

window.Solver = Solver;
