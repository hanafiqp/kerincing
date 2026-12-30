// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "periodic-element", label: "Periodic element", group: "Science", story: "Element card flips up", color: "#8B5CF6",
  body: "ui", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="card">
    <path class="sh" d="M11 5 H37 A6 6 0 0 1 43 11 V37 A6 6 0 0 1 37 43 H11 A6 6 0 0 1 5 37 V11 A6 6 0 0 1 11 5 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M11 5 H37 A6 6 0 0 1 43 11 V37 A6 6 0 0 1 37 43 H11 A6 6 0 0 1 5 37 V11 A6 6 0 0 1 11 5 Z" fill="#8B5CF6"/>
    <path d="M14 14 L18 14 M14 35.6 L34 35.6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="sign">
    <path d="M16.4 21 L16.4 30 M24.4 21 L24.4 30 M16.4 25.4 L24.4 25.4 M29.4 25 L33 25 L29.4 30 L33 30" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="card">
    <path class="gap" d="M11 5 H37 A6 6 0 0 1 43 11 V37 A6 6 0 0 1 37 43 H11 A6 6 0 0 1 5 37 V11 A6 6 0 0 1 11 5 Z"/>
    <path d="M11 5 H37 A6 6 0 0 1 43 11 V37 A6 6 0 0 1 37 43 H11 A6 6 0 0 1 5 37 V11 A6 6 0 0 1 11 5 Z"/>
    <path class="ko" d="M14 14.1 Q14 15.4 15.3 15.4 L16.7 15.4 Q18 15.4 18 14.1 L18 13.9 Q18 12.6 16.7 12.6 L15.3 12.6 Q14 12.6 14 13.9 Z"/>
    <path class="ko" d="M14 35.7 Q14 37 15.3 37 L32.7 37 Q34 37 34 35.7 L34 35.5 Q34 34.2 32.7 34.2 L15.3 34.2 Q14 34.2 14 35.5 Z"/>
    </g>
    <g data-part="sign">
    <path class="ko" d="M16.28 21 Q14.78 21 14.78 22.5 L14.78 28.5 Q14.78 30 16.28 30 L16.52 30 Q18.02 30 18.02 28.5 L18.02 22.5 Q18.02 21 16.52 21 Z"/>
    <path class="ko" d="M24.28 21 Q22.78 21 22.78 22.5 L22.78 28.5 Q22.78 30 24.28 30 L24.52 30 Q26.02 30 26.02 28.5 L26.02 22.5 Q26.02 21 24.52 21 Z"/>
    <path class="ko" d="M16.4 25.52 Q16.4 27.02 17.9 27.02 L22.9 27.02 Q24.4 27.02 24.4 25.52 L24.4 25.28 Q24.4 23.78 22.9 23.78 L17.9 23.78 Q16.4 23.78 16.4 25.28 Z"/>
    <path class="ko" d="M29.4 26.4 Q29.4 26.62 29.62 26.62 L29.62 26.62 Q29.84 26.62 29.71 26.8 L26.7 30.97 Q26.24 31.62 27.04 31.62 L31.5 31.62 Q33 31.62 33 30.12 L33 28.6 Q33 28.38 32.78 28.38 L32.78 28.38 Q32.56 28.38 32.69 28.2 L35.7 24.03 Q36.16 23.38 35.36 23.38 L30.9 23.38 Q29.4 23.38 29.4 24.88 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="card">
    <path class="s" d="M11 5 H37 A6 6 0 0 1 43 11 V37 A6 6 0 0 1 37 43 H11 A6 6 0 0 1 5 37 V11 A6 6 0 0 1 11 5 Z"/>
    <path d="M14 14 L18 14 M14 35.6 L34 35.6"/>
    </g>
    <g data-part="sign">
    <path d="M16.4 21 L16.4 30 M24.4 21 L24.4 30 M16.4 25.4 L24.4 25.4 M29.4 25 L33 25 L29.4 30 L33 30"/>
    </g>
    </g>`,
  pen: { 0: [36.8, 7.4] },
  parts: { all: null, card: "all", sign: "all" },
  motion: [
    { verb: "pop", part: "all", scale: 1.08, sfx: "latch" },
  ],
};
