// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "server-download", label: "Server download", group: "Cloud actions", story: "Lights blink, arrow drops in", color: "#7A6BFF", accent: "#2FC274",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#2FC274"/>
    <path d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 38.2 A1.45 1.45 0 0 1 34.15 38.2 Z" fill="#fff"/>
    <path d="M31.39 36.34 A1.45 1.45 0 0 1 33.41 34.26 L36.61 37.36 A1.45 1.45 0 0 1 34.59 39.44 Z" fill="#fff"/>
    <path d="M37.79 34.26 A1.45 1.45 0 0 1 39.81 36.34 L36.61 39.44 A1.45 1.45 0 0 1 34.59 37.36 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 38.2 A1.45 1.45 0 0 1 34.15 38.2 Z"/>
    <path class="ko" d="M31.39 36.34 A1.45 1.45 0 0 1 33.41 34.26 L36.61 37.36 A1.45 1.45 0 0 1 34.59 39.44 Z"/>
    <path class="ko" d="M37.79 34.26 A1.45 1.45 0 0 1 39.81 36.34 L36.61 39.44 A1.45 1.45 0 0 1 34.59 37.36 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 30.4 L35.6 38.2 M32.4 35.3 L35.6 38.4 M38.8 35.3 L35.6 38.4"/>
    </g>`,
  pen: { 0: [21.2, 7.1], 3: [10.4, 7.1] },
  parts: { unit1: null, led1: "unit1", unit2: null, led2: "unit2", mark: null },
  motion: [
    { verb: "pop", part: "led1", scale: 1.45, delay: 0, sfx: "none" },
    { verb: "pop", part: "led2", scale: 1.45, delay: 130, sfx: "none" },
    { verb: "slide", part: "mark", by: [0, 3.5], hold: 80, sfx: "drop", delay: 150 },
  ],
};
