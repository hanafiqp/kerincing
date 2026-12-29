// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "text-align-middle", label: "Text align middle", group: "Text & lists", story: "Text settles in the middle", color: "#2FC274", accent: "#4B5BD6",
  body: "ui", size: 0.9,
  glass: { front: ["rows"], back: ["edge"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="edge">
    <path class="sh" d="M5.6 4 H42.4 A2.2 2.2 0 0 1 44.6 6.2 V6.8 A2.2 2.2 0 0 1 42.4 9 H5.6 A2.2 2.2 0 0 1 3.4 6.8 V6.2 A2.2 2.2 0 0 1 5.6 4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M5.6 4 H42.4 A2.2 2.2 0 0 1 44.6 6.2 V6.8 A2.2 2.2 0 0 1 42.4 9 H5.6 A2.2 2.2 0 0 1 3.4 6.8 V6.2 A2.2 2.2 0 0 1 5.6 4 Z" fill="#4B5BD6"/>
    <path class="sh" d="M5.6 39 H42.4 A2.2 2.2 0 0 1 44.6 41.2 V41.8 A2.2 2.2 0 0 1 42.4 44 H5.6 A2.2 2.2 0 0 1 3.4 41.8 V41.2 A2.2 2.2 0 0 1 5.6 39 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M5.6 39 H42.4 A2.2 2.2 0 0 1 44.6 41.2 V41.8 A2.2 2.2 0 0 1 42.4 44 H5.6 A2.2 2.2 0 0 1 3.4 41.8 V41.2 A2.2 2.2 0 0 1 5.6 39 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="rows">
    <path class="sh" d="M10.8 14 H37.2 A2.8 2.8 0 0 1 40 16.8 V17.6 A2.8 2.8 0 0 1 37.2 20.4 H10.8 A2.8 2.8 0 0 1 8 17.6 V16.8 A2.8 2.8 0 0 1 10.8 14 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M10.8 14 H37.2 A2.8 2.8 0 0 1 40 16.8 V17.6 A2.8 2.8 0 0 1 37.2 20.4 H10.8 A2.8 2.8 0 0 1 8 17.6 V16.8 A2.8 2.8 0 0 1 10.8 14 Z" fill="#2FC274"/>
    <path class="sh" d="M10.8 27.6 H37.2 A2.8 2.8 0 0 1 40 30.4 V31.2 A2.8 2.8 0 0 1 37.2 34 H10.8 A2.8 2.8 0 0 1 8 31.2 V30.4 A2.8 2.8 0 0 1 10.8 27.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M10.8 27.6 H37.2 A2.8 2.8 0 0 1 40 30.4 V31.2 A2.8 2.8 0 0 1 37.2 34 H10.8 A2.8 2.8 0 0 1 8 31.2 V30.4 A2.8 2.8 0 0 1 10.8 27.6 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="edge">
    <path class="gap" d="M5.6 4 H42.4 A2.2 2.2 0 0 1 44.6 6.2 V6.8 A2.2 2.2 0 0 1 42.4 9 H5.6 A2.2 2.2 0 0 1 3.4 6.8 V6.2 A2.2 2.2 0 0 1 5.6 4 Z"/>
    <path d="M5.6 4 H42.4 A2.2 2.2 0 0 1 44.6 6.2 V6.8 A2.2 2.2 0 0 1 42.4 9 H5.6 A2.2 2.2 0 0 1 3.4 6.8 V6.2 A2.2 2.2 0 0 1 5.6 4 Z"/>
    <path class="gap" d="M5.6 39 H42.4 A2.2 2.2 0 0 1 44.6 41.2 V41.8 A2.2 2.2 0 0 1 42.4 44 H5.6 A2.2 2.2 0 0 1 3.4 41.8 V41.2 A2.2 2.2 0 0 1 5.6 39 Z"/>
    <path d="M5.6 39 H42.4 A2.2 2.2 0 0 1 44.6 41.2 V41.8 A2.2 2.2 0 0 1 42.4 44 H5.6 A2.2 2.2 0 0 1 3.4 41.8 V41.2 A2.2 2.2 0 0 1 5.6 39 Z"/>
    </g>
    <g data-part="rows">
    <path class="gap" d="M10.8 14 H37.2 A2.8 2.8 0 0 1 40 16.8 V17.6 A2.8 2.8 0 0 1 37.2 20.4 H10.8 A2.8 2.8 0 0 1 8 17.6 V16.8 A2.8 2.8 0 0 1 10.8 14 Z"/>
    <path d="M10.8 14 H37.2 A2.8 2.8 0 0 1 40 16.8 V17.6 A2.8 2.8 0 0 1 37.2 20.4 H10.8 A2.8 2.8 0 0 1 8 17.6 V16.8 A2.8 2.8 0 0 1 10.8 14 Z"/>
    <path class="gap" d="M10.8 27.6 H37.2 A2.8 2.8 0 0 1 40 30.4 V31.2 A2.8 2.8 0 0 1 37.2 34 H10.8 A2.8 2.8 0 0 1 8 31.2 V30.4 A2.8 2.8 0 0 1 10.8 27.6 Z"/>
    <path d="M10.8 27.6 H37.2 A2.8 2.8 0 0 1 40 30.4 V31.2 A2.8 2.8 0 0 1 37.2 34 H10.8 A2.8 2.8 0 0 1 8 31.2 V30.4 A2.8 2.8 0 0 1 10.8 27.6 Z"/>
    </g>`,
  line: `
    <g data-part="edge">
    <path class="s ac" d="M5.6 4 H42.4 A2.2 2.2 0 0 1 44.6 6.2 V6.8 A2.2 2.2 0 0 1 42.4 9 H5.6 A2.2 2.2 0 0 1 3.4 6.8 V6.2 A2.2 2.2 0 0 1 5.6 4 Z"/>
    <path class="s ac" d="M5.6 39 H42.4 A2.2 2.2 0 0 1 44.6 41.2 V41.8 A2.2 2.2 0 0 1 42.4 44 H5.6 A2.2 2.2 0 0 1 3.4 41.8 V41.2 A2.2 2.2 0 0 1 5.6 39 Z"/>
    </g>
    <g data-part="rows">
    <path class="s" d="M10.8 14 H37.2 A2.8 2.8 0 0 1 40 16.8 V17.6 A2.8 2.8 0 0 1 37.2 20.4 H10.8 A2.8 2.8 0 0 1 8 17.6 V16.8 A2.8 2.8 0 0 1 10.8 14 Z"/>
    <path class="s" d="M10.8 27.6 H37.2 A2.8 2.8 0 0 1 40 30.4 V31.2 A2.8 2.8 0 0 1 37.2 34 H10.8 A2.8 2.8 0 0 1 8 31.2 V30.4 A2.8 2.8 0 0 1 10.8 27.6 Z"/>
    </g>`,
  parts: { edge: null, rows: null },
  motion: [
    { verb: "slide", part: "rows", by: [0, 2.4], hold: 50, sfx: "click" },
  ],
};
