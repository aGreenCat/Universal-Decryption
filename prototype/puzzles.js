// Puzzle data with full structural annotations.
// Every clue is split into three kinds of marked-up spans:
//   - definition : the part that defines the answer (one span)
//   - indicators : words signalling HOW to manipulate (anagram, reversal, container, etc.)
//   - fodders    : the actual strings that get manipulated INTO the answer
//
// The solver reveals these in four tiers:
//   T1 definition  → highlight the definition span (amber)
//   T2 indicators  → highlight each indicator with what it signals (rose)
//   T3 fodders     → highlight each fodder with what it becomes (lavender)
//   T4 letter      → drop one letter into the grid (cyan)

window.PUZZLES = [
  {
    n: 1,
    word: "TRANSIT",
    enumeration: [7],
    clue: "Triumphant leader, shaken by strain, in crossing.",
    annotations: {
      definition: { text: "in crossing", note: "when one body passes in front of another." },
      indicators: [
        { text: "leader", note: "initial — take the first letter only." },
        { text: "shaken", note: "anagram signal — rearrange the letters." },
      ],
      fodders: [
        { text: "Triumphant", note: "leader of TRIUMPHANT → T." },
        { text: "strain",     note: "STRAIN shaken → RANSIT." },
      ],
    },
    letter: { index: 3, value: "N" },
    vignette: {
      title: "TRANSIT",
      subtitle: "a tiny periodic flicker",
      body:
        "A planet crossing in front of its star dims that star by a fraction of a percent. From this thin signal, " +
        "we now have records of thousands of worlds we'll never visit. " +
        "Some are about the right size, at about the right distance, with about the right temperature for liquid water. " +
        "There may be someone on one of them, watching their own star flicker, wondering.",
      caption: "Lightcurve · planetary transit dip, ~1% depth",
    },
  },
  {
    n: 2,
    word: "TELESCOPE",
    enumeration: [9],
    clue: "Supervision: select, turn, without head of command — cope.",
    annotations: {
      definition: { text: "Supervision", note: "super-vision: to watch over from afar." },
      indicators: [
        { text: "turn",            note: "reversal signal — read it backwards." },
        { text: "without head of", note: "deletion — drop the first letter." },
      ],
      fodders: [
        { text: "select",  note: "SELECT reversed → TCELES." },
        { text: "command", note: "COMMAND loses its head (C) → trims TCELES to TELES." },
        { text: "cope",    note: "appended as-is → COPE." },
      ],
    },
    letter: { index: 4, value: "S" },
    vignette: {
      title: "TELESCOPE",
      subtitle: "a piece of glass that broke a worldview",
      body:
        "Galileo's first telescope made the moon a place rather than a light. He saw mountains, valleys, craters — " +
        "and that Jupiter had its own moons, which meant not everything orbited Earth. " +
        "A tube the size of a paper-towel roll, pointed at the right thing, can dismantle a thousand years of certainty.",
      caption: "Photo · Galileo's surviving telescope, Florence",
    },
  },
  {
    n: 3,
    word: "ASTERISM",
    enumeration: [8],
    clue: "Scattered east prisms, trimmed — recognizable patterns.",
    annotations: {
      definition: { text: "recognizable patterns", note: "informal star groupings, like the Big Dipper." },
      indicators: [
        { text: "Scattered", note: "anagram signal — rearrange the letters." },
        { text: "trimmed",   note: "deletion — drop the outer letters." },
      ],
      fodders: [
        { text: "east",   note: "EAST scattered → ASTE (or any 4-letter perm)." },
        { text: "prisms", note: "PRISMS trimmed at both ends → RISM." },
      ],
    },
    letter: { index: 4, value: "R" },
    vignette: {
      title: "ASTERISM",
      subtitle: "agreements with the dead",
      body:
        "A constellation is a formal pattern recognized across cultures. An asterism is informal — the Big Dipper, the Summer Triangle, the Northern Cross. " +
        "Someone, once, looked up and said it looks like X. Everyone after agreed and didn't write it down. " +
        "Most of the patterns we see in the sky are like this.",
      caption: "Star chart · Big Dipper highlighted within Ursa Major",
    },
  },
  {
    n: 4,
    word: "GRAVITY",
    enumeration: [7],
    clue: "Gray blanketing 6:00, beginning to thunder — curving space.",
    annotations: {
      definition: { text: "curving space", note: "Einstein's reading of it, anyway." },
      indicators: [
        { text: "blanketing",   note: "container — Gray wraps around the inside." },
        { text: "beginning to", note: "initials — take just the first letter." },
      ],
      fodders: [
        { text: "Gray",    note: "GRAY is the outer shell." },
        { text: "6:00",    note: "in Roman numerals → VI." },
        { text: "thunder", note: "first letter of THUNDER → T." },
      ],
    },
    letter: { index: 3, value: "V" },
    vignette: {
      title: "GRAVITY",
      subtitle: "the shape of space, not a force",
      body:
        "Newton called it a force. Einstein called it a shape — mass curves space, and space tells mass how to move. " +
        "Both descriptions predict where the planet will be tomorrow. " +
        "Only one of them lets you imagine the universe as a stretched bedsheet, which is why we still use it for diagrams.",
      caption: "Diagram · spacetime curvature near a massive body",
    },
  },
  {
    n: 5,
    word: "SUPERNOVA",
    enumeration: [9],
    clue: "United States of America proven wrong — brilliant explosion.",
    annotations: {
      definition: { text: "brilliant explosion", note: "a star ending itself, loudly." },
      indicators: [
        { text: "wrong", note: "anagram signal — the letters are in the wrong order." },
      ],
      fodders: [
        { text: "United States of America", note: "abbreviate → USA (3 letters)." },
        { text: "proven", note: "PROVEN, 6 letters, joins USA in the anagram." },
      ],
    },
    letter: { index: 5, value: "N" },
    vignette: {
      title: "SUPERNOVA",
      subtitle: "a star's last sentence",
      body:
        "When a massive star runs out of fuel, it collapses and rebounds in seconds, briefly outshining its entire galaxy. " +
        "Every atom heavier than iron in your body — the iodine in your thyroid, the calcium in your teeth — was forged in one. " +
        "You are made of stars that have already died.",
      caption: "Photo · supernova remnant in expanding shock front",
    },
  },
  {
    n: 6,
    word: "SPECTRA",
    enumeration: [7],
    clue: "Beginnings of social pressure, react wildly — continuous range.",
    annotations: {
      definition: { text: "continuous range", note: "the unbroken band of light a star emits." },
      indicators: [
        { text: "Beginnings of", note: "initials — first letters only." },
        { text: "wildly",         note: "anagram signal — rearrange the letters." },
      ],
      fodders: [
        { text: "social pressure", note: "first letters → SP." },
        { text: "react",           note: "REACT wildly rearranged → ECTRA." },
      ],
    },
    letter: { index: 3, value: "C" },
    vignette: {
      title: "SPECTRA",
      subtitle: "starlight, line by line",
      body:
        "Stretch starlight through a prism and you don't get a smooth rainbow — you get one with thin dark lines, like a barcode. " +
        "Each line is the fingerprint of an element absorbing light at a specific wavelength. " +
        "We know what stars are made of because they tell us, in their own light.",
      caption: "Spectrogram · solar absorption lines (Fraunhofer)",
    },
  },
  {
    n: 7,
    word: "SUNSPOT",
    enumeration: [7],
    clue: "Dark patches up south, engraved in leprechaun's pottery.",
    annotations: {
      definition: { text: "Dark patches", note: "cooler regions on the sun's photosphere." },
      indicators: [
        { text: "up",          note: "positional — placed at the top / before." },
        { text: "engraved in", note: "hidden word — the answer is buried inside the fodder." },
      ],
      fodders: [
        { text: "south",               note: "abbreviates to compass-letter S." },
        { text: "leprechaun's pottery", note: "hidden span: leprecha-UNSPOT-tery." },
      ],
    },
    letter: { index: 4, value: "P" },
    vignette: {
      title: "SUNSPOT",
      subtitle: "weather on the sun",
      body:
        "Galileo got in trouble for noticing them. Sunspots are cooler regions where the sun's magnetic field punches through and suppresses convection. " +
        "They come and go on an eleven-year cycle. The sun is not the eternal, unchanging fire the medieval church needed it to be — it's a weather system.",
      caption: "Photo · sunspot group at 5000× magnification",
    },
  },
  {
    n: 8,
    word: "SPACETIME",
    enumeration: [9],
    clue: "Universal fabric — room, emit reflections.",
    annotations: {
      definition: { text: "Universal fabric", note: "the woven thing all events sit inside." },
      indicators: [
        { text: "reflections", note: "reversal — read the fodder backwards." },
      ],
      fodders: [
        { text: "room", note: "synonym for SPACE." },
        { text: "emit", note: "EMIT reversed → TIME." },
      ],
    },
    letter: { index: 5, value: "T" },
    vignette: {
      title: "SPACETIME",
      subtitle: "one fabric, not two",
      body:
        "Space and time aren't separate stages where things happen. They're one fabric that bends, stretches, and compresses depending on who's measuring. " +
        "A second on a fast-moving rocket is shorter than a second on Earth. The universe doesn't care which one you call 'real.'",
      caption: "Diagram · light cones, past and future",
    },
  },
  {
    n: 9,
    word: "NEUTRONSTAR",
    enumeration: [7, 4],
    clue: "Old star begins to not even understand — snort back at disfigured art.",
    annotations: {
      definition: { text: "Old star", note: "the dense remnant of a dead massive star." },
      indicators: [
        { text: "begins to",   note: "initials — take the first letter of each fodder word." },
        { text: "back",        note: "reversal — read the fodder backwards." },
        { text: "disfigured",  note: "anagram signal — rearrange the letters." },
      ],
      fodders: [
        { text: "not even understand", note: "first letters of N-E-U → NEU." },
        { text: "snort",               note: "SNORT reversed → TRONS." },
        { text: "art",                 note: "ART rearranged → TAR." },
      ],
    },
    letter: { index: 5, value: "O" },
    vignette: {
      title: "NEUTRON STAR",
      subtitle: "physics taken past its breaking point",
      body:
        "What's left after the biggest stars explode is so dense that a sugar-cube of it would weigh a billion tons on Earth. " +
        "A neutron star is what gravity makes when nothing else can hold the line — a tiny, fast-spinning corpse of physics, " +
        "still glowing, still pulsing, still doing the only thing it knows how to do.",
      caption: "Diagram · neutron-star cross-section, log scale",
    },
  },
  {
    n: 10,
    word: "ASTRONOMY",
    enumeration: [9],
    clue: "Star science — crazed moron went inside, dropped head, tasty!",
    annotations: {
      definition: { text: "Star science", note: "the discipline of stars itself." },
      indicators: [
        { text: "crazed",       note: "anagram signal — rearrange the letters." },
        { text: "went inside",  note: "container — one chunk goes inside another." },
        { text: "dropped head", note: "deletion — remove the first letter." },
      ],
      fodders: [
        { text: "moron", note: "MORON, anagrammed → 5 letters in some order." },
        { text: "tasty", note: "TASTY with its head dropped → ASTY." },
      ],
    },
    letter: { index: 3, value: "R" },
    vignette: {
      title: "ASTRONOMY",
      subtitle: "the oldest science",
      body:
        "Babylonian priests were charting eclipses three thousand years ago using nothing but eyes and patience. " +
        "We've added telescopes, satellites, supercomputers — and we still mostly do the same thing: look up, write down what we see, wait to be surprised.",
      caption: "Illustration · 17th-century star atlas spread",
    },
  },
];

window.PUZZLE_TOTAL = window.PUZZLES.length; // 10
