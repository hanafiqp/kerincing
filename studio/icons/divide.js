// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "divide", label: "Divide", group: "Basics", story: "Dots hop over the bar", color: "#8B6CFF", accent: "#FFC83D",
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bar">
    <path class="sh" d="M8.6 19 H39.4 A4.2 4.2 0 0 1 43.6 23.2 V24.8 A4.2 4.2 0 0 1 39.4 29 H8.6 A4.2 4.2 0 0 1 4.4 24.8 V23.2 A4.2 4.2 0 0 1 8.6 19 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M8.6 19 H39.4 A4.2 4.2 0 0 1 43.6 23.2 V24.8 A4.2 4.2 0 0 1 39.4 29 H8.6 A4.2 4.2 0 0 1 4.4 24.8 V23.2 A4.2 4.2 0 0 1 8.6 19 Z" fill="#8B6CFF"/>
    </g>
    <g data-part="up">
    <path class="sh" d="M18.4 9.6 A5.6 5.6 0 1 0 29.6 9.6 A5.6 5.6 0 1 0 18.4 9.6 Z" fill="#c1993a" transform="translate(0 1.6)"/>
    <path d="M18.4 9.6 A5.6 5.6 0 1 0 29.6 9.6 A5.6 5.6 0 1 0 18.4 9.6 Z" fill="#FFC83D"/>
    </g>
    <g data-part="down">
    <path class="sh" d="M18.4 38.4 A5.6 5.6 0 1 0 29.6 38.4 A5.6 5.6 0 1 0 18.4 38.4 Z" fill="#c1993a" transform="translate(0 1.6)"/>
    <path d="M18.4 38.4 A5.6 5.6 0 1 0 29.6 38.4 A5.6 5.6 0 1 0 18.4 38.4 Z" fill="#FFC83D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bar">
    <path class="gap" d="M8.6 19 H39.4 A4.2 4.2 0 0 1 43.6 23.2 V24.8 A4.2 4.2 0 0 1 39.4 29 H8.6 A4.2 4.2 0 0 1 4.4 24.8 V23.2 A4.2 4.2 0 0 1 8.6 19 Z"/>
    <path d="M8.6 19 H39.4 A4.2 4.2 0 0 1 43.6 23.2 V24.8 A4.2 4.2 0 0 1 39.4 29 H8.6 A4.2 4.2 0 0 1 4.4 24.8 V23.2 A4.2 4.2 0 0 1 8.6 19 Z"/>
    </g>
    <g data-part="up">
    <path class="gap" d="M18.4 9.6 A5.6 5.6 0 1 0 29.6 9.6 A5.6 5.6 0 1 0 18.4 9.6 Z"/>
    <path d="M18.4 9.6 A5.6 5.6 0 1 0 29.6 9.6 A5.6 5.6 0 1 0 18.4 9.6 Z"/>
    </g>
    <g data-part="down">
    <path class="gap" d="M18.4 38.4 A5.6 5.6 0 1 0 29.6 38.4 A5.6 5.6 0 1 0 18.4 38.4 Z"/>
    <path d="M18.4 38.4 A5.6 5.6 0 1 0 29.6 38.4 A5.6 5.6 0 1 0 18.4 38.4 Z"/>
    </g>`,
  line: `
    <g data-part="bar">
    <path class="s" d="M8.6 19 H39.4 A4.2 4.2 0 0 1 43.6 23.2 V24.8 A4.2 4.2 0 0 1 39.4 29 H8.6 A4.2 4.2 0 0 1 4.4 24.8 V23.2 A4.2 4.2 0 0 1 8.6 19 Z"/>
    </g>
    <g data-part="up">
    <path class="s ac" d="M18.4 9.6 A5.6 5.6 0 1 0 29.6 9.6 A5.6 5.6 0 1 0 18.4 9.6 Z"/>
    </g>
    <g data-part="down">
    <path class="s ac" d="M18.4 38.4 A5.6 5.6 0 1 0 29.6 38.4 A5.6 5.6 0 1 0 18.4 38.4 Z"/>
    </g>`,
  pen: { 0: "M6 24 H42" },
  parts: { bar: null, up: null, down: null },
  motion: [
    { verb: "slide", part: "up", by: [0, -4], hold: 40, sfx: "split" },
    { verb: "slide", part: "down", by: [0, 4], hold: 40, delay: 120, sfx: "none" },
  ],
};
