// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "text-align-bottom", label: "Text align bottom", group: "Text & lists", story: "Text drops to the bottom", color: "#FF8F4A", accent: "#4B5BD6",
  body: "ui", size: 0.9,
  glass: { front: ["rows"], back: ["edge"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="edge">
    <path class="sh" d="M5.8 38.4 H42.2 A2.4 2.4 0 0 1 44.6 40.8 V41.6 A2.4 2.4 0 0 1 42.2 44 H5.8 A2.4 2.4 0 0 1 3.4 41.6 V40.8 A2.4 2.4 0 0 1 5.8 38.4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M5.8 38.4 H42.2 A2.4 2.4 0 0 1 44.6 40.8 V41.6 A2.4 2.4 0 0 1 42.2 44 H5.8 A2.4 2.4 0 0 1 3.4 41.6 V40.8 A2.4 2.4 0 0 1 5.8 38.4 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="rows">
    <path class="sh" d="M10.8 18.4 H27.2 A2.8 2.8 0 0 1 30 21.2 V22 A2.8 2.8 0 0 1 27.2 24.8 H10.8 A2.8 2.8 0 0 1 8 22 V21.2 A2.8 2.8 0 0 1 10.8 18.4 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M10.8 18.4 H27.2 A2.8 2.8 0 0 1 30 21.2 V22 A2.8 2.8 0 0 1 27.2 24.8 H10.8 A2.8 2.8 0 0 1 8 22 V21.2 A2.8 2.8 0 0 1 10.8 18.4 Z" fill="#FF8F4A"/>
    <path class="sh" d="M10.8 27.8 H37.2 A2.8 2.8 0 0 1 40 30.6 V31.4 A2.8 2.8 0 0 1 37.2 34.2 H10.8 A2.8 2.8 0 0 1 8 31.4 V30.6 A2.8 2.8 0 0 1 10.8 27.8 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M10.8 27.8 H37.2 A2.8 2.8 0 0 1 40 30.6 V31.4 A2.8 2.8 0 0 1 37.2 34.2 H10.8 A2.8 2.8 0 0 1 8 31.4 V30.6 A2.8 2.8 0 0 1 10.8 27.8 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="edge">
    <path class="gap" d="M5.8 38.4 H42.2 A2.4 2.4 0 0 1 44.6 40.8 V41.6 A2.4 2.4 0 0 1 42.2 44 H5.8 A2.4 2.4 0 0 1 3.4 41.6 V40.8 A2.4 2.4 0 0 1 5.8 38.4 Z"/>
    <path d="M5.8 38.4 H42.2 A2.4 2.4 0 0 1 44.6 40.8 V41.6 A2.4 2.4 0 0 1 42.2 44 H5.8 A2.4 2.4 0 0 1 3.4 41.6 V40.8 A2.4 2.4 0 0 1 5.8 38.4 Z"/>
    </g>
    <g data-part="rows">
    <path class="gap" d="M10.8 18.4 H27.2 A2.8 2.8 0 0 1 30 21.2 V22 A2.8 2.8 0 0 1 27.2 24.8 H10.8 A2.8 2.8 0 0 1 8 22 V21.2 A2.8 2.8 0 0 1 10.8 18.4 Z"/>
    <path d="M10.8 18.4 H27.2 A2.8 2.8 0 0 1 30 21.2 V22 A2.8 2.8 0 0 1 27.2 24.8 H10.8 A2.8 2.8 0 0 1 8 22 V21.2 A2.8 2.8 0 0 1 10.8 18.4 Z"/>
    <path class="gap" d="M10.8 27.8 H37.2 A2.8 2.8 0 0 1 40 30.6 V31.4 A2.8 2.8 0 0 1 37.2 34.2 H10.8 A2.8 2.8 0 0 1 8 31.4 V30.6 A2.8 2.8 0 0 1 10.8 27.8 Z"/>
    <path d="M10.8 27.8 H37.2 A2.8 2.8 0 0 1 40 30.6 V31.4 A2.8 2.8 0 0 1 37.2 34.2 H10.8 A2.8 2.8 0 0 1 8 31.4 V30.6 A2.8 2.8 0 0 1 10.8 27.8 Z"/>
    </g>`,
  line: `
    <g data-part="edge">
    <path class="s ac" d="M5.8 38.4 H42.2 A2.4 2.4 0 0 1 44.6 40.8 V41.6 A2.4 2.4 0 0 1 42.2 44 H5.8 A2.4 2.4 0 0 1 3.4 41.6 V40.8 A2.4 2.4 0 0 1 5.8 38.4 Z"/>
    </g>
    <g data-part="rows">
    <path class="s" d="M10.8 18.4 H27.2 A2.8 2.8 0 0 1 30 21.2 V22 A2.8 2.8 0 0 1 27.2 24.8 H10.8 A2.8 2.8 0 0 1 8 22 V21.2 A2.8 2.8 0 0 1 10.8 18.4 Z"/>
    <path class="s" d="M10.8 27.8 H37.2 A2.8 2.8 0 0 1 40 30.6 V31.4 A2.8 2.8 0 0 1 37.2 34.2 H10.8 A2.8 2.8 0 0 1 8 31.4 V30.6 A2.8 2.8 0 0 1 10.8 27.8 Z"/>
    </g>`,
  pen: { 0: "M43.3 41.2 L4.7 41.2", 1: "M28.7 21.6 L9.3 21.6", 2: "M38.7 31 L9.3 31" },
  parts: { edge: null, rows: null },
  motion: [
    { verb: "slide", part: "rows", by: [0, 2.4], hold: 50, sfx: "stepdown" },
  ],
};
