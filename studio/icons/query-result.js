// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "query-result", label: "Query result", group: "Data at work", story: "Three rows found", color: "#4A90FF", accent: "#FF8A3D",
  body: "ui", size: 0.5,
  glass: { front: ["table", "count"], back: [], top: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="table">
    <path class="sh" d="M7.6 4 H40.4 A4.6 4.6 0 0 1 45 8.6 V29.4 A4.6 4.6 0 0 1 40.4 34 H7.6 A4.6 4.6 0 0 1 3 29.4 V8.6 A4.6 4.6 0 0 1 7.6 4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M7.6 4 H40.4 A4.6 4.6 0 0 1 45 8.6 V29.4 A4.6 4.6 0 0 1 40.4 34 H7.6 A4.6 4.6 0 0 1 3 29.4 V8.6 A4.6 4.6 0 0 1 7.6 4 Z" fill="#4A90FF"/>
    <path d="M10 19 L38 19 M10 27 L30 27" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M7 4 H41 A4 4 0 0 1 45 8 V9.4 A4 4 0 0 1 41 13.4 H7 A4 4 0 0 1 3 9.4 V8 A4 4 0 0 1 7 4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M7 4 H41 A4 4 0 0 1 45 8 V9.4 A4 4 0 0 1 41 13.4 H7 A4 4 0 0 1 3 9.4 V8 A4 4 0 0 1 7 4 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="count">
    <path class="sh" d="M10 43.9 A2.3 2.3 0 0 1 10 39.3 L20 39.3 A2.3 2.3 0 0 1 20 43.9 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M10 43.9 A2.3 2.3 0 0 1 10 39.3 L20 39.3 A2.3 2.3 0 0 1 20 43.9 Z" fill="#7C8DB5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="table">
    <path class="gap" d="M7.6 4 H40.4 A4.6 4.6 0 0 1 45 8.6 V29.4 A4.6 4.6 0 0 1 40.4 34 H7.6 A4.6 4.6 0 0 1 3 29.4 V8.6 A4.6 4.6 0 0 1 7.6 4 Z"/>
    <path d="M7.6 4 H40.4 A4.6 4.6 0 0 1 45 8.6 V29.4 A4.6 4.6 0 0 1 40.4 34 H7.6 A4.6 4.6 0 0 1 3 29.4 V8.6 A4.6 4.6 0 0 1 7.6 4 Z"/>
    <path class="ko" d="M10 19.14 Q10 20.84 11.7 20.84 L36.3 20.84 Q38 20.84 38 19.14 L38 18.86 Q38 17.16 36.3 17.16 L11.7 17.16 Q10 17.16 10 18.86 Z"/>
    <path class="ko" d="M10 27.14 Q10 28.84 11.7 28.84 L28.3 28.84 Q30 28.84 30 27.14 L30 26.86 Q30 25.16 28.3 25.16 L11.7 25.16 Q10 25.16 10 26.86 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M7 4 H41 A4 4 0 0 1 45 8 V9.4 A4 4 0 0 1 41 13.4 H7 A4 4 0 0 1 3 9.4 V8 A4 4 0 0 1 7 4 Z"/>
    <path d="M7 4 H41 A4 4 0 0 1 45 8 V9.4 A4 4 0 0 1 41 13.4 H7 A4 4 0 0 1 3 9.4 V8 A4 4 0 0 1 7 4 Z"/>
    </g>
    <g data-part="count">
    <path class="gap" d="M10 43.9 A2.3 2.3 0 0 1 10 39.3 L20 39.3 A2.3 2.3 0 0 1 20 43.9 Z"/>
    <path d="M10 43.9 A2.3 2.3 0 0 1 10 39.3 L20 39.3 A2.3 2.3 0 0 1 20 43.9 Z"/>
    </g>`,
  line: `
    <g data-part="table">
    <path class="s" d="M7.6 4 H40.4 A4.6 4.6 0 0 1 45 8.6 V29.4 A4.6 4.6 0 0 1 40.4 34 H7.6 A4.6 4.6 0 0 1 3 29.4 V8.6 A4.6 4.6 0 0 1 7.6 4 Z"/>
    <path d="M10 19 L38 19 M10 27 L30 27"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M7 4 H41 A4 4 0 0 1 45 8 V9.4 A4 4 0 0 1 41 13.4 H7 A4 4 0 0 1 3 9.4 V8 A4 4 0 0 1 7 4 Z"/>
    </g>
    <g data-part="count">
    <path class="s ac" d="M10 43.9 A2.3 2.3 0 0 1 10 39.3 L20 39.3 A2.3 2.3 0 0 1 20 43.9 Z"/>
    </g>`,
  pen: { 0: [51.2, 7.4], 3: "M9.2 41.6 L20.8 41.6" },
  parts: { table: null, top: null, count: null },
  motion: [
    { verb: "slide", part: "table", by: [0, 2], hold: 50, sfx: "rows" },
  ],
};
