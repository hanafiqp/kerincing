// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clapperboard", label: "Clapperboard", group: "Photo & video", story: "Take one", color: "#5B6BD6",
  body: "wood", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="top">
    <path class="sh" d="M2.92 8.24 A2 2 -9 0 1 4.58 5.95 L40.14 .32 A2 2 -9 0 1 42.42 1.99 L43.68 9.89 L4.17 16.14 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M2.92 8.24 A2 2 -9 0 1 4.58 5.95 L40.14 .32 A2 2 -9 0 1 42.42 1.99 L43.68 9.89 L4.17 16.14 Z" fill="#5B6BD6"/>
    <path d="M14 12 L18 5.6 M25 10.4 L29 4 M35.6 8.6 L39.4 2.8" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="board">
    <path class="sh" d="M4 18 H44 V40 A3 3 0 0 1 41 43 H7 A3 3 0 0 1 4 40 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M4 18 H44 V40 A3 3 0 0 1 41 43 H7 A3 3 0 0 1 4 40 Z" fill="#5B6BD6"/>
    <path d="M11 27 L29 27 M11 35 L22 35" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="top">
    <path class="gap" d="M2.92 8.24 A2 2 -9 0 1 4.58 5.95 L40.14 .32 A2 2 -9 0 1 42.42 1.99 L43.68 9.89 L4.17 16.14 Z"/>
    <path d="M2.92 8.24 A2 2 -9 0 1 4.58 5.95 L40.14 .32 A2 2 -9 0 1 42.42 1.99 L43.68 9.89 L4.17 16.14 Z"/>
    <path class="ko" d="M14.12 12.07 Q15.56 12.97 16.46 11.53 L18.66 8.01 Q19.56 6.57 18.12 5.67 L17.88 5.53 Q16.44 4.63 15.54 6.07 L13.34 9.59 Q12.44 11.03 13.88 11.93 Z"/>
    <path class="ko" d="M25.12 10.47 Q26.56 11.37 27.46 9.93 L29.66 6.41 Q30.56 4.97 29.12 4.07 L28.88 3.93 Q27.44 3.03 26.54 4.47 L24.34 7.99 Q23.44 9.43 24.88 10.33 Z"/>
    <path class="ko" d="M35.71 8.67 Q37.14 9.61 38.07 8.18 L40 5.23 Q40.94 3.81 39.51 2.87 L39.29 2.73 Q37.86 1.79 36.93 3.22 L35 6.17 Q34.06 7.59 35.49 8.53 Z"/>
    </g>
    <g data-part="board">
    <path class="gap" d="M4 18 H44 V40 A3 3 0 0 1 41 43 H7 A3 3 0 0 1 4 40 Z"/>
    <path d="M4 18 H44 V40 A3 3 0 0 1 41 43 H7 A3 3 0 0 1 4 40 Z"/>
    <path class="ko" d="M11 27.13 Q11 28.73 12.6 28.73 L27.4 28.73 Q29 28.73 29 27.13 L29 26.87 Q29 25.27 27.4 25.27 L12.6 25.27 Q11 25.27 11 26.87 Z"/>
    <path class="ko" d="M11 35.13 Q11 36.73 12.6 36.73 L20.4 36.73 Q22 36.73 22 35.13 L22 34.87 Q22 33.27 20.4 33.27 L12.6 33.27 Q11 33.27 11 34.87 Z"/>
    </g>`,
  line: `
    <g data-part="top">
    <path class="s" d="M2.92 8.24 A2 2 -9 0 1 4.58 5.95 L40.14 .32 A2 2 -9 0 1 42.42 1.99 L43.68 9.89 L4.17 16.14 Z"/>
    <path d="M14 12 L18 5.6 M25 10.4 L29 4 M35.6 8.6 L39.4 2.8"/>
    </g>
    <g data-part="board">
    <path class="s" d="M4 18 H44 V40 A3 3 0 0 1 41 43 H7 A3 3 0 0 1 4 40 Z"/>
    <path d="M11 27 L29 27 M11 35 L22 35"/>
    </g>`,
  pen: { 0: [5, 6.9], 2: [41.6, 7.4] },
  parts: { top: null, board: null },
  motion: [
    { verb: "ring", part: "top", pivot: [5, 16], amp: -14, cycles: 1, tone: "none", sfx: "chop" },
  ],
};
