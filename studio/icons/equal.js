// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "equal", label: "Equal", group: "Basics", story: "The bars line up", color: "#16B8C4",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="top">
    <path class="sh" d="M9.2 11 H38.8 A4.2 4.2 0 0 1 43 15.2 V17.2 A4.2 4.2 0 0 1 38.8 21.4 H9.2 A4.2 4.2 0 0 1 5 17.2 V15.2 A4.2 4.2 0 0 1 9.2 11 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M9.2 11 H38.8 A4.2 4.2 0 0 1 43 15.2 V17.2 A4.2 4.2 0 0 1 38.8 21.4 H9.2 A4.2 4.2 0 0 1 5 17.2 V15.2 A4.2 4.2 0 0 1 9.2 11 Z" fill="#16B8C4"/>
    </g>
    <g data-part="low">
    <path class="sh" d="M9.2 26.6 H38.8 A4.2 4.2 0 0 1 43 30.8 V32.8 A4.2 4.2 0 0 1 38.8 37 H9.2 A4.2 4.2 0 0 1 5 32.8 V30.8 A4.2 4.2 0 0 1 9.2 26.6 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M9.2 26.6 H38.8 A4.2 4.2 0 0 1 43 30.8 V32.8 A4.2 4.2 0 0 1 38.8 37 H9.2 A4.2 4.2 0 0 1 5 32.8 V30.8 A4.2 4.2 0 0 1 9.2 26.6 Z" fill="#16B8C4"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="top">
    <path class="gap" d="M9.2 11 H38.8 A4.2 4.2 0 0 1 43 15.2 V17.2 A4.2 4.2 0 0 1 38.8 21.4 H9.2 A4.2 4.2 0 0 1 5 17.2 V15.2 A4.2 4.2 0 0 1 9.2 11 Z"/>
    <path d="M9.2 11 H38.8 A4.2 4.2 0 0 1 43 15.2 V17.2 A4.2 4.2 0 0 1 38.8 21.4 H9.2 A4.2 4.2 0 0 1 5 17.2 V15.2 A4.2 4.2 0 0 1 9.2 11 Z"/>
    </g>
    <g data-part="low">
    <path class="gap" d="M9.2 26.6 H38.8 A4.2 4.2 0 0 1 43 30.8 V32.8 A4.2 4.2 0 0 1 38.8 37 H9.2 A4.2 4.2 0 0 1 5 32.8 V30.8 A4.2 4.2 0 0 1 9.2 26.6 Z"/>
    <path d="M9.2 26.6 H38.8 A4.2 4.2 0 0 1 43 30.8 V32.8 A4.2 4.2 0 0 1 38.8 37 H9.2 A4.2 4.2 0 0 1 5 32.8 V30.8 A4.2 4.2 0 0 1 9.2 26.6 Z"/>
    </g>`,
  line: `
    <g data-part="top">
    <path class="s" d="M9.2 11 H38.8 A4.2 4.2 0 0 1 43 15.2 V17.2 A4.2 4.2 0 0 1 38.8 21.4 H9.2 A4.2 4.2 0 0 1 5 17.2 V15.2 A4.2 4.2 0 0 1 9.2 11 Z"/>
    </g>
    <g data-part="low">
    <path class="s" d="M9.2 26.6 H38.8 A4.2 4.2 0 0 1 43 30.8 V32.8 A4.2 4.2 0 0 1 38.8 37 H9.2 A4.2 4.2 0 0 1 5 32.8 V30.8 A4.2 4.2 0 0 1 9.2 26.6 Z"/>
    </g>`,
  pen: { 0: "M6.5 16.2 H41.5", 1: "M6.5 31.8 H41.5" },
  parts: { top: null, low: null },
  motion: [
    { verb: "slide", part: "top", by: [-5, 0], hold: 60, sfx: "same" },
    { verb: "slide", part: "low", by: [5, 0], hold: 60, material: "switch", sfx: "none" },
  ],
};
