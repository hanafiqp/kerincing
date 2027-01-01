// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "expense-report", label: "Expense report", group: "Business papers", story: "Lunch was for work, really", color: "#FF8A3D", accent: "#4A90FF",
  body: "paper", size: 0.5,
  glass: { front: ["up"], back: ["page"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#FF8A3D"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6 M11 27.6 L17 27.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="up">
    <path class="sh" d="M24.6 34 A10.4 10.4 0 1 0 45.4 34 A10.4 10.4 0 1 0 24.6 34 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M24.6 34 A10.4 10.4 0 1 0 45.4 34 A10.4 10.4 0 1 0 24.6 34 Z" fill="#4A90FF"/>
    <path d="M35 39.4 L35 29 M30.6 33 L35 28.6 L39.4 33" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path class="gap" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path class="ko" d="M11 11.74 Q11 13.44 12.7 13.44 L25.3 13.44 Q27 13.44 27 11.74 L27 11.46 Q27 9.76 25.3 9.76 L12.7 9.76 Q11 9.76 11 11.46 Z"/>
    <path class="ko" d="M11 19.74 Q11 21.44 12.7 21.44 L20.3 21.44 Q22 21.44 22 19.74 L22 19.46 Q22 17.76 20.3 17.76 L12.7 17.76 Q11 17.76 11 19.46 Z"/>
    <path class="ko" d="M11 27.74 Q11 29.44 12.7 29.44 L15.3 29.44 Q17 29.44 17 27.74 L17 27.46 Q17 25.76 15.3 25.76 L12.7 25.76 Q11 25.76 11 27.46 Z"/>
    </g>
    <g data-part="up">
    <path class="gap" d="M24.6 34 A10.4 10.4 0 1 0 45.4 34 A10.4 10.4 0 1 0 24.6 34 Z"/>
    <path d="M24.6 34 A10.4 10.4 0 1 0 45.4 34 A10.4 10.4 0 1 0 24.6 34 Z"/>
    <path class="ko" d="M35.14 39.4 Q36.84 39.4 36.84 37.7 L36.84 30.7 Q36.84 29 35.14 29 L34.86 29 Q33.16 29 33.16 30.7 L33.16 37.7 Q33.16 39.4 34.86 39.4 Z"/>
    <path class="ko" d="M30.7 33.1 Q31.9 34.3 33.1 33.1 L34.43 31.76 Q35 31.2 35.57 31.76 L36.9 33.1 Q38.1 34.3 39.3 33.1 L39.5 32.9 Q40.7 31.7 39.5 30.5 L35.57 26.57 Q35 26 34.43 26.57 L30.5 30.5 Q29.3 31.7 30.5 32.9 Z"/>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6 M11 27.6 L17 27.6"/>
    </g>
    <g data-part="up">
    <path class="s ac" d="M24.6 34 A10.4 10.4 0 1 0 45.4 34 A10.4 10.4 0 1 0 24.6 34 Z"/>
    <path d="M35 39.4 L35 29 M30.6 33 L35 28.6 L39.4 33"/>
    </g>`,
  pen: { 0: [29.6, 7.4] },
  parts: { page: null, up: null },
  motion: [
    { verb: "press", part: "page", depth: 1.2, sfx: "none" },
    { verb: "pop", part: "up", scale: 1.14, sfx: "rise", delay: 130 },
  ],
};
