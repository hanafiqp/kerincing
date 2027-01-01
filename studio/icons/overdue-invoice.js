// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "overdue-invoice", label: "Overdue invoice", group: "Business papers", story: "Was due last Tuesday", color: "#FF5C93", accent: "#FF5263",
  body: "paper", size: 0.5,
  glass: { front: ["clock"], back: ["page"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z" fill="#FF5C93"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6 M11 27.6 L17 27.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="clock">
    <path class="sh" d="M24.6 34 A10.4 10.4 0 1 0 45.4 34 A10.4 10.4 0 1 0 24.6 34 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M24.6 34 A10.4 10.4 0 1 0 45.4 34 A10.4 10.4 0 1 0 24.6 34 Z" fill="#FF5263"/>
    <path d="M35 28 L35 34 L39 36.6" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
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
    <g data-part="clock">
    <path class="gap" d="M24.6 34 A10.4 10.4 0 1 0 45.4 34 A10.4 10.4 0 1 0 24.6 34 Z"/>
    <path d="M24.6 34 A10.4 10.4 0 1 0 45.4 34 A10.4 10.4 0 1 0 24.6 34 Z"/>
    <path class="ko" d="M34.86 28 Q33.16 28 33.16 29.7 L33.16 34.2 Q33.16 35 33.83 35.43 L36.57 37.21 Q38 38.14 38.93 36.71 L39.07 36.49 Q40 35.06 38.58 34.13 L37.51 33.44 Q36.84 33 36.84 32.2 L36.84 29.7 Q36.84 28 35.14 28 Z"/>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M8.6 3 H29.4 A4.6 4.6 0 0 1 34 7.6 V40.4 A4.6 4.6 0 0 1 29.4 45 H8.6 A4.6 4.6 0 0 1 4 40.4 V7.6 A4.6 4.6 0 0 1 8.6 3 Z"/>
    <path d="M11 11.6 L27 11.6 M11 19.6 L22 19.6 M11 27.6 L17 27.6"/>
    </g>
    <g data-part="clock">
    <path class="s ac" d="M24.6 34 A10.4 10.4 0 1 0 45.4 34 A10.4 10.4 0 1 0 24.6 34 Z"/>
    <path d="M35 28 L35 34 L39 36.6"/>
    </g>`,
  pen: { 0: [29.6, 7.4] },
  parts: { page: null, clock: null },
  motion: [
    { verb: "press", part: "page", depth: 1.2, sfx: "none" },
    { verb: "pop", part: "clock", scale: 1.14, sfx: "alert", delay: 130 },
  ],
};
