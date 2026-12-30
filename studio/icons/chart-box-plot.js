// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chart-box-plot", label: "Chart box plot", group: "Charts", story: "Whiskers stretch out", color: "#8B5CF6", accent: "#4B5BD6",
  body: "ui", size: 0.6,
  glass: { front: ["box"], back: ["line"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="line">
    <path class="sh" d="M22 4.6 A2 2 0 0 1 26 4.6 L26 43.4 A2 2 0 0 1 22 43.4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M22 4.6 A2 2 0 0 1 26 4.6 L26 43.4 A2 2 0 0 1 22 43.4 Z" fill="#4B5BD6"/>
    <path class="sh" d="M16 7.2 A2.2 2.2 0 0 1 16 2.8 L32 2.8 A2.2 2.2 0 0 1 32 7.2 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M16 7.2 A2.2 2.2 0 0 1 16 2.8 L32 2.8 A2.2 2.2 0 0 1 32 7.2 Z" fill="#4B5BD6"/>
    <path class="sh" d="M16 45.2 A2.2 2.2 0 0 1 16 40.8 L32 40.8 A2.2 2.2 0 0 1 32 45.2 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M16 45.2 A2.2 2.2 0 0 1 16 40.8 L32 40.8 A2.2 2.2 0 0 1 32 45.2 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="box">
    <path class="sh" d="M15 13 H33 A4 4 0 0 1 37 17 V30 A4 4 0 0 1 33 34 H15 A4 4 0 0 1 11 30 V17 A4 4 0 0 1 15 13 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M15 13 H33 A4 4 0 0 1 37 17 V30 A4 4 0 0 1 33 34 H15 A4 4 0 0 1 11 30 V17 A4 4 0 0 1 15 13 Z" fill="#8B5CF6"/>
    <path d="M14 25 L34 25" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="line">
    <path class="gap" d="M22 4.6 A2 2 0 0 1 26 4.6 L26 43.4 A2 2 0 0 1 22 43.4 Z"/>
    <path d="M22 4.6 A2 2 0 0 1 26 4.6 L26 43.4 A2 2 0 0 1 22 43.4 Z"/>
    <path class="gap" d="M16 7.2 A2.2 2.2 0 0 1 16 2.8 L32 2.8 A2.2 2.2 0 0 1 32 7.2 Z"/>
    <path d="M16 7.2 A2.2 2.2 0 0 1 16 2.8 L32 2.8 A2.2 2.2 0 0 1 32 7.2 Z"/>
    <path class="gap" d="M16 45.2 A2.2 2.2 0 0 1 16 40.8 L32 40.8 A2.2 2.2 0 0 1 32 45.2 Z"/>
    <path d="M16 45.2 A2.2 2.2 0 0 1 16 40.8 L32 40.8 A2.2 2.2 0 0 1 32 45.2 Z"/>
    </g>
    <g data-part="box">
    <path class="gap" d="M15 13 H33 A4 4 0 0 1 37 17 V30 A4 4 0 0 1 33 34 H15 A4 4 0 0 1 11 30 V17 A4 4 0 0 1 15 13 Z"/>
    <path d="M15 13 H33 A4 4 0 0 1 37 17 V30 A4 4 0 0 1 33 34 H15 A4 4 0 0 1 11 30 V17 A4 4 0 0 1 15 13 Z"/>
    <path class="ko" d="M14 25.13 Q14 26.73 15.6 26.73 L32.4 26.73 Q34 26.73 34 25.13 L34 24.87 Q34 23.27 32.4 23.27 L15.6 23.27 Q14 23.27 14 24.87 Z"/>
    </g>`,
  line: `
    <g data-part="line">
    <path class="s ac" d="M22 4.6 A2 2 0 0 1 26 4.6 L26 43.4 A2 2 0 0 1 22 43.4 Z"/>
    <path class="s ac" d="M16 7.2 A2.2 2.2 0 0 1 16 2.8 L32 2.8 A2.2 2.2 0 0 1 32 7.2 Z"/>
    <path class="s ac" d="M16 45.2 A2.2 2.2 0 0 1 16 40.8 L32 40.8 A2.2 2.2 0 0 1 32 45.2 Z"/>
    </g>
    <g data-part="box">
    <path class="s" d="M15 13 H33 A4 4 0 0 1 37 17 V30 A4 4 0 0 1 33 34 H15 A4 4 0 0 1 11 30 V17 A4 4 0 0 1 15 13 Z"/>
    <path d="M14 25 L34 25"/>
    </g>`,
  pen: { 0: "M24 4.1 L24 43.9", 1: "M15.3 5 L32.7 5", 2: "M15.3 43 L32.7 43", 3: [20, 6.4] },
  parts: { line: null, box: null },
  motion: [
    { verb: "pop", part: "box", scale: 1.08, sfx: "write" },
  ],
};
