// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clipboard-arrow", label: "Clipboard arrow", group: "Desk & paper", story: "Passed on", color: "#F06595", accent: "#FF8A3D",
  body: "paper", size: 0.4,
  glass: { front: ["board"], back: [], top: ["clip"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="board">
    <path class="sh" d="M12 7 H36 A5 5 0 0 1 41 12 V39.4 A5 5 0 0 1 36 44.4 H12 A5 5 0 0 1 7 39.4 V12 A5 5 0 0 1 12 7 Z" fill="#b6507b" transform="translate(0 1.6)"/>
    <path d="M12 7 H36 A5 5 0 0 1 41 12 V39.4 A5 5 0 0 1 36 44.4 H12 A5 5 0 0 1 7 39.4 V12 A5 5 0 0 1 12 7 Z" fill="#F06595"/>
    <path d="M15 27 L33 27 M26 20 L33 27 L26 34" fill="none" stroke="#fff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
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
    <path class="ko" d="M15 27.18 Q15 29.38 17.2 29.38 L30.8 29.38 Q33 29.38 33 27.18 L33 26.82 Q33 24.62 30.8 24.62 L17.2 24.62 Q15 24.62 15 26.82 Z"/>
    <path class="ko" d="M25.88 20.12 Q24.32 21.68 25.88 23.24 L29.07 26.43 Q29.64 27 29.07 27.57 L25.88 30.76 Q24.32 32.32 25.88 33.88 L26.12 34.12 Q27.68 35.68 29.24 34.12 L35.79 27.57 Q36.36 27 35.79 26.43 L29.24 19.88 Q27.68 18.32 26.12 19.88 Z"/>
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
    <path d="M15 27 L33 27 M26 20 L33 27 L26 34"/>
    </g>
    <g data-part="clip">
    <path class="s ac" d="M18 2.8 H30 A3 3 0 0 1 33 5.8 V8.8 A3 3 0 0 1 30 11.8 H18 A3 3 0 0 1 15 8.8 V5.8 A3 3 0 0 1 18 2.8 Z"/>
    </g>
    </g>`,
  pen: { 0: [33.2, 7.4] },
  parts: { all: null, board: "all", clip: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "sent" },
  ],
};
