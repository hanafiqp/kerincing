// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dragon-egg", label: "Dragon egg", group: "Tales & fantasy", story: "It moved. Did it move?", color: "#16B8C4", accent: "#FF8A3D",
  body: "stone", size: 2,
  glass: { front: ["egg"], back: ["nest"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="nest">
    <path class="sh" d="M7 45.3 A2.7 2.7 0 0 1 7 39.9 L41 39.9 A2.7 2.7 0 0 1 41 45.3 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M7 45.3 A2.7 2.7 0 0 1 7 39.9 L41 39.9 A2.7 2.7 0 0 1 41 45.3 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="egg">
    <path class="sh" d="M24 3 C32 3 38 14 38 25 C38 35 32 41 24 41 C16 41 10 35 10 25 C10 14 16 3 24 3 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M24 3 C32 3 38 14 38 25 C38 35 32 41 24 41 C16 41 10 35 10 25 C10 14 16 3 24 3 Z" fill="#16B8C4"/>
    <path d="M17 15 L20.6 18 L24 15 L27.6 18 L31 15 M14 25 L19 28.6 L24 25 L29 28.6 L34 25 M18 34 L21 36 L24 34 L27 36 L30 34" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="nest">
    <path class="gap" d="M7 45.3 A2.7 2.7 0 0 1 7 39.9 L41 39.9 A2.7 2.7 0 0 1 41 45.3 Z"/>
    <path d="M7 45.3 A2.7 2.7 0 0 1 7 39.9 L41 39.9 A2.7 2.7 0 0 1 41 45.3 Z"/>
    </g>
    <g data-part="egg">
    <path class="gap" d="M24 3 C32 3 38 14 38 25 C38 35 32 41 24 41 C16 41 10 35 10 25 C10 14 16 3 24 3 Z"/>
    <path d="M24 3 C32 3 38 14 38 25 C38 35 32 41 24 41 C16 41 10 35 10 25 C10 14 16 3 24 3 Z"/>
    <path class="ko" d="M16.93 15.09 Q16.03 16.16 17.11 17.06 L20.01 19.48 Q20.63 19.99 21.23 19.46 L23.43 17.52 Q24.03 16.99 24.64 17.5 L27.01 19.48 Q27.63 19.99 28.23 19.46 L30.95 17.06 Q32 16.13 31.07 15.08 L30.93 14.92 Q30 13.87 28.95 14.79 L28.17 15.48 Q27.57 16.01 26.96 15.5 L24.59 13.52 Q23.97 13.01 23.37 13.54 L21.17 15.48 Q20.57 16.01 19.96 15.5 L19.04 14.73 Q17.97 13.84 17.07 14.91 Z"/>
    <path class="ko" d="M13.93 25.09 Q13.12 26.23 14.25 27.05 L18.35 30 Q19 30.46 19.65 30 L23.35 27.33 Q24 26.86 24.65 27.33 L28.35 30 Q29 30.46 29.65 30 L33.75 27.05 Q34.88 26.23 34.07 25.09 L33.93 24.91 Q33.12 23.77 31.98 24.59 L29.65 26.27 Q29 26.74 28.35 26.27 L24.65 23.6 Q24 23.14 23.35 23.6 L19.65 26.27 Q19 26.74 18.35 26.27 L16.02 24.59 Q14.88 23.77 14.07 24.91 Z"/>
    <path class="ko" d="M17.94 34.09 Q17.16 35.26 18.33 36.03 L20.33 37.37 Q21 37.82 21.67 37.37 L23.33 36.26 Q24 35.82 24.67 36.26 L26.33 37.37 Q27 37.82 27.67 37.37 L29.67 36.03 Q30.84 35.26 30.06 34.09 L29.88 33.82 Q29.16 32.74 28.08 33.46 L27.67 33.74 Q27 34.18 26.33 33.74 L24.67 32.63 Q24 32.18 23.33 32.63 L21.67 33.74 Q21 34.18 20.33 33.74 L19.92 33.46 Q18.84 32.74 18.12 33.82 Z"/>
    </g>`,
  line: `
    <g data-part="nest">
    <path class="s ac" d="M7 45.3 A2.7 2.7 0 0 1 7 39.9 L41 39.9 A2.7 2.7 0 0 1 41 45.3 Z"/>
    </g>
    <g data-part="egg">
    <path class="s" d="M24 3 C32 3 38 14 38 25 C38 35 32 41 24 41 C16 41 10 35 10 25 C10 14 16 3 24 3 Z"/>
    <path d="M17 15 L20.6 18 L24 15 L27.6 18 L31 15 M14 25 L19 28.6 L24 25 L29 28.6 L34 25 M18 34 L21 36 L24 34 L27 36 L30 34"/>
    </g>`,
  pen: { 0: "M5.8 42.6 L42.2 42.6", 1: [11.6, 7.2] },
  parts: { nest: null, egg: null },
  motion: [
    { verb: "ring", part: "egg", pivot: [24, 41], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "crack" },
  ],
};
