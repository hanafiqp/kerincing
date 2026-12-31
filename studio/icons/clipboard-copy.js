// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clipboard-copy", label: "Clipboard copy", group: "Desk & paper", story: "Taken along", color: "#3F9BFF", accent: "#FF8A3D",
  body: "paper", size: 0.4,
  glass: { front: ["board"], back: [], top: ["clip"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="board">
    <path class="sh" d="M12 7 H36 A5 5 0 0 1 41 12 V39.4 A5 5 0 0 1 36 44.4 H12 A5 5 0 0 1 7 39.4 V12 A5 5 0 0 1 12 7 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M12 7 H36 A5 5 0 0 1 41 12 V39.4 A5 5 0 0 1 36 44.4 H12 A5 5 0 0 1 7 39.4 V12 A5 5 0 0 1 12 7 Z" fill="#3F9BFF"/>
    <path d="M15 30 L15 18 L27 18 M21 24 L33 24 L33 36 L21 36 L21 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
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
    <path class="ko" d="M15.14 30 Q16.84 30 16.84 28.3 L16.84 20.64 Q16.84 19.84 17.64 19.84 L25.3 19.84 Q27 19.84 27 18.14 L27 17.86 Q27 16.16 25.3 16.16 L13.96 16.16 Q13.16 16.16 13.16 16.96 L13.16 28.3 Q13.16 30 14.86 30 Z"/>
    <path class="ko" d="M22.3 30 Q22.3 25.3 27 25.3 L27 25.3 Q31.7 25.3 31.7 30 L31.7 30 Q31.7 34.7 27 34.7 L27 34.7 Q22.3 34.7 22.3 30 Z M19.7 30 Q19.7 37.3 27 37.3 L27 37.3 Q34.3 37.3 34.3 30 L34.3 30 Q34.3 22.7 27 22.7 L27 22.7 Q19.7 22.7 19.7 30 Z"/>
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
    <path d="M15 30 L15 18 L27 18 M21 24 L33 24 L33 36 L21 36 L21 24"/>
    </g>
    <g data-part="clip">
    <path class="s ac" d="M18 2.8 H30 A3 3 0 0 1 33 5.8 V8.8 A3 3 0 0 1 30 11.8 H18 A3 3 0 0 1 15 8.8 V5.8 A3 3 0 0 1 18 2.8 Z"/>
    </g>
    </g>`,
  pen: { 0: [33.2, 7.4] },
  parts: { all: null, board: "all", clip: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "add" },
  ],
};
