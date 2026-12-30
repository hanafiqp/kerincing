// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "checkers", label: "Checkers", group: "Dice & chess", story: "Hops over and crowns", color: "#FF6B3D", accent: "#4B5BD6",
  body: "wood", size: 0.3,
  glass: { front: ["top"], back: ["low"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="low">
    <path class="sh" d="M5 30 C5 25 13.4 22 24 22 C34.6 22 43 25 43 30 V35 C43 40 34.6 43.6 24 43.6 C13.4 43.6 5 40 5 35 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M5 30 C5 25 13.4 22 24 22 C34.6 22 43 25 43 30 V35 C43 40 34.6 43.6 24 43.6 C13.4 43.6 5 40 5 35 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M5 14.6 C5 9 13.4 5.6 24 5.6 C34.6 5.6 43 9 43 14.6 V19 C43 24.6 34.6 28 24 28 C13.4 28 5 24.6 5 19 Z" fill="#c1543a" transform="translate(0 1.6)"/>
    <path d="M5 14.6 C5 9 13.4 5.6 24 5.6 C34.6 5.6 43 9 43 14.6 V19 C43 24.6 34.6 28 24 28 C13.4 28 5 24.6 5 19 Z" fill="#FF6B3D"/>
    <path d="M32 21.86 L29.47 23.04 L26.78 23.76 L24 24 L21.22 23.76 L18.53 23.04 L16 21.86" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="low">
    <path class="gap" d="M5 30 C5 25 13.4 22 24 22 C34.6 22 43 25 43 30 V35 C43 40 34.6 43.6 24 43.6 C13.4 43.6 5 40 5 35 Z"/>
    <path d="M5 30 C5 25 13.4 22 24 22 C34.6 22 43 25 43 30 V35 C43 40 34.6 43.6 24 43.6 C13.4 43.6 5 40 5 35 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M5 14.6 C5 9 13.4 5.6 24 5.6 C34.6 5.6 43 9 43 14.6 V19 C43 24.6 34.6 28 24 28 C13.4 28 5 24.6 5 19 Z"/>
    <path d="M5 14.6 C5 9 13.4 5.6 24 5.6 C34.6 5.6 43 9 43 14.6 V19 C43 24.6 34.6 28 24 28 C13.4 28 5 24.6 5 19 Z"/>
    <path class="ko" d="M31.96 21.76 Q31.41 20.58 30.23 21.13 L29.72 21.37 Q28.99 21.71 28.22 21.92 L27.31 22.16 Q26.53 22.37 25.74 22.44 L24.8 22.52 Q24 22.59 23.2 22.52 L22.26 22.44 Q21.47 22.37 20.69 22.16 L19.78 21.92 Q19.01 21.71 18.28 21.37 L17.77 21.13 Q16.59 20.58 16.04 21.76 L15.96 21.95 Q15.41 23.13 16.58 23.68 L17.32 24.02 Q18.05 24.36 18.82 24.57 L20.2 24.94 Q20.98 25.14 21.77 25.21 L23.2 25.34 Q24 25.41 24.8 25.34 L26.23 25.21 Q27.02 25.14 27.8 24.94 L29.18 24.57 Q29.95 24.36 30.68 24.02 L31.42 23.68 Q32.59 23.13 32.04 21.95 Z"/>
    </g>`,
  line: `
    <g data-part="low">
    <path class="s ac" d="M5 30 C5 25 13.4 22 24 22 C34.6 22 43 25 43 30 V35 C43 40 34.6 43.6 24 43.6 C13.4 43.6 5 40 5 35 Z"/>
    </g>
    <g data-part="top">
    <path class="s" d="M5 14.6 C5 9 13.4 5.6 24 5.6 C34.6 5.6 43 9 43 14.6 V19 C43 24.6 34.6 28 24 28 C13.4 28 5 24.6 5 19 Z"/>
    <path d="M32 21.86 L29.47 23.04 L26.78 23.76 L24 24 L21.22 23.76 L18.53 23.04 L16 21.86"/>
    </g>`,
  pen: { 0: [45.8, 7], 1: [33.2, 7] },
  parts: { low: null, top: null },
  motion: [
    { verb: "slide", part: "top", by: [0, -4], hold: 50, sfx: "chop" },
  ],
};
