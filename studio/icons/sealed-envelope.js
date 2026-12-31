// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sealed-envelope", label: "Sealed envelope", group: "Desk & paper", story: "Wax still warm", color: "#FFBE2E", accent: "#FF5263",
  body: "paper", size: 0.1,
  glass: { front: ["letter"], back: [], top: ["wax"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="letter">
    <path class="sh" d="M8 9 H40 A4.4 4.4 0 0 1 44.4 13.4 V35.6 A4.4 4.4 0 0 1 40 40 H8 A4.4 4.4 0 0 1 3.6 35.6 V13.4 A4.4 4.4 0 0 1 8 9 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M8 9 H40 A4.4 4.4 0 0 1 44.4 13.4 V35.6 A4.4 4.4 0 0 1 40 40 H8 A4.4 4.4 0 0 1 3.6 35.6 V13.4 A4.4 4.4 0 0 1 8 9 Z" fill="#FFBE2E"/>
    <path d="M6 13 L24 26 L42 13" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="wax">
    <path class="sh" d="M24 19.8 A3.08 3.08 0 0 1 29.09 21.91 A3.08 3.08 0 0 1 31.2 27 A3.08 3.08 0 0 1 29.09 32.09 A3.08 3.08 0 0 1 24 34.2 A3.08 3.08 0 0 1 18.91 32.09 A3.08 3.08 0 0 1 16.8 27 A3.08 3.08 0 0 1 18.91 21.91 A3.08 3.08 0 0 1 24 19.8 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M24 19.8 A3.08 3.08 0 0 1 29.09 21.91 A3.08 3.08 0 0 1 31.2 27 A3.08 3.08 0 0 1 29.09 32.09 A3.08 3.08 0 0 1 24 34.2 A3.08 3.08 0 0 1 18.91 32.09 A3.08 3.08 0 0 1 16.8 27 A3.08 3.08 0 0 1 18.91 21.91 A3.08 3.08 0 0 1 24 19.8 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="letter">
    <path class="gap" d="M8 9 H40 A4.4 4.4 0 0 1 44.4 13.4 V35.6 A4.4 4.4 0 0 1 40 40 H8 A4.4 4.4 0 0 1 3.6 35.6 V13.4 A4.4 4.4 0 0 1 8 9 Z"/>
    <path d="M8 9 H40 A4.4 4.4 0 0 1 44.4 13.4 V35.6 A4.4 4.4 0 0 1 40 40 H8 A4.4 4.4 0 0 1 3.6 35.6 V13.4 A4.4 4.4 0 0 1 8 9 Z"/>
    <path class="ko" d="M5.93 13.1 Q5.05 14.31 6.27 15.19 L23.35 27.53 Q24 28 24.65 27.53 L41.73 15.19 Q42.95 14.31 42.07 13.1 L41.93 12.9 Q41.05 11.69 39.84 12.56 L24.65 23.53 Q24 24 23.35 23.53 L8.16 12.56 Q6.95 11.69 6.07 12.9 Z"/>
    </g>
    <g data-part="wax">
    <path class="gap" d="M24 19.8 A3.08 3.08 0 0 1 29.09 21.91 A3.08 3.08 0 0 1 31.2 27 A3.08 3.08 0 0 1 29.09 32.09 A3.08 3.08 0 0 1 24 34.2 A3.08 3.08 0 0 1 18.91 32.09 A3.08 3.08 0 0 1 16.8 27 A3.08 3.08 0 0 1 18.91 21.91 A3.08 3.08 0 0 1 24 19.8 Z"/>
    <path d="M24 19.8 A3.08 3.08 0 0 1 29.09 21.91 A3.08 3.08 0 0 1 31.2 27 A3.08 3.08 0 0 1 29.09 32.09 A3.08 3.08 0 0 1 24 34.2 A3.08 3.08 0 0 1 18.91 32.09 A3.08 3.08 0 0 1 16.8 27 A3.08 3.08 0 0 1 18.91 21.91 A3.08 3.08 0 0 1 24 19.8 Z"/>
    </g>`,
  line: `
    <g data-part="letter">
    <path class="s" d="M8 9 H40 A4.4 4.4 0 0 1 44.4 13.4 V35.6 A4.4 4.4 0 0 1 40 40 H8 A4.4 4.4 0 0 1 3.6 35.6 V13.4 A4.4 4.4 0 0 1 8 9 Z"/>
    <path d="M6 13 L24 26 L42 13"/>
    </g>
    <g data-part="wax">
    <path class="s ac" d="M24 19.8 A3.08 3.08 0 0 1 29.09 21.91 A3.08 3.08 0 0 1 31.2 27 A3.08 3.08 0 0 1 29.09 32.09 A3.08 3.08 0 0 1 24 34.2 A3.08 3.08 0 0 1 18.91 32.09 A3.08 3.08 0 0 1 16.8 27 A3.08 3.08 0 0 1 18.91 21.91 A3.08 3.08 0 0 1 24 19.8 Z"/>
    </g>`,
  pen: { 0: [45.8, 7.4] },
  parts: { letter: null, wax: null },
  motion: [
    { verb: "press", part: "wax", depth: 2.6, sfx: "stamp" },
    { verb: "press", part: "letter", depth: 1, sfx: "none" },
  ],
};
