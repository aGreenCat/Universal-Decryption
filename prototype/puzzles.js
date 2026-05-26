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
        "The transit method is one of the few ways we have of detecting exoplanets. I first read about it in Neil DeGrasse Tyson's Astrophysics for People in a Hurry. " +
        "When a planet transits its star, we observe a dimming in light. Over a period of time, we can detect the periodic fluctuation and thus the exoplanet. " +
        "I was struck by how simple it was to understand this concept and how much information we could extract thanks to it.",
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
        "Telescopes have really been a game-changer for astronomers. They've gotten better and better over the years, and today's telescopes are now in space, bypassing the atmospheric interference. " +
        "I used to think that deep space telescopes were in deep space, like outside our solar system. But now I know they're actually much closer to us than I thought. " +
        "It's not the proximity to other stars that makes this telescope powerful, it's the unfiltered collection of light from the universe.",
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
        "Asterisms are different from constellations. Most people know about the Big Dipper, but most probably don't know that it is an asterism within the Ursa Major constellation. " +
        "Popular science often neglects to teach this word. In sophomore year of college, I really enjoyed recognizing asterisms in the night sky. Cassiopeia was the easiest to recognize for me. " +
        "Also, I just really like the word \"asterism\".",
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
        "Gravity is one of those ideas that physicists thought they understood until Einstein's relativity came along. It's hard to visualize sometimes even with the popular 2D demonstration with a hula-hoop. " +
        "You're telling me that there's a shape to the space of the universe? " +
        "I'm also fascinated how it was also able to predict the presence of black holes and eventually gravitational waves.",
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
        "Supernovas are the explosion of a massive star when it dies. It is spectacular and colorful. I've always loved the notion that stars can \"go out with a bang\". " +
        "What I did not realize was that supernovas were so bright, they could outshine an entire galaxy for a period of time.",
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
        "The spectra of a star reveals so much information about a distant star. I love the idea of being able to determine the atmospheric make-up of an exoplanet by analyzing the spectra of its star. " +
        "We did an experiment in class that showed how different chemicals absorbed light at specific wavelengths, creating unique signatures in the overall spectrum of light that emerged.",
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
        "I first saw a sunspot during an interactive demonstration in class. We were out in Central Park with an instrument that could project the sun onto a piece of paper. The sunspot would show up as a darkened spot on the sun. " +
        "I remember asking how we could be sure that tiny pinprick was not a speck of dust and really a part of the sun. Well, if the spot would move with the sun, then surely it was part of the sun. " +
        "I also learned that solar weather is important to study because it can affect our life on Earth.",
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
        "Spacetime is perhaps one of the hardest concepts to grasp in astrophysics. It is the fabric of our universe, dictating the four dimensions of reality as we know it. " +
        "I still struggle to understand how the time component factors into it all, but for now, I can be content with the fact that time is not a spatial dimension. " +
        "Relativity really changed our fundamental understanding of the universe.",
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
        "I've known about Neutron Stars for a while, but never really understood what they were. Small, white balls of energy. Through this course, I've learned that they are the remnants of massive stars after a supernova. " +
        "They are made entirely of neutrons and only about 20 kilometers across in size! " +
        "They spin extremely fast, and when their electromagnetic beam sweeps past Earth we can detect them as pulsars.",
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
        "Astronomy has long fascinated me. I took this course to increase my astronomy knowledge and see if I could do more with my passion for space. I hoped the course would be scientific and technical. " +
        "And while the course delivered that, it also did something I didn't expect. By connecting astronomy to the personal experience, it made space feel personal. " +
        "I came away with insights I wouldn't have found in a purely technical course, and a fresh perspective on my relationship with the universe.",
    },
  },
];

window.PUZZLE_TOTAL = window.PUZZLES.length; // 10
