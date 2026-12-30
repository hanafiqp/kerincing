// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "glue-tube", label: "Glue tube", group: "Tools", story: "Squeezes a drop", color: "#FFBE2E", accent: "#FF5263",
  body: "plastic", size: 0.2,
  glass: { front: ["tube"], back: ["cap"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cap">
    <path class="sh" d="M20 4 H28 L31 13 H17 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M20 4 H28 L31 13 H17 Z" fill="#FF5263"/>
    </g>
    <g data-part="tube">
    <path class="sh" d="M14 14.6 H34 L37 42 A2 2 0 0 1 35 44.4 H13 A2 2 0 0 1 11 42 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M14 14.6 H34 L37 42 A2 2 0 0 1 35 44.4 H13 A2 2 0 0 1 11 42 Z" fill="#FFBE2E"/>
    <path d="M19.4 22 H28.6 A2.4 2.4 0 0 1 31 24.4 V32.6 A2.4 2.4 0 0 1 28.6 35 H19.4 A2.4 2.4 0 0 1 17 32.6 V24.4 A2.4 2.4 0 0 1 19.4 22 Z" fill="#fff1d1"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cap">
    <path class="gap" d="M20 4 H28 L31 13 H17 Z"/>
    <path d="M20 4 H28 L31 13 H17 Z"/>
    </g>
    <g data-part="tube">
    <path class="gap" d="M14 14.6 H34 L37 42 A2 2 0 0 1 35 44.4 H13 A2 2 0 0 1 11 42 Z"/>
    <path d="M14 14.6 H34 L37 42 A2 2 0 0 1 35 44.4 H13 A2 2 0 0 1 11 42 Z"/>
    <path class="ko" d="M19.4 22 H28.6 A2.4 2.4 0 0 1 31 24.4 V32.6 A2.4 2.4 0 0 1 28.6 35 H19.4 A2.4 2.4 0 0 1 17 32.6 V24.4 A2.4 2.4 0 0 1 19.4 22 Z"/>
    </g>`,
  line: `
    <g data-part="cap">
    <path class="s ac" d="M20 4 H28 L31 13 H17 Z"/>
    </g>
    <g data-part="tube">
    <path class="s" d="M14 14.6 H34 L37 42 A2 2 0 0 1 35 44.4 H13 A2 2 0 0 1 11 42 Z"/>
    <path class="s lt" d="M19.4 22 H28.6 A2.4 2.4 0 0 1 31 24.4 V32.6 A2.4 2.4 0 0 1 28.6 35 H19.4 A2.4 2.4 0 0 1 17 32.6 V24.4 A2.4 2.4 0 0 1 19.4 22 Z"/>
    </g>`,
  pen: { 1: [23, 7.2] },
  parts: { cap: null, tube: null },
  motion: [
    { verb: "press", part: "tube", depth: 2.4, sfx: "squish" },
    { verb: "slide", part: "cap", by: [0, -2], hold: 50, sfx: "none" },
  ],
};
