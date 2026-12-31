// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layout-form", label: "Layout form", group: "Page layouts", story: "Fields, then the button", color: "#5B7CFF", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#5B7CFF"/>
    <path d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V14.8 A2 2 0 0 1 37.6 16.8 H10.4 A2 2 0 0 1 8.4 14.8 V11.4 A2 2 0 0 1 10.4 9.4 Z" fill="#dbe2ff"/>
    <path d="M10.4 20.2 H37.6 A2 2 0 0 1 39.6 22.2 V25.6 A2 2 0 0 1 37.6 27.6 H10.4 A2 2 0 0 1 8.4 25.6 V22.2 A2 2 0 0 1 10.4 20.2 Z" fill="#dbe2ff"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M11 31 H19.8 A2.6 2.6 0 0 1 22.4 33.6 V36 A2.6 2.6 0 0 1 19.8 38.6 H11 A2.6 2.6 0 0 1 8.4 36 V33.6 A2.6 2.6 0 0 1 11 31 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M11 31 H19.8 A2.6 2.6 0 0 1 22.4 33.6 V36 A2.6 2.6 0 0 1 19.8 38.6 H11 A2.6 2.6 0 0 1 8.4 36 V33.6 A2.6 2.6 0 0 1 11 31 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V14.8 A2 2 0 0 1 37.6 16.8 H10.4 A2 2 0 0 1 8.4 14.8 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    <path class="ko" d="M10.4 20.2 H37.6 A2 2 0 0 1 39.6 22.2 V25.6 A2 2 0 0 1 37.6 27.6 H10.4 A2 2 0 0 1 8.4 25.6 V22.2 A2 2 0 0 1 10.4 20.2 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M11 31 H19.8 A2.6 2.6 0 0 1 22.4 33.6 V36 A2.6 2.6 0 0 1 19.8 38.6 H11 A2.6 2.6 0 0 1 8.4 36 V33.6 A2.6 2.6 0 0 1 11 31 Z"/>
    <path d="M11 31 H19.8 A2.6 2.6 0 0 1 22.4 33.6 V36 A2.6 2.6 0 0 1 19.8 38.6 H11 A2.6 2.6 0 0 1 8.4 36 V33.6 A2.6 2.6 0 0 1 11 31 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V14.8 A2 2 0 0 1 37.6 16.8 H10.4 A2 2 0 0 1 8.4 14.8 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    <path class="s lt" d="M10.4 20.2 H37.6 A2 2 0 0 1 39.6 22.2 V25.6 A2 2 0 0 1 37.6 27.6 H10.4 A2 2 0 0 1 8.4 25.6 V22.2 A2 2 0 0 1 10.4 20.2 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M11 31 H19.8 A2.6 2.6 0 0 1 22.4 33.6 V36 A2.6 2.6 0 0 1 19.8 38.6 H11 A2.6 2.6 0 0 1 8.4 36 V33.6 A2.6 2.6 0 0 1 11 31 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4], 1: "M9.7 13.1 L38.3 13.1", 2: "M9.7 23.9 L38.3 23.9", 3: "M9.7 34.8 L21.1 34.8" },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [0, 1.8], hold: 50, sfx: "key" },
  ],
};
