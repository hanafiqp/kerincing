// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "table-column", label: "Table column", group: "Tables", story: "Column lights up", color: "#2FC274", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#2FC274"/>
    <path d="M9.4 9 H14.2 A1.4 1.4 0 0 1 15.6 10.4 V21.1 A1.4 1.4 0 0 1 14.2 22.5 H9.4 A1.4 1.4 0 0 1 8 21.1 V10.4 A1.4 1.4 0 0 1 9.4 9 Z" fill="#d1f2e0"/>
    <path d="M9.4 25.5 H14.2 A1.4 1.4 0 0 1 15.6 26.9 V37.6 A1.4 1.4 0 0 1 14.2 39 H9.4 A1.4 1.4 0 0 1 8 37.6 V26.9 A1.4 1.4 0 0 1 9.4 25.5 Z" fill="#d1f2e0"/>
    <path d="M33.8 9 H38.6 A1.4 1.4 0 0 1 40 10.4 V21.1 A1.4 1.4 0 0 1 38.6 22.5 H33.8 A1.4 1.4 0 0 1 32.4 21.1 V10.4 A1.4 1.4 0 0 1 33.8 9 Z" fill="#d1f2e0"/>
    <path d="M33.8 25.5 H38.6 A1.4 1.4 0 0 1 40 26.9 V37.6 A1.4 1.4 0 0 1 38.6 39 H33.8 A1.4 1.4 0 0 1 32.4 37.6 V26.9 A1.4 1.4 0 0 1 33.8 25.5 Z" fill="#d1f2e0"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M20.6 9 H27.4 A2 2 0 0 1 29.4 11 V37 A2 2 0 0 1 27.4 39 H20.6 A2 2 0 0 1 18.6 37 V11 A2 2 0 0 1 20.6 9 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M20.6 9 H27.4 A2 2 0 0 1 29.4 11 V37 A2 2 0 0 1 27.4 39 H20.6 A2 2 0 0 1 18.6 37 V11 A2 2 0 0 1 20.6 9 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M9.4 9 H14.2 A1.4 1.4 0 0 1 15.6 10.4 V21.1 A1.4 1.4 0 0 1 14.2 22.5 H9.4 A1.4 1.4 0 0 1 8 21.1 V10.4 A1.4 1.4 0 0 1 9.4 9 Z"/>
    <path class="ko" d="M9.4 25.5 H14.2 A1.4 1.4 0 0 1 15.6 26.9 V37.6 A1.4 1.4 0 0 1 14.2 39 H9.4 A1.4 1.4 0 0 1 8 37.6 V26.9 A1.4 1.4 0 0 1 9.4 25.5 Z"/>
    <path class="ko" d="M33.8 9 H38.6 A1.4 1.4 0 0 1 40 10.4 V21.1 A1.4 1.4 0 0 1 38.6 22.5 H33.8 A1.4 1.4 0 0 1 32.4 21.1 V10.4 A1.4 1.4 0 0 1 33.8 9 Z"/>
    <path class="ko" d="M33.8 25.5 H38.6 A1.4 1.4 0 0 1 40 26.9 V37.6 A1.4 1.4 0 0 1 38.6 39 H33.8 A1.4 1.4 0 0 1 32.4 37.6 V26.9 A1.4 1.4 0 0 1 33.8 25.5 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M20.6 9 H27.4 A2 2 0 0 1 29.4 11 V37 A2 2 0 0 1 27.4 39 H20.6 A2 2 0 0 1 18.6 37 V11 A2 2 0 0 1 20.6 9 Z"/>
    <path d="M20.6 9 H27.4 A2 2 0 0 1 29.4 11 V37 A2 2 0 0 1 27.4 39 H20.6 A2 2 0 0 1 18.6 37 V11 A2 2 0 0 1 20.6 9 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M9.4 9 H14.2 A1.4 1.4 0 0 1 15.6 10.4 V21.1 A1.4 1.4 0 0 1 14.2 22.5 H9.4 A1.4 1.4 0 0 1 8 21.1 V10.4 A1.4 1.4 0 0 1 9.4 9 Z"/>
    <path class="s lt" d="M9.4 25.5 H14.2 A1.4 1.4 0 0 1 15.6 26.9 V37.6 A1.4 1.4 0 0 1 14.2 39 H9.4 A1.4 1.4 0 0 1 8 37.6 V26.9 A1.4 1.4 0 0 1 9.4 25.5 Z"/>
    <path class="s lt" d="M33.8 9 H38.6 A1.4 1.4 0 0 1 40 10.4 V21.1 A1.4 1.4 0 0 1 38.6 22.5 H33.8 A1.4 1.4 0 0 1 32.4 21.1 V10.4 A1.4 1.4 0 0 1 33.8 9 Z"/>
    <path class="s lt" d="M33.8 25.5 H38.6 A1.4 1.4 0 0 1 40 26.9 V37.6 A1.4 1.4 0 0 1 38.6 39 H33.8 A1.4 1.4 0 0 1 32.4 37.6 V26.9 A1.4 1.4 0 0 1 33.8 25.5 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M20.6 9 H27.4 A2 2 0 0 1 29.4 11 V37 A2 2 0 0 1 27.4 39 H20.6 A2 2 0 0 1 18.6 37 V11 A2 2 0 0 1 20.6 9 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [0, -2], hold: 50, sfx: "rows" },
  ],
};
