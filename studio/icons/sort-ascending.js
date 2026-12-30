// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sort-ascending", label: "Sort ascending", group: "Basic arrows", story: "Lines line up from short to long", color: "#3CCB6C", accent: "#5B6CFF",
  body: "ui", size: 0.8,
  glass: { front: ["arrow"], back: ["row1", "row2", "row3"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="row1">
    <path class="sh" d="M25.8 5.6 H29.4 A3.2 3.2 0 0 1 32.6 8.8 V10.4 A3.2 3.2 0 0 1 29.4 13.6 H25.8 A3.2 3.2 0 0 1 22.6 10.4 V8.8 A3.2 3.2 0 0 1 25.8 5.6 Z" fill="#4855c9" transform="translate(0 1.6)"/>
    <path d="M25.8 5.6 H29.4 A3.2 3.2 0 0 1 32.6 8.8 V10.4 A3.2 3.2 0 0 1 29.4 13.6 H25.8 A3.2 3.2 0 0 1 22.6 10.4 V8.8 A3.2 3.2 0 0 1 25.8 5.6 Z" fill="#5B6CFF"/>
    </g>
    <g data-part="row2">
    <path class="sh" d="M25.8 20 H35.4 A3.2 3.2 0 0 1 38.6 23.2 V24.8 A3.2 3.2 0 0 1 35.4 28 H25.8 A3.2 3.2 0 0 1 22.6 24.8 V23.2 A3.2 3.2 0 0 1 25.8 20 Z" fill="#4855c9" transform="translate(0 1.6)"/>
    <path d="M25.8 20 H35.4 A3.2 3.2 0 0 1 38.6 23.2 V24.8 A3.2 3.2 0 0 1 35.4 28 H25.8 A3.2 3.2 0 0 1 22.6 24.8 V23.2 A3.2 3.2 0 0 1 25.8 20 Z" fill="#5B6CFF"/>
    </g>
    <g data-part="row3">
    <path class="sh" d="M25.8 34.4 H41.4 A3.2 3.2 0 0 1 44.6 37.6 V39.2 A3.2 3.2 0 0 1 41.4 42.4 H25.8 A3.2 3.2 0 0 1 22.6 39.2 V37.6 A3.2 3.2 0 0 1 25.8 34.4 Z" fill="#4855c9" transform="translate(0 1.6)"/>
    <path d="M25.8 34.4 H41.4 A3.2 3.2 0 0 1 44.6 37.6 V39.2 A3.2 3.2 0 0 1 41.4 42.4 H25.8 A3.2 3.2 0 0 1 22.6 39.2 V37.6 A3.2 3.2 0 0 1 25.8 34.4 Z" fill="#5B6CFF"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M11.7 43 Q14.7 43 14.7 40 L14.7 16.6 Q14.7 16 15.3 16 L17.2 16 Q19.6 16 18.12 14.11 L12.48 6.89 Q11 5 9.52 6.89 L3.88 14.11 Q2.4 16 4.8 16 L6.7 16 Q7.3 16 7.3 16.6 L7.3 40 Q7.3 43 10.3 43 Z" fill="#319b5c" transform="translate(0 1.6)"/>
    <path d="M11.7 43 Q14.7 43 14.7 40 L14.7 16.6 Q14.7 16 15.3 16 L17.2 16 Q19.6 16 18.12 14.11 L12.48 6.89 Q11 5 9.52 6.89 L3.88 14.11 Q2.4 16 4.8 16 L6.7 16 Q7.3 16 7.3 16.6 L7.3 40 Q7.3 43 10.3 43 Z" fill="#3CCB6C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="row1">
    <path class="gap" d="M25.8 5.6 H29.4 A3.2 3.2 0 0 1 32.6 8.8 V10.4 A3.2 3.2 0 0 1 29.4 13.6 H25.8 A3.2 3.2 0 0 1 22.6 10.4 V8.8 A3.2 3.2 0 0 1 25.8 5.6 Z"/>
    <path d="M25.8 5.6 H29.4 A3.2 3.2 0 0 1 32.6 8.8 V10.4 A3.2 3.2 0 0 1 29.4 13.6 H25.8 A3.2 3.2 0 0 1 22.6 10.4 V8.8 A3.2 3.2 0 0 1 25.8 5.6 Z"/>
    </g>
    <g data-part="row2">
    <path class="gap" d="M25.8 20 H35.4 A3.2 3.2 0 0 1 38.6 23.2 V24.8 A3.2 3.2 0 0 1 35.4 28 H25.8 A3.2 3.2 0 0 1 22.6 24.8 V23.2 A3.2 3.2 0 0 1 25.8 20 Z"/>
    <path d="M25.8 20 H35.4 A3.2 3.2 0 0 1 38.6 23.2 V24.8 A3.2 3.2 0 0 1 35.4 28 H25.8 A3.2 3.2 0 0 1 22.6 24.8 V23.2 A3.2 3.2 0 0 1 25.8 20 Z"/>
    </g>
    <g data-part="row3">
    <path class="gap" d="M25.8 34.4 H41.4 A3.2 3.2 0 0 1 44.6 37.6 V39.2 A3.2 3.2 0 0 1 41.4 42.4 H25.8 A3.2 3.2 0 0 1 22.6 39.2 V37.6 A3.2 3.2 0 0 1 25.8 34.4 Z"/>
    <path d="M25.8 34.4 H41.4 A3.2 3.2 0 0 1 44.6 37.6 V39.2 A3.2 3.2 0 0 1 41.4 42.4 H25.8 A3.2 3.2 0 0 1 22.6 39.2 V37.6 A3.2 3.2 0 0 1 25.8 34.4 Z"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M11.7 43 Q14.7 43 14.7 40 L14.7 16.6 Q14.7 16 15.3 16 L17.2 16 Q19.6 16 18.12 14.11 L12.48 6.89 Q11 5 9.52 6.89 L3.88 14.11 Q2.4 16 4.8 16 L6.7 16 Q7.3 16 7.3 16.6 L7.3 40 Q7.3 43 10.3 43 Z"/>
    <path d="M11.7 43 Q14.7 43 14.7 40 L14.7 16.6 Q14.7 16 15.3 16 L17.2 16 Q19.6 16 18.12 14.11 L12.48 6.89 Q11 5 9.52 6.89 L3.88 14.11 Q2.4 16 4.8 16 L6.7 16 Q7.3 16 7.3 16.6 L7.3 40 Q7.3 43 10.3 43 Z"/>
    </g>`,
  line: `
    <g data-part="row1">
    <path class="s ac" d="M25.8 5.6 H29.4 A3.2 3.2 0 0 1 32.6 8.8 V10.4 A3.2 3.2 0 0 1 29.4 13.6 H25.8 A3.2 3.2 0 0 1 22.6 10.4 V8.8 A3.2 3.2 0 0 1 25.8 5.6 Z"/>
    </g>
    <g data-part="row2">
    <path class="s ac" d="M25.8 20 H35.4 A3.2 3.2 0 0 1 38.6 23.2 V24.8 A3.2 3.2 0 0 1 35.4 28 H25.8 A3.2 3.2 0 0 1 22.6 24.8 V23.2 A3.2 3.2 0 0 1 25.8 20 Z"/>
    </g>
    <g data-part="row3">
    <path class="s ac" d="M25.8 34.4 H41.4 A3.2 3.2 0 0 1 44.6 37.6 V39.2 A3.2 3.2 0 0 1 41.4 42.4 H25.8 A3.2 3.2 0 0 1 22.6 39.2 V37.6 A3.2 3.2 0 0 1 25.8 34.4 Z"/>
    </g>
    <g data-part="arrow">
    <path class="s" d="M11.7 43 Q14.7 43 14.7 40 L14.7 16.6 Q14.7 16 15.3 16 L17.2 16 Q19.6 16 18.12 14.11 L12.48 6.89 Q11 5 9.52 6.89 L3.88 14.11 Q2.4 16 4.8 16 L6.7 16 Q7.3 16 7.3 16.6 L7.3 40 Q7.3 43 10.3 43 Z"/>
    </g>`,
  pen: { 0: "M23.9 9.6 H31.3", 1: "M23.9 24 H37.3", 2: "M23.9 38.4 H43.3", 3: "M11 41.7 V6.6 M3.8 13.8 L11 6.6 L18.2 13.8" },
  parts: { row1: null, row2: null, row3: null, arrow: null },
  motion: [
    { verb: "slide", part: "arrow", by: [0, -3], hold: 120, material: "whoosh", sfx: "count" },
    { verb: "slide", part: "row1", by: [2.6, 0], hold: 30, delay: 80, sfx: "none" },
    { verb: "slide", part: "row2", by: [2.6, 0], hold: 30, delay: 160, sfx: "none" },
    { verb: "slide", part: "row3", by: [2.6, 0], hold: 30, delay: 240, sfx: "none" },
  ],
};
