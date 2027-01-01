// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "monstera", label: "Monstera", group: "Plants", story: "Holes are the fashion", color: "#2FC274", accent: "#A9683A",
  body: "plant", size: 0.4,
  glass: { front: ["leaf"], back: ["stem"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="leaf">
    <path class="sh" d="M24 4 C35 6 43 14 42 23 L33 21 L41 28 C40 33 37 36 33 38 L28 30 L29 40 C27 41.4 25 41.4 24 41 C23 41.4 21 41.4 19 40 L20 30 L15 38 C11 36 8 33 7 28 L15 21 L6 23 C5 14 13 6 24 4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 4 C35 6 43 14 42 23 L33 21 L41 28 C40 33 37 36 33 38 L28 30 L29 40 C27 41.4 25 41.4 24 41 C23 41.4 21 41.4 19 40 L20 30 L15 38 C11 36 8 33 7 28 L15 21 L6 23 C5 14 13 6 24 4 Z" fill="#2FC274"/>
    <path d="M24 11 L24 34" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="stem">
    <path class="sh" d="M22 40 A2 2 0 0 1 26 40 L26 45 A2 2 0 0 1 22 45 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M22 40 A2 2 0 0 1 26 40 L26 45 A2 2 0 0 1 22 45 Z" fill="#A9683A"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="leaf">
    <path class="gap" d="M24 4 C35 6 43 14 42 23 L33 21 L41 28 C40 33 37 36 33 38 L28 30 L29 40 C27 41.4 25 41.4 24 41 C23 41.4 21 41.4 19 40 L20 30 L15 38 C11 36 8 33 7 28 L15 21 L6 23 C5 14 13 6 24 4 Z"/>
    <path d="M24 4 C35 6 43 14 42 23 L33 21 L41 28 C40 33 37 36 33 38 L28 30 L29 40 C27 41.4 25 41.4 24 41 C23 41.4 21 41.4 19 40 L20 30 L15 38 C11 36 8 33 7 28 L15 21 L6 23 C5 14 13 6 24 4 Z"/>
    <path class="ko" d="M23.87 11 Q22.27 11 22.27 12.6 L22.27 32.4 Q22.27 34 23.87 34 L24.13 34 Q25.73 34 25.73 32.4 L25.73 12.6 Q25.73 11 24.13 11 Z"/>
    </g>
    <g data-part="stem">
    <path class="gap" d="M22 40 A2 2 0 0 1 26 40 L26 45 A2 2 0 0 1 22 45 Z"/>
    <path d="M22 40 A2 2 0 0 1 26 40 L26 45 A2 2 0 0 1 22 45 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="leaf">
    <path class="s" d="M24 4 C35 6 43 14 42 23 L33 21 L41 28 C40 33 37 36 33 38 L28 30 L29 40 C27 41.4 25 41.4 24 41 C23 41.4 21 41.4 19 40 L20 30 L15 38 C11 36 8 33 7 28 L15 21 L6 23 C5 14 13 6 24 4 Z"/>
    <path d="M24 11 L24 34"/>
    </g>
    <g data-part="stem">
    <path class="s ac" d="M22 40 A2 2 0 0 1 26 40 L26 45 A2 2 0 0 1 22 45 Z"/>
    </g>
    </g>`,
  pen: { 0: [13.4, 7.4], 2: "M24 39.5 L24 45.5" },
  parts: { all: null, leaf: "all", stem: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 45], amp: 8, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
