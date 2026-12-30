// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ketchup", label: "Ketchup", group: "Food", story: "Squirts", color: "#FF5263", accent: "#FFBE2E",
  body: "plastic", size: 0.4,
  glass: { front: ["bottle"], back: ["cap"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cap">
    <path class="sh" d="M20.6 4 H27.4 L29.4 12.6 H18.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M20.6 4 H27.4 L29.4 12.6 H18.6 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="bottle">
    <path class="sh" d="M16.4 14 H31.6 L36 21.4 V40 A4.4 4.4 0 0 1 31.6 44.4 H16.4 A4.4 4.4 0 0 1 12 40 V21.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M16.4 14 H31.6 L36 21.4 V40 A4.4 4.4 0 0 1 31.6 44.4 H16.4 A4.4 4.4 0 0 1 12 40 V21.4 Z" fill="#FF5263"/>
    <path d="M19 25 H29 A2.6 2.6 0 0 1 31.6 27.6 V33.8 A2.6 2.6 0 0 1 29 36.4 H19 A2.6 2.6 0 0 1 16.4 33.8 V27.6 A2.6 2.6 0 0 1 19 25 Z" fill="#ffd9dd"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cap">
    <path class="gap" d="M20.6 4 H27.4 L29.4 12.6 H18.6 Z"/>
    <path d="M20.6 4 H27.4 L29.4 12.6 H18.6 Z"/>
    </g>
    <g data-part="bottle">
    <path class="gap" d="M16.4 14 H31.6 L36 21.4 V40 A4.4 4.4 0 0 1 31.6 44.4 H16.4 A4.4 4.4 0 0 1 12 40 V21.4 Z"/>
    <path d="M16.4 14 H31.6 L36 21.4 V40 A4.4 4.4 0 0 1 31.6 44.4 H16.4 A4.4 4.4 0 0 1 12 40 V21.4 Z"/>
    <path class="ko" d="M19 25 H29 A2.6 2.6 0 0 1 31.6 27.6 V33.8 A2.6 2.6 0 0 1 29 36.4 H19 A2.6 2.6 0 0 1 16.4 33.8 V27.6 A2.6 2.6 0 0 1 19 25 Z"/>
    </g>`,
  line: `
    <g data-part="cap">
    <path class="s ac" d="M20.6 4 H27.4 L29.4 12.6 H18.6 Z"/>
    </g>
    <g data-part="bottle">
    <path class="s" d="M16.4 14 H31.6 L36 21.4 V40 A4.4 4.4 0 0 1 31.6 44.4 H16.4 A4.4 4.4 0 0 1 12 40 V21.4 Z"/>
    <path class="s lt" d="M19 25 H29 A2.6 2.6 0 0 1 31.6 27.6 V33.8 A2.6 2.6 0 0 1 29 36.4 H19 A2.6 2.6 0 0 1 16.4 33.8 V27.6 A2.6 2.6 0 0 1 19 25 Z"/>
    </g>`,
  pen: { 1: [18.8, 6.9] },
  parts: { cap: null, bottle: null },
  motion: [
    { verb: "press", part: "bottle", depth: 2.4, sfx: "squish" },
    { verb: "slide", part: "cap", by: [0, -2.4], hold: 50, sfx: "none", delay: 50 },
  ],
};
