// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shapes-intersect", label: "Shapes intersect", group: "Align & arrange", story: "Only the overlap is left", color: "#8B6CFF", accent: "#D5DDEB",
  body: "rubber", size: 0.6,
  glass: { front: ["both"], back: ["a", "b"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="a">
    <path class="sh" d="M9 4 H26 A5 5 0 0 1 31 9 V26 A5 5 0 0 1 26 31 H9 A5 5 0 0 1 4 26 V9 A5 5 0 0 1 9 4 Z" fill="#a2a9ba" transform="translate(0 1.6)"/>
    <path d="M9 4 H26 A5 5 0 0 1 31 9 V26 A5 5 0 0 1 26 31 H9 A5 5 0 0 1 4 26 V9 A5 5 0 0 1 9 4 Z" fill="#D5DDEB"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M22 17 H39 A5 5 0 0 1 44 22 V39 A5 5 0 0 1 39 44 H22 A5 5 0 0 1 17 39 V22 A5 5 0 0 1 22 17 Z" fill="#a2a9ba" transform="translate(0 1.6)"/>
    <path d="M22 17 H39 A5 5 0 0 1 44 22 V39 A5 5 0 0 1 39 44 H22 A5 5 0 0 1 17 39 V22 A5 5 0 0 1 22 17 Z" fill="#D5DDEB"/>
    </g>
    <g data-part="both">
    <path class="sh" d="M19.4 17 H28.6 A2.4 2.4 0 0 1 31 19.4 V28.6 A2.4 2.4 0 0 1 28.6 31 H19.4 A2.4 2.4 0 0 1 17 28.6 V19.4 A2.4 2.4 0 0 1 19.4 17 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M19.4 17 H28.6 A2.4 2.4 0 0 1 31 19.4 V28.6 A2.4 2.4 0 0 1 28.6 31 H19.4 A2.4 2.4 0 0 1 17 28.6 V19.4 A2.4 2.4 0 0 1 19.4 17 Z" fill="#8B6CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="a">
    <path class="gap" d="M9 4 H26 A5 5 0 0 1 31 9 V26 A5 5 0 0 1 26 31 H9 A5 5 0 0 1 4 26 V9 A5 5 0 0 1 9 4 Z"/>
    <path d="M9 4 H26 A5 5 0 0 1 31 9 V26 A5 5 0 0 1 26 31 H9 A5 5 0 0 1 4 26 V9 A5 5 0 0 1 9 4 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M22 17 H39 A5 5 0 0 1 44 22 V39 A5 5 0 0 1 39 44 H22 A5 5 0 0 1 17 39 V22 A5 5 0 0 1 22 17 Z"/>
    <path d="M22 17 H39 A5 5 0 0 1 44 22 V39 A5 5 0 0 1 39 44 H22 A5 5 0 0 1 17 39 V22 A5 5 0 0 1 22 17 Z"/>
    </g>
    <g data-part="both">
    <path class="gap" d="M19.4 17 H28.6 A2.4 2.4 0 0 1 31 19.4 V28.6 A2.4 2.4 0 0 1 28.6 31 H19.4 A2.4 2.4 0 0 1 17 28.6 V19.4 A2.4 2.4 0 0 1 19.4 17 Z"/>
    <path d="M19.4 17 H28.6 A2.4 2.4 0 0 1 31 19.4 V28.6 A2.4 2.4 0 0 1 28.6 31 H19.4 A2.4 2.4 0 0 1 17 28.6 V19.4 A2.4 2.4 0 0 1 19.4 17 Z"/>
    </g>`,
  line: `
    <g data-part="a">
    <path class="s ac" d="M9 4 H26 A5 5 0 0 1 31 9 V26 A5 5 0 0 1 26 31 H9 A5 5 0 0 1 4 26 V9 A5 5 0 0 1 9 4 Z"/>
    </g>
    <g data-part="b">
    <path class="s ac" d="M22 17 H39 A5 5 0 0 1 44 22 V39 A5 5 0 0 1 39 44 H22 A5 5 0 0 1 17 39 V22 A5 5 0 0 1 22 17 Z"/>
    </g>
    <g data-part="both">
    <path class="s" d="M19.4 17 H28.6 A2.4 2.4 0 0 1 31 19.4 V28.6 A2.4 2.4 0 0 1 28.6 31 H19.4 A2.4 2.4 0 0 1 17 28.6 V19.4 A2.4 2.4 0 0 1 19.4 17 Z"/>
    </g>`,
  pen: { 0: [8, 7], 1: [26.6, 7] },
  parts: { a: null, b: null, both: null },
  motion: [
    { verb: "pop", part: "both", scale: 1.3, sfx: "near" },
  ],
};
