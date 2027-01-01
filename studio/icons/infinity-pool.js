// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "infinity-pool", label: "Infinity pool", group: "Beds & views", story: "Where does it end", color: "#4A90FF", accent: "#FF8A3D",
  body: "water", size: 2,
  glass: { front: ["far", "pool"], back: ["sun"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sun">
    <path class="sh" d="M15.6 13 A8.4 8.4 0 1 0 32.4 13 A8.4 8.4 0 1 0 15.6 13 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M15.6 13 A8.4 8.4 0 1 0 32.4 13 A8.4 8.4 0 1 0 15.6 13 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="far">
    <path class="sh" d="M4 22.6 A2 2 0 0 1 4 18.6 L44 18.6 A2 2 0 0 1 44 22.6 Z" fill="#609bc9" transform="translate(0 1.6)"/>
    <path d="M4 22.6 A2 2 0 0 1 4 18.6 L44 18.6 A2 2 0 0 1 44 22.6 Z" fill="#7CCBFF"/>
    </g>
    <g data-part="pool">
    <path class="sh" d="M7 25 H41 A4 4 0 0 1 45 29 V40.6 A4 4 0 0 1 41 44.6 H7 A4 4 0 0 1 3 40.6 V29 A4 4 0 0 1 7 25 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M7 25 H41 A4 4 0 0 1 45 29 V40.6 A4 4 0 0 1 41 44.6 H7 A4 4 0 0 1 3 40.6 V29 A4 4 0 0 1 7 25 Z" fill="#4A90FF"/>
    <path d="M10 33 L14 31 L18 33 L22 31 M27 38.6 L31 36.6 L35 38.6 L38.6 36.6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sun">
    <path class="gap" d="M15.6 13 A8.4 8.4 0 1 0 32.4 13 A8.4 8.4 0 1 0 15.6 13 Z"/>
    <path d="M15.6 13 A8.4 8.4 0 1 0 32.4 13 A8.4 8.4 0 1 0 15.6 13 Z"/>
    </g>
    <g data-part="far">
    <path class="gap" d="M4 22.6 A2 2 0 0 1 4 18.6 L44 18.6 A2 2 0 0 1 44 22.6 Z"/>
    <path d="M4 22.6 A2 2 0 0 1 4 18.6 L44 18.6 A2 2 0 0 1 44 22.6 Z"/>
    </g>
    <g data-part="pool">
    <path class="gap" d="M7 25 H41 A4 4 0 0 1 45 29 V40.6 A4 4 0 0 1 41 44.6 H7 A4 4 0 0 1 3 40.6 V29 A4 4 0 0 1 7 25 Z"/>
    <path d="M7 25 H41 A4 4 0 0 1 45 29 V40.6 A4 4 0 0 1 41 44.6 H7 A4 4 0 0 1 3 40.6 V29 A4 4 0 0 1 7 25 Z"/>
    <path class="ko" d="M10.05 33.11 Q10.72 34.45 12.07 33.78 L13.28 33.17 Q14 32.81 14.72 33.17 L17.28 34.45 Q18 34.81 18.72 34.45 L21.38 33.12 Q22.72 32.45 22.05 31.11 L21.95 30.89 Q21.28 29.55 19.93 30.22 L18.72 30.83 Q18 31.19 17.28 30.83 L14.72 29.55 Q14 29.19 13.28 29.55 L10.62 30.88 Q9.28 31.55 9.95 32.89 Z"/>
    <path class="ko" d="M27.05 38.71 Q27.72 40.05 29.07 39.38 L30.28 38.77 Q31 38.41 31.72 38.77 L34.32 40.07 Q35.04 40.43 35.74 40.04 L38.08 38.74 Q39.39 38.02 38.66 36.7 L38.54 36.5 Q37.81 35.18 36.5 35.91 L35.66 36.38 Q34.96 36.77 34.24 36.41 L31.72 35.15 Q31 34.79 30.28 35.15 L27.62 36.48 Q26.28 37.15 26.95 38.49 Z"/>
    </g>`,
  line: `
    <g data-part="sun">
    <path class="s ac" d="M15.6 13 A8.4 8.4 0 1 0 32.4 13 A8.4 8.4 0 1 0 15.6 13 Z"/>
    </g>
    <g data-part="far">
    <path class="s ac" d="M4 22.6 A2 2 0 0 1 4 18.6 L44 18.6 A2 2 0 0 1 44 22.6 Z"/>
    </g>
    <g data-part="pool">
    <path class="s" d="M7 25 H41 A4 4 0 0 1 45 29 V40.6 A4 4 0 0 1 41 44.6 H7 A4 4 0 0 1 3 40.6 V29 A4 4 0 0 1 7 25 Z"/>
    <path d="M10 33 L14 31 L18 33 L22 31 M27 38.6 L31 36.6 L35 38.6 L38.6 36.6"/>
    </g>`,
  pen: { 1: "M3.5 20.6 L44.5 20.6", 2: [41.6, 7.4] },
  parts: { sun: null, far: null, pool: null },
  motion: [
    { verb: "slide", part: "pool", by: [0, 2], hold: 50, sfx: "water" },
  ],
};
