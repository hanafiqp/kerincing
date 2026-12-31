// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mobile-menu", label: "Mobile menu", group: "Page layouts", story: "Menu slides in from the side", color: "#8B6CFF", accent: "#FFB52E",
  body: "ui", size: 0.6,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z" fill="#8B6CFF"/>
    <path d="M29 8 H32 A2 2 0 0 1 34 10 V38 A2 2 0 0 1 32 40 H29 A2 2 0 0 1 27 38 V10 A2 2 0 0 1 29 8 Z" fill="#e5dfff"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M16 8 H22 A2 2 0 0 1 24 10 V38 A2 2 0 0 1 22 40 H16 A2 2 0 0 1 14 38 V10 A2 2 0 0 1 16 8 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M16 8 H22 A2 2 0 0 1 24 10 V38 A2 2 0 0 1 22 40 H16 A2 2 0 0 1 14 38 V10 A2 2 0 0 1 16 8 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z"/>
    <path d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z"/>
    <path class="ko" d="M29 8 H32 A2 2 0 0 1 34 10 V38 A2 2 0 0 1 32 40 H29 A2 2 0 0 1 27 38 V10 A2 2 0 0 1 29 8 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M16 8 H22 A2 2 0 0 1 24 10 V38 A2 2 0 0 1 22 40 H16 A2 2 0 0 1 14 38 V10 A2 2 0 0 1 16 8 Z"/>
    <path d="M16 8 H22 A2 2 0 0 1 24 10 V38 A2 2 0 0 1 22 40 H16 A2 2 0 0 1 14 38 V10 A2 2 0 0 1 16 8 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z"/>
    <path class="s lt" d="M29 8 H32 A2 2 0 0 1 34 10 V38 A2 2 0 0 1 32 40 H29 A2 2 0 0 1 27 38 V10 A2 2 0 0 1 29 8 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M16 8 H22 A2 2 0 0 1 24 10 V38 A2 2 0 0 1 22 40 H16 A2 2 0 0 1 14 38 V10 A2 2 0 0 1 16 8 Z"/>
    </g>`,
  pen: { 0: [27.2, 7.4], 1: "M30.5 9.3 L30.5 38.7" },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [-1.8, 0], hold: 50, sfx: "latch" },
  ],
};
