// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layout-template", label: "Layout template", group: "Layout", story: "Blocks fall into place", color: "#16B8C4", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#16B8C4"/>
    <path d="M10.4 22.8 H23.4 A2 2 0 0 1 25.4 24.8 V36.6 A2 2 0 0 1 23.4 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V24.8 A2 2 0 0 1 10.4 22.8 Z" fill="#cceff2"/>
    <path d="M30.6 22.8 H37.6 A2 2 0 0 1 39.6 24.8 V36.6 A2 2 0 0 1 37.6 38.6 H30.6 A2 2 0 0 1 28.6 36.6 V24.8 A2 2 0 0 1 30.6 22.8 Z" fill="#cceff2"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V17.4 A2 2 0 0 1 37.6 19.4 H10.4 A2 2 0 0 1 8.4 17.4 V11.4 A2 2 0 0 1 10.4 9.4 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V17.4 A2 2 0 0 1 37.6 19.4 H10.4 A2 2 0 0 1 8.4 17.4 V11.4 A2 2 0 0 1 10.4 9.4 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M10.4 22.8 H23.4 A2 2 0 0 1 25.4 24.8 V36.6 A2 2 0 0 1 23.4 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V24.8 A2 2 0 0 1 10.4 22.8 Z"/>
    <path class="ko" d="M30.6 22.8 H37.6 A2 2 0 0 1 39.6 24.8 V36.6 A2 2 0 0 1 37.6 38.6 H30.6 A2 2 0 0 1 28.6 36.6 V24.8 A2 2 0 0 1 30.6 22.8 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V17.4 A2 2 0 0 1 37.6 19.4 H10.4 A2 2 0 0 1 8.4 17.4 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    <path d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V17.4 A2 2 0 0 1 37.6 19.4 H10.4 A2 2 0 0 1 8.4 17.4 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M10.4 22.8 H23.4 A2 2 0 0 1 25.4 24.8 V36.6 A2 2 0 0 1 23.4 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V24.8 A2 2 0 0 1 10.4 22.8 Z"/>
    <path class="s lt" d="M30.6 22.8 H37.6 A2 2 0 0 1 39.6 24.8 V36.6 A2 2 0 0 1 37.6 38.6 H30.6 A2 2 0 0 1 28.6 36.6 V24.8 A2 2 0 0 1 30.6 22.8 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V17.4 A2 2 0 0 1 37.6 19.4 H10.4 A2 2 0 0 1 8.4 17.4 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [0, 2], hold: 50, sfx: "crunch" },
  ],
};
