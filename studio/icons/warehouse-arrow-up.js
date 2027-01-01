// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "warehouse-arrow-up", label: "Warehouse arrow up", group: "Building actions", story: "Shutter moves, arrow darts", color: "#7C8DB5", accent: "#2FC274", accent2: "#FF8A3D",
  body: "metal", size: 7,
  glass: { front: ["mark"], back: ["base"], top: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="body">
    <path class="sh" d="M4 18 L24 6 L44 18 V44 H4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M4 18 L24 6 L44 18 V44 H4 Z" fill="#7C8DB5"/>
    <circle cx="24" cy="16.6" r="2.4" fill="#26315C"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M13.8 25 H34.2 A1.8 1.8 0 0 1 36 26.8 V42.2 A1.8 1.8 0 0 1 34.2 44 H13.8 A1.8 1.8 0 0 1 12 42.2 V26.8 A1.8 1.8 0 0 1 13.8 25 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M13.8 25 H34.2 A1.8 1.8 0 0 1 36 26.8 V42.2 A1.8 1.8 0 0 1 34.2 44 H13.8 A1.8 1.8 0 0 1 12 42.2 V26.8 A1.8 1.8 0 0 1 13.8 25 Z" fill="#FF8A3D"/>
    <path d="M14 31 L34 31 M14 37.4 L34 37.4" fill="none" stroke="#c16b3a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#2FC274"/>
    <path d="M35.6 38.7 Q37.05 38.7 37.05 37.25 L37.05 32.35 Q37.05 30.9 35.6 30.9 L35.6 30.9 Q34.15 30.9 34.15 32.35 L34.15 37.25 Q34.15 38.7 35.6 38.7 Z" fill="#fff"/>
    <path d="M32.1 34.2 Q33.13 35.23 34.15 34.2 L35.03 33.32 Q35.6 32.75 36.17 33.32 L37.05 34.2 Q38.07 35.23 39.1 34.2 L39.1 34.2 Q40.13 33.17 39.1 32.15 L36.17 29.22 Q35.6 28.65 35.03 29.22 L32.1 32.15 Q31.07 33.17 32.1 34.2 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="body">
    <path class="gap" d="M4 18 L24 6 L44 18 V44 H4 Z"/>
    <path d="M4 18 L24 6 L44 18 V44 H4 Z"/>
    <circle class="ko" cx="24" cy="16.6" r="2.4"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M13.8 25 H34.2 A1.8 1.8 0 0 1 36 26.8 V42.2 A1.8 1.8 0 0 1 34.2 44 H13.8 A1.8 1.8 0 0 1 12 42.2 V26.8 A1.8 1.8 0 0 1 13.8 25 Z"/>
    <path d="M13.8 25 H34.2 A1.8 1.8 0 0 1 36 26.8 V42.2 A1.8 1.8 0 0 1 34.2 44 H13.8 A1.8 1.8 0 0 1 12 42.2 V26.8 A1.8 1.8 0 0 1 13.8 25 Z"/>
    <path class="ko" d="M14 31.1 Q14 32.4 15.3 32.4 L32.7 32.4 Q34 32.4 34 31.1 L34 30.9 Q34 29.6 32.7 29.6 L15.3 29.6 Q14 29.6 14 30.9 Z"/>
    <path class="ko" d="M14 37.5 Q14 38.8 15.3 38.8 L32.7 38.8 Q34 38.8 34 37.5 L34 37.3 Q34 36 32.7 36 L15.3 36 Q14 36 14 37.3 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M35.6 38.7 Q37.05 38.7 37.05 37.25 L37.05 32.35 Q37.05 30.9 35.6 30.9 L35.6 30.9 Q34.15 30.9 34.15 32.35 L34.15 37.25 Q34.15 38.7 35.6 38.7 Z"/>
    <path class="ko" d="M32.1 34.2 Q33.13 35.23 34.15 34.2 L35.03 33.32 Q35.6 32.75 36.17 33.32 L37.05 34.2 Q38.07 35.23 39.1 34.2 L39.1 34.2 Q40.13 33.17 39.1 32.15 L36.17 29.22 Q35.6 28.65 35.03 29.22 L32.1 32.15 Q31.07 33.17 32.1 34.2 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="body">
    <path class="s" d="M4 18 L24 6 L44 18 V44 H4 Z"/>
    <circle class="dot" cx="24" cy="16.6" r="2.04"/>
    </g>
    <g data-part="top">
    <path class="s a2" d="M13.8 25 H34.2 A1.8 1.8 0 0 1 36 26.8 V42.2 A1.8 1.8 0 0 1 34.2 44 H13.8 A1.8 1.8 0 0 1 12 42.2 V26.8 A1.8 1.8 0 0 1 13.8 25 Z"/>
    <path d="M14 31 L34 31 M14 37.4 L34 37.4"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 38.7 L35.6 30.9 M32.1 34.2 L35.6 30.7 L39.1 34.2"/>
    </g>`,
  pen: { 0: [37.4, 7.4] },
  parts: { base: null, body: "base", top: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "latch", part: "base" },
    { part: "mark", verb: "slide", by: [0, -3.4], hold: 70, sfx: "rise", delay: 150 },
  ],
};
