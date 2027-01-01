// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pagination", label: "Pagination", group: "UI parts", story: "Next page, please", color: "#4A90FF", accent: "#FF8A3D",
  body: "ui", size: 0.5,
  glass: { front: ["pages", "now"], back: [], top: ["arrows"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pages">
    <path class="sh" d="M6 16 H11.2 A3.4 3.4 0 0 1 14.6 19.4 V28.6 A3.4 3.4 0 0 1 11.2 32 H6 A3.4 3.4 0 0 1 2.6 28.6 V19.4 A3.4 3.4 0 0 1 6 16 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M6 16 H11.2 A3.4 3.4 0 0 1 14.6 19.4 V28.6 A3.4 3.4 0 0 1 11.2 32 H6 A3.4 3.4 0 0 1 2.6 28.6 V19.4 A3.4 3.4 0 0 1 6 16 Z" fill="#4A90FF"/>
    <path class="sh" d="M36.8 16 H42 A3.4 3.4 0 0 1 45.4 19.4 V28.6 A3.4 3.4 0 0 1 42 32 H36.8 A3.4 3.4 0 0 1 33.4 28.6 V19.4 A3.4 3.4 0 0 1 36.8 16 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M36.8 16 H42 A3.4 3.4 0 0 1 45.4 19.4 V28.6 A3.4 3.4 0 0 1 42 32 H36.8 A3.4 3.4 0 0 1 33.4 28.6 V19.4 A3.4 3.4 0 0 1 36.8 16 Z" fill="#4A90FF"/>
    </g>
    <g data-part="now">
    <path class="sh" d="M21 12 H27 A4 4 0 0 1 31 16 V32 A4 4 0 0 1 27 36 H21 A4 4 0 0 1 17 32 V16 A4 4 0 0 1 21 12 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M21 12 H27 A4 4 0 0 1 31 16 V32 A4 4 0 0 1 27 36 H21 A4 4 0 0 1 17 32 V16 A4 4 0 0 1 21 12 Z" fill="#FF8A3D"/>
    <path d="M22.4 20 L24.8 18.4 L24.8 29.4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="arrows">
    <path d="M10 20.6 L7 24 L10 27.4 M38 20.6 L41 24 L38 27.4" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pages">
    <path class="gap" d="M6 16 H11.2 A3.4 3.4 0 0 1 14.6 19.4 V28.6 A3.4 3.4 0 0 1 11.2 32 H6 A3.4 3.4 0 0 1 2.6 28.6 V19.4 A3.4 3.4 0 0 1 6 16 Z"/>
    <path d="M6 16 H11.2 A3.4 3.4 0 0 1 14.6 19.4 V28.6 A3.4 3.4 0 0 1 11.2 32 H6 A3.4 3.4 0 0 1 2.6 28.6 V19.4 A3.4 3.4 0 0 1 6 16 Z"/>
    <path class="gap" d="M36.8 16 H42 A3.4 3.4 0 0 1 45.4 19.4 V28.6 A3.4 3.4 0 0 1 42 32 H36.8 A3.4 3.4 0 0 1 33.4 28.6 V19.4 A3.4 3.4 0 0 1 36.8 16 Z"/>
    <path d="M36.8 16 H42 A3.4 3.4 0 0 1 45.4 19.4 V28.6 A3.4 3.4 0 0 1 42 32 H36.8 A3.4 3.4 0 0 1 33.4 28.6 V19.4 A3.4 3.4 0 0 1 36.8 16 Z"/>
    </g>
    <g data-part="now">
    <path class="gap" d="M21 12 H27 A4 4 0 0 1 31 16 V32 A4 4 0 0 1 27 36 H21 A4 4 0 0 1 17 32 V16 A4 4 0 0 1 21 12 Z"/>
    <path d="M21 12 H27 A4 4 0 0 1 31 16 V32 A4 4 0 0 1 27 36 H21 A4 4 0 0 1 17 32 V16 A4 4 0 0 1 21 12 Z"/>
    <path class="ko" d="M23.26 21.29 Q23.3 21.35 23.24 21.39 L23.24 21.39 Q23.18 21.43 23.18 21.5 L23.18 27.9 Q23.18 29.4 24.68 29.4 L24.92 29.4 Q26.42 29.4 26.42 27.9 L26.42 16.17 Q26.42 15.37 25.75 15.82 L22.75 17.82 Q21.5 18.65 22.33 19.9 Z"/>
    </g>
    <g data-part="arrows">
    <path class="ko" d="M9.92 20.53 Q8.87 19.6 7.94 20.65 L5.51 23.4 Q4.98 24 5.51 24.6 L7.94 27.35 Q8.87 28.4 9.92 27.47 L10.08 27.33 Q11.13 26.4 10.21 25.35 L9.55 24.6 Q9.02 24 9.55 23.4 L10.21 22.65 Q11.13 21.6 10.08 20.67 Z"/>
    <path class="ko" d="M37.92 20.67 Q36.87 21.6 37.79 22.65 L38.45 23.4 Q38.98 24 38.45 24.6 L37.79 25.35 Q36.87 26.4 37.92 27.33 L38.08 27.47 Q39.13 28.4 40.06 27.35 L42.49 24.6 Q43.02 24 42.49 23.4 L40.06 20.65 Q39.13 19.6 38.08 20.53 Z"/>
    </g>`,
  line: `
    <g data-part="pages">
    <path class="s" d="M6 16 H11.2 A3.4 3.4 0 0 1 14.6 19.4 V28.6 A3.4 3.4 0 0 1 11.2 32 H6 A3.4 3.4 0 0 1 2.6 28.6 V19.4 A3.4 3.4 0 0 1 6 16 Z"/>
    <path class="s" d="M36.8 16 H42 A3.4 3.4 0 0 1 45.4 19.4 V28.6 A3.4 3.4 0 0 1 42 32 H36.8 A3.4 3.4 0 0 1 33.4 28.6 V19.4 A3.4 3.4 0 0 1 36.8 16 Z"/>
    </g>
    <g data-part="now">
    <path class="s ac" d="M21 12 H27 A4 4 0 0 1 31 16 V32 A4 4 0 0 1 27 36 H21 A4 4 0 0 1 17 32 V16 A4 4 0 0 1 21 12 Z"/>
    <path d="M22.4 20 L24.8 18.4 L24.8 29.4"/>
    </g>
    <g data-part="arrows">
    <path d="M10 20.6 L7 24 L10 27.4 M38 20.6 L41 24 L38 27.4"/>
    </g>`,
  pen: { 0: [0.2, 6.2], 2: [1.4, 6.2] },
  parts: { pages: null, now: null, arrows: null },
  motion: [
    { verb: "slide", part: "now", by: [0, -3], hold: 50, sfx: "step" },
  ],
};
