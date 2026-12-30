// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "rss", label: "Rss", group: "Gadgets", story: "News drifts out", color: "#FF8A3D", accent: "#FF5263",
  body: "ui", size: 0.2,
  glass: { front: ["waves"], back: ["dot"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="waves">
    <path class="sh" d="M8 16.5 A23.5 23.5 0 0 1 31.5 40 L24.5 40 A16.5 16.5 0 0 0 8 23.5 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M8 16.5 A23.5 23.5 0 0 1 31.5 40 L24.5 40 A16.5 16.5 0 0 0 8 23.5 Z" fill="#FF8A3D"/>
    <path class="sh" d="M8 3.5 A36.5 36.5 0 0 1 44.5 40 L37.5 40 A29.5 29.5 0 0 0 8 10.5 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M8 3.5 A36.5 36.5 0 0 1 44.5 40 L37.5 40 A29.5 29.5 0 0 0 8 10.5 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="dot">
    <path class="sh" d="M5.4 36.6 A6 6 0 1 0 17.4 36.6 A6 6 0 1 0 5.4 36.6 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M5.4 36.6 A6 6 0 1 0 17.4 36.6 A6 6 0 1 0 5.4 36.6 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="waves">
    <path class="gap" d="M8 16.5 A23.5 23.5 0 0 1 31.5 40 L24.5 40 A16.5 16.5 0 0 0 8 23.5 Z"/>
    <path d="M8 16.5 A23.5 23.5 0 0 1 31.5 40 L24.5 40 A16.5 16.5 0 0 0 8 23.5 Z"/>
    <path class="gap" d="M8 3.5 A36.5 36.5 0 0 1 44.5 40 L37.5 40 A29.5 29.5 0 0 0 8 10.5 Z"/>
    <path d="M8 3.5 A36.5 36.5 0 0 1 44.5 40 L37.5 40 A29.5 29.5 0 0 0 8 10.5 Z"/>
    </g>
    <g data-part="dot">
    <path class="gap" d="M5.4 36.6 A6 6 0 1 0 17.4 36.6 A6 6 0 1 0 5.4 36.6 Z"/>
    <path d="M5.4 36.6 A6 6 0 1 0 17.4 36.6 A6 6 0 1 0 5.4 36.6 Z"/>
    </g>`,
  line: `
    <g data-part="waves">
    <path class="s" d="M8 16.5 A23.5 23.5 0 0 1 31.5 40 L24.5 40 A16.5 16.5 0 0 0 8 23.5 Z"/>
    <path class="s" d="M8 3.5 A36.5 36.5 0 0 1 44.5 40 L37.5 40 A29.5 29.5 0 0 0 8 10.5 Z"/>
    </g>
    <g data-part="dot">
    <path class="s ac" d="M5.4 36.6 A6 6 0 1 0 17.4 36.6 A6 6 0 1 0 5.4 36.6 Z"/>
    </g>`,
  pen: { 0: "M8 20 A20 20 0 0 1 28 40", 1: "M8 7 A33 33 0 0 1 41 40", 2: [19.4, 5.6] },
  parts: { waves: null, dot: null },
  motion: [
    { verb: "pop", part: "dot", scale: 1.24, sfx: "beep" },
    { verb: "slide", part: "waves", by: [2, -2], hold: 50, sfx: "none", delay: 90 },
  ],
};
