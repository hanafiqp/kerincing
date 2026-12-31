// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "spring-roll", label: "Spring roll", group: "More food", story: "Crackles at the first bite", color: "#FF8A3D", accent: "#2FC274",
  body: "food", size: 0.2,
  glass: { front: ["roll"], back: ["greens"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="greens">
    <path class="sh" d="M30.4 14 A5 5 0 1 0 40.4 14 A5 5 0 1 0 30.4 14 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M30.4 14 A5 5 0 1 0 40.4 14 A5 5 0 1 0 30.4 14 Z" fill="#2FC274"/>
    <path class="sh" d="M35 9.6 A4 4 0 1 0 43 9.6 A4 4 0 1 0 35 9.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M35 9.6 A4 4 0 1 0 43 9.6 A4 4 0 1 0 35 9.6 Z" fill="#2FC274"/>
    </g>
    <g data-part="roll">
    <path class="sh" d="M8.82 26.4 L27.97 10.33 A6 6 -40 0 1 36.42 11.07 L37.71 12.6 A6 6 -40 0 1 36.97 21.06 L17.82 37.13 A6 6 -40 0 1 9.36 36.39 L8.08 34.85 A6 6 -40 0 1 8.82 26.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M8.82 26.4 L27.97 10.33 A6 6 -40 0 1 36.42 11.07 L37.71 12.6 A6 6 -40 0 1 36.97 21.06 L17.82 37.13 A6 6 -40 0 1 9.36 36.39 L8.08 34.85 A6 6 -40 0 1 8.82 26.4 Z" fill="#FF8A3D"/>
    <path d="M10.99 25.88 L22.41 31.71 M19.42 18.81 L30.83 24.64" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="greens">
    <path class="gap" d="M30.4 14 A5 5 0 1 0 40.4 14 A5 5 0 1 0 30.4 14 Z"/>
    <path d="M30.4 14 A5 5 0 1 0 40.4 14 A5 5 0 1 0 30.4 14 Z"/>
    <path class="gap" d="M35 9.6 A4 4 0 1 0 43 9.6 A4 4 0 1 0 35 9.6 Z"/>
    <path d="M35 9.6 A4 4 0 1 0 43 9.6 A4 4 0 1 0 35 9.6 Z"/>
    </g>
    <g data-part="roll">
    <path class="gap" d="M8.82 26.4 L27.97 10.33 A6 6 -40 0 1 36.42 11.07 L37.71 12.6 A6 6 -40 0 1 36.97 21.06 L17.82 37.13 A6 6 -40 0 1 9.36 36.39 L8.08 34.85 A6 6 -40 0 1 8.82 26.4 Z"/>
    <path d="M8.82 26.4 L27.97 10.33 A6 6 -40 0 1 36.42 11.07 L37.71 12.6 A6 6 -40 0 1 36.97 21.06 L17.82 37.13 A6 6 -40 0 1 9.36 36.39 L8.08 34.85 A6 6 -40 0 1 8.82 26.4 Z"/>
    <path class="ko" d="M10.94 25.99 Q10.26 27.33 11.59 28.01 L20.33 32.47 Q21.67 33.15 22.35 31.81 L22.46 31.6 Q23.14 30.26 21.81 29.58 L13.06 25.12 Q11.73 24.44 11.05 25.78 Z"/>
    <path class="ko" d="M19.36 18.92 Q18.68 20.25 20.02 20.94 L28.76 25.4 Q30.1 26.08 30.78 24.74 L30.89 24.53 Q31.57 23.19 30.23 22.51 L21.49 18.05 Q20.15 17.37 19.47 18.7 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="greens">
    <path class="s ac" d="M30.4 14 A5 5 0 1 0 40.4 14 A5 5 0 1 0 30.4 14 Z"/>
    <path class="s ac" d="M35 9.6 A4 4 0 1 0 43 9.6 A4 4 0 1 0 35 9.6 Z"/>
    </g>
    <g data-part="roll">
    <path class="s" d="M8.82 26.4 L27.97 10.33 A6 6 -40 0 1 36.42 11.07 L37.71 12.6 A6 6 -40 0 1 36.97 21.06 L17.82 37.13 A6 6 -40 0 1 9.36 36.39 L8.08 34.85 A6 6 -40 0 1 8.82 26.4 Z"/>
    <path d="M10.99 25.88 L22.41 31.71 M19.42 18.81 L30.83 24.64"/>
    </g>
    </g>`,
  pen: { 2: [18.2, 6.6] },
  parts: { all: null, greens: "all", roll: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "crunch" },
  ],
};
