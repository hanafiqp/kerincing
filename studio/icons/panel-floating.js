// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "panel-floating", label: "Panel floating", group: "Page layouts", story: "A panel floats on top", color: "#16B8C4", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#16B8C4"/>
    <path d="M10.4 9.4 H19 A2 2 0 0 1 21 11.4 V36.6 A2 2 0 0 1 19 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V11.4 A2 2 0 0 1 10.4 9.4 Z" fill="#cceff2"/>
    <path d="M26 29.4 H37.6 A2 2 0 0 1 39.6 31.4 V36.6 A2 2 0 0 1 37.6 38.6 H26 A2 2 0 0 1 24 36.6 V31.4 A2 2 0 0 1 26 29.4 Z" fill="#cceff2"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M27 12 H36.6 A3 3 0 0 1 39.6 15 V23 A3 3 0 0 1 36.6 26 H27 A3 3 0 0 1 24 23 V15 A3 3 0 0 1 27 12 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M27 12 H36.6 A3 3 0 0 1 39.6 15 V23 A3 3 0 0 1 36.6 26 H27 A3 3 0 0 1 24 23 V15 A3 3 0 0 1 27 12 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M10.4 9.4 H19 A2 2 0 0 1 21 11.4 V36.6 A2 2 0 0 1 19 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    <path class="ko" d="M26 29.4 H37.6 A2 2 0 0 1 39.6 31.4 V36.6 A2 2 0 0 1 37.6 38.6 H26 A2 2 0 0 1 24 36.6 V31.4 A2 2 0 0 1 26 29.4 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M27 12 H36.6 A3 3 0 0 1 39.6 15 V23 A3 3 0 0 1 36.6 26 H27 A3 3 0 0 1 24 23 V15 A3 3 0 0 1 27 12 Z"/>
    <path d="M27 12 H36.6 A3 3 0 0 1 39.6 15 V23 A3 3 0 0 1 36.6 26 H27 A3 3 0 0 1 24 23 V15 A3 3 0 0 1 27 12 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M10.4 9.4 H19 A2 2 0 0 1 21 11.4 V36.6 A2 2 0 0 1 19 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    <path class="s lt" d="M26 29.4 H37.6 A2 2 0 0 1 39.6 31.4 V36.6 A2 2 0 0 1 37.6 38.6 H26 A2 2 0 0 1 24 36.6 V31.4 A2 2 0 0 1 26 29.4 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M27 12 H36.6 A3 3 0 0 1 39.6 15 V23 A3 3 0 0 1 36.6 26 H27 A3 3 0 0 1 24 23 V15 A3 3 0 0 1 27 12 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [0, -2], hold: 50, sfx: "pop" },
  ],
};
