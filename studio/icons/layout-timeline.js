// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layout-timeline", label: "Layout timeline", group: "Layout", story: "Entries light up in order", color: "#8B6CFF", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#8B6CFF"/>
    <path d="M22 11.6 H37 A2 2 0 0 1 39 13.6 V16.4 A2 2 0 0 1 37 18.4 H22 A2 2 0 0 1 20 16.4 V13.6 A2 2 0 0 1 22 11.6 Z" fill="#e5dfff"/>
    <path d="M22 29.6 H37 A2 2 0 0 1 39 31.6 V34.4 A2 2 0 0 1 37 36.4 H22 A2 2 0 0 1 20 34.4 V31.6 A2 2 0 0 1 22 29.6 Z" fill="#e5dfff"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M9.6 15 A3.4 3.4 0 1 0 16.4 15 A3.4 3.4 0 1 0 9.6 15 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M9.6 15 A3.4 3.4 0 1 0 16.4 15 A3.4 3.4 0 1 0 9.6 15 Z" fill="#FFB52E"/>
    <path class="sh" d="M9.6 33 A3.4 3.4 0 1 0 16.4 33 A3.4 3.4 0 1 0 9.6 33 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M9.6 33 A3.4 3.4 0 1 0 16.4 33 A3.4 3.4 0 1 0 9.6 33 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M22 11.6 H37 A2 2 0 0 1 39 13.6 V16.4 A2 2 0 0 1 37 18.4 H22 A2 2 0 0 1 20 16.4 V13.6 A2 2 0 0 1 22 11.6 Z"/>
    <path class="ko" d="M22 29.6 H37 A2 2 0 0 1 39 31.6 V34.4 A2 2 0 0 1 37 36.4 H22 A2 2 0 0 1 20 34.4 V31.6 A2 2 0 0 1 22 29.6 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M9.6 15 A3.4 3.4 0 1 0 16.4 15 A3.4 3.4 0 1 0 9.6 15 Z"/>
    <path d="M9.6 15 A3.4 3.4 0 1 0 16.4 15 A3.4 3.4 0 1 0 9.6 15 Z"/>
    <path class="gap" d="M9.6 33 A3.4 3.4 0 1 0 16.4 33 A3.4 3.4 0 1 0 9.6 33 Z"/>
    <path d="M9.6 33 A3.4 3.4 0 1 0 16.4 33 A3.4 3.4 0 1 0 9.6 33 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M22 11.6 H37 A2 2 0 0 1 39 13.6 V16.4 A2 2 0 0 1 37 18.4 H22 A2 2 0 0 1 20 16.4 V13.6 A2 2 0 0 1 22 11.6 Z"/>
    <path class="s lt" d="M22 29.6 H37 A2 2 0 0 1 39 31.6 V34.4 A2 2 0 0 1 37 36.4 H22 A2 2 0 0 1 20 34.4 V31.6 A2 2 0 0 1 22 29.6 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M9.6 15 A3.4 3.4 0 1 0 16.4 15 A3.4 3.4 0 1 0 9.6 15 Z"/>
    <path class="s ac" d="M9.6 33 A3.4 3.4 0 1 0 16.4 33 A3.4 3.4 0 1 0 9.6 33 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "pop", part: "main", scale: 1.24, sfx: "rows" },
  ],
};
