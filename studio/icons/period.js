// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "period", label: "Period", group: "Punctuation", story: "Full stop", color: "#5B7CFF", accent: "#B4C0DC",
  body: "ui", size: 0.3,
  glass: { front: ["sign"], back: ["words"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="words">
    <path class="sh" d="M7 6 H41 A3 3 0 0 1 44 9 V10.4 A3 3 0 0 1 41 13.4 H7 A3 3 0 0 1 4 10.4 V9 A3 3 0 0 1 7 6 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M7 6 H41 A3 3 0 0 1 44 9 V10.4 A3 3 0 0 1 41 13.4 H7 A3 3 0 0 1 4 10.4 V9 A3 3 0 0 1 7 6 Z" fill="#B4C0DC"/>
    <path class="sh" d="M7 18 H41 A3 3 0 0 1 44 21 V22.4 A3 3 0 0 1 41 25.4 H7 A3 3 0 0 1 4 22.4 V21 A3 3 0 0 1 7 18 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M7 18 H41 A3 3 0 0 1 44 21 V22.4 A3 3 0 0 1 41 25.4 H7 A3 3 0 0 1 4 22.4 V21 A3 3 0 0 1 7 18 Z" fill="#B4C0DC"/>
    <path class="sh" d="M7 30.4 H23 A3 3 0 0 1 26 33.4 V34.8 A3 3 0 0 1 23 37.8 H7 A3 3 0 0 1 4 34.8 V33.4 A3 3 0 0 1 7 30.4 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M7 30.4 H23 A3 3 0 0 1 26 33.4 V34.8 A3 3 0 0 1 23 37.8 H7 A3 3 0 0 1 4 34.8 V33.4 A3 3 0 0 1 7 30.4 Z" fill="#B4C0DC"/>
    </g>
    <g data-part="sign">
    <path class="sh" d="M30 35 A7 7 0 1 0 44 35 A7 7 0 1 0 30 35 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M30 35 A7 7 0 1 0 44 35 A7 7 0 1 0 30 35 Z" fill="#5B7CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="words">
    <path class="gap" d="M7 6 H41 A3 3 0 0 1 44 9 V10.4 A3 3 0 0 1 41 13.4 H7 A3 3 0 0 1 4 10.4 V9 A3 3 0 0 1 7 6 Z"/>
    <path d="M7 6 H41 A3 3 0 0 1 44 9 V10.4 A3 3 0 0 1 41 13.4 H7 A3 3 0 0 1 4 10.4 V9 A3 3 0 0 1 7 6 Z"/>
    <path class="gap" d="M7 18 H41 A3 3 0 0 1 44 21 V22.4 A3 3 0 0 1 41 25.4 H7 A3 3 0 0 1 4 22.4 V21 A3 3 0 0 1 7 18 Z"/>
    <path d="M7 18 H41 A3 3 0 0 1 44 21 V22.4 A3 3 0 0 1 41 25.4 H7 A3 3 0 0 1 4 22.4 V21 A3 3 0 0 1 7 18 Z"/>
    <path class="gap" d="M7 30.4 H23 A3 3 0 0 1 26 33.4 V34.8 A3 3 0 0 1 23 37.8 H7 A3 3 0 0 1 4 34.8 V33.4 A3 3 0 0 1 7 30.4 Z"/>
    <path d="M7 30.4 H23 A3 3 0 0 1 26 33.4 V34.8 A3 3 0 0 1 23 37.8 H7 A3 3 0 0 1 4 34.8 V33.4 A3 3 0 0 1 7 30.4 Z"/>
    </g>
    <g data-part="sign">
    <path class="gap" d="M30 35 A7 7 0 1 0 44 35 A7 7 0 1 0 30 35 Z"/>
    <path d="M30 35 A7 7 0 1 0 44 35 A7 7 0 1 0 30 35 Z"/>
    </g>`,
  line: `
    <g data-part="words">
    <path class="s ac" d="M7 6 H41 A3 3 0 0 1 44 9 V10.4 A3 3 0 0 1 41 13.4 H7 A3 3 0 0 1 4 10.4 V9 A3 3 0 0 1 7 6 Z"/>
    <path class="s ac" d="M7 18 H41 A3 3 0 0 1 44 21 V22.4 A3 3 0 0 1 41 25.4 H7 A3 3 0 0 1 4 22.4 V21 A3 3 0 0 1 7 18 Z"/>
    <path class="s ac" d="M7 30.4 H23 A3 3 0 0 1 26 33.4 V34.8 A3 3 0 0 1 23 37.8 H7 A3 3 0 0 1 4 34.8 V33.4 A3 3 0 0 1 7 30.4 Z"/>
    </g>
    <g data-part="sign">
    <path class="s" d="M30 35 A7 7 0 1 0 44 35 A7 7 0 1 0 30 35 Z"/>
    </g>`,
  pen: { 0: "M42.7 9.7 L5.3 9.7", 1: "M42.7 21.7 L5.3 21.7", 2: "M24.7 34.1 L5.3 34.1", 3: [23, 6.2] },
  parts: { words: null, sign: null },
  motion: [
    { verb: "press", part: "sign", depth: 2, sfx: "halt" },
  ],
};
