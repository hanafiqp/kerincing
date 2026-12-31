// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "day-plan", label: "Day plan", group: "Trips", story: "The day fills up", color: "#FF8A3D", accent: "#FFBE2E",
  body: "paper", size: 0.3,
  glass: { front: ["page"], back: [], top: ["sun"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M10 7 H38 A6 6 0 0 1 44 13 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V13 A6 6 0 0 1 10 7 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M10 7 H38 A6 6 0 0 1 44 13 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V13 A6 6 0 0 1 10 7 Z" fill="#FF8A3D"/>
    <path d="M21 32 L36 32 M21 38 L31 38" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="14" cy="32" r="2.2" fill="#fff"/>
    <circle cx="14" cy="38" r="2.2" fill="#fff"/>
    </g>
    <g data-part="sun">
    <path class="sh" d="M17 19.4 A7 7 0 1 0 31 19.4 A7 7 0 1 0 17 19.4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M17 19.4 A7 7 0 1 0 31 19.4 A7 7 0 1 0 17 19.4 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path class="gap" d="M10 7 H38 A6 6 0 0 1 44 13 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V13 A6 6 0 0 1 10 7 Z"/>
    <path d="M10 7 H38 A6 6 0 0 1 44 13 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V13 A6 6 0 0 1 10 7 Z"/>
    <path class="ko" d="M21 32.14 Q21 33.84 22.7 33.84 L34.3 33.84 Q36 33.84 36 32.14 L36 31.86 Q36 30.16 34.3 30.16 L22.7 30.16 Q21 30.16 21 31.86 Z"/>
    <path class="ko" d="M21 38.14 Q21 39.84 22.7 39.84 L29.3 39.84 Q31 39.84 31 38.14 L31 37.86 Q31 36.16 29.3 36.16 L22.7 36.16 Q21 36.16 21 37.86 Z"/>
    <circle class="ko" cx="14" cy="32" r="2.2"/>
    <circle class="ko" cx="14" cy="38" r="2.2"/>
    </g>
    <g data-part="sun">
    <path class="gap" d="M17 19.4 A7 7 0 1 0 31 19.4 A7 7 0 1 0 17 19.4 Z"/>
    <path d="M17 19.4 A7 7 0 1 0 31 19.4 A7 7 0 1 0 17 19.4 Z"/>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M10 7 H38 A6 6 0 0 1 44 13 V38 A6 6 0 0 1 38 44 H10 A6 6 0 0 1 4 38 V13 A6 6 0 0 1 10 7 Z"/>
    <path d="M21 32 L36 32 M21 38 L31 38"/>
    <circle class="dot" cx="14" cy="32" r="1.87"/>
    <circle class="dot" cx="14" cy="38" r="1.87"/>
    </g>
    <g data-part="sun">
    <path class="s ac" d="M17 19.4 A7 7 0 1 0 31 19.4 A7 7 0 1 0 17 19.4 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { page: null, sun: null },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.6], hold: 50, sfx: "rustle" },
    { verb: "spin", part: "sun", pivot: [24, 20], turns: 0.5, duration: 800, sfx: "none" },
  ],
};
