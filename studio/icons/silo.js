// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "silo", label: "Silo", group: "Buildings", story: "Grain pours in", color: "#16B8C4", accent: "#FF5263",
  body: "stone", size: 6,
  glass: { front: ["body"], back: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M6.4 14 H19.6 A2.4 2.4 0 0 1 22 16.4 V42 A2.4 2.4 0 0 1 19.6 44.4 H6.4 A2.4 2.4 0 0 1 4 42 V16.4 A2.4 2.4 0 0 1 6.4 14 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M6.4 14 H19.6 A2.4 2.4 0 0 1 22 16.4 V42 A2.4 2.4 0 0 1 19.6 44.4 H6.4 A2.4 2.4 0 0 1 4 42 V16.4 A2.4 2.4 0 0 1 6.4 14 Z" fill="#16B8C4"/>
    <path class="sh" d="M28.4 21 H41.6 A2.4 2.4 0 0 1 44 23.4 V42 A2.4 2.4 0 0 1 41.6 44.4 H28.4 A2.4 2.4 0 0 1 26 42 V23.4 A2.4 2.4 0 0 1 28.4 21 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M28.4 21 H41.6 A2.4 2.4 0 0 1 44 23.4 V42 A2.4 2.4 0 0 1 41.6 44.4 H28.4 A2.4 2.4 0 0 1 26 42 V23.4 A2.4 2.4 0 0 1 28.4 21 Z" fill="#16B8C4"/>
    <path d="M5 24 L21 24 M5 34 L21 34 M27 32 L43 32" fill="none" stroke="#26315C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M4 13 A9 9.4 0 0 1 22 13 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M4 13 A9 9.4 0 0 1 22 13 Z" fill="#FF5263"/>
    <path class="sh" d="M26 20 A9 9.4 0 0 1 44 20 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M26 20 A9 9.4 0 0 1 44 20 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M6.4 14 H19.6 A2.4 2.4 0 0 1 22 16.4 V42 A2.4 2.4 0 0 1 19.6 44.4 H6.4 A2.4 2.4 0 0 1 4 42 V16.4 A2.4 2.4 0 0 1 6.4 14 Z"/>
    <path d="M6.4 14 H19.6 A2.4 2.4 0 0 1 22 16.4 V42 A2.4 2.4 0 0 1 19.6 44.4 H6.4 A2.4 2.4 0 0 1 4 42 V16.4 A2.4 2.4 0 0 1 6.4 14 Z"/>
    <path class="gap" d="M28.4 21 H41.6 A2.4 2.4 0 0 1 44 23.4 V42 A2.4 2.4 0 0 1 41.6 44.4 H28.4 A2.4 2.4 0 0 1 26 42 V23.4 A2.4 2.4 0 0 1 28.4 21 Z"/>
    <path d="M28.4 21 H41.6 A2.4 2.4 0 0 1 44 23.4 V42 A2.4 2.4 0 0 1 41.6 44.4 H28.4 A2.4 2.4 0 0 1 26 42 V23.4 A2.4 2.4 0 0 1 28.4 21 Z"/>
    <path class="ko" d="M5 24.1 Q5 25.4 6.3 25.4 L19.7 25.4 Q21 25.4 21 24.1 L21 23.9 Q21 22.6 19.7 22.6 L6.3 22.6 Q5 22.6 5 23.9 Z"/>
    <path class="ko" d="M5 34.1 Q5 35.4 6.3 35.4 L19.7 35.4 Q21 35.4 21 34.1 L21 33.9 Q21 32.6 19.7 32.6 L6.3 32.6 Q5 32.6 5 33.9 Z"/>
    <path class="ko" d="M27 32.1 Q27 33.4 28.3 33.4 L41.7 33.4 Q43 33.4 43 32.1 L43 31.9 Q43 30.6 41.7 30.6 L28.3 30.6 Q27 30.6 27 31.9 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M4 13 A9 9.4 0 0 1 22 13 Z"/>
    <path d="M4 13 A9 9.4 0 0 1 22 13 Z"/>
    <path class="gap" d="M26 20 A9 9.4 0 0 1 44 20 Z"/>
    <path d="M26 20 A9 9.4 0 0 1 44 20 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M6.4 14 H19.6 A2.4 2.4 0 0 1 22 16.4 V42 A2.4 2.4 0 0 1 19.6 44.4 H6.4 A2.4 2.4 0 0 1 4 42 V16.4 A2.4 2.4 0 0 1 6.4 14 Z"/>
    <path class="s" d="M28.4 21 H41.6 A2.4 2.4 0 0 1 44 23.4 V42 A2.4 2.4 0 0 1 41.6 44.4 H28.4 A2.4 2.4 0 0 1 26 42 V23.4 A2.4 2.4 0 0 1 28.4 21 Z"/>
    <path d="M5 24 L21 24 M5 34 L21 34 M27 32 L43 32"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M4 13 A9 9.4 0 0 1 22 13 Z"/>
    <path class="s ac" d="M26 20 A9 9.4 0 0 1 44 20 Z"/>
    </g>`,
  pen: { 0: [48.2, 6.6], 1: [41, 5.9] },
  parts: { body: null, top: null },
  motion: [
    { verb: "press", part: "body", depth: 1.6, sfx: "shaker" },
    { verb: "slide", part: "top", by: [0, -2], hold: 50, sfx: "none" },
  ],
};
