// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tongue", label: "Tongue", group: "Body", story: "Sticks out", color: "#FF5C93", accent: "#7A2C4A",
  body: "creature", size: 0.3,
  glass: { front: ["tongue"], back: ["mouth"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="mouth">
    <path class="sh" d="M5 9 H43 A2 2 0 0 1 45 11.4 C43.6 20 40 25.4 35 29 H13 C8 25.4 4.4 20 3 11.4 A2 2 0 0 1 5 9 Z" fill="#5e2643" transform="translate(0 1.6)"/>
    <path d="M5 9 H43 A2 2 0 0 1 45 11.4 C43.6 20 40 25.4 35 29 H13 C8 25.4 4.4 20 3 11.4 A2 2 0 0 1 5 9 Z" fill="#7A2C4A"/>
    <path d="M10 9 H38 V12.6 A2 2 0 0 1 36 14.6 H12 A2 2 0 0 1 10 12.6 Z" fill="#e2d1d7"/>
    </g>
    <g data-part="tongue">
    <path class="sh" d="M14 22.4 A10 6 0 0 1 34 22.4 V34.6 A10 10 0 0 1 14 34.6 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M14 22.4 A10 6 0 0 1 34 22.4 V34.6 A10 10 0 0 1 14 34.6 Z" fill="#FF5C93"/>
    <path d="M24 24 L24 34" fill="none" stroke="#c14979" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="mouth">
    <path class="gap" d="M5 9 H43 A2 2 0 0 1 45 11.4 C43.6 20 40 25.4 35 29 H13 C8 25.4 4.4 20 3 11.4 A2 2 0 0 1 5 9 Z"/>
    <path d="M5 9 H43 A2 2 0 0 1 45 11.4 C43.6 20 40 25.4 35 29 H13 C8 25.4 4.4 20 3 11.4 A2 2 0 0 1 5 9 Z"/>
    <path class="ko" d="M10 9 H38 V12.6 A2 2 0 0 1 36 14.6 H12 A2 2 0 0 1 10 12.6 Z"/>
    </g>
    <g data-part="tongue">
    <path class="gap" d="M14 22.4 A10 6 0 0 1 34 22.4 V34.6 A10 10 0 0 1 14 34.6 Z"/>
    <path d="M14 22.4 A10 6 0 0 1 34 22.4 V34.6 A10 10 0 0 1 14 34.6 Z"/>
    <path class="ko" d="M23.9 24 Q22.6 24 22.6 25.3 L22.6 32.7 Q22.6 34 23.9 34 L24.1 34 Q25.4 34 25.4 32.7 L25.4 25.3 Q25.4 24 24.1 24 Z"/>
    </g>`,
  line: `
    <g data-part="mouth">
    <path class="s ac" d="M5 9 H43 A2 2 0 0 1 45 11.4 C43.6 20 40 25.4 35 29 H13 C8 25.4 4.4 20 3 11.4 A2 2 0 0 1 5 9 Z"/>
    <path class="s lt" d="M10 9 H38 V12.6 A2 2 0 0 1 36 14.6 H12 A2 2 0 0 1 10 12.6 Z"/>
    </g>
    <g data-part="tongue">
    <path class="s" d="M14 22.4 A10 6 0 0 1 34 22.4 V34.6 A10 10 0 0 1 14 34.6 Z"/>
    <path d="M24 24 L24 34"/>
    </g>`,
  pen: { 0: [43.4, 7.4], 1: "M11.3 11.8 L36.7 11.8" },
  parts: { mouth: null, tongue: null },
  motion: [
    { verb: "slide", part: "tongue", by: [0, 3], hold: 140, sfx: "slurp" },
  ],
};
