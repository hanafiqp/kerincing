// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "search-file", label: "Search file", group: "Find & link", story: "Lens looks round, page lifts", color: "#2F9BFF", accent: "#FFC83D",
  body: "glass", size: 0.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="glass">
    <path class="sh" d="M24.53 29.47 L38.53 43.47 A3.5 3.5 0 0 0 43.47 38.53 L29.47 24.53 A3.5 3.5 0 0 0 24.53 29.47 Z" fill="#D98A00" transform="translate(0 1.4)"/>
    <path d="M24.53 29.47 L38.53 43.47 A3.5 3.5 0 0 0 43.47 38.53 L29.47 24.53 A3.5 3.5 0 0 0 24.53 29.47 Z" fill="#FFB020"/>
    <path class="dt" d="M34 34 L37 37" fill="none" stroke="#D98A00" stroke-width="1.6" stroke-linecap="round"/>
    <path class="sh" d="M6 19 A13 13 0 1 0 32 19 A13 13 0 1 0 6 19 Z M10 19 A9 9 0 1 0 28 19 A9 9 0 1 0 10 19 Z" fill-rule="evenodd" fill="#1A74D1" transform="translate(0 1.6)"/>
    <path d="M6 19 A13 13 0 1 0 32 19 A13 13 0 1 0 6 19 Z M10 19 A9 9 0 1 0 28 19 A9 9 0 1 0 10 19 Z" fill-rule="evenodd" fill="#2F9BFF"/>
    <path d="M10 19 A9 9 0 1 0 28 19 A9 9 0 1 0 10 19 Z" fill="#DDF0FF"/>
    <path class="hl" d="M11.5 16 A8 8 0 0 1 16 11" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.8" stroke-linecap="round"/>
    <path data-part="glint" d="M14.5 10.5 Q15.2 14.3 19 15 Q15.2 15.7 14.5 19.5 Q13.8 15.7 10 15 Q13.8 14.3 14.5 10.5 Z" fill="#fff" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M28.3 37 A8.7 8.7 0 1 0 45.7 37 A8.7 8.7 0 1 0 28.3 37 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M28.3 37 A8.7 8.7 0 1 0 45.7 37 A8.7 8.7 0 1 0 28.3 37 Z" fill="#FFC83D"/>
    <path d="M33.7 33.5 Q33.7 32.4 34.8 32.4 L37.3 32.4 Q37.8 32.4 38.15 32.75 L39.95 34.55 Q40.3 34.9 40.3 35.4 L40.3 40.5 Q40.3 41.6 39.2 41.6 L34.8 41.6 Q33.7 41.6 33.7 40.5 Z M38.4 36.6 Q38.4 35.76 37.56 35.76 L36.44 35.76 Q35.6 35.76 35.6 36.6 L35.6 36.6 Q35.6 37.44 36.44 37.44 L37.56 37.44 Q38.4 37.44 38.4 36.6 Z M38.4 39 Q38.4 38.16 37.56 38.16 L36.44 38.16 Q35.6 38.16 35.6 39 L35.6 39 Q35.6 39.84 36.44 39.84 L37.56 39.84 Q38.4 39.84 38.4 39 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="glass">
    <path d="M24.53 29.47 L38.53 43.47 A3.5 3.5 0 0 0 43.47 38.53 L29.47 24.53 A3.5 3.5 0 0 0 24.53 29.47 Z"/>
    <path class="gap" d="M6 19 A13 13 0 1 0 32 19 A13 13 0 1 0 6 19 Z"/>
    <path d="M6 19 A13 13 0 1 0 32 19 A13 13 0 1 0 6 19 Z"/>
    <path class="ko" d="M10 19 A9 9 0 1 0 28 19 A9 9 0 1 0 10 19 Z"/>
    <path data-part="glint" d="M14.5 10.5 Q15.2 14.3 19 15 Q15.2 15.7 14.5 19.5 Q13.8 15.7 10 15 Q13.8 14.3 14.5 10.5 Z" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M28.3 37 A8.7 8.7 0 1 0 45.7 37 A8.7 8.7 0 1 0 28.3 37 Z"/>
    <path d="M28.3 37 A8.7 8.7 0 1 0 45.7 37 A8.7 8.7 0 1 0 28.3 37 Z"/>
    <path class="ko" d="M33.7 33.5 Q33.7 32.4 34.8 32.4 L37.3 32.4 Q37.8 32.4 38.15 32.75 L39.95 34.55 Q40.3 34.9 40.3 35.4 L40.3 40.5 Q40.3 41.6 39.2 41.6 L34.8 41.6 Q33.7 41.6 33.7 40.5 Z M38.4 36.6 Q38.4 35.76 37.56 35.76 L36.44 35.76 Q35.6 35.76 35.6 36.6 L35.6 36.6 Q35.6 37.44 36.44 37.44 L37.56 37.44 Q38.4 37.44 38.4 36.6 Z M38.4 39 Q38.4 38.16 37.56 38.16 L36.44 38.16 Q35.6 38.16 35.6 39 L35.6 39 Q35.6 39.84 36.44 39.84 L37.56 39.84 Q38.4 39.84 38.4 39 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="glass">
    <path class="s" d="M24.53 29.47 L38.53 43.47 A3.5 3.5 0 0 0 43.47 38.53 L29.47 24.53 A3.5 3.5 0 0 0 24.53 29.47 Z"/>
    <path class="s" d="M6 19 A13 13 0 1 0 32 19 A13 13 0 1 0 6 19 Z"/>
    <path class="s lt" d="M10 19 A9 9 0 1 0 28 19 A9 9 0 1 0 10 19 Z"/>
    <path class="dt" d="M13 18 A6 6 0 0 1 16 13.4"/>
    <path data-part="glint" d="M14.5 11 V19 M10.5 15 H18.5" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="37" cy="37" r="8.7"/>
    <path class="s lt" d="M33.7 33.5 Q33.7 32.4 34.8 32.4 L37.3 32.4 Q37.8 32.4 38.15 32.75 L39.95 34.55 Q40.3 34.9 40.3 35.4 L40.3 40.5 Q40.3 41.6 39.2 41.6 L34.8 41.6 Q33.7 41.6 33.7 40.5 Z"/>
    <path d="M35.6 36.6 L38.4 36.6 M35.6 39 L38.4 39"/>
    </g>`,
  pen: { 0: "M42.4 42.4 L25.6 25.6", 1: [45.2, 6.2], 2: 0, 5: [46.4, 6.2] },
  parts: { base: null, glass: "base", glint: "glass", mark: null },
  motion: [
    { verb: "slide", by: [-3, -2], hold: 50, material: "whoosh", part: "base" },
    { part: "mark", verb: "slide", by: [0, -2.0999999999999996], hold: 70, sfx: "rustle", delay: 150 },
  ],
};
