// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "minus", label: "Minus", group: "Basics", story: "Slides aside and back", color: "#FF8F4A",
  body: "ui", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sign">
    <path class="sh" d="M9 18.2 H39 A4.6 4.6 0 0 1 43.6 22.8 V25.2 A4.6 4.6 0 0 1 39 29.8 H9 A4.6 4.6 0 0 1 4.4 25.2 V22.8 A4.6 4.6 0 0 1 9 18.2 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M9 18.2 H39 A4.6 4.6 0 0 1 43.6 22.8 V25.2 A4.6 4.6 0 0 1 39 29.8 H9 A4.6 4.6 0 0 1 4.4 25.2 V22.8 A4.6 4.6 0 0 1 9 18.2 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sign">
    <path class="gap" d="M9 18.2 H39 A4.6 4.6 0 0 1 43.6 22.8 V25.2 A4.6 4.6 0 0 1 39 29.8 H9 A4.6 4.6 0 0 1 4.4 25.2 V22.8 A4.6 4.6 0 0 1 9 18.2 Z"/>
    <path d="M9 18.2 H39 A4.6 4.6 0 0 1 43.6 22.8 V25.2 A4.6 4.6 0 0 1 39 29.8 H9 A4.6 4.6 0 0 1 4.4 25.2 V22.8 A4.6 4.6 0 0 1 9 18.2 Z"/>
    </g>`,
  line: `
    <g data-part="sign">
    <path class="s" d="M9 18.2 H39 A4.6 4.6 0 0 1 43.6 22.8 V25.2 A4.6 4.6 0 0 1 39 29.8 H9 A4.6 4.6 0 0 1 4.4 25.2 V22.8 A4.6 4.6 0 0 1 9 18.2 Z"/>
    </g>`,
  pen: { 0: "M6 24 H42" },
  parts: { sign: null },
  motion: [
    { verb: "slide", part: "sign", by: [-5, 0], hold: 80, sfx: "remove" },
  ],
};
