// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "text-box-middle-right", label: "Text box middle right", group: "Align & justify", story: "Text moves to the right", color: "#16B8C4", accent: "#FFB52E",
  body: "ui", size: 0.8,
  glass: { front: ["box"], back: [], top: ["text"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="box">
    <path class="sh" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z" fill="#16B8C4"/>
    </g>
    <g data-part="text">
    <path class="sh" d="M22 19 H36 A2 2 0 0 1 38 21 V21.4 A2 2 0 0 1 36 23.4 H22 A2 2 0 0 1 20 21.4 V21 A2 2 0 0 1 22 19 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M22 19 H36 A2 2 0 0 1 38 21 V21.4 A2 2 0 0 1 36 23.4 H22 A2 2 0 0 1 20 21.4 V21 A2 2 0 0 1 22 19 Z" fill="#FFB52E"/>
    <path class="sh" d="M28 25.8 H36 A2 2 0 0 1 38 27.8 V28.2 A2 2 0 0 1 36 30.2 H28 A2 2 0 0 1 26 28.2 V27.8 A2 2 0 0 1 28 25.8 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M28 25.8 H36 A2 2 0 0 1 38 27.8 V28.2 A2 2 0 0 1 36 30.2 H28 A2 2 0 0 1 26 28.2 V27.8 A2 2 0 0 1 28 25.8 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="box">
    <path class="gap" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/>
    <path d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/>
    </g>
    <g data-part="text">
    <path class="gap" d="M22 19 H36 A2 2 0 0 1 38 21 V21.4 A2 2 0 0 1 36 23.4 H22 A2 2 0 0 1 20 21.4 V21 A2 2 0 0 1 22 19 Z"/>
    <path d="M22 19 H36 A2 2 0 0 1 38 21 V21.4 A2 2 0 0 1 36 23.4 H22 A2 2 0 0 1 20 21.4 V21 A2 2 0 0 1 22 19 Z"/>
    <path class="gap" d="M28 25.8 H36 A2 2 0 0 1 38 27.8 V28.2 A2 2 0 0 1 36 30.2 H28 A2 2 0 0 1 26 28.2 V27.8 A2 2 0 0 1 28 25.8 Z"/>
    <path d="M28 25.8 H36 A2 2 0 0 1 38 27.8 V28.2 A2 2 0 0 1 36 30.2 H28 A2 2 0 0 1 26 28.2 V27.8 A2 2 0 0 1 28 25.8 Z"/>
    </g>`,
  line: `
    <g data-part="box">
    <path class="s" d="M11 4 H37 A7 7 0 0 1 44 11 V37 A7 7 0 0 1 37 44 H11 A7 7 0 0 1 4 37 V11 A7 7 0 0 1 11 4 Z"/>
    </g>
    <g data-part="text">
    <path class="s ac" d="M22 19 H36 A2 2 0 0 1 38 21 V21.4 A2 2 0 0 1 36 23.4 H22 A2 2 0 0 1 20 21.4 V21 A2 2 0 0 1 22 19 Z"/>
    <path class="s ac" d="M28 25.8 H36 A2 2 0 0 1 38 27.8 V28.2 A2 2 0 0 1 36 30.2 H28 A2 2 0 0 1 26 28.2 V27.8 A2 2 0 0 1 28 25.8 Z"/>
    </g>`,
  pen: { 0: [38.6, 7.4], 1: "M36.7 21.2 L21.3 21.2", 2: "M36.7 28 L27.3 28" },
  parts: { box: null, text: null },
  motion: [
    { verb: "slide", part: "text", by: [2, 0], hold: 100, sfx: "latch" },
  ],
};
