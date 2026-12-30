// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mails", label: "Mails", group: "Mail", story: "Second letter slides out", color: "#4C8DFF", accent: "#FFC83D",
  body: "paper", size: 1,
  glass: { front: ["mail"], back: ["back"], top: ["flap"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="back">
    <path class="sh" d="M14.6 6.4 H40.8 A3.6 3.6 0 0 1 44.4 10 V27.4 A3.6 3.6 0 0 1 40.8 31 H14.6 A3.6 3.6 0 0 1 11 27.4 V10 A3.6 3.6 0 0 1 14.6 6.4 Z" fill="#c1993a" transform="translate(0 1.6)"/>
    <path d="M14.6 6.4 H40.8 A3.6 3.6 0 0 1 44.4 10 V27.4 A3.6 3.6 0 0 1 40.8 31 H14.6 A3.6 3.6 0 0 1 11 27.4 V10 A3.6 3.6 0 0 1 14.6 6.4 Z" fill="#FFC83D"/>
    </g>
    <g data-part="mail">
    <path class="sh" d="M7.2 17 H34 A3.6 3.6 0 0 1 37.6 20.6 V38.4 A3.6 3.6 0 0 1 34 42 H7.2 A3.6 3.6 0 0 1 3.6 38.4 V20.6 A3.6 3.6 0 0 1 7.2 17 Z" fill="#3c6ec9" transform="translate(0 1.6)"/>
    <path d="M7.2 17 H34 A3.6 3.6 0 0 1 37.6 20.6 V38.4 A3.6 3.6 0 0 1 34 42 H7.2 A3.6 3.6 0 0 1 3.6 38.4 V20.6 A3.6 3.6 0 0 1 7.2 17 Z" fill="#4C8DFF"/>
    </g>
    <g data-part="flap">
    <path class="sh" d="M7.2 17 H34 Q37.6 17 35.4 19.3 L23.6 29.5 A4.6 4.6 0 0 1 17.6 29.5 L5.8 19.3 Q3.6 17 7.2 17 Z" fill="#77a8ff" transform="translate(0 0)"/>
    <path d="M7.2 17 H34 Q37.6 17 35.4 19.3 L23.6 29.5 A4.6 4.6 0 0 1 17.6 29.5 L5.8 19.3 Q3.6 17 7.2 17 Z" fill="#77a8ff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="back">
    <path class="gap" d="M14.6 6.4 H40.8 A3.6 3.6 0 0 1 44.4 10 V27.4 A3.6 3.6 0 0 1 40.8 31 H14.6 A3.6 3.6 0 0 1 11 27.4 V10 A3.6 3.6 0 0 1 14.6 6.4 Z"/>
    <path d="M14.6 6.4 H40.8 A3.6 3.6 0 0 1 44.4 10 V27.4 A3.6 3.6 0 0 1 40.8 31 H14.6 A3.6 3.6 0 0 1 11 27.4 V10 A3.6 3.6 0 0 1 14.6 6.4 Z"/>
    </g>
    <g data-part="mail">
    <path class="gap" d="M7.2 17 H34 A3.6 3.6 0 0 1 37.6 20.6 V38.4 A3.6 3.6 0 0 1 34 42 H7.2 A3.6 3.6 0 0 1 3.6 38.4 V20.6 A3.6 3.6 0 0 1 7.2 17 Z"/>
    <path d="M7.2 17 H34 A3.6 3.6 0 0 1 37.6 20.6 V38.4 A3.6 3.6 0 0 1 34 42 H7.2 A3.6 3.6 0 0 1 3.6 38.4 V20.6 A3.6 3.6 0 0 1 7.2 17 Z"/>
    </g>
    <g data-part="flap">
    <path class="gap" d="M7.2 17 H34 Q37.6 17 35.4 19.3 L23.6 29.5 A4.6 4.6 0 0 1 17.6 29.5 L5.8 19.3 Q3.6 17 7.2 17 Z"/>
    <path d="M7.2 17 H34 Q37.6 17 35.4 19.3 L23.6 29.5 A4.6 4.6 0 0 1 17.6 29.5 L5.8 19.3 Q3.6 17 7.2 17 Z"/>
    </g>`,
  line: `
    <g data-part="back">
    <path class="s ac" d="M14.6 6.4 H40.8 A3.6 3.6 0 0 1 44.4 10 V27.4 A3.6 3.6 0 0 1 40.8 31 H14.6 A3.6 3.6 0 0 1 11 27.4 V10 A3.6 3.6 0 0 1 14.6 6.4 Z"/>
    </g>
    <g data-part="mail">
    <path class="s" d="M7.2 17 H34 A3.6 3.6 0 0 1 37.6 20.6 V38.4 A3.6 3.6 0 0 1 34 42 H7.2 A3.6 3.6 0 0 1 3.6 38.4 V20.6 A3.6 3.6 0 0 1 7.2 17 Z"/>
    </g>
    <g data-part="flap">
    <path class="s" d="M7.2 17 H34 Q37.6 17 35.4 19.3 L23.6 29.5 A4.6 4.6 0 0 1 17.6 29.5 L5.8 19.3 Q3.6 17 7.2 17 Z"/>
    </g>`,
  pen: { 0: [33.2, 7.4], 1: [57.8, 7.4] },
  parts: { back: null, mail: null, flap: null },
  motion: [
    { verb: "slide", part: "back", by: [2.6, -3.4], hold: 180, sfx: "rustle" },
    { verb: "open", part: "flap", hinge: [20.6, 17], mode: "fold", fold: 0.45, hold: 160, delay: 130, material: "paper" },
  ],
};
