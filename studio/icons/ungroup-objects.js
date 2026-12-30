// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ungroup-objects", label: "Ungroup objects", group: "Align & arrange", story: "Two things come apart", color: "#FF6FA5", accent: "#3F9BFF",
  body: "ui", size: 0.7,
  glass: { front: ["b"], back: ["a"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="a">
    <path class="sh" d="M8 4 H19 A4 4 0 0 1 23 8 V19 A4 4 0 0 1 19 23 H8 A4 4 0 0 1 4 19 V8 A4 4 0 0 1 8 4 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M8 4 H19 A4 4 0 0 1 23 8 V19 A4 4 0 0 1 19 23 H8 A4 4 0 0 1 4 19 V8 A4 4 0 0 1 8 4 Z" fill="#3F9BFF"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M22 33 A11 11 0 1 0 44 33 A11 11 0 1 0 22 33 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M22 33 A11 11 0 1 0 44 33 A11 11 0 1 0 22 33 Z" fill="#FF6FA5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="a">
    <path class="gap" d="M8 4 H19 A4 4 0 0 1 23 8 V19 A4 4 0 0 1 19 23 H8 A4 4 0 0 1 4 19 V8 A4 4 0 0 1 8 4 Z"/>
    <path d="M8 4 H19 A4 4 0 0 1 23 8 V19 A4 4 0 0 1 19 23 H8 A4 4 0 0 1 4 19 V8 A4 4 0 0 1 8 4 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M22 33 A11 11 0 1 0 44 33 A11 11 0 1 0 22 33 Z"/>
    <path d="M22 33 A11 11 0 1 0 44 33 A11 11 0 1 0 22 33 Z"/>
    </g>`,
  line: `
    <g data-part="a">
    <path class="s ac" d="M8 4 H19 A4 4 0 0 1 23 8 V19 A4 4 0 0 1 19 23 H8 A4 4 0 0 1 4 19 V8 A4 4 0 0 1 8 4 Z"/>
    </g>
    <g data-part="b">
    <path class="s" d="M22 33 A11 11 0 1 0 44 33 A11 11 0 1 0 22 33 Z"/>
    </g>`,
  pen: { 0: [18.8, 6.2], 1: [38, 6.2] },
  parts: { a: null, b: null },
  motion: [
    { verb: "slide", part: "a", by: [-2, -2], hold: 120, sfx: "split" },
    { verb: "slide", part: "b", by: [2, 2], hold: 120, sfx: "none" },
  ],
};
