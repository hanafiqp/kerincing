// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layout-blog", label: "Layout blog", group: "Page layouts", story: "Headline and two columns", color: "#FF6B5E", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#c15452" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#FF6B5E"/>
    <path d="M10 21 H20.8 A1.6 1.6 0 0 1 22.4 22.6 V23.2 A1.6 1.6 0 0 1 20.8 24.8 H10 A1.6 1.6 0 0 1 8.4 23.2 V22.6 A1.6 1.6 0 0 1 10 21 Z" fill="#ffdedc"/>
    <path d="M10 27.8 H20.8 A1.6 1.6 0 0 1 22.4 29.4 V30 A1.6 1.6 0 0 1 20.8 31.6 H10 A1.6 1.6 0 0 1 8.4 30 V29.4 A1.6 1.6 0 0 1 10 27.8 Z" fill="#ffdedc"/>
    <path d="M10 34.6 H20.8 A1.6 1.6 0 0 1 22.4 36.2 V36.8 A1.6 1.6 0 0 1 20.8 38.4 H10 A1.6 1.6 0 0 1 8.4 36.8 V36.2 A1.6 1.6 0 0 1 10 34.6 Z" fill="#ffdedc"/>
    <path d="M27.6 21 H37.6 A2 2 0 0 1 39.6 23 V36.4 A2 2 0 0 1 37.6 38.4 H27.6 A2 2 0 0 1 25.6 36.4 V23 A2 2 0 0 1 27.6 21 Z" fill="#ffdedc"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V15.8 A2 2 0 0 1 37.6 17.8 H10.4 A2 2 0 0 1 8.4 15.8 V11.4 A2 2 0 0 1 10.4 9.4 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V15.8 A2 2 0 0 1 37.6 17.8 H10.4 A2 2 0 0 1 8.4 15.8 V11.4 A2 2 0 0 1 10.4 9.4 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M10 21 H20.8 A1.6 1.6 0 0 1 22.4 22.6 V23.2 A1.6 1.6 0 0 1 20.8 24.8 H10 A1.6 1.6 0 0 1 8.4 23.2 V22.6 A1.6 1.6 0 0 1 10 21 Z"/>
    <path class="ko" d="M10 27.8 H20.8 A1.6 1.6 0 0 1 22.4 29.4 V30 A1.6 1.6 0 0 1 20.8 31.6 H10 A1.6 1.6 0 0 1 8.4 30 V29.4 A1.6 1.6 0 0 1 10 27.8 Z"/>
    <path class="ko" d="M10 34.6 H20.8 A1.6 1.6 0 0 1 22.4 36.2 V36.8 A1.6 1.6 0 0 1 20.8 38.4 H10 A1.6 1.6 0 0 1 8.4 36.8 V36.2 A1.6 1.6 0 0 1 10 34.6 Z"/>
    <path class="ko" d="M27.6 21 H37.6 A2 2 0 0 1 39.6 23 V36.4 A2 2 0 0 1 37.6 38.4 H27.6 A2 2 0 0 1 25.6 36.4 V23 A2 2 0 0 1 27.6 21 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V15.8 A2 2 0 0 1 37.6 17.8 H10.4 A2 2 0 0 1 8.4 15.8 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    <path d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V15.8 A2 2 0 0 1 37.6 17.8 H10.4 A2 2 0 0 1 8.4 15.8 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M10 21 H20.8 A1.6 1.6 0 0 1 22.4 22.6 V23.2 A1.6 1.6 0 0 1 20.8 24.8 H10 A1.6 1.6 0 0 1 8.4 23.2 V22.6 A1.6 1.6 0 0 1 10 21 Z"/>
    <path class="s lt" d="M10 27.8 H20.8 A1.6 1.6 0 0 1 22.4 29.4 V30 A1.6 1.6 0 0 1 20.8 31.6 H10 A1.6 1.6 0 0 1 8.4 30 V29.4 A1.6 1.6 0 0 1 10 27.8 Z"/>
    <path class="s lt" d="M10 34.6 H20.8 A1.6 1.6 0 0 1 22.4 36.2 V36.8 A1.6 1.6 0 0 1 20.8 38.4 H10 A1.6 1.6 0 0 1 8.4 36.8 V36.2 A1.6 1.6 0 0 1 10 34.6 Z"/>
    <path class="s lt" d="M27.6 21 H37.6 A2 2 0 0 1 39.6 23 V36.4 A2 2 0 0 1 37.6 38.4 H27.6 A2 2 0 0 1 25.6 36.4 V23 A2 2 0 0 1 27.6 21 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V15.8 A2 2 0 0 1 37.6 17.8 H10.4 A2 2 0 0 1 8.4 15.8 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4], 1: "M9.7 22.9 L21.1 22.9", 2: "M9.7 29.7 L21.1 29.7", 3: "M9.7 36.5 L21.1 36.5" },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [2, 0], hold: 50, sfx: "write" },
  ],
};
