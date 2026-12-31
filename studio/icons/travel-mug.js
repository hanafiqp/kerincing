// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "travel-mug", label: "Travel mug", group: "Trips", story: "Hot all the way", color: "#16B8C4", accent: "#FF8A3D",
  body: "metal", size: 0.4,
  glass: { front: ["mug"], back: ["lid"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="lid">
    <path class="sh" d="M14.6 7 H33.4 A2.6 2.6 0 0 1 36 9.6 V12.4 A2.6 2.6 0 0 1 33.4 15 H14.6 A2.6 2.6 0 0 1 12 12.4 V9.6 A2.6 2.6 0 0 1 14.6 7 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M14.6 7 H33.4 A2.6 2.6 0 0 1 36 9.6 V12.4 A2.6 2.6 0 0 1 33.4 15 H14.6 A2.6 2.6 0 0 1 12 12.4 V9.6 A2.6 2.6 0 0 1 14.6 7 Z" fill="#FF8A3D"/>
    <path class="sh" d="M26 3 H30 A2 2 0 0 1 32 5 V7 A2 2 0 0 1 30 9 H26 A2 2 0 0 1 24 7 V5 A2 2 0 0 1 26 3 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M26 3 H30 A2 2 0 0 1 32 5 V7 A2 2 0 0 1 30 9 H26 A2 2 0 0 1 24 7 V5 A2 2 0 0 1 26 3 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="mug">
    <path class="sh" d="M13 16 H35 L32.6 41 A3.6 3.6 0 0 1 29 44.4 H19 A3.6 3.6 0 0 1 15.4 41 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M13 16 H35 L32.6 41 A3.6 3.6 0 0 1 29 44.4 H19 A3.6 3.6 0 0 1 15.4 41 Z" fill="#16B8C4"/>
    <path d="M14 22 H34 L33 31 H15 Z" fill="#cceff2"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="lid">
    <path class="gap" d="M14.6 7 H33.4 A2.6 2.6 0 0 1 36 9.6 V12.4 A2.6 2.6 0 0 1 33.4 15 H14.6 A2.6 2.6 0 0 1 12 12.4 V9.6 A2.6 2.6 0 0 1 14.6 7 Z"/>
    <path d="M14.6 7 H33.4 A2.6 2.6 0 0 1 36 9.6 V12.4 A2.6 2.6 0 0 1 33.4 15 H14.6 A2.6 2.6 0 0 1 12 12.4 V9.6 A2.6 2.6 0 0 1 14.6 7 Z"/>
    <path class="gap" d="M26 3 H30 A2 2 0 0 1 32 5 V7 A2 2 0 0 1 30 9 H26 A2 2 0 0 1 24 7 V5 A2 2 0 0 1 26 3 Z"/>
    <path d="M26 3 H30 A2 2 0 0 1 32 5 V7 A2 2 0 0 1 30 9 H26 A2 2 0 0 1 24 7 V5 A2 2 0 0 1 26 3 Z"/>
    </g>
    <g data-part="mug">
    <path class="gap" d="M13 16 H35 L32.6 41 A3.6 3.6 0 0 1 29 44.4 H19 A3.6 3.6 0 0 1 15.4 41 Z"/>
    <path d="M13 16 H35 L32.6 41 A3.6 3.6 0 0 1 29 44.4 H19 A3.6 3.6 0 0 1 15.4 41 Z"/>
    <path class="ko" d="M14 22 H34 L33 31 H15 Z"/>
    </g>`,
  line: `
    <g data-part="lid">
    <path class="s ac" d="M14.6 7 H33.4 A2.6 2.6 0 0 1 36 9.6 V12.4 A2.6 2.6 0 0 1 33.4 15 H14.6 A2.6 2.6 0 0 1 12 12.4 V9.6 A2.6 2.6 0 0 1 14.6 7 Z"/>
    <path class="s ac" d="M26 3 H30 A2 2 0 0 1 32 5 V7 A2 2 0 0 1 30 9 H26 A2 2 0 0 1 24 7 V5 A2 2 0 0 1 26 3 Z"/>
    </g>
    <g data-part="mug">
    <path class="s" d="M13 16 H35 L32.6 41 A3.6 3.6 0 0 1 29 44.4 H19 A3.6 3.6 0 0 1 15.4 41 Z"/>
    <path class="s lt" d="M14 22 H34 L33 31 H15 Z"/>
    </g>`,
  pen: { 2: [42.2, 6.7] },
  parts: { lid: null, mug: null },
  motion: [
    { verb: "slide", part: "lid", by: [0, -3], hold: 50, sfx: "click" },
  ],
};
