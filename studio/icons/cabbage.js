// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cabbage", label: "Cabbage", group: "Fruits & vegetables", story: "Leaves fold in", color: "#6CC45A", accent: "#2F9E5A",
  body: "food", size: 0.6,
  glass: { front: ["in"], back: ["out"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="out">
    <path class="sh" d="M24 5 C32 2 43 8 42 17 C47 24 44 34 38 36 C36 43 29 45 24 43 C19 45 12 43 10 36 C4 34 1 24 6 17 C5 8 16 2 24 5 Z" fill="#277a4f" transform="translate(0 1.6)"/>
    <path d="M24 5 C32 2 43 8 42 17 C47 24 44 34 38 36 C36 43 29 45 24 43 C19 45 12 43 10 36 C4 34 1 24 6 17 C5 8 16 2 24 5 Z" fill="#2F9E5A"/>
    </g>
    <g data-part="in">
    <path class="sh" d="M11 24 A13 13 0 1 0 37 24 A13 13 0 1 0 11 24 Z" fill="#54964f" transform="translate(0 1.6)"/>
    <path d="M11 24 A13 13 0 1 0 37 24 A13 13 0 1 0 11 24 Z" fill="#6CC45A"/>
    <path d="M24 35 L24 15 M24 29 L18 22 M24 24 L29.6 18" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="out">
    <path class="gap" d="M24 5 C32 2 43 8 42 17 C47 24 44 34 38 36 C36 43 29 45 24 43 C19 45 12 43 10 36 C4 34 1 24 6 17 C5 8 16 2 24 5 Z"/>
    <path d="M24 5 C32 2 43 8 42 17 C47 24 44 34 38 36 C36 43 29 45 24 43 C19 45 12 43 10 36 C4 34 1 24 6 17 C5 8 16 2 24 5 Z"/>
    </g>
    <g data-part="in">
    <path class="gap" d="M11 24 A13 13 0 1 0 37 24 A13 13 0 1 0 11 24 Z"/>
    <path d="M11 24 A13 13 0 1 0 37 24 A13 13 0 1 0 11 24 Z"/>
    <path class="ko" d="M24.1 35 Q25.4 35 25.4 33.7 L25.4 16.3 Q25.4 15 24.1 15 L23.9 15 Q22.6 15 22.6 16.3 L22.6 33.7 Q22.6 35 23.9 35 Z"/>
    <path class="ko" d="M24.08 28.93 Q25.07 28.09 24.22 27.1 L19.91 22.07 Q19.07 21.09 18.08 21.93 L17.92 22.07 Q16.93 22.91 17.78 23.9 L22.09 28.93 Q22.93 29.91 23.92 29.07 Z"/>
    <path class="ko" d="M24.08 24.07 Q25.03 24.96 25.91 24.01 L29.74 19.91 Q30.63 18.96 29.68 18.07 L29.52 17.93 Q28.57 17.04 27.69 17.99 L23.86 22.09 Q22.97 23.04 23.92 23.93 Z"/>
    </g>`,
  line: `
    <g data-part="out">
    <path class="s ac" d="M24 5 C32 2 43 8 42 17 C47 24 44 34 38 36 C36 43 29 45 24 43 C19 45 12 43 10 36 C4 34 1 24 6 17 C5 8 16 2 24 5 Z"/>
    </g>
    <g data-part="in">
    <path class="s" d="M11 24 A13 13 0 1 0 37 24 A13 13 0 1 0 11 24 Z"/>
    <path d="M24 35 L24 15 M24 29 L18 22 M24 24 L29.6 18"/>
    </g>`,
  pen: { 0: [15.8, 7.4] },
  parts: { out: null, in: null },
  motion: [
    { verb: "pop", part: "out", scale: 1.08, sfx: "rustle" },
    { verb: "pop", part: "in", scale: 0.92, sfx: "none", delay: 60 },
  ],
};
