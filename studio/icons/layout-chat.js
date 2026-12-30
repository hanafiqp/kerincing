// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layout-chat", label: "Layout chat", group: "Layout", story: "A message slides in", color: "#3F9BFF", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#3F9BFF"/>
    <path d="M10.4 10.6 H26 A2 2 0 0 1 28 12.6 V19.6 A2 2 0 0 1 26 21.6 H10.4 A2 2 0 0 1 8.4 19.6 V12.6 A2 2 0 0 1 10.4 10.6 Z" fill="#d5e9ff"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M22 26.4 H37.6 A2 2 0 0 1 39.6 28.4 V35.4 A2 2 0 0 1 37.6 37.4 H22 A2 2 0 0 1 20 35.4 V28.4 A2 2 0 0 1 22 26.4 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M22 26.4 H37.6 A2 2 0 0 1 39.6 28.4 V35.4 A2 2 0 0 1 37.6 37.4 H22 A2 2 0 0 1 20 35.4 V28.4 A2 2 0 0 1 22 26.4 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M10.4 10.6 H26 A2 2 0 0 1 28 12.6 V19.6 A2 2 0 0 1 26 21.6 H10.4 A2 2 0 0 1 8.4 19.6 V12.6 A2 2 0 0 1 10.4 10.6 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M22 26.4 H37.6 A2 2 0 0 1 39.6 28.4 V35.4 A2 2 0 0 1 37.6 37.4 H22 A2 2 0 0 1 20 35.4 V28.4 A2 2 0 0 1 22 26.4 Z"/>
    <path d="M22 26.4 H37.6 A2 2 0 0 1 39.6 28.4 V35.4 A2 2 0 0 1 37.6 37.4 H22 A2 2 0 0 1 20 35.4 V28.4 A2 2 0 0 1 22 26.4 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M10.4 10.6 H26 A2 2 0 0 1 28 12.6 V19.6 A2 2 0 0 1 26 21.6 H10.4 A2 2 0 0 1 8.4 19.6 V12.6 A2 2 0 0 1 10.4 10.6 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M22 26.4 H37.6 A2 2 0 0 1 39.6 28.4 V35.4 A2 2 0 0 1 37.6 37.4 H22 A2 2 0 0 1 20 35.4 V28.4 A2 2 0 0 1 22 26.4 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [-2, 0], hold: 50, sfx: "sent" },
  ],
};
