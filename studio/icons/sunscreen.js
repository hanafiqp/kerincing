// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sunscreen", label: "Sunscreen", group: "Beach & sea", story: "Squeezes a dollop", color: "#FF8A3D", accent: "#4A90FF",
  body: "plastic", size: 0.3,
  glass: { front: ["tube"], back: ["cap"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cap">
    <path class="sh" d="M18.6 35.6 H29.4 A2.6 2.6 0 0 1 32 38.2 V42 A2.6 2.6 0 0 1 29.4 44.6 H18.6 A2.6 2.6 0 0 1 16 42 V38.2 A2.6 2.6 0 0 1 18.6 35.6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M18.6 35.6 H29.4 A2.6 2.6 0 0 1 32 38.2 V42 A2.6 2.6 0 0 1 29.4 44.6 H18.6 A2.6 2.6 0 0 1 16 42 V38.2 A2.6 2.6 0 0 1 18.6 35.6 Z" fill="#4A90FF"/>
    </g>
    <g data-part="tube">
    <path class="sh" d="M9 4 H39 A1.6 1.6 0 0 1 40.4 6 L34 34 H14 L7.6 6 A1.6 1.6 0 0 1 9 4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M9 4 H39 A1.6 1.6 0 0 1 40.4 6 L34 34 H14 L7.6 6 A1.6 1.6 0 0 1 9 4 Z" fill="#FF8A3D"/>
    <path d="M17.6 17.6 A6.4 6.4 0 1 0 30.4 17.6 A6.4 6.4 0 1 0 17.6 17.6 Z" fill="#ffe5d4"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cap">
    <path class="gap" d="M18.6 35.6 H29.4 A2.6 2.6 0 0 1 32 38.2 V42 A2.6 2.6 0 0 1 29.4 44.6 H18.6 A2.6 2.6 0 0 1 16 42 V38.2 A2.6 2.6 0 0 1 18.6 35.6 Z"/>
    <path d="M18.6 35.6 H29.4 A2.6 2.6 0 0 1 32 38.2 V42 A2.6 2.6 0 0 1 29.4 44.6 H18.6 A2.6 2.6 0 0 1 16 42 V38.2 A2.6 2.6 0 0 1 18.6 35.6 Z"/>
    </g>
    <g data-part="tube">
    <path class="gap" d="M9 4 H39 A1.6 1.6 0 0 1 40.4 6 L34 34 H14 L7.6 6 A1.6 1.6 0 0 1 9 4 Z"/>
    <path d="M9 4 H39 A1.6 1.6 0 0 1 40.4 6 L34 34 H14 L7.6 6 A1.6 1.6 0 0 1 9 4 Z"/>
    <path class="ko" d="M17.6 17.6 A6.4 6.4 0 1 0 30.4 17.6 A6.4 6.4 0 1 0 17.6 17.6 Z"/>
    </g>`,
  line: `
    <g data-part="cap">
    <path class="s ac" d="M18.6 35.6 H29.4 A2.6 2.6 0 0 1 32 38.2 V42 A2.6 2.6 0 0 1 29.4 44.6 H18.6 A2.6 2.6 0 0 1 16 42 V38.2 A2.6 2.6 0 0 1 18.6 35.6 Z"/>
    </g>
    <g data-part="tube">
    <path class="s" d="M9 4 H39 A1.6 1.6 0 0 1 40.4 6 L34 34 H14 L7.6 6 A1.6 1.6 0 0 1 9 4 Z"/>
    <path class="s lt" d="M17.6 17.6 A6.4 6.4 0 1 0 30.4 17.6 A6.4 6.4 0 1 0 17.6 17.6 Z"/>
    </g>`,
  pen: { 1: [34.4, 7.4] },
  parts: { cap: null, tube: null },
  motion: [
    { verb: "press", part: "tube", depth: 2.4, sfx: "squish" },
  ],
};
