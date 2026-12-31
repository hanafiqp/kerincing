// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clipboard-list", label: "Clipboard list", group: "Desk & paper", story: "Point by point", color: "#16B8C4", accent: "#FF8A3D",
  body: "paper", size: 0.4,
  glass: { front: ["board"], back: [], top: ["clip"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="board">
    <path class="sh" d="M12 7 H36 A5 5 0 0 1 41 12 V39.4 A5 5 0 0 1 36 44.4 H12 A5 5 0 0 1 7 39.4 V12 A5 5 0 0 1 12 7 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M12 7 H36 A5 5 0 0 1 41 12 V39.4 A5 5 0 0 1 36 44.4 H12 A5 5 0 0 1 7 39.4 V12 A5 5 0 0 1 12 7 Z" fill="#16B8C4"/>
    <path d="M23 19 L33 19 M23 27 L33 27 M23 35 L33 35" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="15.6" cy="19" r="2.3" fill="#fff"/>
    <circle cx="15.6" cy="27" r="2.3" fill="#fff"/>
    <circle cx="15.6" cy="35" r="2.3" fill="#fff"/>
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
    <path class="ko" d="M23 19.16 Q23 21.16 25 21.16 L31 21.16 Q33 21.16 33 19.16 L33 18.84 Q33 16.84 31 16.84 L25 16.84 Q23 16.84 23 18.84 Z"/>
    <path class="ko" d="M23 27.16 Q23 29.16 25 29.16 L31 29.16 Q33 29.16 33 27.16 L33 26.84 Q33 24.84 31 24.84 L25 24.84 Q23 24.84 23 26.84 Z"/>
    <path class="ko" d="M23 35.16 Q23 37.16 25 37.16 L31 37.16 Q33 37.16 33 35.16 L33 34.84 Q33 32.84 31 32.84 L25 32.84 Q23 32.84 23 34.84 Z"/>
    <circle class="ko" cx="15.6" cy="19" r="2.3"/>
    <circle class="ko" cx="15.6" cy="27" r="2.3"/>
    <circle class="ko" cx="15.6" cy="35" r="2.3"/>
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
    <path d="M23 19 L33 19 M23 27 L33 27 M23 35 L33 35"/>
    <circle class="dot" cx="15.6" cy="19" r="1.95"/>
    <circle class="dot" cx="15.6" cy="27" r="1.95"/>
    <circle class="dot" cx="15.6" cy="35" r="1.95"/>
    </g>
    <g data-part="clip">
    <path class="s ac" d="M18 2.8 H30 A3 3 0 0 1 33 5.8 V8.8 A3 3 0 0 1 30 11.8 H18 A3 3 0 0 1 15 8.8 V5.8 A3 3 0 0 1 18 2.8 Z"/>
    </g>
    </g>`,
  pen: { 0: [33.2, 7.4] },
  parts: { all: null, board: "all", clip: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "rows" },
  ],
};
