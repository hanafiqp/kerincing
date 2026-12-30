// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "text-align-top", label: "Text align top", group: "Text & lists", story: "Text floats to the top", color: "#3F9BFF", accent: "#4B5BD6",
  body: "ui", size: 0.9,
  glass: { front: ["rows"], back: ["edge"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="edge">
    <path class="sh" d="M5.8 4 H42.2 A2.4 2.4 0 0 1 44.6 6.4 V7.2 A2.4 2.4 0 0 1 42.2 9.6 H5.8 A2.4 2.4 0 0 1 3.4 7.2 V6.4 A2.4 2.4 0 0 1 5.8 4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M5.8 4 H42.2 A2.4 2.4 0 0 1 44.6 6.4 V7.2 A2.4 2.4 0 0 1 42.2 9.6 H5.8 A2.4 2.4 0 0 1 3.4 7.2 V6.4 A2.4 2.4 0 0 1 5.8 4 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="rows">
    <path class="sh" d="M10.8 14 H37.2 A2.8 2.8 0 0 1 40 16.8 V17.6 A2.8 2.8 0 0 1 37.2 20.4 H10.8 A2.8 2.8 0 0 1 8 17.6 V16.8 A2.8 2.8 0 0 1 10.8 14 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M10.8 14 H37.2 A2.8 2.8 0 0 1 40 16.8 V17.6 A2.8 2.8 0 0 1 37.2 20.4 H10.8 A2.8 2.8 0 0 1 8 17.6 V16.8 A2.8 2.8 0 0 1 10.8 14 Z" fill="#3F9BFF"/>
    <path class="sh" d="M10.8 23.4 H27.2 A2.8 2.8 0 0 1 30 26.2 V27 A2.8 2.8 0 0 1 27.2 29.8 H10.8 A2.8 2.8 0 0 1 8 27 V26.2 A2.8 2.8 0 0 1 10.8 23.4 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M10.8 23.4 H27.2 A2.8 2.8 0 0 1 30 26.2 V27 A2.8 2.8 0 0 1 27.2 29.8 H10.8 A2.8 2.8 0 0 1 8 27 V26.2 A2.8 2.8 0 0 1 10.8 23.4 Z" fill="#3F9BFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="edge">
    <path class="gap" d="M5.8 4 H42.2 A2.4 2.4 0 0 1 44.6 6.4 V7.2 A2.4 2.4 0 0 1 42.2 9.6 H5.8 A2.4 2.4 0 0 1 3.4 7.2 V6.4 A2.4 2.4 0 0 1 5.8 4 Z"/>
    <path d="M5.8 4 H42.2 A2.4 2.4 0 0 1 44.6 6.4 V7.2 A2.4 2.4 0 0 1 42.2 9.6 H5.8 A2.4 2.4 0 0 1 3.4 7.2 V6.4 A2.4 2.4 0 0 1 5.8 4 Z"/>
    </g>
    <g data-part="rows">
    <path class="gap" d="M10.8 14 H37.2 A2.8 2.8 0 0 1 40 16.8 V17.6 A2.8 2.8 0 0 1 37.2 20.4 H10.8 A2.8 2.8 0 0 1 8 17.6 V16.8 A2.8 2.8 0 0 1 10.8 14 Z"/>
    <path d="M10.8 14 H37.2 A2.8 2.8 0 0 1 40 16.8 V17.6 A2.8 2.8 0 0 1 37.2 20.4 H10.8 A2.8 2.8 0 0 1 8 17.6 V16.8 A2.8 2.8 0 0 1 10.8 14 Z"/>
    <path class="gap" d="M10.8 23.4 H27.2 A2.8 2.8 0 0 1 30 26.2 V27 A2.8 2.8 0 0 1 27.2 29.8 H10.8 A2.8 2.8 0 0 1 8 27 V26.2 A2.8 2.8 0 0 1 10.8 23.4 Z"/>
    <path d="M10.8 23.4 H27.2 A2.8 2.8 0 0 1 30 26.2 V27 A2.8 2.8 0 0 1 27.2 29.8 H10.8 A2.8 2.8 0 0 1 8 27 V26.2 A2.8 2.8 0 0 1 10.8 23.4 Z"/>
    </g>`,
  line: `
    <g data-part="edge">
    <path class="s ac" d="M5.8 4 H42.2 A2.4 2.4 0 0 1 44.6 6.4 V7.2 A2.4 2.4 0 0 1 42.2 9.6 H5.8 A2.4 2.4 0 0 1 3.4 7.2 V6.4 A2.4 2.4 0 0 1 5.8 4 Z"/>
    </g>
    <g data-part="rows">
    <path class="s" d="M10.8 14 H37.2 A2.8 2.8 0 0 1 40 16.8 V17.6 A2.8 2.8 0 0 1 37.2 20.4 H10.8 A2.8 2.8 0 0 1 8 17.6 V16.8 A2.8 2.8 0 0 1 10.8 14 Z"/>
    <path class="s" d="M10.8 23.4 H27.2 A2.8 2.8 0 0 1 30 26.2 V27 A2.8 2.8 0 0 1 27.2 29.8 H10.8 A2.8 2.8 0 0 1 8 27 V26.2 A2.8 2.8 0 0 1 10.8 23.4 Z"/>
    </g>`,
  pen: { 0: "M43.3 6.8 L4.7 6.8", 1: "M38.7 17.2 L9.3 17.2", 2: "M28.7 26.6 L9.3 26.6" },
  parts: { edge: null, rows: null },
  motion: [
    { verb: "slide", part: "rows", by: [0, -2.4], hold: 50, sfx: "stepup" },
  ],
};
