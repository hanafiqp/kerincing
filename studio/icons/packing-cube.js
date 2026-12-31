// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "packing-cube", label: "Packing cube", group: "Trips", story: "Rolled, folded, zipped", color: "#16B8C4", accent: "#FF8A3D",
  body: "cloth", size: 0.4,
  glass: { front: ["cube"], back: ["tab"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tab">
    <path class="sh" d="M39 12 H43 A2 2 0 0 1 45 14 V16 A2 2 0 0 1 43 18 H39 A2 2 0 0 1 37 16 V14 A2 2 0 0 1 39 12 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M39 12 H43 A2 2 0 0 1 45 14 V16 A2 2 0 0 1 43 18 H39 A2 2 0 0 1 37 16 V14 A2 2 0 0 1 39 12 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="cube">
    <path class="sh" d="M10 9 H36 A6 6 0 0 1 42 15 V36 A6 6 0 0 1 36 42 H10 A6 6 0 0 1 4 36 V15 A6 6 0 0 1 10 9 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M10 9 H36 A6 6 0 0 1 42 15 V36 A6 6 0 0 1 36 42 H10 A6 6 0 0 1 4 36 V15 A6 6 0 0 1 10 9 Z" fill="#16B8C4"/>
    <path d="M14.6 24 H31.4 A2.6 2.6 0 0 1 34 26.6 V32.4 A2.6 2.6 0 0 1 31.4 35 H14.6 A2.6 2.6 0 0 1 12 32.4 V26.6 A2.6 2.6 0 0 1 14.6 24 Z" fill="#cceff2"/>
    <path d="M9.6 17 L36 17" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tab">
    <path class="gap" d="M39 12 H43 A2 2 0 0 1 45 14 V16 A2 2 0 0 1 43 18 H39 A2 2 0 0 1 37 16 V14 A2 2 0 0 1 39 12 Z"/>
    <path d="M39 12 H43 A2 2 0 0 1 45 14 V16 A2 2 0 0 1 43 18 H39 A2 2 0 0 1 37 16 V14 A2 2 0 0 1 39 12 Z"/>
    </g>
    <g data-part="cube">
    <path class="gap" d="M10 9 H36 A6 6 0 0 1 42 15 V36 A6 6 0 0 1 36 42 H10 A6 6 0 0 1 4 36 V15 A6 6 0 0 1 10 9 Z"/>
    <path d="M10 9 H36 A6 6 0 0 1 42 15 V36 A6 6 0 0 1 36 42 H10 A6 6 0 0 1 4 36 V15 A6 6 0 0 1 10 9 Z"/>
    <path class="ko" d="M14.6 24 H31.4 A2.6 2.6 0 0 1 34 26.6 V32.4 A2.6 2.6 0 0 1 31.4 35 H14.6 A2.6 2.6 0 0 1 12 32.4 V26.6 A2.6 2.6 0 0 1 14.6 24 Z"/>
    <path class="ko" d="M9.6 17.12 Q9.6 18.62 11.1 18.62 L34.5 18.62 Q36 18.62 36 17.12 L36 16.88 Q36 15.38 34.5 15.38 L11.1 15.38 Q9.6 15.38 9.6 16.88 Z"/>
    </g>`,
  line: `
    <g data-part="tab">
    <path class="s ac" d="M39 12 H43 A2 2 0 0 1 45 14 V16 A2 2 0 0 1 43 18 H39 A2 2 0 0 1 37 16 V14 A2 2 0 0 1 39 12 Z"/>
    </g>
    <g data-part="cube">
    <path class="s" d="M10 9 H36 A6 6 0 0 1 42 15 V36 A6 6 0 0 1 36 42 H10 A6 6 0 0 1 4 36 V15 A6 6 0 0 1 10 9 Z"/>
    <path class="s lt" d="M14.6 24 H31.4 A2.6 2.6 0 0 1 34 26.6 V32.4 A2.6 2.6 0 0 1 31.4 35 H14.6 A2.6 2.6 0 0 1 12 32.4 V26.6 A2.6 2.6 0 0 1 14.6 24 Z"/>
    <path d="M9.6 17 L36 17"/>
    </g>`,
  pen: { 1: [15.2, 7.4] },
  parts: { tab: null, cube: null },
  motion: [
    { verb: "slide", part: "tab", by: [-4, 0], hold: 120, sfx: "clasp" },
  ],
};
