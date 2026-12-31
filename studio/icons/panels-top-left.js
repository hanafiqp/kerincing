// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "panels-top-left", label: "Panels top left", group: "Page layouts", story: "Two panels meet in the corner", color: "#FF8F4A", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#FF8F4A"/>
    <path d="M22 19.4 H37.6 A2 2 0 0 1 39.6 21.4 V36.6 A2 2 0 0 1 37.6 38.6 H22 A2 2 0 0 1 20 36.6 V21.4 A2 2 0 0 1 22 19.4 Z" fill="#ffe6d7"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V14.4 A2 2 0 0 1 37.6 16.4 H10.4 A2 2 0 0 1 8.4 14.4 V11.4 A2 2 0 0 1 10.4 9.4 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V14.4 A2 2 0 0 1 37.6 16.4 H10.4 A2 2 0 0 1 8.4 14.4 V11.4 A2 2 0 0 1 10.4 9.4 Z" fill="#FFB52E"/>
    <path class="sh" d="M10.4 19.4 H15 A2 2 0 0 1 17 21.4 V36.6 A2 2 0 0 1 15 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V21.4 A2 2 0 0 1 10.4 19.4 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M10.4 19.4 H15 A2 2 0 0 1 17 21.4 V36.6 A2 2 0 0 1 15 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V21.4 A2 2 0 0 1 10.4 19.4 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M22 19.4 H37.6 A2 2 0 0 1 39.6 21.4 V36.6 A2 2 0 0 1 37.6 38.6 H22 A2 2 0 0 1 20 36.6 V21.4 A2 2 0 0 1 22 19.4 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V14.4 A2 2 0 0 1 37.6 16.4 H10.4 A2 2 0 0 1 8.4 14.4 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    <path d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V14.4 A2 2 0 0 1 37.6 16.4 H10.4 A2 2 0 0 1 8.4 14.4 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    <path class="gap" d="M10.4 19.4 H15 A2 2 0 0 1 17 21.4 V36.6 A2 2 0 0 1 15 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V21.4 A2 2 0 0 1 10.4 19.4 Z"/>
    <path d="M10.4 19.4 H15 A2 2 0 0 1 17 21.4 V36.6 A2 2 0 0 1 15 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V21.4 A2 2 0 0 1 10.4 19.4 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M22 19.4 H37.6 A2 2 0 0 1 39.6 21.4 V36.6 A2 2 0 0 1 37.6 38.6 H22 A2 2 0 0 1 20 36.6 V21.4 A2 2 0 0 1 22 19.4 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V14.4 A2 2 0 0 1 37.6 16.4 H10.4 A2 2 0 0 1 8.4 14.4 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    <path class="s ac" d="M10.4 19.4 H15 A2 2 0 0 1 17 21.4 V36.6 A2 2 0 0 1 15 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V21.4 A2 2 0 0 1 10.4 19.4 Z"/>
    </g>`,
  pen: { 0: [35, 7.4], 2: "M9.7 12.9 L38.3 12.9" },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [-1.4, -1.4], hold: 50, sfx: "latch" },
  ],
};
