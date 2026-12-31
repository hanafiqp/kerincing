// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "snorkel-mask", label: "Snorkel mask", group: "Trips", story: "Clears the water", color: "#16B8C4", accent: "#FF8A3D",
  body: "rubber", size: 0.4,
  glass: { front: ["mask"], back: ["tube"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="tube">
    <path class="sh" d="M40.9 4 Q38.5 4 38.5 6.4 L38.5 26.28 Q38.5 29.85 35.79 32.18 L35.38 32.52 Q33.08 34.5 30.04 34.5 L29.4 34.5 Q27 34.5 27 36.9 L27 37.1 Q27 39.5 29.4 39.5 L30.96 39.5 Q34.92 39.5 37.93 36.92 L39.21 35.82 Q43.5 32.15 43.5 26.5 L43.5 6.4 Q43.5 4 41.1 4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M40.9 4 Q38.5 4 38.5 6.4 L38.5 26.28 Q38.5 29.85 35.79 32.18 L35.38 32.52 Q33.08 34.5 30.04 34.5 L29.4 34.5 Q27 34.5 27 36.9 L27 37.1 Q27 39.5 29.4 39.5 L30.96 39.5 Q34.92 39.5 37.93 36.92 L39.21 35.82 Q43.5 32.15 43.5 26.5 L43.5 6.4 Q43.5 4 41.1 4 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="mask">
    <path class="sh" d="M11.6 12 H27.6 A8 8 0 0 1 35.6 20 V26 A8 8 0 0 1 27.6 34 H11.6 A8 8 0 0 1 3.6 26 V20 A8 8 0 0 1 11.6 12 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M11.6 12 H27.6 A8 8 0 0 1 35.6 20 V26 A8 8 0 0 1 27.6 34 H11.6 A8 8 0 0 1 3.6 26 V20 A8 8 0 0 1 11.6 12 Z" fill="#16B8C4"/>
    <path d="M9 17 H30 V25 A4 4 0 0 1 26 29 H24 L19.6 24 L15 29 H13 A4 4 0 0 1 9 25 Z" fill="#cceff2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="tube">
    <path class="gap" d="M40.9 4 Q38.5 4 38.5 6.4 L38.5 26.28 Q38.5 29.85 35.79 32.18 L35.38 32.52 Q33.08 34.5 30.04 34.5 L29.4 34.5 Q27 34.5 27 36.9 L27 37.1 Q27 39.5 29.4 39.5 L30.96 39.5 Q34.92 39.5 37.93 36.92 L39.21 35.82 Q43.5 32.15 43.5 26.5 L43.5 6.4 Q43.5 4 41.1 4 Z"/>
    <path d="M40.9 4 Q38.5 4 38.5 6.4 L38.5 26.28 Q38.5 29.85 35.79 32.18 L35.38 32.52 Q33.08 34.5 30.04 34.5 L29.4 34.5 Q27 34.5 27 36.9 L27 37.1 Q27 39.5 29.4 39.5 L30.96 39.5 Q34.92 39.5 37.93 36.92 L39.21 35.82 Q43.5 32.15 43.5 26.5 L43.5 6.4 Q43.5 4 41.1 4 Z"/>
    </g>
    <g data-part="mask">
    <path class="gap" d="M11.6 12 H27.6 A8 8 0 0 1 35.6 20 V26 A8 8 0 0 1 27.6 34 H11.6 A8 8 0 0 1 3.6 26 V20 A8 8 0 0 1 11.6 12 Z"/>
    <path d="M11.6 12 H27.6 A8 8 0 0 1 35.6 20 V26 A8 8 0 0 1 27.6 34 H11.6 A8 8 0 0 1 3.6 26 V20 A8 8 0 0 1 11.6 12 Z"/>
    <path class="ko" d="M9 17 H30 V25 A4 4 0 0 1 26 29 H24 L19.6 24 L15 29 H13 A4 4 0 0 1 9 25 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="tube">
    <path class="s ac" d="M40.9 4 Q38.5 4 38.5 6.4 L38.5 26.28 Q38.5 29.85 35.79 32.18 L35.38 32.52 Q33.08 34.5 30.04 34.5 L29.4 34.5 Q27 34.5 27 36.9 L27 37.1 Q27 39.5 29.4 39.5 L30.96 39.5 Q34.92 39.5 37.93 36.92 L39.21 35.82 Q43.5 32.15 43.5 26.5 L43.5 6.4 Q43.5 4 41.1 4 Z"/>
    </g>
    <g data-part="mask">
    <path class="s" d="M11.6 12 H27.6 A8 8 0 0 1 35.6 20 V26 A8 8 0 0 1 27.6 34 H11.6 A8 8 0 0 1 3.6 26 V20 A8 8 0 0 1 11.6 12 Z"/>
    <path class="s lt" d="M9 17 H30 V25 A4 4 0 0 1 26 29 H24 L19.6 24 L15 29 H13 A4 4 0 0 1 9 25 Z"/>
    </g>
    </g>`,
  pen: { 0: "M41 4 L41 26.39 Q41 31 37.5 34 L36.66 34.72 Q34 37 30.5 37 L27 37", 1: [20.6, 6.7] },
  parts: { all: null, tube: "all", mask: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -3], hold: 50, sfx: "bubble" },
  ],
};
