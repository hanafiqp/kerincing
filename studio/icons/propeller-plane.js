// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "propeller-plane", label: "Propeller plane", group: "Aircraft", story: "Propeller spins up", color: "#FFBE2E", accent: "#7C8DB5",
  body: "metal", size: 3,
  glass: { front: ["plane"], back: ["prop"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="prop">
    <path class="sh" d="M38.8 11 A2.2 2.2 0 0 1 43.2 11 L43.2 33 A2.2 2.2 0 0 1 38.8 33 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M38.8 11 A2.2 2.2 0 0 1 43.2 11 L43.2 33 A2.2 2.2 0 0 1 38.8 33 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="plane">
    <path class="sh" d="M3.6 13 H9 L13 19 H22 L18 8 H24 L32 19 H36 A5 5 0 0 1 36 30 H29 L24 39 H18 L21 30 H12 C7 30 5 26 4 21 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M3.6 13 H9 L13 19 H22 L18 8 H24 L32 19 H36 A5 5 0 0 1 36 30 H29 L24 39 H18 L21 30 H12 C7 30 5 26 4 21 Z" fill="#FFBE2E"/>
    <circle cx="31.4" cy="24.4" r="2" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="prop">
    <path class="gap" d="M38.8 11 A2.2 2.2 0 0 1 43.2 11 L43.2 33 A2.2 2.2 0 0 1 38.8 33 Z"/>
    <path d="M38.8 11 A2.2 2.2 0 0 1 43.2 11 L43.2 33 A2.2 2.2 0 0 1 38.8 33 Z"/>
    </g>
    <g data-part="plane">
    <path class="gap" d="M3.6 13 H9 L13 19 H22 L18 8 H24 L32 19 H36 A5 5 0 0 1 36 30 H29 L24 39 H18 L21 30 H12 C7 30 5 26 4 21 Z"/>
    <path d="M3.6 13 H9 L13 19 H22 L18 8 H24 L32 19 H36 A5 5 0 0 1 36 30 H29 L24 39 H18 L21 30 H12 C7 30 5 26 4 21 Z"/>
    <circle class="ko" cx="31.4" cy="24.4" r="2"/>
    </g>`,
  line: `
    <g data-part="prop">
    <path class="s ac" d="M38.8 11 A2.2 2.2 0 0 1 43.2 11 L43.2 33 A2.2 2.2 0 0 1 38.8 33 Z"/>
    </g>
    <g data-part="plane">
    <path class="s" d="M3.6 13 H9 L13 19 H22 L18 8 H24 L32 19 H36 A5 5 0 0 1 36 30 H29 L24 39 H18 L21 30 H12 C7 30 5 26 4 21 Z"/>
    <circle class="dot" cx="31.4" cy="24.4" r="1.7"/>
    </g>`,
  pen: { 0: "M41 10.3 L41 33.7", 1: [41.6, 7.4] },
  parts: { prop: null, plane: null },
  motion: [
    { verb: "slide", part: "plane", by: [3, -2], hold: 50, sfx: "rotor" },
    { verb: "pop", part: "prop", scale: 1.2, sfx: "none", beats: 3, gap: 90 },
  ],
};
