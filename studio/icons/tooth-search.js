// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tooth-search", label: "Tooth search", group: "Care actions", story: "Tooth shines, lens looks round", color: "#22C7C7", accent: "#FFC83D",
  body: "ceramic", size: 0.1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="tooth">
    <path class="sh" d="M14 7 C18 7 20 9 24 9 C28 9 30 7 34 7 C39.5 7 42 11.5 41 18 C40 24 37 27 36.5 33 C36 38 35 43 31.5 43 C28 43 28 33 24 33 C20 33 20 43 16.5 43 C13 43 12 38 11.5 33 C11 27 8 24 7 18 C6 11.5 8.5 7 14 7 Z" fill="#CBEDEF" transform="translate(0 1.6)"/>
    <path d="M14 7 C18 7 20 9 24 9 C28 9 30 7 34 7 C39.5 7 42 11.5 41 18 C40 24 37 27 36.5 33 C36 38 35 43 31.5 43 C28 43 28 33 24 33 C20 33 20 43 16.5 43 C13 43 12 38 11.5 33 C11 27 8 24 7 18 C6 11.5 8.5 7 14 7 Z" fill="#FFFFFF"/>
    <path class="hl" d="M11.5 17 C11.5 13.5 13 11.5 16 11.2" fill="none" stroke="#D8F7F7" stroke-width="2.2" stroke-linecap="round"/>
    <path class="dt" d="M20 22 Q24 25 28 22" fill="none" stroke="#119C9C" stroke-width="1.6" stroke-linecap="round"/>
    </g>
    <g data-part="sparkle">
    <path class="sh" d="M39 2.5 Q40.2 8.3 46 9.5 Q40.2 10.7 39 16.5 Q37.8 10.7 32 9.5 Q37.8 8.3 39 2.5 Z" fill="#119C9C" transform="translate(0 1)"/>
    <path d="M39 2.5 Q40.2 8.3 46 9.5 Q40.2 10.7 39 16.5 Q37.8 10.7 32 9.5 Q37.8 8.3 39 2.5 Z" fill="#22C7C7"/>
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
    <g data-part="tooth">
    <path d="M14 7 C18 7 20 9 24 9 C28 9 30 7 34 7 C39.5 7 42 11.5 41 18 C40 24 37 27 36.5 33 C36 38 35 43 31.5 43 C28 43 28 33 24 33 C20 33 20 43 16.5 43 C13 43 12 38 11.5 33 C11 27 8 24 7 18 C6 11.5 8.5 7 14 7 Z"/>
    <path class="ko dt" d="M10.6 17 C10.6 12.8 12.5 10.4 16 10.1 V12.3 C13.8 12.6 12.6 14.3 12.6 17 Z"/>
    </g>
    <g data-part="sparkle">
    <path class="gap" d="M39 2.5 Q40.2 8.3 46 9.5 Q40.2 10.7 39 16.5 Q37.8 10.7 32 9.5 Q37.8 8.3 39 2.5 Z"/>
    <path d="M39 2.5 Q40.2 8.3 46 9.5 Q40.2 10.7 39 16.5 Q37.8 10.7 32 9.5 Q37.8 8.3 39 2.5 Z"/>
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
    <g data-part="tooth">
    <path class="s lt" d="M14 7 C18 7 20 9 24 9 C28 9 30 7 34 7 C39.5 7 42 11.5 41 18 C40 24 37 27 36.5 33 C36 38 35 43 31.5 43 C28 43 28 33 24 33 C20 33 20 43 16.5 43 C13 43 12 38 11.5 33 C11 27 8 24 7 18 C6 11.5 8.5 7 14 7 Z"/>
    <path class="dt" d="M11.5 17 C11.5 13.5 13 11.5 16 11.2"/>
    </g>
    <g data-part="sparkle">
    <path class="s" d="M39 2.5 Q40.2 8.3 46 9.5 Q40.2 10.7 39 16.5 Q37.8 10.7 32 9.5 Q37.8 8.3 39 2.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [3.8, 7.4], 3: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, tooth: "base", sparkle: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -2], hold: 50, sfx: "sparkle", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
