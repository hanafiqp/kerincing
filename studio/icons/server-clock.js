// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "server-clock", label: "Server clock", group: "Cloud actions", story: "Lights blink, hands tick", color: "#7A6BFF", accent: "#FFC83D",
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
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#FFC83D"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
    </g>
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
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [21.2, 7.1], 3: [9.8, 7.1] },
  parts: { unit1: null, led1: "unit1", unit2: null, led2: "unit2", mark: null, hands: "mark" },
  motion: [
    { verb: "pop", part: "led1", scale: 1.45, delay: 0, sfx: "none" },
    { verb: "pop", part: "led2", scale: 1.45, delay: 130, sfx: "none" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
