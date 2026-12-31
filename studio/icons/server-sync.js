// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "server-sync", label: "Server sync", group: "Cloud actions", story: "Lights blink, arrows turn", color: "#7A6BFF", accent: "#16C1C8",
  body: "metal", size: 1.8,
  glass: { front: ["mark"], back: ["unit1", "unit2"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="unit1">
    <path class="sh" d="M8 5.8 H38 A4 4 0 0 1 42 9.8 V18.2 A4 4 0 0 1 38 22.2 H8 A4 4 0 0 1 4 18.2 V9.8 A4 4 0 0 1 8 5.8 Z" fill="#5e54c9" transform="translate(0 1.4)"/>
    <path d="M8 5.8 H38 A4 4 0 0 1 42 9.8 V18.2 A4 4 0 0 1 38 22.2 H8 A4 4 0 0 1 4 18.2 V9.8 A4 4 0 0 1 8 5.8 Z" fill="#7A6BFF"/>
    <path d="M20 15.2 A1.2 1.2 0 0 1 20 12.8 L30 12.8 A1.2 1.2 0 0 1 30 15.2 Z" fill="#e2deff" opacity=".7"/>
    <circle data-part="led1" cx="11.6" cy="14" r="2.6" fill="#B8FFD9"/>
    </g>
    <g data-part="unit2">
    <path class="sh" d="M8 25.8 H38 A4 4 0 0 1 42 29.8 V38.2 A4 4 0 0 1 38 42.2 H8 A4 4 0 0 1 4 38.2 V29.8 A4 4 0 0 1 8 25.8 Z" fill="#5e54c9" transform="translate(0 1.4)"/>
    <path d="M8 25.8 H38 A4 4 0 0 1 42 29.8 V38.2 A4 4 0 0 1 38 42.2 H8 A4 4 0 0 1 4 38.2 V29.8 A4 4 0 0 1 8 25.8 Z" fill="#7A6BFF"/>
    <path d="M20 35.2 A1.2 1.2 0 0 1 20 32.8 L30 32.8 A1.2 1.2 0 0 1 30 35.2 Z" fill="#e2deff" opacity=".7"/>
    <circle data-part="led2" cx="11.6" cy="34" r="2.6" fill="#B8FFD9"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z" fill="#1494a0" transform="translate(0 1.1)"/>
    <path d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z" fill="#16C1C8"/>
    <path d="M31.08 31.99 A5.22 5.22 0 0 1 40.57 32.99 L38.43 33.68 A2.97 2.97 0 0 0 33.02 33.11 Z" fill="#fff"/>
    <path d="M40.12 37.21 A5.22 5.22 0 0 1 30.63 36.21 L32.77 35.52 A2.97 2.97 0 0 0 38.18 36.09 Z" fill="#fff"/>
    <path d="M36.75 34.18 L42.15 32.21 L39.4 36.14 Z" fill="#fff"/>
    <path d="M34.45 35.02 L29.05 36.99 L31.8 33.06 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="unit1">
    <path d="M8 5.8 H38 A4 4 0 0 1 42 9.8 V18.2 A4 4 0 0 1 38 22.2 H8 A4 4 0 0 1 4 18.2 V9.8 A4 4 0 0 1 8 5.8 Z"/>
    <path class="ko" d="M20 15.4 A1.4 1.4 0 0 1 20 12.6 L30 12.6 A1.4 1.4 0 0 1 30 15.4 Z"/>
    <circle data-part="led1" class="ko" cx="11.6" cy="14" r="2.7"/>
    </g>
    <g data-part="unit2">
    <path d="M8 25.8 H38 A4 4 0 0 1 42 29.8 V38.2 A4 4 0 0 1 38 42.2 H8 A4 4 0 0 1 4 38.2 V29.8 A4 4 0 0 1 8 25.8 Z"/>
    <path class="ko" d="M20 35.4 A1.4 1.4 0 0 1 20 32.6 L30 32.6 A1.4 1.4 0 0 1 30 35.4 Z"/>
    <circle data-part="led2" class="ko" cx="11.6" cy="34" r="2.7"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z"/>
    <path d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z"/>
    <path class="ko" d="M30.97 31.93 A5.35 5.35 0 0 1 40.69 32.95 L38.31 33.72 A2.85 2.85 0 0 0 33.13 33.18 Z"/>
    <path class="ko" d="M40.23 37.27 A5.35 5.35 0 0 1 30.51 36.25 L32.89 35.48 A2.85 2.85 0 0 0 38.07 36.02 Z"/>
    <path class="ko" d="M36.75 34.18 L42.15 32.21 L39.4 36.14 Z"/>
    <path class="ko" d="M34.45 35.02 L29.05 36.99 L31.8 33.06 Z"/>
    </g>`,
  line: `
    <g data-part="unit1">
    <path class="s" d="M8 5.8 H38 A4 4 0 0 1 42 9.8 V18.2 A4 4 0 0 1 38 22.2 H8 A4 4 0 0 1 4 18.2 V9.8 A4 4 0 0 1 8 5.8 Z"/>
    <path d="M20 14 H30"/>
    <circle data-part="led1" class="s lt" cx="11.6" cy="14" r="2.5"/>
    </g>
    <g data-part="unit2">
    <path class="s" d="M8 25.8 H38 A4 4 0 0 1 42 29.8 V38.2 A4 4 0 0 1 38 42.2 H8 A4 4 0 0 1 4 38.2 V29.8 A4 4 0 0 1 8 25.8 Z"/>
    <path d="M20 34 H30"/>
    <circle data-part="led2" class="s lt" cx="11.6" cy="34" r="2.5"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.9"/>
    <path d="M31.75 33.2 A4.1 4.1 0 0 1 39.69 34.89 M39.45 36 A4.1 4.1 0 0 1 31.51 34.31 M41.63 32.17 L39.69 34.89 L37.35 33.59 M29.57 37.03 L31.51 34.31 L33.85 35.61"/>
    </g>`,
  pen: { 0: [21.2, 7.1], 3: [10.4, 7.1] },
  parts: { unit1: null, led1: "unit1", unit2: null, led2: "unit2", mark: null },
  motion: [
    { verb: "pop", part: "led1", scale: 1.45, delay: 0, sfx: "none" },
    { verb: "pop", part: "led2", scale: 1.45, delay: 130, sfx: "none" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
