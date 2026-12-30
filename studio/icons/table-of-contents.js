// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "table-of-contents", label: "Table of contents", group: "Text & lists", story: "Dots lead to the page", color: "#3F9BFF", accent: "#FF8F4A",
  body: "paper", size: 0.8,
  glass: { front: ["rows"], back: ["dots"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="rows">
    <path class="sh" d="M7.8 7 H27.2 A2.8 2.8 0 0 1 30 9.8 V10.6 A2.8 2.8 0 0 1 27.2 13.4 H7.8 A2.8 2.8 0 0 1 5 10.6 V9.8 A2.8 2.8 0 0 1 7.8 7 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M7.8 7 H27.2 A2.8 2.8 0 0 1 30 9.8 V10.6 A2.8 2.8 0 0 1 27.2 13.4 H7.8 A2.8 2.8 0 0 1 5 10.6 V9.8 A2.8 2.8 0 0 1 7.8 7 Z" fill="#3F9BFF"/>
    <path class="sh" d="M7.8 20.8 H27.2 A2.8 2.8 0 0 1 30 23.6 V24.4 A2.8 2.8 0 0 1 27.2 27.2 H7.8 A2.8 2.8 0 0 1 5 24.4 V23.6 A2.8 2.8 0 0 1 7.8 20.8 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M7.8 20.8 H27.2 A2.8 2.8 0 0 1 30 23.6 V24.4 A2.8 2.8 0 0 1 27.2 27.2 H7.8 A2.8 2.8 0 0 1 5 24.4 V23.6 A2.8 2.8 0 0 1 7.8 20.8 Z" fill="#3F9BFF"/>
    <path class="sh" d="M7.8 34.6 H27.2 A2.8 2.8 0 0 1 30 37.4 V38.2 A2.8 2.8 0 0 1 27.2 41 H7.8 A2.8 2.8 0 0 1 5 38.2 V37.4 A2.8 2.8 0 0 1 7.8 34.6 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M7.8 34.6 H27.2 A2.8 2.8 0 0 1 30 37.4 V38.2 A2.8 2.8 0 0 1 27.2 41 H7.8 A2.8 2.8 0 0 1 5 38.2 V37.4 A2.8 2.8 0 0 1 7.8 34.6 Z" fill="#3F9BFF"/>
    </g>
    <g data-part="dots">
    <path class="sh" d="M34.4 10.2 A4.6 4.6 0 1 0 43.6 10.2 A4.6 4.6 0 1 0 34.4 10.2 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M34.4 10.2 A4.6 4.6 0 1 0 43.6 10.2 A4.6 4.6 0 1 0 34.4 10.2 Z" fill="#FF8F4A"/>
    <path class="sh" d="M34.4 24 A4.6 4.6 0 1 0 43.6 24 A4.6 4.6 0 1 0 34.4 24 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M34.4 24 A4.6 4.6 0 1 0 43.6 24 A4.6 4.6 0 1 0 34.4 24 Z" fill="#FF8F4A"/>
    <path class="sh" d="M34.4 37.8 A4.6 4.6 0 1 0 43.6 37.8 A4.6 4.6 0 1 0 34.4 37.8 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M34.4 37.8 A4.6 4.6 0 1 0 43.6 37.8 A4.6 4.6 0 1 0 34.4 37.8 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="rows">
    <path class="gap" d="M7.8 7 H27.2 A2.8 2.8 0 0 1 30 9.8 V10.6 A2.8 2.8 0 0 1 27.2 13.4 H7.8 A2.8 2.8 0 0 1 5 10.6 V9.8 A2.8 2.8 0 0 1 7.8 7 Z"/>
    <path d="M7.8 7 H27.2 A2.8 2.8 0 0 1 30 9.8 V10.6 A2.8 2.8 0 0 1 27.2 13.4 H7.8 A2.8 2.8 0 0 1 5 10.6 V9.8 A2.8 2.8 0 0 1 7.8 7 Z"/>
    <path class="gap" d="M7.8 20.8 H27.2 A2.8 2.8 0 0 1 30 23.6 V24.4 A2.8 2.8 0 0 1 27.2 27.2 H7.8 A2.8 2.8 0 0 1 5 24.4 V23.6 A2.8 2.8 0 0 1 7.8 20.8 Z"/>
    <path d="M7.8 20.8 H27.2 A2.8 2.8 0 0 1 30 23.6 V24.4 A2.8 2.8 0 0 1 27.2 27.2 H7.8 A2.8 2.8 0 0 1 5 24.4 V23.6 A2.8 2.8 0 0 1 7.8 20.8 Z"/>
    <path class="gap" d="M7.8 34.6 H27.2 A2.8 2.8 0 0 1 30 37.4 V38.2 A2.8 2.8 0 0 1 27.2 41 H7.8 A2.8 2.8 0 0 1 5 38.2 V37.4 A2.8 2.8 0 0 1 7.8 34.6 Z"/>
    <path d="M7.8 34.6 H27.2 A2.8 2.8 0 0 1 30 37.4 V38.2 A2.8 2.8 0 0 1 27.2 41 H7.8 A2.8 2.8 0 0 1 5 38.2 V37.4 A2.8 2.8 0 0 1 7.8 34.6 Z"/>
    </g>
    <g data-part="dots">
    <path class="gap" d="M34.4 10.2 A4.6 4.6 0 1 0 43.6 10.2 A4.6 4.6 0 1 0 34.4 10.2 Z"/>
    <path d="M34.4 10.2 A4.6 4.6 0 1 0 43.6 10.2 A4.6 4.6 0 1 0 34.4 10.2 Z"/>
    <path class="gap" d="M34.4 24 A4.6 4.6 0 1 0 43.6 24 A4.6 4.6 0 1 0 34.4 24 Z"/>
    <path d="M34.4 24 A4.6 4.6 0 1 0 43.6 24 A4.6 4.6 0 1 0 34.4 24 Z"/>
    <path class="gap" d="M34.4 37.8 A4.6 4.6 0 1 0 43.6 37.8 A4.6 4.6 0 1 0 34.4 37.8 Z"/>
    <path d="M34.4 37.8 A4.6 4.6 0 1 0 43.6 37.8 A4.6 4.6 0 1 0 34.4 37.8 Z"/>
    </g>`,
  line: `
    <g data-part="rows">
    <path class="s" d="M7.8 7 H27.2 A2.8 2.8 0 0 1 30 9.8 V10.6 A2.8 2.8 0 0 1 27.2 13.4 H7.8 A2.8 2.8 0 0 1 5 10.6 V9.8 A2.8 2.8 0 0 1 7.8 7 Z"/>
    <path class="s" d="M7.8 20.8 H27.2 A2.8 2.8 0 0 1 30 23.6 V24.4 A2.8 2.8 0 0 1 27.2 27.2 H7.8 A2.8 2.8 0 0 1 5 24.4 V23.6 A2.8 2.8 0 0 1 7.8 20.8 Z"/>
    <path class="s" d="M7.8 34.6 H27.2 A2.8 2.8 0 0 1 30 37.4 V38.2 A2.8 2.8 0 0 1 27.2 41 H7.8 A2.8 2.8 0 0 1 5 38.2 V37.4 A2.8 2.8 0 0 1 7.8 34.6 Z"/>
    </g>
    <g data-part="dots">
    <path class="s ac" d="M34.4 10.2 A4.6 4.6 0 1 0 43.6 10.2 A4.6 4.6 0 1 0 34.4 10.2 Z"/>
    <path class="s ac" d="M34.4 24 A4.6 4.6 0 1 0 43.6 24 A4.6 4.6 0 1 0 34.4 24 Z"/>
    <path class="s ac" d="M34.4 37.8 A4.6 4.6 0 1 0 43.6 37.8 A4.6 4.6 0 1 0 34.4 37.8 Z"/>
    </g>`,
  pen: { 0: "M28.7 10.2 L6.3 10.2", 1: "M28.7 24 L6.3 24", 2: "M28.7 37.8 L6.3 37.8" },
  parts: { rows: null, dots: null },
  motion: [
    { verb: "pop", part: "dots", scale: 1.24, sfx: "rows", beats: 2, gap: 150 },
  ],
};
