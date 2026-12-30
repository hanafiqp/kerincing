// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "virtual-machine", label: "Virtual machine", group: "Infrastructure", story: "A computer in a computer", color: "#16B8C4", accent: "#FF8A3D",
  body: "ui", size: 1,
  glass: { front: ["screen"], back: ["inner"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="screen">
    <path class="sh" d="M8.6 4 H39.4 A5 5 0 0 1 44.4 9 V30 A5 5 0 0 1 39.4 35 H8.6 A5 5 0 0 1 3.6 30 V9 A5 5 0 0 1 8.6 4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M8.6 4 H39.4 A5 5 0 0 1 44.4 9 V30 A5 5 0 0 1 39.4 35 H8.6 A5 5 0 0 1 3.6 30 V9 A5 5 0 0 1 8.6 4 Z" fill="#16B8C4"/>
    <path class="sh" d="M21 34 A3 3 0 0 1 27 34 L27 43 A3 3 0 0 1 21 43 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M21 34 A3 3 0 0 1 27 34 L27 43 A3 3 0 0 1 21 43 Z" fill="#16B8C4"/>
    <path class="sh" d="M14 45.3 A2.3 2.3 0 0 1 14 40.7 L34 40.7 A2.3 2.3 0 0 1 34 45.3 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M14 45.3 A2.3 2.3 0 0 1 14 40.7 L34 40.7 A2.3 2.3 0 0 1 34 45.3 Z" fill="#16B8C4"/>
    </g>
    <g data-part="inner">
    <path class="sh" d="M16 11 H32 A3 3 0 0 1 35 14 V25 A3 3 0 0 1 32 28 H16 A3 3 0 0 1 13 25 V14 A3 3 0 0 1 16 11 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M16 11 H32 A3 3 0 0 1 35 14 V25 A3 3 0 0 1 32 28 H16 A3 3 0 0 1 13 25 V14 A3 3 0 0 1 16 11 Z" fill="#FF8A3D"/>
    <path d="M18 19.4 L30 19.4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="screen">
    <path class="gap" d="M8.6 4 H39.4 A5 5 0 0 1 44.4 9 V30 A5 5 0 0 1 39.4 35 H8.6 A5 5 0 0 1 3.6 30 V9 A5 5 0 0 1 8.6 4 Z"/>
    <path d="M8.6 4 H39.4 A5 5 0 0 1 44.4 9 V30 A5 5 0 0 1 39.4 35 H8.6 A5 5 0 0 1 3.6 30 V9 A5 5 0 0 1 8.6 4 Z"/>
    <path class="gap" d="M21 34 A3 3 0 0 1 27 34 L27 43 A3 3 0 0 1 21 43 Z"/>
    <path d="M21 34 A3 3 0 0 1 27 34 L27 43 A3 3 0 0 1 21 43 Z"/>
    <path class="gap" d="M14 45.3 A2.3 2.3 0 0 1 14 40.7 L34 40.7 A2.3 2.3 0 0 1 34 45.3 Z"/>
    <path d="M14 45.3 A2.3 2.3 0 0 1 14 40.7 L34 40.7 A2.3 2.3 0 0 1 34 45.3 Z"/>
    </g>
    <g data-part="inner">
    <path class="gap" d="M16 11 H32 A3 3 0 0 1 35 14 V25 A3 3 0 0 1 32 28 H16 A3 3 0 0 1 13 25 V14 A3 3 0 0 1 16 11 Z"/>
    <path d="M16 11 H32 A3 3 0 0 1 35 14 V25 A3 3 0 0 1 32 28 H16 A3 3 0 0 1 13 25 V14 A3 3 0 0 1 16 11 Z"/>
    <path class="ko" d="M18 19.52 Q18 21.02 19.5 21.02 L28.5 21.02 Q30 21.02 30 19.52 L30 19.28 Q30 17.78 28.5 17.78 L19.5 17.78 Q18 17.78 18 19.28 Z"/>
    </g>`,
  line: `
    <g data-part="screen">
    <path class="s" d="M8.6 4 H39.4 A5 5 0 0 1 44.4 9 V30 A5 5 0 0 1 39.4 35 H8.6 A5 5 0 0 1 3.6 30 V9 A5 5 0 0 1 8.6 4 Z"/>
    <path class="s" d="M21 34 A3 3 0 0 1 27 34 L27 43 A3 3 0 0 1 21 43 Z"/>
    <path class="s" d="M14 45.3 A2.3 2.3 0 0 1 14 40.7 L34 40.7 A2.3 2.3 0 0 1 34 45.3 Z"/>
    </g>
    <g data-part="inner">
    <path class="s ac" d="M16 11 H32 A3 3 0 0 1 35 14 V25 A3 3 0 0 1 32 28 H16 A3 3 0 0 1 13 25 V14 A3 3 0 0 1 16 11 Z"/>
    <path d="M18 19.4 L30 19.4"/>
    </g>`,
  pen: { 0: [40.4, 7.4], 1: "M24 32.5 L24 44.5", 2: "M13.2 43 L34.8 43" },
  parts: { screen: null, inner: null },
  motion: [
    { verb: "pop", part: "inner", scale: 1.14, sfx: "click" },
  ],
};
