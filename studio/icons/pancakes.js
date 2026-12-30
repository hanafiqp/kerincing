// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pancakes", label: "Pancakes", group: "Food", story: "Butter slides off", color: "#E8A04A", accent: "#FFBE2E",
  body: "food", size: 0.6,
  glass: { front: ["stack"], back: ["butter"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="stack">
    <path class="sh" d="M9.6 33 H38.4 A4.6 4.6 0 0 1 43 37.6 V37.8 A4.6 4.6 0 0 1 38.4 42.4 H9.6 A4.6 4.6 0 0 1 5 37.8 V37.6 A4.6 4.6 0 0 1 9.6 33 Z" fill="#b07c43" transform="translate(0 1.6)"/>
    <path d="M9.6 33 H38.4 A4.6 4.6 0 0 1 43 37.6 V37.8 A4.6 4.6 0 0 1 38.4 42.4 H9.6 A4.6 4.6 0 0 1 5 37.8 V37.6 A4.6 4.6 0 0 1 9.6 33 Z" fill="#E8A04A"/>
    <path class="sh" d="M11.6 24 H36.4 A4.6 4.6 0 0 1 41 28.6 V28.8 A4.6 4.6 0 0 1 36.4 33.4 H11.6 A4.6 4.6 0 0 1 7 28.8 V28.6 A4.6 4.6 0 0 1 11.6 24 Z" fill="#b07c43" transform="translate(0 1.6)"/>
    <path d="M11.6 24 H36.4 A4.6 4.6 0 0 1 41 28.6 V28.8 A4.6 4.6 0 0 1 36.4 33.4 H11.6 A4.6 4.6 0 0 1 7 28.8 V28.6 A4.6 4.6 0 0 1 11.6 24 Z" fill="#E8A04A"/>
    <path class="sh" d="M9.6 15 H38.4 A4.6 4.6 0 0 1 43 19.6 V19.8 A4.6 4.6 0 0 1 38.4 24.4 H9.6 A4.6 4.6 0 0 1 5 19.8 V19.6 A4.6 4.6 0 0 1 9.6 15 Z" fill="#b07c43" transform="translate(0 1.6)"/>
    <path d="M9.6 15 H38.4 A4.6 4.6 0 0 1 43 19.6 V19.8 A4.6 4.6 0 0 1 38.4 24.4 H9.6 A4.6 4.6 0 0 1 5 19.8 V19.6 A4.6 4.6 0 0 1 9.6 15 Z" fill="#E8A04A"/>
    </g>
    <g data-part="butter">
    <path class="sh" d="M19.4 7.6 H28.6 A2.4 2.4 0 0 1 31 10 V13.6 A2.4 2.4 0 0 1 28.6 16 H19.4 A2.4 2.4 0 0 1 17 13.6 V10 A2.4 2.4 0 0 1 19.4 7.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M19.4 7.6 H28.6 A2.4 2.4 0 0 1 31 10 V13.6 A2.4 2.4 0 0 1 28.6 16 H19.4 A2.4 2.4 0 0 1 17 13.6 V10 A2.4 2.4 0 0 1 19.4 7.6 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="stack">
    <path class="gap" d="M9.6 33 H38.4 A4.6 4.6 0 0 1 43 37.6 V37.8 A4.6 4.6 0 0 1 38.4 42.4 H9.6 A4.6 4.6 0 0 1 5 37.8 V37.6 A4.6 4.6 0 0 1 9.6 33 Z"/>
    <path d="M9.6 33 H38.4 A4.6 4.6 0 0 1 43 37.6 V37.8 A4.6 4.6 0 0 1 38.4 42.4 H9.6 A4.6 4.6 0 0 1 5 37.8 V37.6 A4.6 4.6 0 0 1 9.6 33 Z"/>
    <path class="gap" d="M11.6 24 H36.4 A4.6 4.6 0 0 1 41 28.6 V28.8 A4.6 4.6 0 0 1 36.4 33.4 H11.6 A4.6 4.6 0 0 1 7 28.8 V28.6 A4.6 4.6 0 0 1 11.6 24 Z"/>
    <path d="M11.6 24 H36.4 A4.6 4.6 0 0 1 41 28.6 V28.8 A4.6 4.6 0 0 1 36.4 33.4 H11.6 A4.6 4.6 0 0 1 7 28.8 V28.6 A4.6 4.6 0 0 1 11.6 24 Z"/>
    <path class="gap" d="M9.6 15 H38.4 A4.6 4.6 0 0 1 43 19.6 V19.8 A4.6 4.6 0 0 1 38.4 24.4 H9.6 A4.6 4.6 0 0 1 5 19.8 V19.6 A4.6 4.6 0 0 1 9.6 15 Z"/>
    <path d="M9.6 15 H38.4 A4.6 4.6 0 0 1 43 19.6 V19.8 A4.6 4.6 0 0 1 38.4 24.4 H9.6 A4.6 4.6 0 0 1 5 19.8 V19.6 A4.6 4.6 0 0 1 9.6 15 Z"/>
    </g>
    <g data-part="butter">
    <path class="gap" d="M19.4 7.6 H28.6 A2.4 2.4 0 0 1 31 10 V13.6 A2.4 2.4 0 0 1 28.6 16 H19.4 A2.4 2.4 0 0 1 17 13.6 V10 A2.4 2.4 0 0 1 19.4 7.6 Z"/>
    <path d="M19.4 7.6 H28.6 A2.4 2.4 0 0 1 31 10 V13.6 A2.4 2.4 0 0 1 28.6 16 H19.4 A2.4 2.4 0 0 1 17 13.6 V10 A2.4 2.4 0 0 1 19.4 7.6 Z"/>
    </g>`,
  line: `
    <g data-part="stack">
    <path class="s" d="M9.6 33 H38.4 A4.6 4.6 0 0 1 43 37.6 V37.8 A4.6 4.6 0 0 1 38.4 42.4 H9.6 A4.6 4.6 0 0 1 5 37.8 V37.6 A4.6 4.6 0 0 1 9.6 33 Z"/>
    <path class="s" d="M11.6 24 H36.4 A4.6 4.6 0 0 1 41 28.6 V28.8 A4.6 4.6 0 0 1 36.4 33.4 H11.6 A4.6 4.6 0 0 1 7 28.8 V28.6 A4.6 4.6 0 0 1 11.6 24 Z"/>
    <path class="s" d="M9.6 15 H38.4 A4.6 4.6 0 0 1 43 19.6 V19.8 A4.6 4.6 0 0 1 38.4 24.4 H9.6 A4.6 4.6 0 0 1 5 19.8 V19.6 A4.6 4.6 0 0 1 9.6 15 Z"/>
    </g>
    <g data-part="butter">
    <path class="s ac" d="M19.4 7.6 H28.6 A2.4 2.4 0 0 1 31 10 V13.6 A2.4 2.4 0 0 1 28.6 16 H19.4 A2.4 2.4 0 0 1 17 13.6 V10 A2.4 2.4 0 0 1 19.4 7.6 Z"/>
    </g>`,
  pen: { 0: [45.2, 6.3], 2: [27.2, 6.3] },
  parts: { stack: null, butter: null },
  motion: [
    { verb: "slide", part: "stack", by: [0, 1.6], hold: 50, sfx: "squish" },
    { verb: "slide", part: "butter", by: [4, 0], hold: 120, sfx: "none" },
  ],
};
