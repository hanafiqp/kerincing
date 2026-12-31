// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "search-lock", label: "Search lock", group: "Find & link", story: "Lens looks round, lock snaps", color: "#2F9BFF", accent: "#FFC83D",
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
    <g data-part="shackle">
    <path class="sh" d="M31.7 40 V33.6 A5.3 5.3 0 0 1 42.3 33.6 V40 H39.5 V33.6 A2.5 2.5 0 0 0 34.5 33.6 V40 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.7 40 V33.6 A5.3 5.3 0 0 1 42.3 33.6 V40 H39.5 V33.6 A2.5 2.5 0 0 0 34.5 33.6 V40 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M32.6 35.4 H41.4 A2.6 2.6 0 0 1 44 38 V43.2 A2.6 2.6 0 0 1 41.4 45.8 H32.6 A2.6 2.6 0 0 1 30 43.2 V38 A2.6 2.6 0 0 1 32.6 35.4 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M32.6 35.4 H41.4 A2.6 2.6 0 0 1 44 38 V43.2 A2.6 2.6 0 0 1 41.4 45.8 H32.6 A2.6 2.6 0 0 1 30 43.2 V38 A2.6 2.6 0 0 1 32.6 35.4 Z" fill="#FFC83D"/>
    <path d="M35.4 40.5 A1.6 1.6 0 1 0 38.6 40.5 A1.6 1.6 0 1 0 35.4 40.5 Z" fill="#fff"/>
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
    <g data-part="shackle">
    <path class="gap" d="M31.7 40 V33.6 A5.3 5.3 0 0 1 42.3 33.6 V40 H39.5 V33.6 A2.5 2.5 0 0 0 34.5 33.6 V40 Z"/>
    <path d="M31.7 40 V33.6 A5.3 5.3 0 0 1 42.3 33.6 V40 H39.5 V33.6 A2.5 2.5 0 0 0 34.5 33.6 V40 Z"/>
    </g>
    <path class="gap" d="M32.6 35.4 H41.4 A2.6 2.6 0 0 1 44 38 V43.2 A2.6 2.6 0 0 1 41.4 45.8 H32.6 A2.6 2.6 0 0 1 30 43.2 V38 A2.6 2.6 0 0 1 32.6 35.4 Z"/>
    <path d="M32.6 35.4 H41.4 A2.6 2.6 0 0 1 44 38 V43.2 A2.6 2.6 0 0 1 41.4 45.8 H32.6 A2.6 2.6 0 0 1 30 43.2 V38 A2.6 2.6 0 0 1 32.6 35.4 Z"/>
    <path class="ko" d="M35.3 40.5 A1.7 1.7 0 1 0 38.7 40.5 A1.7 1.7 0 1 0 35.3 40.5 Z"/>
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
    <g data-part="shackle">
    <path d="M33 37 V33.6 A4 4 0 0 1 41 33.6 V37"/>
    </g>
    <path class="s ac" d="M32.6 35.4 H41.4 A2.6 2.6 0 0 1 44 38 V43.2 A2.6 2.6 0 0 1 41.4 45.8 H32.6 A2.6 2.6 0 0 1 30 43.2 V38 A2.6 2.6 0 0 1 32.6 35.4 Z"/>
    <circle class="dot" cx="37" cy="40.5" r="1.4"/>
    </g>`,
  pen: { 0: "M42.4 42.4 L25.6 25.6", 1: [45.2, 6.2], 2: 0 },
  parts: { base: null, glass: "base", glint: "glass", mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", by: [-3, -2], hold: 50, material: "whoosh", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
