// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cendol", label: "Cendol", group: "More food", story: "Green, brown and iced", color: "#2FC274", accent: "#FF5263",
  body: "glass", size: 0.4,
  glass: { front: ["glass"], back: ["straw"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="straw">
    <path class="sh" d="M28.1 14.03 Q29.83 14.53 30.32 12.8 L31.99 7.04 Q32.43 5.5 34.03 5.5 L36.2 5.5 Q38 5.5 38 3.7 L38 3.5 Q38 1.7 36.2 1.7 L31.17 1.7 Q29.57 1.7 29.13 3.24 L26.67 11.74 Q26.17 13.47 27.9 13.97 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M28.1 14.03 Q29.83 14.53 30.32 12.8 L31.99 7.04 Q32.43 5.5 34.03 5.5 L36.2 5.5 Q38 5.5 38 3.7 L38 3.5 Q38 1.7 36.2 1.7 L31.17 1.7 Q29.57 1.7 29.13 3.24 L26.67 11.74 Q26.17 13.47 27.9 13.97 Z" fill="#FF5263"/>
    </g>
    <g data-part="glass">
    <path class="sh" d="M9 13 H39 L35.4 41 A3.6 3.6 0 0 1 31.8 44.4 H16.2 A3.6 3.6 0 0 1 12.6 41 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M9 13 H39 L35.4 41 A3.6 3.6 0 0 1 31.8 44.4 H16.2 A3.6 3.6 0 0 1 12.6 41 Z" fill="#2FC274"/>
    <path d="M12.4 13 H35.6 L34.8 21 H13.2 Z" fill="#d1f2e0"/>
    <path d="M17.4 27 L20.4 31 M26 26.6 L23.4 31 M30.6 29 L28.4 34 M18.6 36 L22 38" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="straw">
    <path class="gap" d="M28.1 14.03 Q29.83 14.53 30.32 12.8 L31.99 7.04 Q32.43 5.5 34.03 5.5 L36.2 5.5 Q38 5.5 38 3.7 L38 3.5 Q38 1.7 36.2 1.7 L31.17 1.7 Q29.57 1.7 29.13 3.24 L26.67 11.74 Q26.17 13.47 27.9 13.97 Z"/>
    <path d="M28.1 14.03 Q29.83 14.53 30.32 12.8 L31.99 7.04 Q32.43 5.5 34.03 5.5 L36.2 5.5 Q38 5.5 38 3.7 L38 3.5 Q38 1.7 36.2 1.7 L31.17 1.7 Q29.57 1.7 29.13 3.24 L26.67 11.74 Q26.17 13.47 27.9 13.97 Z"/>
    </g>
    <g data-part="glass">
    <path class="gap" d="M9 13 H39 L35.4 41 A3.6 3.6 0 0 1 31.8 44.4 H16.2 A3.6 3.6 0 0 1 12.6 41 Z"/>
    <path d="M9 13 H39 L35.4 41 A3.6 3.6 0 0 1 31.8 44.4 H16.2 A3.6 3.6 0 0 1 12.6 41 Z"/>
    <path class="ko" d="M12.4 13 H35.6 L34.8 21 H13.2 Z"/>
    <path class="ko" d="M17.31 27.07 Q16.19 27.91 17.03 29.03 L18.35 30.79 Q19.19 31.91 20.31 31.07 L20.49 30.93 Q21.61 30.09 20.77 28.97 L19.45 27.21 Q18.61 26.09 17.49 26.93 Z"/>
    <path class="ko" d="M25.9 26.54 Q24.7 25.83 23.99 27.04 L22.81 29.03 Q22.1 30.23 23.3 30.94 L23.5 31.06 Q24.7 31.77 25.41 30.56 L26.59 28.57 Q27.3 27.37 26.1 26.66 Z"/>
    <path class="ko" d="M30.5 28.95 Q29.22 28.39 28.65 29.67 L27.58 32.11 Q27.02 33.39 28.3 33.95 L28.5 34.05 Q29.78 34.61 30.35 33.33 L31.42 30.89 Q31.98 29.61 30.7 29.05 Z"/>
    <path class="ko" d="M18.54 36.1 Q17.83 37.3 19.04 38.01 L20.03 38.59 Q21.23 39.3 21.94 38.1 L22.06 37.9 Q22.77 36.7 21.56 35.99 L20.57 35.41 Q19.37 34.7 18.66 35.9 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="straw">
    <path class="s ac" d="M28.1 14.03 Q29.83 14.53 30.32 12.8 L31.99 7.04 Q32.43 5.5 34.03 5.5 L36.2 5.5 Q38 5.5 38 3.7 L38 3.5 Q38 1.7 36.2 1.7 L31.17 1.7 Q29.57 1.7 29.13 3.24 L26.67 11.74 Q26.17 13.47 27.9 13.97 Z"/>
    </g>
    <g data-part="glass">
    <path class="s" d="M9 13 H39 L35.4 41 A3.6 3.6 0 0 1 31.8 44.4 H16.2 A3.6 3.6 0 0 1 12.6 41 Z"/>
    <path class="s lt" d="M12.4 13 H35.6 L34.8 21 H13.2 Z"/>
    <path d="M17.4 27 L20.4 31 M26 26.6 L23.4 31 M30.6 29 L28.4 34 M18.6 36 L22 38"/>
    </g>
    </g>`,
  pen: { 0: "M28 14 L30.28 6.1 Q31 3.6 33.6 3.6 L38 3.6", 1: [45.2, 7.4] },
  parts: { all: null, straw: "all", glass: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "ice" },
  ],
};
