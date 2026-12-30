// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bring-to-front", label: "Bring to front", group: "Align & arrange", story: "Jumps in front", color: "#2FC274", accent: "#9FB0CC",
  body: "paper", size: 0.6,
  glass: { front: ["b"], back: ["a"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="a">
    <path class="sh" d="M9 4 H24 A5 5 0 0 1 29 9 V24 A5 5 0 0 1 24 29 H9 A5 5 0 0 1 4 24 V9 A5 5 0 0 1 9 4 Z" fill="#7a87a3" transform="translate(0 1.6)"/>
    <path d="M9 4 H24 A5 5 0 0 1 29 9 V24 A5 5 0 0 1 24 29 H9 A5 5 0 0 1 4 24 V9 A5 5 0 0 1 9 4 Z" fill="#9FB0CC"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M22 17 H39 A5 5 0 0 1 44 22 V39 A5 5 0 0 1 39 44 H22 A5 5 0 0 1 17 39 V22 A5 5 0 0 1 22 17 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M22 17 H39 A5 5 0 0 1 44 22 V39 A5 5 0 0 1 39 44 H22 A5 5 0 0 1 17 39 V22 A5 5 0 0 1 22 17 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="a">
    <path class="gap" d="M9 4 H24 A5 5 0 0 1 29 9 V24 A5 5 0 0 1 24 29 H9 A5 5 0 0 1 4 24 V9 A5 5 0 0 1 9 4 Z"/>
    <path d="M9 4 H24 A5 5 0 0 1 29 9 V24 A5 5 0 0 1 24 29 H9 A5 5 0 0 1 4 24 V9 A5 5 0 0 1 9 4 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M22 17 H39 A5 5 0 0 1 44 22 V39 A5 5 0 0 1 39 44 H22 A5 5 0 0 1 17 39 V22 A5 5 0 0 1 22 17 Z"/>
    <path d="M22 17 H39 A5 5 0 0 1 44 22 V39 A5 5 0 0 1 39 44 H22 A5 5 0 0 1 17 39 V22 A5 5 0 0 1 22 17 Z"/>
    </g>`,
  line: `
    <g data-part="a">
    <path class="s ac" d="M9 4 H24 A5 5 0 0 1 29 9 V24 A5 5 0 0 1 24 29 H9 A5 5 0 0 1 4 24 V9 A5 5 0 0 1 9 4 Z"/>
    </g>
    <g data-part="b">
    <path class="s" d="M22 17 H39 A5 5 0 0 1 44 22 V39 A5 5 0 0 1 39 44 H22 A5 5 0 0 1 17 39 V22 A5 5 0 0 1 22 17 Z"/>
    </g>`,
  pen: { 0: [6.8, 6.6], 1: [26.6, 7] },
  parts: { a: null, b: null },
  motion: [
    { verb: "slide", part: "b", by: [-3, -3], hold: 120, sfx: "rise" },
  ],
};
