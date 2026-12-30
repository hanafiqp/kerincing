// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mango", label: "Mango", group: "Fruits & vegetables", story: "Ripens and drops", color: "#FF8A3D", accent: "#2FC274",
  body: "food", size: 0.4,
  glass: { front: ["fruit"], back: ["leaf"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="leaf">
    <path class="sh" d="M29 9.6 C28 4 33 1.8 39.4 3 C39.6 8.4 35 11 29 9.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M29 9.6 C28 4 33 1.8 39.4 3 C39.6 8.4 35 11 29 9.6 Z" fill="#2FC274"/>
    </g>
    <g data-part="fruit">
    <path class="sh" d="M29 8 C37 8 44 14 43.6 23 C43 34 33 43.6 21 43.6 C11 43.6 4.4 38 4.4 30.6 C4.4 24 10 23 15 18 C19.4 13.4 22 8 29 8 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M29 8 C37 8 44 14 43.6 23 C43 34 33 43.6 21 43.6 C11 43.6 4.4 38 4.4 30.6 C4.4 24 10 23 15 18 C19.4 13.4 22 8 29 8 Z" fill="#FF8A3D"/>
    <path d="M31.2 13.26 L32.97 14.5 L34.5 16.03 L35.74 17.8 L36.65 19.76 L37.21 21.85 L37.4 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="leaf">
    <path class="gap" d="M29 9.6 C28 4 33 1.8 39.4 3 C39.6 8.4 35 11 29 9.6 Z"/>
    <path d="M29 9.6 C28 4 33 1.8 39.4 3 C39.6 8.4 35 11 29 9.6 Z"/>
    </g>
    <g data-part="fruit">
    <path class="gap" d="M29 8 C37 8 44 14 43.6 23 C43 34 33 43.6 21 43.6 C11 43.6 4.4 38 4.4 30.6 C4.4 24 10 23 15 18 C19.4 13.4 22 8 29 8 Z"/>
    <path d="M29 8 C37 8 44 14 43.6 23 C43 34 33 43.6 21 43.6 C11 43.6 4.4 38 4.4 30.6 C4.4 24 10 23 15 18 C19.4 13.4 22 8 29 8 Z"/>
    <path class="ko" d="M30.79 13.85 Q30.21 14.68 31.03 15.25 L31.2 15.37 Q31.86 15.83 32.42 16.4 L32.6 16.58 Q33.17 17.14 33.63 17.8 L33.78 18.01 Q34.24 18.67 34.57 19.39 L34.68 19.63 Q35.02 20.35 35.23 21.12 L35.3 21.38 Q35.5 22.15 35.57 22.94 L35.59 23.15 Q35.68 24.15 36.68 24.06 L37.97 23.95 Q39.12 23.85 39.02 22.7 L38.99 22.34 Q38.92 21.55 38.71 20.77 L38.49 19.94 Q38.28 19.17 37.94 18.44 L37.58 17.66 Q37.24 16.93 36.78 16.28 L36.29 15.57 Q35.83 14.91 35.26 14.35 L34.65 13.74 Q34.09 13.17 33.43 12.71 L33.14 12.51 Q32.19 11.85 31.53 12.79 Z"/>
    </g>`,
  line: `
    <g data-part="leaf">
    <path class="s ac" d="M29 9.6 C28 4 33 1.8 39.4 3 C39.6 8.4 35 11 29 9.6 Z"/>
    </g>
    <g data-part="fruit">
    <path class="s" d="M29 8 C37 8 44 14 43.6 23 C43 34 33 43.6 21 43.6 C11 43.6 4.4 38 4.4 30.6 C4.4 24 10 23 15 18 C19.4 13.4 22 8 29 8 Z"/>
    <path d="M31.2 13.26 L32.97 14.5 L34.5 16.03 L35.74 17.8 L36.65 19.76 L37.21 21.85 L37.4 24"/>
    </g>`,
  pen: { 0: "M36.04 3.08 L34.97 5.82 L29.7 7.55", 1: [11.6, 7.4] },
  parts: { leaf: null, fruit: null },
  motion: [
    { verb: "slide", part: "fruit", by: [0, 3.4], hold: 50, sfx: "drop" },
    { verb: "ring", part: "leaf", pivot: [29, 9], amp: 14, cycles: 2, tone: "none", sfx: "none" },
  ],
};
