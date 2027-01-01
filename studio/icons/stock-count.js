// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "stock-count", label: "Stock count", group: "Stock & sales", story: "One, two, three, recount", color: "#16B8C4", accent: "#FF8A3D",
  body: "plastic", size: 1,
  glass: { front: ["pad"], back: ["goods"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="goods">
    <path class="sh" d="M5.8 30 H14.2 A2.8 2.8 0 0 1 17 32.8 V41.2 A2.8 2.8 0 0 1 14.2 44 H5.8 A2.8 2.8 0 0 1 3 41.2 V32.8 A2.8 2.8 0 0 1 5.8 30 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M5.8 30 H14.2 A2.8 2.8 0 0 1 17 32.8 V41.2 A2.8 2.8 0 0 1 14.2 44 H5.8 A2.8 2.8 0 0 1 3 41.2 V32.8 A2.8 2.8 0 0 1 5.8 30 Z" fill="#FF8A3D"/>
    <path class="sh" d="M21.8 30 H30.2 A2.8 2.8 0 0 1 33 32.8 V41.2 A2.8 2.8 0 0 1 30.2 44 H21.8 A2.8 2.8 0 0 1 19 41.2 V32.8 A2.8 2.8 0 0 1 21.8 30 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M21.8 30 H30.2 A2.8 2.8 0 0 1 33 32.8 V41.2 A2.8 2.8 0 0 1 30.2 44 H21.8 A2.8 2.8 0 0 1 19 41.2 V32.8 A2.8 2.8 0 0 1 21.8 30 Z" fill="#FF8A3D"/>
    <path class="sh" d="M13.8 14 H22.2 A2.8 2.8 0 0 1 25 16.8 V25.2 A2.8 2.8 0 0 1 22.2 28 H13.8 A2.8 2.8 0 0 1 11 25.2 V16.8 A2.8 2.8 0 0 1 13.8 14 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M13.8 14 H22.2 A2.8 2.8 0 0 1 25 16.8 V25.2 A2.8 2.8 0 0 1 22.2 28 H13.8 A2.8 2.8 0 0 1 11 25.2 V16.8 A2.8 2.8 0 0 1 13.8 14 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="pad">
    <path class="sh" d="M30 4 H41.4 A4 4 0 0 1 45.4 8 V27 A4 4 0 0 1 41.4 31 H30 A4 4 0 0 1 26 27 V8 A4 4 0 0 1 30 4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M30 4 H41.4 A4 4 0 0 1 45.4 8 V27 A4 4 0 0 1 41.4 31 H30 A4 4 0 0 1 26 27 V8 A4 4 0 0 1 30 4 Z" fill="#16B8C4"/>
    <path d="M32.08 13.16 L34.64 15.72 L39.28 10.28 M31 22.6 L40 22.6" fill="none" stroke="#fff" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="goods">
    <path class="gap" d="M5.8 30 H14.2 A2.8 2.8 0 0 1 17 32.8 V41.2 A2.8 2.8 0 0 1 14.2 44 H5.8 A2.8 2.8 0 0 1 3 41.2 V32.8 A2.8 2.8 0 0 1 5.8 30 Z"/>
    <path d="M5.8 30 H14.2 A2.8 2.8 0 0 1 17 32.8 V41.2 A2.8 2.8 0 0 1 14.2 44 H5.8 A2.8 2.8 0 0 1 3 41.2 V32.8 A2.8 2.8 0 0 1 5.8 30 Z"/>
    <path class="gap" d="M21.8 30 H30.2 A2.8 2.8 0 0 1 33 32.8 V41.2 A2.8 2.8 0 0 1 30.2 44 H21.8 A2.8 2.8 0 0 1 19 41.2 V32.8 A2.8 2.8 0 0 1 21.8 30 Z"/>
    <path d="M21.8 30 H30.2 A2.8 2.8 0 0 1 33 32.8 V41.2 A2.8 2.8 0 0 1 30.2 44 H21.8 A2.8 2.8 0 0 1 19 41.2 V32.8 A2.8 2.8 0 0 1 21.8 30 Z"/>
    <path class="gap" d="M13.8 14 H22.2 A2.8 2.8 0 0 1 25 16.8 V25.2 A2.8 2.8 0 0 1 22.2 28 H13.8 A2.8 2.8 0 0 1 11 25.2 V16.8 A2.8 2.8 0 0 1 13.8 14 Z"/>
    <path d="M13.8 14 H22.2 A2.8 2.8 0 0 1 25 16.8 V25.2 A2.8 2.8 0 0 1 22.2 28 H13.8 A2.8 2.8 0 0 1 11 25.2 V16.8 A2.8 2.8 0 0 1 13.8 14 Z"/>
    </g>
    <g data-part="pad">
    <path class="gap" d="M30 4 H41.4 A4 4 0 0 1 45.4 8 V27 A4 4 0 0 1 41.4 31 H30 A4 4 0 0 1 26 27 V8 A4 4 0 0 1 30 4 Z"/>
    <path d="M30 4 H41.4 A4 4 0 0 1 45.4 8 V27 A4 4 0 0 1 41.4 31 H30 A4 4 0 0 1 26 27 V8 A4 4 0 0 1 30 4 Z"/>
    <path class="ko" d="M32 13.24 Q30.97 14.27 32 15.29 L34.17 17.46 Q34.73 18.03 35.25 17.42 L39.53 12.4 Q40.47 11.3 39.37 10.36 L39.19 10.2 Q38.09 9.26 37.15 10.37 L35.07 12.81 Q34.55 13.41 33.98 12.85 L33.87 12.73 Q33.19 12.05 32.51 12.73 Z"/>
    <path class="ko" d="M31 22.72 Q31 24.17 32.45 24.17 L38.55 24.17 Q40 24.17 40 22.72 L40 22.48 Q40 21.03 38.55 21.03 L32.45 21.03 Q31 21.03 31 22.48 Z"/>
    </g>`,
  line: `
    <g data-part="goods">
    <path class="s ac" d="M5.8 30 H14.2 A2.8 2.8 0 0 1 17 32.8 V41.2 A2.8 2.8 0 0 1 14.2 44 H5.8 A2.8 2.8 0 0 1 3 41.2 V32.8 A2.8 2.8 0 0 1 5.8 30 Z"/>
    <path class="s ac" d="M21.8 30 H30.2 A2.8 2.8 0 0 1 33 32.8 V41.2 A2.8 2.8 0 0 1 30.2 44 H21.8 A2.8 2.8 0 0 1 19 41.2 V32.8 A2.8 2.8 0 0 1 21.8 30 Z"/>
    <path class="s ac" d="M13.8 14 H22.2 A2.8 2.8 0 0 1 25 16.8 V25.2 A2.8 2.8 0 0 1 22.2 28 H13.8 A2.8 2.8 0 0 1 11 25.2 V16.8 A2.8 2.8 0 0 1 13.8 14 Z"/>
    </g>
    <g data-part="pad">
    <path class="s" d="M30 4 H41.4 A4 4 0 0 1 45.4 8 V27 A4 4 0 0 1 41.4 31 H30 A4 4 0 0 1 26 27 V8 A4 4 0 0 1 30 4 Z"/>
    <path d="M32.08 13.16 L34.64 15.72 L39.28 10.28 M31 22.6 L40 22.6"/>
    </g>`,
  pen: { 3: [19.4, 6.3] },
  parts: { goods: null, pad: null },
  motion: [
    { verb: "slide", part: "goods", by: [0, -2], hold: 50, sfx: "count" },
    { verb: "pop", part: "pad", scale: 1.1, sfx: "none", delay: 130 },
  ],
};
