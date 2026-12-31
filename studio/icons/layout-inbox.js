// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layout-inbox", label: "Layout inbox", group: "Page layouts", story: "List left, letter right", color: "#3F9BFF", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#3F9BFF"/>
    <path d="M10.4 20.2 H17.4 A2 2 0 0 1 19.4 22.2 V25.6 A2 2 0 0 1 17.4 27.6 H10.4 A2 2 0 0 1 8.4 25.6 V22.2 A2 2 0 0 1 10.4 20.2 Z" fill="#d5e9ff"/>
    <path d="M10.4 31 H17.4 A2 2 0 0 1 19.4 33 V36.4 A2 2 0 0 1 17.4 38.4 H10.4 A2 2 0 0 1 8.4 36.4 V33 A2 2 0 0 1 10.4 31 Z" fill="#d5e9ff"/>
    <path d="M24.6 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V36.4 A2 2 0 0 1 37.6 38.4 H24.6 A2 2 0 0 1 22.6 36.4 V11.4 A2 2 0 0 1 24.6 9.4 Z" fill="#d5e9ff"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M10.4 9.4 H17.4 A2 2 0 0 1 19.4 11.4 V14.8 A2 2 0 0 1 17.4 16.8 H10.4 A2 2 0 0 1 8.4 14.8 V11.4 A2 2 0 0 1 10.4 9.4 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M10.4 9.4 H17.4 A2 2 0 0 1 19.4 11.4 V14.8 A2 2 0 0 1 17.4 16.8 H10.4 A2 2 0 0 1 8.4 14.8 V11.4 A2 2 0 0 1 10.4 9.4 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M10.4 20.2 H17.4 A2 2 0 0 1 19.4 22.2 V25.6 A2 2 0 0 1 17.4 27.6 H10.4 A2 2 0 0 1 8.4 25.6 V22.2 A2 2 0 0 1 10.4 20.2 Z"/>
    <path class="ko" d="M10.4 31 H17.4 A2 2 0 0 1 19.4 33 V36.4 A2 2 0 0 1 17.4 38.4 H10.4 A2 2 0 0 1 8.4 36.4 V33 A2 2 0 0 1 10.4 31 Z"/>
    <path class="ko" d="M24.6 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V36.4 A2 2 0 0 1 37.6 38.4 H24.6 A2 2 0 0 1 22.6 36.4 V11.4 A2 2 0 0 1 24.6 9.4 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M10.4 9.4 H17.4 A2 2 0 0 1 19.4 11.4 V14.8 A2 2 0 0 1 17.4 16.8 H10.4 A2 2 0 0 1 8.4 14.8 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    <path d="M10.4 9.4 H17.4 A2 2 0 0 1 19.4 11.4 V14.8 A2 2 0 0 1 17.4 16.8 H10.4 A2 2 0 0 1 8.4 14.8 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M10.4 20.2 H17.4 A2 2 0 0 1 19.4 22.2 V25.6 A2 2 0 0 1 17.4 27.6 H10.4 A2 2 0 0 1 8.4 25.6 V22.2 A2 2 0 0 1 10.4 20.2 Z"/>
    <path class="s lt" d="M10.4 31 H17.4 A2 2 0 0 1 19.4 33 V36.4 A2 2 0 0 1 17.4 38.4 H10.4 A2 2 0 0 1 8.4 36.4 V33 A2 2 0 0 1 10.4 31 Z"/>
    <path class="s lt" d="M24.6 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V36.4 A2 2 0 0 1 37.6 38.4 H24.6 A2 2 0 0 1 22.6 36.4 V11.4 A2 2 0 0 1 24.6 9.4 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M10.4 9.4 H17.4 A2 2 0 0 1 19.4 11.4 V14.8 A2 2 0 0 1 17.4 16.8 H10.4 A2 2 0 0 1 8.4 14.8 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [2, 0], hold: 50, sfx: "arrive" },
  ],
};
