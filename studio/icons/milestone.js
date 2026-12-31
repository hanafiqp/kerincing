// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "milestone", label: "Milestone", group: "Plans & scans", story: "Another one passed", color: "#FF8A3D", accent: "#2FC274",
  body: "stone", size: 1,
  glass: { front: ["stone"], back: ["path"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="path">
    <path class="sh" d="M4 44.3 A2.3 2.3 0 0 1 4 39.7 L44 39.7 A2.3 2.3 0 0 1 44 44.3 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M4 44.3 A2.3 2.3 0 0 1 4 39.7 L44 39.7 A2.3 2.3 0 0 1 44 44.3 Z" fill="#2FC274"/>
    </g>
    <g data-part="stone">
    <path class="sh" d="M11 41 V19 A13 13 0 0 1 37 19 V41 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M11 41 V19 A13 13 0 0 1 37 19 V41 Z" fill="#FF8A3D"/>
    <path d="M19 23 L23 27.4 L30 18.6" fill="none" stroke="#fff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="path">
    <path class="gap" d="M4 44.3 A2.3 2.3 0 0 1 4 39.7 L44 39.7 A2.3 2.3 0 0 1 44 44.3 Z"/>
    <path d="M4 44.3 A2.3 2.3 0 0 1 4 39.7 L44 39.7 A2.3 2.3 0 0 1 44 44.3 Z"/>
    </g>
    <g data-part="stone">
    <path class="gap" d="M11 41 V19 A13 13 0 0 1 37 19 V41 Z"/>
    <path d="M11 41 V19 A13 13 0 0 1 37 19 V41 Z"/>
    <path class="ko" d="M18.87 23.12 Q17.24 24.6 18.72 26.23 L22.58 30.47 Q23.12 31.06 23.62 30.44 L30.49 21.8 Q31.86 20.08 30.14 18.71 L29.86 18.49 Q28.14 17.12 26.77 18.84 L23.38 23.11 Q22.88 23.74 22.34 23.14 L21.82 22.57 Q20.76 21.4 19.59 22.46 Z"/>
    </g>`,
  line: `
    <g data-part="path">
    <path class="s ac" d="M4 44.3 A2.3 2.3 0 0 1 4 39.7 L44 39.7 A2.3 2.3 0 0 1 44 44.3 Z"/>
    </g>
    <g data-part="stone">
    <path class="s" d="M11 41 V19 A13 13 0 0 1 37 19 V41 Z"/>
    <path d="M19 23 L23 27.4 L30 18.6"/>
    </g>`,
  pen: { 0: "M3.2 42 L44.8 42", 1: [52.4, 7.4] },
  parts: { path: null, stone: null },
  motion: [
    { verb: "press", part: "stone", depth: 2, sfx: "chop" },
  ],
};
