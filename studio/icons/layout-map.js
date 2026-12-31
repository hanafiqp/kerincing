// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layout-map", label: "Layout map", group: "Page layouts", story: "A pin on the page", color: "#2FC274", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#2FC274"/>
    <path d="M10.4 9.4 H17.4 A2 2 0 0 1 19.4 11.4 V36.6 A2 2 0 0 1 17.4 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V11.4 A2 2 0 0 1 10.4 9.4 Z" fill="#d1f2e0"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M30 13 A6 6 0 0 1 36 19 C36 23.4 32.4 26 30 29.4 C27.6 26 24 23.4 24 19 A6 6 0 0 1 30 13 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M30 13 A6 6 0 0 1 36 19 C36 23.4 32.4 26 30 29.4 C27.6 26 24 23.4 24 19 A6 6 0 0 1 30 13 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M10.4 9.4 H17.4 A2 2 0 0 1 19.4 11.4 V36.6 A2 2 0 0 1 17.4 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M30 13 A6 6 0 0 1 36 19 C36 23.4 32.4 26 30 29.4 C27.6 26 24 23.4 24 19 A6 6 0 0 1 30 13 Z"/>
    <path d="M30 13 A6 6 0 0 1 36 19 C36 23.4 32.4 26 30 29.4 C27.6 26 24 23.4 24 19 A6 6 0 0 1 30 13 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M10.4 9.4 H17.4 A2 2 0 0 1 19.4 11.4 V36.6 A2 2 0 0 1 17.4 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M30 13 A6 6 0 0 1 36 19 C36 23.4 32.4 26 30 29.4 C27.6 26 24 23.4 24 19 A6 6 0 0 1 30 13 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [0, -2.4], hold: 50, sfx: "drop" },
  ],
};
