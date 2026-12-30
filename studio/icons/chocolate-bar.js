// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chocolate-bar", label: "Chocolate bar", group: "Food", story: "Snaps off a piece", color: "#8A5636", accent: "#FF5263",
  body: "food", size: 0.4,
  glass: { front: ["bar"], back: ["wrap"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bar">
    <path class="sh" d="M13 3.6 H35 A4 4 0 0 1 39 7.6 V27.6 A4 4 0 0 1 35 31.6 H13 A4 4 0 0 1 9 27.6 V7.6 A4 4 0 0 1 13 3.6 Z" fill="#6a4534" transform="translate(0 1.6)"/>
    <path d="M13 3.6 H35 A4 4 0 0 1 39 7.6 V27.6 A4 4 0 0 1 35 31.6 H13 A4 4 0 0 1 9 27.6 V7.6 A4 4 0 0 1 13 3.6 Z" fill="#8A5636"/>
    <path d="M24 5 L24 24 M10.4 14.6 L37.6 14.6" fill="none" stroke="#6a4534" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="wrap">
    <path class="sh" d="M7 23 L12.6 26 L18.4 22.6 L24 26 L29.6 22.6 L35.4 26 L41 23 V41 A3.4 3.4 0 0 1 37.6 44.4 H10.4 A3.4 3.4 0 0 1 7 41 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M7 23 L12.6 26 L18.4 22.6 L24 26 L29.6 22.6 L35.4 26 L41 23 V41 A3.4 3.4 0 0 1 37.6 44.4 H10.4 A3.4 3.4 0 0 1 7 41 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bar">
    <path class="gap" d="M13 3.6 H35 A4 4 0 0 1 39 7.6 V27.6 A4 4 0 0 1 35 31.6 H13 A4 4 0 0 1 9 27.6 V7.6 A4 4 0 0 1 13 3.6 Z"/>
    <path d="M13 3.6 H35 A4 4 0 0 1 39 7.6 V27.6 A4 4 0 0 1 35 31.6 H13 A4 4 0 0 1 9 27.6 V7.6 A4 4 0 0 1 13 3.6 Z"/>
    <path class="ko" d="M23.89 5 Q22.49 5 22.49 6.4 L22.49 22.6 Q22.49 24 23.89 24 L24.11 24 Q25.51 24 25.51 22.6 L25.51 6.4 Q25.51 5 24.11 5 Z"/>
    <path class="ko" d="M10.4 14.71 Q10.4 16.11 11.8 16.11 L36.2 16.11 Q37.6 16.11 37.6 14.71 L37.6 14.49 Q37.6 13.09 36.2 13.09 L11.8 13.09 Q10.4 13.09 10.4 14.49 Z"/>
    </g>
    <g data-part="wrap">
    <path class="gap" d="M7 23 L12.6 26 L18.4 22.6 L24 26 L29.6 22.6 L35.4 26 L41 23 V41 A3.4 3.4 0 0 1 37.6 44.4 H10.4 A3.4 3.4 0 0 1 7 41 Z"/>
    <path d="M7 23 L12.6 26 L18.4 22.6 L24 26 L29.6 22.6 L35.4 26 L41 23 V41 A3.4 3.4 0 0 1 37.6 44.4 H10.4 A3.4 3.4 0 0 1 7 41 Z"/>
    </g>`,
  line: `
    <g data-part="bar">
    <path class="s" d="M13 3.6 H35 A4 4 0 0 1 39 7.6 V27.6 A4 4 0 0 1 35 31.6 H13 A4 4 0 0 1 9 27.6 V7.6 A4 4 0 0 1 13 3.6 Z"/>
    <path d="M24 5 L24 24 M10.4 14.6 L37.6 14.6"/>
    </g>
    <g data-part="wrap">
    <path class="s ac" d="M7 23 L12.6 26 L18.4 22.6 L24 26 L29.6 22.6 L35.4 26 L41 23 V41 A3.4 3.4 0 0 1 37.6 44.4 H10.4 A3.4 3.4 0 0 1 7 41 Z"/>
    </g>`,
  pen: { 0: [18.2, 7.4], 2: [48.2, 7.4] },
  parts: { bar: null, wrap: null },
  motion: [
    { verb: "slide", part: "bar", by: [0, -3], hold: 50, sfx: "crack" },
  ],
};
