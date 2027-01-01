// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "potty", label: "Potty", group: "Baby", story: "Big day today", color: "#FFBE2E", accent: "#FF8A3D",
  body: "plastic", size: 0.6,
  glass: { front: ["bowl"], back: ["back"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="back">
    <path class="sh" d="M29 5 H39 A4 4 0 0 1 43 9 V27 H30 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M29 5 H39 A4 4 0 0 1 43 9 V27 H30 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="bowl">
    <path class="sh" d="M4 24 H44 C44 32 40 36 35 37 V40 A4 4 0 0 1 31 44 H17 A4 4 0 0 1 13 40 V37 C8 36 4 32 4 24 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M4 24 H44 C44 32 40 36 35 37 V40 A4 4 0 0 1 31 44 H17 A4 4 0 0 1 13 40 V37 C8 36 4 32 4 24 Z" fill="#FFBE2E"/>
    <path d="M13 30 L25 30" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="back">
    <path class="gap" d="M29 5 H39 A4 4 0 0 1 43 9 V27 H30 Z"/>
    <path d="M29 5 H39 A4 4 0 0 1 43 9 V27 H30 Z"/>
    </g>
    <g data-part="bowl">
    <path class="gap" d="M4 24 H44 C44 32 40 36 35 37 V40 A4 4 0 0 1 31 44 H17 A4 4 0 0 1 13 40 V37 C8 36 4 32 4 24 Z"/>
    <path d="M4 24 H44 C44 32 40 36 35 37 V40 A4 4 0 0 1 31 44 H17 A4 4 0 0 1 13 40 V37 C8 36 4 32 4 24 Z"/>
    <path class="ko" d="M13 30.13 Q13 31.73 14.6 31.73 L23.4 31.73 Q25 31.73 25 30.13 L25 29.87 Q25 28.27 23.4 28.27 L14.6 28.27 Q13 28.27 13 29.87 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="back">
    <path class="s ac" d="M29 5 H39 A4 4 0 0 1 43 9 V27 H30 Z"/>
    </g>
    <g data-part="bowl">
    <path class="s" d="M4 24 H44 C44 32 40 36 35 37 V40 A4 4 0 0 1 31 44 H17 A4 4 0 0 1 13 40 V37 C8 36 4 32 4 24 Z"/>
    <path d="M13 30 L25 30"/>
    </g>
    </g>`,
  pen: { 1: [11.6, 7.4] },
  parts: { all: null, back: "all", bowl: "all" },
  motion: [
    { verb: "press", part: "all", depth: 1.8, sfx: "drip" },
  ],
};
