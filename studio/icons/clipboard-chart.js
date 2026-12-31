// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clipboard-chart", label: "Clipboard chart", group: "Desk & paper", story: "Up and to the right", color: "#4C8DFF", accent: "#FF8A3D",
  body: "paper", size: 0.4,
  glass: { front: ["board"], back: [], top: ["clip"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="board">
    <path class="sh" d="M12 7 H36 A5 5 0 0 1 41 12 V39.4 A5 5 0 0 1 36 44.4 H12 A5 5 0 0 1 7 39.4 V12 A5 5 0 0 1 12 7 Z" fill="#3c6ec9" transform="translate(0 1.6)"/>
    <path d="M12 7 H36 A5 5 0 0 1 41 12 V39.4 A5 5 0 0 1 36 44.4 H12 A5 5 0 0 1 7 39.4 V12 A5 5 0 0 1 12 7 Z" fill="#4C8DFF"/>
    <path d="M16 35 L16 29 M24 35 L24 24 M32 35 L32 19" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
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
    <path class="ko" d="M16.2 35 Q18.7 35 18.7 32.5 L18.7 31.5 Q18.7 29 16.2 29 L15.8 29 Q13.3 29 13.3 31.5 L13.3 32.5 Q13.3 35 15.8 35 Z"/>
    <path class="ko" d="M24.2 35 Q26.7 35 26.7 32.5 L26.7 26.5 Q26.7 24 24.2 24 L23.8 24 Q21.3 24 21.3 26.5 L21.3 32.5 Q21.3 35 23.8 35 Z"/>
    <path class="ko" d="M32.2 35 Q34.7 35 34.7 32.5 L34.7 21.5 Q34.7 19 32.2 19 L31.8 19 Q29.3 19 29.3 21.5 L29.3 32.5 Q29.3 35 31.8 35 Z"/>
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
    <path d="M16 35 L16 29 M24 35 L24 24 M32 35 L32 19"/>
    </g>
    <g data-part="clip">
    <path class="s ac" d="M18 2.8 H30 A3 3 0 0 1 33 5.8 V8.8 A3 3 0 0 1 30 11.8 H18 A3 3 0 0 1 15 8.8 V5.8 A3 3 0 0 1 18 2.8 Z"/>
    </g>
    </g>`,
  pen: { 0: [33.2, 7.4] },
  parts: { all: null, board: "all", clip: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "count" },
  ],
};
