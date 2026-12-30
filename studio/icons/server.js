// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "server", label: "Server", group: "Cloud & servers", story: "Lights blink one by one", color: "#7A6BFF",
  body: "metal", size: 1.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="unit1">
    <path class="sh" d="M8 5.8 H40 A4 4 0 0 1 44 9.8 V18.2 A4 4 0 0 1 40 22.2 H8 A4 4 0 0 1 4 18.2 V9.8 A4 4 0 0 1 8 5.8 Z" fill="#5e54c9" transform="translate(0 1.4)"/>
    <path d="M8 5.8 H40 A4 4 0 0 1 44 9.8 V18.2 A4 4 0 0 1 40 22.2 H8 A4 4 0 0 1 4 18.2 V9.8 A4 4 0 0 1 8 5.8 Z" fill="#7A6BFF"/>
    <path d="M20 15.2 A1.2 1.2 0 0 1 20 12.8 L30 12.8 A1.2 1.2 0 0 1 30 15.2 Z" fill="#e2deff" opacity=".7"/>
    <circle data-part="led1" cx="11.6" cy="14" r="2.6" fill="#B8FFD9"/>
    </g>
    <g data-part="unit2">
    <path class="sh" d="M8 25.8 H40 A4 4 0 0 1 44 29.8 V38.2 A4 4 0 0 1 40 42.2 H8 A4 4 0 0 1 4 38.2 V29.8 A4 4 0 0 1 8 25.8 Z" fill="#5e54c9" transform="translate(0 1.4)"/>
    <path d="M8 25.8 H40 A4 4 0 0 1 44 29.8 V38.2 A4 4 0 0 1 40 42.2 H8 A4 4 0 0 1 4 38.2 V29.8 A4 4 0 0 1 8 25.8 Z" fill="#7A6BFF"/>
    <path d="M20 35.2 A1.2 1.2 0 0 1 20 32.8 L30 32.8 A1.2 1.2 0 0 1 30 35.2 Z" fill="#e2deff" opacity=".7"/>
    <circle data-part="led2" cx="11.6" cy="34" r="2.6" fill="#B8FFD9"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="unit1">
    <path d="M8 5.8 H40 A4 4 0 0 1 44 9.8 V18.2 A4 4 0 0 1 40 22.2 H8 A4 4 0 0 1 4 18.2 V9.8 A4 4 0 0 1 8 5.8 Z"/>
    <path class="ko" d="M20 15.4 A1.4 1.4 0 0 1 20 12.6 L30 12.6 A1.4 1.4 0 0 1 30 15.4 Z"/>
    <circle data-part="led1" class="ko" cx="11.6" cy="14" r="2.7"/>
    </g>
    <g data-part="unit2">
    <path d="M8 25.8 H40 A4 4 0 0 1 44 29.8 V38.2 A4 4 0 0 1 40 42.2 H8 A4 4 0 0 1 4 38.2 V29.8 A4 4 0 0 1 8 25.8 Z"/>
    <path class="ko" d="M20 35.4 A1.4 1.4 0 0 1 20 32.6 L30 32.6 A1.4 1.4 0 0 1 30 35.4 Z"/>
    <circle data-part="led2" class="ko" cx="11.6" cy="34" r="2.7"/>
    </g>`,
  line: `
    <g data-part="unit1">
    <path class="s" d="M8 5.8 H40 A4 4 0 0 1 44 9.8 V18.2 A4 4 0 0 1 40 22.2 H8 A4 4 0 0 1 4 18.2 V9.8 A4 4 0 0 1 8 5.8 Z"/>
    <path d="M20 14 H30"/>
    <circle data-part="led1" class="s lt" cx="11.6" cy="14" r="2.5"/>
    </g>
    <g data-part="unit2">
    <path class="s" d="M8 25.8 H40 A4 4 0 0 1 44 29.8 V38.2 A4 4 0 0 1 40 42.2 H8 A4 4 0 0 1 4 38.2 V29.8 A4 4 0 0 1 8 25.8 Z"/>
    <path d="M20 34 H30"/>
    <circle data-part="led2" class="s lt" cx="11.6" cy="34" r="2.5"/>
    </g>`,
  pen: { 0: [23, 7.3], 3: [37.4, 7.3] },
  parts: { unit1: null, led1: "unit1", unit2: null, led2: "unit2" },
  motion: [
    { verb: "pop", part: "led1", scale: 1.45, delay: 0, sfx: "beep" },
    { verb: "pop", part: "led2", scale: 1.45, delay: 130, sfx: "none" },
  ],
};
