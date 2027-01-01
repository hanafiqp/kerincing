// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "congklak", label: "Congklak", group: "Indonesia", story: "Count the shells, no cheating", color: "#C98A3A", accent: "#FF8A3D",
  body: "wood", size: 0.8,
  glass: { front: ["board", "shells"], back: [], top: ["holes"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="board">
    <path class="sh" d="M13.2 13 H34.8 A10.6 10.6 0 0 1 45.4 23.6 V24.4 A10.6 10.6 0 0 1 34.8 35 H13.2 A10.6 10.6 0 0 1 2.6 24.4 V23.6 A10.6 10.6 0 0 1 13.2 13 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M13.2 13 H34.8 A10.6 10.6 0 0 1 45.4 23.6 V24.4 A10.6 10.6 0 0 1 34.8 35 H13.2 A10.6 10.6 0 0 1 2.6 24.4 V23.6 A10.6 10.6 0 0 1 13.2 13 Z" fill="#C98A3A"/>
    <circle cx="8.6" cy="24" r="3.4" fill="#fff"/>
    <circle cx="39.4" cy="24" r="3.4" fill="#fff"/>
    </g>
    <g data-part="holes">
    <circle cx="16.4" cy="19.4" r="2.3" fill="#fff"/>
    <circle cx="24" cy="19.4" r="2.3" fill="#fff"/>
    <circle cx="31.6" cy="19.4" r="2.3" fill="#fff"/>
    <circle cx="16.4" cy="28.6" r="2.3" fill="#fff"/>
    <circle cx="24" cy="28.6" r="2.3" fill="#fff"/>
    <circle cx="31.6" cy="28.6" r="2.3" fill="#fff"/>
    </g>
    <g data-part="shells">
    <path class="sh" d="M13 41.6 A3 3 0 1 0 19 41.6 A3 3 0 1 0 13 41.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M13 41.6 A3 3 0 1 0 19 41.6 A3 3 0 1 0 13 41.6 Z" fill="#FF8A3D"/>
    <path class="sh" d="M22 42.6 A3 3 0 1 0 28 42.6 A3 3 0 1 0 22 42.6 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M22 42.6 A3 3 0 1 0 28 42.6 A3 3 0 1 0 22 42.6 Z" fill="#FF8A3D"/>
    <path class="sh" d="M30 41 A3 3 0 1 0 36 41 A3 3 0 1 0 30 41 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M30 41 A3 3 0 1 0 36 41 A3 3 0 1 0 30 41 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="board">
    <path class="gap" d="M13.2 13 H34.8 A10.6 10.6 0 0 1 45.4 23.6 V24.4 A10.6 10.6 0 0 1 34.8 35 H13.2 A10.6 10.6 0 0 1 2.6 24.4 V23.6 A10.6 10.6 0 0 1 13.2 13 Z"/>
    <path d="M13.2 13 H34.8 A10.6 10.6 0 0 1 45.4 23.6 V24.4 A10.6 10.6 0 0 1 34.8 35 H13.2 A10.6 10.6 0 0 1 2.6 24.4 V23.6 A10.6 10.6 0 0 1 13.2 13 Z"/>
    <circle class="ko" cx="8.6" cy="24" r="3.4"/>
    <circle class="ko" cx="39.4" cy="24" r="3.4"/>
    </g>
    <g data-part="holes">
    <circle class="ko" cx="16.4" cy="19.4" r="2.3"/>
    <circle class="ko" cx="24" cy="19.4" r="2.3"/>
    <circle class="ko" cx="31.6" cy="19.4" r="2.3"/>
    <circle class="ko" cx="16.4" cy="28.6" r="2.3"/>
    <circle class="ko" cx="24" cy="28.6" r="2.3"/>
    <circle class="ko" cx="31.6" cy="28.6" r="2.3"/>
    </g>
    <g data-part="shells">
    <path class="gap" d="M13 41.6 A3 3 0 1 0 19 41.6 A3 3 0 1 0 13 41.6 Z"/>
    <path d="M13 41.6 A3 3 0 1 0 19 41.6 A3 3 0 1 0 13 41.6 Z"/>
    <path class="gap" d="M22 42.6 A3 3 0 1 0 28 42.6 A3 3 0 1 0 22 42.6 Z"/>
    <path d="M22 42.6 A3 3 0 1 0 28 42.6 A3 3 0 1 0 22 42.6 Z"/>
    <path class="gap" d="M30 41 A3 3 0 1 0 36 41 A3 3 0 1 0 30 41 Z"/>
    <path d="M30 41 A3 3 0 1 0 36 41 A3 3 0 1 0 30 41 Z"/>
    </g>`,
  line: `
    <g data-part="board">
    <path class="s" d="M13.2 13 H34.8 A10.6 10.6 0 0 1 45.4 23.6 V24.4 A10.6 10.6 0 0 1 34.8 35 H13.2 A10.6 10.6 0 0 1 2.6 24.4 V23.6 A10.6 10.6 0 0 1 13.2 13 Z"/>
    <circle class="dot" cx="8.6" cy="24" r="2.89"/>
    <circle class="dot" cx="39.4" cy="24" r="2.89"/>
    </g>
    <g data-part="holes">
    <circle class="dot" cx="16.4" cy="19.4" r="1.95"/>
    <circle class="dot" cx="24" cy="19.4" r="1.95"/>
    <circle class="dot" cx="31.6" cy="19.4" r="1.95"/>
    <circle class="dot" cx="16.4" cy="28.6" r="1.95"/>
    <circle class="dot" cx="24" cy="28.6" r="1.95"/>
    <circle class="dot" cx="31.6" cy="28.6" r="1.95"/>
    </g>
    <g data-part="shells">
    <path class="s ac" d="M13 41.6 A3 3 0 1 0 19 41.6 A3 3 0 1 0 13 41.6 Z"/>
    <path class="s ac" d="M22 42.6 A3 3 0 1 0 28 42.6 A3 3 0 1 0 22 42.6 Z"/>
    <path class="s ac" d="M30 41 A3 3 0 1 0 36 41 A3 3 0 1 0 30 41 Z"/>
    </g>`,
  pen: { 0: [27.2, 7.4] },
  parts: { board: null, holes: null, shells: null },
  motion: [
    { verb: "slide", part: "shells", by: [0, -3], hold: 50, sfx: "dots" },
  ],
};
