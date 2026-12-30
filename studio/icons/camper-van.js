// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "camper-van", label: "Camper van", group: "Vehicles", story: "Off on holiday", color: "#16B8C4", accent: "#FF8A3D",
  body: "metal", size: 4,
  glass: { front: ["body"], back: ["board", "wheels"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="board">
    <path class="sh" d="M10.4 4 H32.6 A2.4 2.4 0 0 1 35 6.4 V6.6 A2.4 2.4 0 0 1 32.6 9 H10.4 A2.4 2.4 0 0 1 8 6.6 V6.4 A2.4 2.4 0 0 1 10.4 4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M10.4 4 H32.6 A2.4 2.4 0 0 1 35 6.4 V6.6 A2.4 2.4 0 0 1 32.6 9 H10.4 A2.4 2.4 0 0 1 8 6.6 V6.4 A2.4 2.4 0 0 1 10.4 4 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M3.6 14 A4 4 0 0 1 7.6 10 H38 L44.4 23 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M3.6 14 A4 4 0 0 1 7.6 10 H38 L44.4 23 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 Z" fill="#16B8C4"/>
    <path d="M9.6 15 H15.8 A1.6 1.6 0 0 1 17.4 16.6 V21.4 A1.6 1.6 0 0 1 15.8 23 H9.6 A1.6 1.6 0 0 1 8 21.4 V16.6 A1.6 1.6 0 0 1 9.6 15 Z" fill="#cceff2"/>
    <path d="M30 15 H36 L39.6 23 H30 Z" fill="#cceff2"/>
    <path d="M5 28.4 L43 28.4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="wheels">
    <path class="sh" d="M7.2 37.4 A5.8 5.8 0 1 0 18.8 37.4 A5.8 5.8 0 1 0 7.2 37.4 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M7.2 37.4 A5.8 5.8 0 1 0 18.8 37.4 A5.8 5.8 0 1 0 7.2 37.4 Z" fill="#7A88B8"/>
    <path class="sh" d="M29.2 37.4 A5.8 5.8 0 1 0 40.8 37.4 A5.8 5.8 0 1 0 29.2 37.4 Z" fill="#5e6a95" transform="translate(0 1.6)"/>
    <path d="M29.2 37.4 A5.8 5.8 0 1 0 40.8 37.4 A5.8 5.8 0 1 0 29.2 37.4 Z" fill="#7A88B8"/>
    <circle cx="13" cy="37.4" r="1.9" fill="#fff"/>
    <circle cx="35" cy="37.4" r="1.9" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="board">
    <path class="gap" d="M10.4 4 H32.6 A2.4 2.4 0 0 1 35 6.4 V6.6 A2.4 2.4 0 0 1 32.6 9 H10.4 A2.4 2.4 0 0 1 8 6.6 V6.4 A2.4 2.4 0 0 1 10.4 4 Z"/>
    <path d="M10.4 4 H32.6 A2.4 2.4 0 0 1 35 6.4 V6.6 A2.4 2.4 0 0 1 32.6 9 H10.4 A2.4 2.4 0 0 1 8 6.6 V6.4 A2.4 2.4 0 0 1 10.4 4 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M3.6 14 A4 4 0 0 1 7.6 10 H38 L44.4 23 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 Z"/>
    <path d="M3.6 14 A4 4 0 0 1 7.6 10 H38 L44.4 23 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 Z"/>
    <path class="ko" d="M9.6 15 H15.8 A1.6 1.6 0 0 1 17.4 16.6 V21.4 A1.6 1.6 0 0 1 15.8 23 H9.6 A1.6 1.6 0 0 1 8 21.4 V16.6 A1.6 1.6 0 0 1 9.6 15 Z"/>
    <path class="ko" d="M30 15 H36 L39.6 23 H30 Z"/>
    <path class="ko" d="M5 28.5 Q5 29.8 6.3 29.8 L41.7 29.8 Q43 29.8 43 28.5 L43 28.3 Q43 27 41.7 27 L6.3 27 Q5 27 5 28.3 Z"/>
    </g>
    <g data-part="wheels">
    <path class="gap" d="M7.2 37.4 A5.8 5.8 0 1 0 18.8 37.4 A5.8 5.8 0 1 0 7.2 37.4 Z"/>
    <path d="M7.2 37.4 A5.8 5.8 0 1 0 18.8 37.4 A5.8 5.8 0 1 0 7.2 37.4 Z"/>
    <path class="gap" d="M29.2 37.4 A5.8 5.8 0 1 0 40.8 37.4 A5.8 5.8 0 1 0 29.2 37.4 Z"/>
    <path d="M29.2 37.4 A5.8 5.8 0 1 0 40.8 37.4 A5.8 5.8 0 1 0 29.2 37.4 Z"/>
    <circle class="ko" cx="13" cy="37.4" r="1.9"/>
    <circle class="ko" cx="35" cy="37.4" r="1.9"/>
    </g>`,
  line: `
    <g data-part="board">
    <path class="s ac" d="M10.4 4 H32.6 A2.4 2.4 0 0 1 35 6.4 V6.6 A2.4 2.4 0 0 1 32.6 9 H10.4 A2.4 2.4 0 0 1 8 6.6 V6.4 A2.4 2.4 0 0 1 10.4 4 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M3.6 14 A4 4 0 0 1 7.6 10 H38 L44.4 23 V34 A2.4 2.4 0 0 1 42 36.4 H6 A2.4 2.4 0 0 1 3.6 34 Z"/>
    <path class="s lt" d="M9.6 15 H15.8 A1.6 1.6 0 0 1 17.4 16.6 V21.4 A1.6 1.6 0 0 1 15.8 23 H9.6 A1.6 1.6 0 0 1 8 21.4 V16.6 A1.6 1.6 0 0 1 9.6 15 Z"/>
    <path class="s lt" d="M30 15 H36 L39.6 23 H30 Z"/>
    <path d="M5 28.4 L43 28.4"/>
    </g>
    <g data-part="wheels">
    <path class="s ac" d="M7.2 37.4 A5.8 5.8 0 1 0 18.8 37.4 A5.8 5.8 0 1 0 7.2 37.4 Z"/>
    <path class="s ac" d="M29.2 37.4 A5.8 5.8 0 1 0 40.8 37.4 A5.8 5.8 0 1 0 29.2 37.4 Z"/>
    <circle class="dot" cx="13" cy="37.4" r="1.61"/>
    <circle class="dot" cx="35" cy="37.4" r="1.61"/>
    </g>`,
  pen: { 0: "M33.7 6.5 L9.3 6.5", 1: [39.2, 7.4] },
  parts: { board: null, body: null, wheels: null },
  motion: [
    { verb: "slide", part: "body", by: [3, 0], hold: 50, sfx: "engine" },
    { verb: "slide", part: "wheels", by: [3, 0], hold: 50, sfx: "none" },
    { verb: "slide", part: "board", by: [3, 0], hold: 50, sfx: "none" },
  ],
};
