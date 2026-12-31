// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clipboard-question", label: "Clipboard question", group: "Desk & paper", story: "Still open", color: "#9B6BFF", accent: "#FF8A3D",
  body: "paper", size: 0.4,
  glass: { front: ["board"], back: [], top: ["clip"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="board">
    <path class="sh" d="M12 7 H36 A5 5 0 0 1 41 12 V39.4 A5 5 0 0 1 36 44.4 H12 A5 5 0 0 1 7 39.4 V12 A5 5 0 0 1 12 7 Z" fill="#7754c9" transform="translate(0 1.6)"/>
    <path d="M12 7 H36 A5 5 0 0 1 41 12 V39.4 A5 5 0 0 1 36 44.4 H12 A5 5 0 0 1 7 39.4 V12 A5 5 0 0 1 12 7 Z" fill="#9B6BFF"/>
    <path d="M19.08 20.73 L19.93 18.69 L21.58 17.22 L23.71 16.61 L25.89 16.97 L27.7 18.24 L28.79 20.17 L28.94 22.37 L28.12 24.43 L26.5 25.93 L24 28.6" fill="none" stroke="#fff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="24" cy="35.4" r="2.7" fill="#fff"/>
    </g>
    <g data-part="clip">
    <path class="sh" d="M18 2.8 H30 A3 3 0 0 1 33 5.8 V8.8 A3 3 0 0 1 30 11.8 H18 A3 3 0 0 1 15 8.8 V5.8 A3 3 0 0 1 18 2.8 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M18 2.8 H30 A3 3 0 0 1 33 5.8 V8.8 A3 3 0 0 1 30 11.8 H18 A3 3 0 0 1 15 8.8 V5.8 A3 3 0 0 1 18 2.8 Z" fill="#FF8A3D"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="board">
    <path class="gap" d="M12 7 H36 A5 5 0 0 1 41 12 V39.4 A5 5 0 0 1 36 44.4 H12 A5 5 0 0 1 7 39.4 V12 A5 5 0 0 1 12 7 Z"/>
    <path d="M12 7 H36 A5 5 0 0 1 41 12 V39.4 A5 5 0 0 1 36 44.4 H12 A5 5 0 0 1 7 39.4 V12 A5 5 0 0 1 12 7 Z"/>
    <path class="ko" d="M20.5 21.33 Q21.27 21.65 21.59 20.88 L21.69 20.63 Q21.91 20.11 22.34 19.73 L22.34 19.73 Q22.76 19.36 23.31 19.2 L23.31 19.2 Q23.85 19.04 24.41 19.13 L24.41 19.13 Q24.97 19.23 25.43 19.55 L25.43 19.55 Q25.9 19.88 26.18 20.37 L26.18 20.37 Q26.46 20.86 26.49 21.43 L26.49 21.43 Q26.53 22 26.32 22.52 L26.32 22.52 Q26.11 23.05 25.7 23.44 L25.41 23.7 Q24.82 24.24 24.28 24.83 L23.54 25.61 Q22.27 26.98 23.63 28.26 L24.43 29 Q25.73 30.22 26.96 28.92 L27.63 28.2 Q28.18 27.62 28.76 27.07 L29.55 26.35 Q30.13 25.81 30.43 25.06 L31.05 23.49 Q31.35 22.75 31.29 21.95 L31.18 20.27 Q31.12 19.47 30.73 18.77 L29.9 17.3 Q29.51 16.6 28.85 16.14 L27.47 15.17 Q26.81 14.72 26.02 14.58 L24.36 14.31 Q23.57 14.18 22.8 14.4 L21.18 14.87 Q20.41 15.09 19.81 15.62 L18.55 16.74 Q17.95 17.28 17.64 18.01 L17.42 18.54 Q16.89 19.81 18.15 20.34 Z"/>
    <circle class="ko" cx="24" cy="35.4" r="2.7"/>
    </g>
    <g data-part="clip">
    <path class="gap" d="M18 2.8 H30 A3 3 0 0 1 33 5.8 V8.8 A3 3 0 0 1 30 11.8 H18 A3 3 0 0 1 15 8.8 V5.8 A3 3 0 0 1 18 2.8 Z"/>
    <path d="M18 2.8 H30 A3 3 0 0 1 33 5.8 V8.8 A3 3 0 0 1 30 11.8 H18 A3 3 0 0 1 15 8.8 V5.8 A3 3 0 0 1 18 2.8 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="board">
    <path class="s" d="M12 7 H36 A5 5 0 0 1 41 12 V39.4 A5 5 0 0 1 36 44.4 H12 A5 5 0 0 1 7 39.4 V12 A5 5 0 0 1 12 7 Z"/>
    <path d="M19.08 20.73 L19.93 18.69 L21.58 17.22 L23.71 16.61 L25.89 16.97 L27.7 18.24 L28.79 20.17 L28.94 22.37 L28.12 24.43 L26.5 25.93 L24 28.6"/>
    <circle class="dot" cx="24" cy="35.4" r="2.29"/>
    </g>
    <g data-part="clip">
    <path class="s ac" d="M18 2.8 H30 A3 3 0 0 1 33 5.8 V8.8 A3 3 0 0 1 30 11.8 H18 A3 3 0 0 1 15 8.8 V5.8 A3 3 0 0 1 18 2.8 Z"/>
    </g>
    </g>`,
  pen: { 0: [33.2, 7.4] },
  parts: { all: null, board: "all", clip: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "query" },
  ],
};
