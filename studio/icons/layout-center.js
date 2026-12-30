// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layout-center", label: "Layout center", group: "Layout", story: "Settles in the middle", color: "#2FC274", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#2FC274"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M18.4 16 H29.6 A3 3 0 0 1 32.6 19 V29 A3 3 0 0 1 29.6 32 H18.4 A3 3 0 0 1 15.4 29 V19 A3 3 0 0 1 18.4 16 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M18.4 16 H29.6 A3 3 0 0 1 32.6 19 V29 A3 3 0 0 1 29.6 32 H18.4 A3 3 0 0 1 15.4 29 V19 A3 3 0 0 1 18.4 16 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M18.4 16 H29.6 A3 3 0 0 1 32.6 19 V29 A3 3 0 0 1 29.6 32 H18.4 A3 3 0 0 1 15.4 29 V19 A3 3 0 0 1 18.4 16 Z"/>
    <path d="M18.4 16 H29.6 A3 3 0 0 1 32.6 19 V29 A3 3 0 0 1 29.6 32 H18.4 A3 3 0 0 1 15.4 29 V19 A3 3 0 0 1 18.4 16 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M18.4 16 H29.6 A3 3 0 0 1 32.6 19 V29 A3 3 0 0 1 29.6 32 H18.4 A3 3 0 0 1 15.4 29 V19 A3 3 0 0 1 18.4 16 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "pop", part: "main", scale: 1.14, sfx: "latch" },
  ],
};
