// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "parking-sign-search", label: "Parking sign search", group: "Building actions", story: "Sign sways, lens looks round", color: "#4A90FF", accent: "#FFC83D", accent2: "#7C8DB5",
  body: "metal", size: 1.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="all">
    <g data-part="pole">
    <path class="sh" d="M21.5 32 A2.5 2.5 0 0 1 26.5 32 L26.5 45 A2.5 2.5 0 0 1 21.5 45 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M21.5 32 A2.5 2.5 0 0 1 26.5 32 L26.5 45 A2.5 2.5 0 0 1 21.5 45 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="sign">
    <path class="sh" d="M13 3 H35 A6 6 0 0 1 41 9 V28 A6 6 0 0 1 35 34 H13 A6 6 0 0 1 7 28 V9 A6 6 0 0 1 13 3 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M13 3 H35 A6 6 0 0 1 41 9 V28 A6 6 0 0 1 35 34 H13 A6 6 0 0 1 7 28 V9 A6 6 0 0 1 13 3 Z" fill="#4A90FF"/>
    <path d="M20 28 L20 9.6 L26 9.6 L29.6 12 L29.6 17 L26 19.6 L20 19.6" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#FFC83D"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#FFC83D"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="all">
    <g data-part="pole">
    <path class="gap" d="M21.5 32 A2.5 2.5 0 0 1 26.5 32 L26.5 45 A2.5 2.5 0 0 1 21.5 45 Z"/>
    <path d="M21.5 32 A2.5 2.5 0 0 1 26.5 32 L26.5 45 A2.5 2.5 0 0 1 21.5 45 Z"/>
    </g>
    <g data-part="sign">
    <path class="gap" d="M13 3 H35 A6 6 0 0 1 41 9 V28 A6 6 0 0 1 35 34 H13 A6 6 0 0 1 7 28 V9 A6 6 0 0 1 13 3 Z"/>
    <path d="M13 3 H35 A6 6 0 0 1 41 9 V28 A6 6 0 0 1 35 34 H13 A6 6 0 0 1 7 28 V9 A6 6 0 0 1 13 3 Z"/>
    <path class="ko" d="M20.16 28 Q22.16 28 22.16 26 L22.16 12.56 Q22.16 11.76 22.96 11.76 L24.55 11.76 Q25.35 11.76 26.01 12.2 L26.77 12.71 Q27.44 13.16 27.44 13.96 L27.44 15.1 Q27.44 15.9 26.79 16.36 L25.95 16.97 Q25.3 17.44 24.5 17.44 L22 17.44 Q20 17.44 20 19.44 L20 19.76 Q20 21.76 22 21.76 L25.9 21.76 Q26.7 21.76 27.35 21.29 L31.11 18.57 Q31.76 18.1 31.76 17.3 L31.76 11.64 Q31.76 10.84 31.09 10.4 L27.32 7.88 Q26.65 7.44 25.85 7.44 L18.64 7.44 Q17.84 7.44 17.84 8.24 L17.84 26 Q17.84 28 19.84 28 Z"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="all">
    <g data-part="pole">
    <path class="s a2" d="M21.5 32 A2.5 2.5 0 0 1 26.5 32 L26.5 45 A2.5 2.5 0 0 1 21.5 45 Z"/>
    </g>
    <g data-part="sign">
    <path class="s" d="M13 3 H35 A6 6 0 0 1 41 9 V28 A6 6 0 0 1 35 34 H13 A6 6 0 0 1 7 28 V9 A6 6 0 0 1 13 3 Z"/>
    <path d="M20 28 L20 9.6 L26 9.6 L29.6 12 L29.6 17 L26 19.6 L20 19.6"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: "M24 31 L24 46", 1: [33.2, 7.4], 3: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, all: "base", pole: "all", sign: "all", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "clink", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
