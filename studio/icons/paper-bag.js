// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "paper-bag", label: "Paper bag", group: "Play & wonders", story: "Groceries inside", color: "#D9A35B", accent: "#2FC274",
  body: "paper", size: 0.4,
  glass: { front: ["bag"], back: ["greens"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="greens">
    <path class="sh" d="M13 16 C9 10 12 4 17 3 C20 7 20 12 18 16 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M13 16 C9 10 12 4 17 3 C20 7 20 12 18 16 Z" fill="#2FC274"/>
    <path class="sh" d="M22 16 C21 8 26 4 31 4 C33 9 31 13 28 16 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M22 16 C21 8 26 4 31 4 C33 9 31 13 28 16 Z" fill="#2FC274"/>
    </g>
    <g data-part="bag">
    <path class="sh" d="M8 14 L12 17.4 L16 14 L20 17.4 L24 14 L28 17.4 L32 14 L36 17.4 L40 14 V40 A4.4 4.4 0 0 1 35.6 44.4 H12.4 A4.4 4.4 0 0 1 8 40 Z" fill="#a57e50" transform="translate(0 1.6)"/>
    <path d="M8 14 L12 17.4 L16 14 L20 17.4 L24 14 L28 17.4 L32 14 L36 17.4 L40 14 V40 A4.4 4.4 0 0 1 35.6 44.4 H12.4 A4.4 4.4 0 0 1 8 40 Z" fill="#D9A35B"/>
    <path d="M15 34 L27 34" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="greens">
    <path class="gap" d="M13 16 C9 10 12 4 17 3 C20 7 20 12 18 16 Z"/>
    <path d="M13 16 C9 10 12 4 17 3 C20 7 20 12 18 16 Z"/>
    <path class="gap" d="M22 16 C21 8 26 4 31 4 C33 9 31 13 28 16 Z"/>
    <path d="M22 16 C21 8 26 4 31 4 C33 9 31 13 28 16 Z"/>
    </g>
    <g data-part="bag">
    <path class="gap" d="M8 14 L12 17.4 L16 14 L20 17.4 L24 14 L28 17.4 L32 14 L36 17.4 L40 14 V40 A4.4 4.4 0 0 1 35.6 44.4 H12.4 A4.4 4.4 0 0 1 8 40 Z"/>
    <path d="M8 14 L12 17.4 L16 14 L20 17.4 L24 14 L28 17.4 L32 14 L36 17.4 L40 14 V40 A4.4 4.4 0 0 1 35.6 44.4 H12.4 A4.4 4.4 0 0 1 8 40 Z"/>
    <path class="ko" d="M15 34.14 Q15 35.84 16.7 35.84 L25.3 35.84 Q27 35.84 27 34.14 L27 33.86 Q27 32.16 25.3 32.16 L16.7 32.16 Q15 32.16 15 33.86 Z"/>
    </g>`,
  line: `
    <g data-part="greens">
    <path class="s ac" d="M13 16 C9 10 12 4 17 3 C20 7 20 12 18 16 Z"/>
    <path class="s ac" d="M22 16 C21 8 26 4 31 4 C33 9 31 13 28 16 Z"/>
    </g>
    <g data-part="bag">
    <path class="s" d="M8 14 L12 17.4 L16 14 L20 17.4 L24 14 L28 17.4 L32 14 L36 17.4 L40 14 V40 A4.4 4.4 0 0 1 35.6 44.4 H12.4 A4.4 4.4 0 0 1 8 40 Z"/>
    <path d="M15 34 L27 34"/>
    </g>`,
  pen: { 0: "M16.05 14.97 L15.31 9.82 L18.03 5.09", 1: "M24.7 15.8 L26.5 11.86 Q27.47 9.73 29.48 8.54 L31.48 7.34", 2: [44, 7.4] },
  parts: { greens: null, bag: null },
  motion: [
    { verb: "press", part: "bag", depth: 2, sfx: "rustle" },
  ],
};
