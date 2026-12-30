// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "table-row", label: "Table row", group: "Tables", story: "Row lights up", color: "#FF8F4A", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#FF8F4A"/>
    <path d="M9.4 9 H21.1 A1.4 1.4 0 0 1 22.5 10.4 V14.6 A1.4 1.4 0 0 1 21.1 16 H9.4 A1.4 1.4 0 0 1 8 14.6 V10.4 A1.4 1.4 0 0 1 9.4 9 Z" fill="#ffe6d7"/>
    <path d="M26.9 9 H38.6 A1.4 1.4 0 0 1 40 10.4 V14.6 A1.4 1.4 0 0 1 38.6 16 H26.9 A1.4 1.4 0 0 1 25.5 14.6 V10.4 A1.4 1.4 0 0 1 26.9 9 Z" fill="#ffe6d7"/>
    <path d="M9.4 32 H21.1 A1.4 1.4 0 0 1 22.5 33.4 V37.6 A1.4 1.4 0 0 1 21.1 39 H9.4 A1.4 1.4 0 0 1 8 37.6 V33.4 A1.4 1.4 0 0 1 9.4 32 Z" fill="#ffe6d7"/>
    <path d="M26.9 32 H38.6 A1.4 1.4 0 0 1 40 33.4 V37.6 A1.4 1.4 0 0 1 38.6 39 H26.9 A1.4 1.4 0 0 1 25.5 37.6 V33.4 A1.4 1.4 0 0 1 26.9 32 Z" fill="#ffe6d7"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M10 19 H38 A2 2 0 0 1 40 21 V27 A2 2 0 0 1 38 29 H10 A2 2 0 0 1 8 27 V21 A2 2 0 0 1 10 19 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M10 19 H38 A2 2 0 0 1 40 21 V27 A2 2 0 0 1 38 29 H10 A2 2 0 0 1 8 27 V21 A2 2 0 0 1 10 19 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M9.4 9 H21.1 A1.4 1.4 0 0 1 22.5 10.4 V14.6 A1.4 1.4 0 0 1 21.1 16 H9.4 A1.4 1.4 0 0 1 8 14.6 V10.4 A1.4 1.4 0 0 1 9.4 9 Z"/>
    <path class="ko" d="M26.9 9 H38.6 A1.4 1.4 0 0 1 40 10.4 V14.6 A1.4 1.4 0 0 1 38.6 16 H26.9 A1.4 1.4 0 0 1 25.5 14.6 V10.4 A1.4 1.4 0 0 1 26.9 9 Z"/>
    <path class="ko" d="M9.4 32 H21.1 A1.4 1.4 0 0 1 22.5 33.4 V37.6 A1.4 1.4 0 0 1 21.1 39 H9.4 A1.4 1.4 0 0 1 8 37.6 V33.4 A1.4 1.4 0 0 1 9.4 32 Z"/>
    <path class="ko" d="M26.9 32 H38.6 A1.4 1.4 0 0 1 40 33.4 V37.6 A1.4 1.4 0 0 1 38.6 39 H26.9 A1.4 1.4 0 0 1 25.5 37.6 V33.4 A1.4 1.4 0 0 1 26.9 32 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M10 19 H38 A2 2 0 0 1 40 21 V27 A2 2 0 0 1 38 29 H10 A2 2 0 0 1 8 27 V21 A2 2 0 0 1 10 19 Z"/>
    <path d="M10 19 H38 A2 2 0 0 1 40 21 V27 A2 2 0 0 1 38 29 H10 A2 2 0 0 1 8 27 V21 A2 2 0 0 1 10 19 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M9.4 9 H21.1 A1.4 1.4 0 0 1 22.5 10.4 V14.6 A1.4 1.4 0 0 1 21.1 16 H9.4 A1.4 1.4 0 0 1 8 14.6 V10.4 A1.4 1.4 0 0 1 9.4 9 Z"/>
    <path class="s lt" d="M26.9 9 H38.6 A1.4 1.4 0 0 1 40 10.4 V14.6 A1.4 1.4 0 0 1 38.6 16 H26.9 A1.4 1.4 0 0 1 25.5 14.6 V10.4 A1.4 1.4 0 0 1 26.9 9 Z"/>
    <path class="s lt" d="M9.4 32 H21.1 A1.4 1.4 0 0 1 22.5 33.4 V37.6 A1.4 1.4 0 0 1 21.1 39 H9.4 A1.4 1.4 0 0 1 8 37.6 V33.4 A1.4 1.4 0 0 1 9.4 32 Z"/>
    <path class="s lt" d="M26.9 32 H38.6 A1.4 1.4 0 0 1 40 33.4 V37.6 A1.4 1.4 0 0 1 38.6 39 H26.9 A1.4 1.4 0 0 1 25.5 37.6 V33.4 A1.4 1.4 0 0 1 26.9 32 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M10 19 H38 A2 2 0 0 1 40 21 V27 A2 2 0 0 1 38 29 H10 A2 2 0 0 1 8 27 V21 A2 2 0 0 1 10 19 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [2, 0], hold: 50, material: "switch", sfx: "rows" },
  ],
};
