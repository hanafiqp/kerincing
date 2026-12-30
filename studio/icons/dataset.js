// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dataset", label: "Dataset", group: "AI & data", story: "Rows and rows of it", color: "#16B8C4", accent: "#FF8A3D",
  body: "metal", size: 0.6,
  glass: { front: ["discs"], back: ["rows"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="discs">
    <path class="sh" d="M5 9.6 C5 6 13 3.6 24 3.6 C35 3.6 43 6 43 9.6 V16 C43 19.6 35 22 24 22 C13 22 5 19.6 5 16 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M5 9.6 C5 6 13 3.6 24 3.6 C35 3.6 43 6 43 9.6 V16 C43 19.6 35 22 24 22 C13 22 5 19.6 5 16 Z" fill="#16B8C4"/>
    </g>
    <g data-part="rows">
    <path class="sh" d="M7.6 25 H40.4 A2.6 2.6 0 0 1 43 27.6 V30.8 A2.6 2.6 0 0 1 40.4 33.4 H7.6 A2.6 2.6 0 0 1 5 30.8 V27.6 A2.6 2.6 0 0 1 7.6 25 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M7.6 25 H40.4 A2.6 2.6 0 0 1 43 27.6 V30.8 A2.6 2.6 0 0 1 40.4 33.4 H7.6 A2.6 2.6 0 0 1 5 30.8 V27.6 A2.6 2.6 0 0 1 7.6 25 Z" fill="#FF8A3D"/>
    <path class="sh" d="M7.6 35.8 H40.4 A2.6 2.6 0 0 1 43 38.4 V41.6 A2.6 2.6 0 0 1 40.4 44.2 H7.6 A2.6 2.6 0 0 1 5 41.6 V38.4 A2.6 2.6 0 0 1 7.6 35.8 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M7.6 35.8 H40.4 A2.6 2.6 0 0 1 43 38.4 V41.6 A2.6 2.6 0 0 1 40.4 44.2 H7.6 A2.6 2.6 0 0 1 5 41.6 V38.4 A2.6 2.6 0 0 1 7.6 35.8 Z" fill="#FF8A3D"/>
    <circle cx="11.4" cy="29.2" r="1.8" fill="#fff"/>
    <circle cx="11.4" cy="40" r="1.8" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="discs">
    <path class="gap" d="M5 9.6 C5 6 13 3.6 24 3.6 C35 3.6 43 6 43 9.6 V16 C43 19.6 35 22 24 22 C13 22 5 19.6 5 16 Z"/>
    <path d="M5 9.6 C5 6 13 3.6 24 3.6 C35 3.6 43 6 43 9.6 V16 C43 19.6 35 22 24 22 C13 22 5 19.6 5 16 Z"/>
    </g>
    <g data-part="rows">
    <path class="gap" d="M7.6 25 H40.4 A2.6 2.6 0 0 1 43 27.6 V30.8 A2.6 2.6 0 0 1 40.4 33.4 H7.6 A2.6 2.6 0 0 1 5 30.8 V27.6 A2.6 2.6 0 0 1 7.6 25 Z"/>
    <path d="M7.6 25 H40.4 A2.6 2.6 0 0 1 43 27.6 V30.8 A2.6 2.6 0 0 1 40.4 33.4 H7.6 A2.6 2.6 0 0 1 5 30.8 V27.6 A2.6 2.6 0 0 1 7.6 25 Z"/>
    <path class="gap" d="M7.6 35.8 H40.4 A2.6 2.6 0 0 1 43 38.4 V41.6 A2.6 2.6 0 0 1 40.4 44.2 H7.6 A2.6 2.6 0 0 1 5 41.6 V38.4 A2.6 2.6 0 0 1 7.6 35.8 Z"/>
    <path d="M7.6 35.8 H40.4 A2.6 2.6 0 0 1 43 38.4 V41.6 A2.6 2.6 0 0 1 40.4 44.2 H7.6 A2.6 2.6 0 0 1 5 41.6 V38.4 A2.6 2.6 0 0 1 7.6 35.8 Z"/>
    <circle class="ko" cx="11.4" cy="29.2" r="1.8"/>
    <circle class="ko" cx="11.4" cy="40" r="1.8"/>
    </g>`,
  line: `
    <g data-part="discs">
    <path class="s" d="M5 9.6 C5 6 13 3.6 24 3.6 C35 3.6 43 6 43 9.6 V16 C43 19.6 35 22 24 22 C13 22 5 19.6 5 16 Z"/>
    </g>
    <g data-part="rows">
    <path class="s ac" d="M7.6 25 H40.4 A2.6 2.6 0 0 1 43 27.6 V30.8 A2.6 2.6 0 0 1 40.4 33.4 H7.6 A2.6 2.6 0 0 1 5 30.8 V27.6 A2.6 2.6 0 0 1 7.6 25 Z"/>
    <path class="s ac" d="M7.6 35.8 H40.4 A2.6 2.6 0 0 1 43 38.4 V41.6 A2.6 2.6 0 0 1 40.4 44.2 H7.6 A2.6 2.6 0 0 1 5 41.6 V38.4 A2.6 2.6 0 0 1 7.6 35.8 Z"/>
    <circle class="dot" cx="11.4" cy="29.2" r="1.53"/>
    <circle class="dot" cx="11.4" cy="40" r="1.53"/>
    </g>`,
  pen: { 0: [30.2, 6.9], 2: [45.8, 6.4] },
  parts: { discs: null, rows: null },
  motion: [
    { verb: "slide", part: "discs", by: [0, 2], hold: 50, sfx: "rattle" },
  ],
};
