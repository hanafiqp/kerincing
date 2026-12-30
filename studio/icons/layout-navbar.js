// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layout-navbar", label: "Layout navbar", group: "Layout", story: "Menu items light up", color: "#3F9BFF", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#3F9BFF"/>
    <path d="M10.4 19.6 H20.6 A2 2 0 0 1 22.6 21.6 V36.6 A2 2 0 0 1 20.6 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V21.6 A2 2 0 0 1 10.4 19.6 Z" fill="#d5e9ff"/>
    <path d="M27.4 19.6 H37.6 A2 2 0 0 1 39.6 21.6 V25.8 A2 2 0 0 1 37.6 27.8 H27.4 A2 2 0 0 1 25.4 25.8 V21.6 A2 2 0 0 1 27.4 19.6 Z" fill="#d5e9ff"/>
    <path d="M27.4 30.6 H37.6 A2 2 0 0 1 39.6 32.6 V36.6 A2 2 0 0 1 37.6 38.6 H27.4 A2 2 0 0 1 25.4 36.6 V32.6 A2 2 0 0 1 27.4 30.6 Z" fill="#d5e9ff"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V13.8 A2 2 0 0 1 37.6 15.8 H10.4 A2 2 0 0 1 8.4 13.8 V11.4 A2 2 0 0 1 10.4 9.4 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V13.8 A2 2 0 0 1 37.6 15.8 H10.4 A2 2 0 0 1 8.4 13.8 V11.4 A2 2 0 0 1 10.4 9.4 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M10.4 19.6 H20.6 A2 2 0 0 1 22.6 21.6 V36.6 A2 2 0 0 1 20.6 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V21.6 A2 2 0 0 1 10.4 19.6 Z"/>
    <path class="ko" d="M27.4 19.6 H37.6 A2 2 0 0 1 39.6 21.6 V25.8 A2 2 0 0 1 37.6 27.8 H27.4 A2 2 0 0 1 25.4 25.8 V21.6 A2 2 0 0 1 27.4 19.6 Z"/>
    <path class="ko" d="M27.4 30.6 H37.6 A2 2 0 0 1 39.6 32.6 V36.6 A2 2 0 0 1 37.6 38.6 H27.4 A2 2 0 0 1 25.4 36.6 V32.6 A2 2 0 0 1 27.4 30.6 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V13.8 A2 2 0 0 1 37.6 15.8 H10.4 A2 2 0 0 1 8.4 13.8 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    <path d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V13.8 A2 2 0 0 1 37.6 15.8 H10.4 A2 2 0 0 1 8.4 13.8 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M10.4 19.6 H20.6 A2 2 0 0 1 22.6 21.6 V36.6 A2 2 0 0 1 20.6 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V21.6 A2 2 0 0 1 10.4 19.6 Z"/>
    <path class="s lt" d="M27.4 19.6 H37.6 A2 2 0 0 1 39.6 21.6 V25.8 A2 2 0 0 1 37.6 27.8 H27.4 A2 2 0 0 1 25.4 25.8 V21.6 A2 2 0 0 1 27.4 19.6 Z"/>
    <path class="s lt" d="M27.4 30.6 H37.6 A2 2 0 0 1 39.6 32.6 V36.6 A2 2 0 0 1 37.6 38.6 H27.4 A2 2 0 0 1 25.4 36.6 V32.6 A2 2 0 0 1 27.4 30.6 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V13.8 A2 2 0 0 1 37.6 15.8 H10.4 A2 2 0 0 1 8.4 13.8 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    </g>`,
  pen: { 0: [35.6, 7.4], 4: "M9.7 12.6 L38.3 12.6" },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [2, 0], hold: 50, sfx: "latch" },
  ],
};
