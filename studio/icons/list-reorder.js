// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "list-reorder", label: "List reorder", group: "Text & lists", story: "Two lines trade places", color: "#8B6CFF", accent: "#FFB52E",
  body: "ui", size: 0.8,
  glass: { front: ["a", "d"], back: ["b"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="a">
    <path class="sh" d="M9 7 H39 A4 4 0 0 1 43 11 V13 A4 4 0 0 1 39 17 H9 A4 4 0 0 1 5 13 V11 A4 4 0 0 1 9 7 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M9 7 H39 A4 4 0 0 1 43 11 V13 A4 4 0 0 1 39 17 H9 A4 4 0 0 1 5 13 V11 A4 4 0 0 1 9 7 Z" fill="#8B6CFF"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M9 20 H39 A4 4 0 0 1 43 24 V26 A4 4 0 0 1 39 30 H9 A4 4 0 0 1 5 26 V24 A4 4 0 0 1 9 20 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M9 20 H39 A4 4 0 0 1 43 24 V26 A4 4 0 0 1 39 30 H9 A4 4 0 0 1 5 26 V24 A4 4 0 0 1 9 20 Z" fill="#FFB52E"/>
    </g>
    <g data-part="d">
    <path class="sh" d="M9 33 H39 A4 4 0 0 1 43 37 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V37 A4 4 0 0 1 9 33 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M9 33 H39 A4 4 0 0 1 43 37 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V37 A4 4 0 0 1 9 33 Z" fill="#8B6CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="a">
    <path class="gap" d="M9 7 H39 A4 4 0 0 1 43 11 V13 A4 4 0 0 1 39 17 H9 A4 4 0 0 1 5 13 V11 A4 4 0 0 1 9 7 Z"/>
    <path d="M9 7 H39 A4 4 0 0 1 43 11 V13 A4 4 0 0 1 39 17 H9 A4 4 0 0 1 5 13 V11 A4 4 0 0 1 9 7 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M9 20 H39 A4 4 0 0 1 43 24 V26 A4 4 0 0 1 39 30 H9 A4 4 0 0 1 5 26 V24 A4 4 0 0 1 9 20 Z"/>
    <path d="M9 20 H39 A4 4 0 0 1 43 24 V26 A4 4 0 0 1 39 30 H9 A4 4 0 0 1 5 26 V24 A4 4 0 0 1 9 20 Z"/>
    </g>
    <g data-part="d">
    <path class="gap" d="M9 33 H39 A4 4 0 0 1 43 37 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V37 A4 4 0 0 1 9 33 Z"/>
    <path d="M9 33 H39 A4 4 0 0 1 43 37 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V37 A4 4 0 0 1 9 33 Z"/>
    </g>`,
  line: `
    <g data-part="a">
    <path class="s" d="M9 7 H39 A4 4 0 0 1 43 11 V13 A4 4 0 0 1 39 17 H9 A4 4 0 0 1 5 13 V11 A4 4 0 0 1 9 7 Z"/>
    </g>
    <g data-part="b">
    <path class="s ac" d="M9 20 H39 A4 4 0 0 1 43 24 V26 A4 4 0 0 1 39 30 H9 A4 4 0 0 1 5 26 V24 A4 4 0 0 1 9 20 Z"/>
    </g>
    <g data-part="d">
    <path class="s" d="M9 33 H39 A4 4 0 0 1 43 37 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V37 A4 4 0 0 1 9 33 Z"/>
    </g>`,
  pen: { 0: [21.8, 6.5], 2: [46.4, 6.5] },
  parts: { a: null, b: null, d: null },
  motion: [
    { verb: "slide", part: "b", by: [4, 0], hold: 160, material: "drawer", sfx: "swap" },
  ],
};
