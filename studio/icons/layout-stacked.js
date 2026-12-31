// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layout-stacked", label: "Layout stacked", group: "Page layouts", story: "Four bars stack up", color: "#5B7CFF", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#5B7CFF"/>
    <path d="M10.2 17.4 H37.8 A1.8 1.8 0 0 1 39.6 19.2 V20.6 A1.8 1.8 0 0 1 37.8 22.4 H10.2 A1.8 1.8 0 0 1 8.4 20.6 V19.2 A1.8 1.8 0 0 1 10.2 17.4 Z" fill="#dbe2ff"/>
    <path d="M10.2 25.4 H37.8 A1.8 1.8 0 0 1 39.6 27.2 V28.6 A1.8 1.8 0 0 1 37.8 30.4 H10.2 A1.8 1.8 0 0 1 8.4 28.6 V27.2 A1.8 1.8 0 0 1 10.2 25.4 Z" fill="#dbe2ff"/>
    <path d="M10.2 33.4 H37.8 A1.8 1.8 0 0 1 39.6 35.2 V36.6 A1.8 1.8 0 0 1 37.8 38.4 H10.2 A1.8 1.8 0 0 1 8.4 36.6 V35.2 A1.8 1.8 0 0 1 10.2 33.4 Z" fill="#dbe2ff"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M10.2 9.4 H37.8 A1.8 1.8 0 0 1 39.6 11.2 V12.6 A1.8 1.8 0 0 1 37.8 14.4 H10.2 A1.8 1.8 0 0 1 8.4 12.6 V11.2 A1.8 1.8 0 0 1 10.2 9.4 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M10.2 9.4 H37.8 A1.8 1.8 0 0 1 39.6 11.2 V12.6 A1.8 1.8 0 0 1 37.8 14.4 H10.2 A1.8 1.8 0 0 1 8.4 12.6 V11.2 A1.8 1.8 0 0 1 10.2 9.4 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M10.2 17.4 H37.8 A1.8 1.8 0 0 1 39.6 19.2 V20.6 A1.8 1.8 0 0 1 37.8 22.4 H10.2 A1.8 1.8 0 0 1 8.4 20.6 V19.2 A1.8 1.8 0 0 1 10.2 17.4 Z"/>
    <path class="ko" d="M10.2 25.4 H37.8 A1.8 1.8 0 0 1 39.6 27.2 V28.6 A1.8 1.8 0 0 1 37.8 30.4 H10.2 A1.8 1.8 0 0 1 8.4 28.6 V27.2 A1.8 1.8 0 0 1 10.2 25.4 Z"/>
    <path class="ko" d="M10.2 33.4 H37.8 A1.8 1.8 0 0 1 39.6 35.2 V36.6 A1.8 1.8 0 0 1 37.8 38.4 H10.2 A1.8 1.8 0 0 1 8.4 36.6 V35.2 A1.8 1.8 0 0 1 10.2 33.4 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M10.2 9.4 H37.8 A1.8 1.8 0 0 1 39.6 11.2 V12.6 A1.8 1.8 0 0 1 37.8 14.4 H10.2 A1.8 1.8 0 0 1 8.4 12.6 V11.2 A1.8 1.8 0 0 1 10.2 9.4 Z"/>
    <path d="M10.2 9.4 H37.8 A1.8 1.8 0 0 1 39.6 11.2 V12.6 A1.8 1.8 0 0 1 37.8 14.4 H10.2 A1.8 1.8 0 0 1 8.4 12.6 V11.2 A1.8 1.8 0 0 1 10.2 9.4 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M10.2 17.4 H37.8 A1.8 1.8 0 0 1 39.6 19.2 V20.6 A1.8 1.8 0 0 1 37.8 22.4 H10.2 A1.8 1.8 0 0 1 8.4 20.6 V19.2 A1.8 1.8 0 0 1 10.2 17.4 Z"/>
    <path class="s lt" d="M10.2 25.4 H37.8 A1.8 1.8 0 0 1 39.6 27.2 V28.6 A1.8 1.8 0 0 1 37.8 30.4 H10.2 A1.8 1.8 0 0 1 8.4 28.6 V27.2 A1.8 1.8 0 0 1 10.2 25.4 Z"/>
    <path class="s lt" d="M10.2 33.4 H37.8 A1.8 1.8 0 0 1 39.6 35.2 V36.6 A1.8 1.8 0 0 1 37.8 38.4 H10.2 A1.8 1.8 0 0 1 8.4 36.6 V35.2 A1.8 1.8 0 0 1 10.2 33.4 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M10.2 9.4 H37.8 A1.8 1.8 0 0 1 39.6 11.2 V12.6 A1.8 1.8 0 0 1 37.8 14.4 H10.2 A1.8 1.8 0 0 1 8.4 12.6 V11.2 A1.8 1.8 0 0 1 10.2 9.4 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4], 1: "M9.7 19.9 L38.3 19.9", 2: "M9.7 27.9 L38.3 27.9", 3: "M9.7 35.9 L38.3 35.9", 4: "M9.7 11.9 L38.3 11.9" },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [2, 0], hold: 50, sfx: "rows" },
  ],
};
