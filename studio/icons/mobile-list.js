// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mobile-list", label: "Mobile list", group: "Page layouts", story: "Rows roll by", color: "#FF8F4A", accent: "#FFB52E",
  body: "ui", size: 0.6,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z" fill="#FF8F4A"/>
    <path d="M16 18.4 H32 A2 2 0 0 1 34 20.4 V23.4 A2 2 0 0 1 32 25.4 H16 A2 2 0 0 1 14 23.4 V20.4 A2 2 0 0 1 16 18.4 Z" fill="#ffe6d7"/>
    <path d="M16 28.8 H32 A2 2 0 0 1 34 30.8 V33.8 A2 2 0 0 1 32 35.8 H16 A2 2 0 0 1 14 33.8 V30.8 A2 2 0 0 1 16 28.8 Z" fill="#ffe6d7"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M16 8 H32 A2 2 0 0 1 34 10 V13 A2 2 0 0 1 32 15 H16 A2 2 0 0 1 14 13 V10 A2 2 0 0 1 16 8 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M16 8 H32 A2 2 0 0 1 34 10 V13 A2 2 0 0 1 32 15 H16 A2 2 0 0 1 14 13 V10 A2 2 0 0 1 16 8 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z"/>
    <path d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z"/>
    <path class="ko" d="M16 18.4 H32 A2 2 0 0 1 34 20.4 V23.4 A2 2 0 0 1 32 25.4 H16 A2 2 0 0 1 14 23.4 V20.4 A2 2 0 0 1 16 18.4 Z"/>
    <path class="ko" d="M16 28.8 H32 A2 2 0 0 1 34 30.8 V33.8 A2 2 0 0 1 32 35.8 H16 A2 2 0 0 1 14 33.8 V30.8 A2 2 0 0 1 16 28.8 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M16 8 H32 A2 2 0 0 1 34 10 V13 A2 2 0 0 1 32 15 H16 A2 2 0 0 1 14 13 V10 A2 2 0 0 1 16 8 Z"/>
    <path d="M16 8 H32 A2 2 0 0 1 34 10 V13 A2 2 0 0 1 32 15 H16 A2 2 0 0 1 14 13 V10 A2 2 0 0 1 16 8 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z"/>
    <path class="s lt" d="M16 18.4 H32 A2 2 0 0 1 34 20.4 V23.4 A2 2 0 0 1 32 25.4 H16 A2 2 0 0 1 14 23.4 V20.4 A2 2 0 0 1 16 18.4 Z"/>
    <path class="s lt" d="M16 28.8 H32 A2 2 0 0 1 34 30.8 V33.8 A2 2 0 0 1 32 35.8 H16 A2 2 0 0 1 14 33.8 V30.8 A2 2 0 0 1 16 28.8 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M16 8 H32 A2 2 0 0 1 34 10 V13 A2 2 0 0 1 32 15 H16 A2 2 0 0 1 14 13 V10 A2 2 0 0 1 16 8 Z"/>
    </g>`,
  pen: { 0: [27.2, 7.4] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [0, -1.6], hold: 50, sfx: "rows" },
  ],
};
