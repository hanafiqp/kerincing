// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layout-tabs", label: "Layout tabs", group: "Page layouts", story: "Second tab comes forward", color: "#2FC274", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#2FC274"/>
    <path d="M10.4 9.4 H15.4 A2 2 0 0 1 17.4 11.4 V13.8 A2 2 0 0 1 15.4 15.8 H10.4 A2 2 0 0 1 8.4 13.8 V11.4 A2 2 0 0 1 10.4 9.4 Z" fill="#d1f2e0"/>
    <path d="M10.4 19 H37.6 A2 2 0 0 1 39.6 21 V36.6 A2 2 0 0 1 37.6 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V21 A2 2 0 0 1 10.4 19 Z" fill="#d1f2e0"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M22 9.4 H27.4 A2 2 0 0 1 29.4 11.4 V13.8 A2 2 0 0 1 27.4 15.8 H22 A2 2 0 0 1 20 13.8 V11.4 A2 2 0 0 1 22 9.4 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M22 9.4 H27.4 A2 2 0 0 1 29.4 11.4 V13.8 A2 2 0 0 1 27.4 15.8 H22 A2 2 0 0 1 20 13.8 V11.4 A2 2 0 0 1 22 9.4 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M10.4 9.4 H15.4 A2 2 0 0 1 17.4 11.4 V13.8 A2 2 0 0 1 15.4 15.8 H10.4 A2 2 0 0 1 8.4 13.8 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    <path class="ko" d="M10.4 19 H37.6 A2 2 0 0 1 39.6 21 V36.6 A2 2 0 0 1 37.6 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V21 A2 2 0 0 1 10.4 19 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M22 9.4 H27.4 A2 2 0 0 1 29.4 11.4 V13.8 A2 2 0 0 1 27.4 15.8 H22 A2 2 0 0 1 20 13.8 V11.4 A2 2 0 0 1 22 9.4 Z"/>
    <path d="M22 9.4 H27.4 A2 2 0 0 1 29.4 11.4 V13.8 A2 2 0 0 1 27.4 15.8 H22 A2 2 0 0 1 20 13.8 V11.4 A2 2 0 0 1 22 9.4 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M10.4 9.4 H15.4 A2 2 0 0 1 17.4 11.4 V13.8 A2 2 0 0 1 15.4 15.8 H10.4 A2 2 0 0 1 8.4 13.8 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    <path class="s lt" d="M10.4 19 H37.6 A2 2 0 0 1 39.6 21 V36.6 A2 2 0 0 1 37.6 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V21 A2 2 0 0 1 10.4 19 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M22 9.4 H27.4 A2 2 0 0 1 29.4 11.4 V13.8 A2 2 0 0 1 27.4 15.8 H22 A2 2 0 0 1 20 13.8 V11.4 A2 2 0 0 1 22 9.4 Z"/>
    </g>`,
  pen: { 0: [34.4, 7.4], 2: [32, 6.9] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [0, -1.6], hold: 50, sfx: "step" },
  ],
};
