// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "table-cell", label: "Table cell", group: "Tables", story: "Cell lights up", color: "#FF6FA5", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#FF6FA5"/>
    <path d="M26.9 9 H38.6 A1.4 1.4 0 0 1 40 10.4 V21.1 A1.4 1.4 0 0 1 38.6 22.5 H26.9 A1.4 1.4 0 0 1 25.5 21.1 V10.4 A1.4 1.4 0 0 1 26.9 9 Z" fill="#ffdfeb"/>
    <path d="M9.4 25.5 H21.1 A1.4 1.4 0 0 1 22.5 26.9 V37.6 A1.4 1.4 0 0 1 21.1 39 H9.4 A1.4 1.4 0 0 1 8 37.6 V26.9 A1.4 1.4 0 0 1 9.4 25.5 Z" fill="#ffdfeb"/>
    <path d="M26.9 25.5 H38.6 A1.4 1.4 0 0 1 40 26.9 V37.6 A1.4 1.4 0 0 1 38.6 39 H26.9 A1.4 1.4 0 0 1 25.5 37.6 V26.9 A1.4 1.4 0 0 1 26.9 25.5 Z" fill="#ffdfeb"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M10 9 H20.4 A2 2 0 0 1 22.4 11 V20.6 A2 2 0 0 1 20.4 22.6 H10 A2 2 0 0 1 8 20.6 V11 A2 2 0 0 1 10 9 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M10 9 H20.4 A2 2 0 0 1 22.4 11 V20.6 A2 2 0 0 1 20.4 22.6 H10 A2 2 0 0 1 8 20.6 V11 A2 2 0 0 1 10 9 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M26.9 9 H38.6 A1.4 1.4 0 0 1 40 10.4 V21.1 A1.4 1.4 0 0 1 38.6 22.5 H26.9 A1.4 1.4 0 0 1 25.5 21.1 V10.4 A1.4 1.4 0 0 1 26.9 9 Z"/>
    <path class="ko" d="M9.4 25.5 H21.1 A1.4 1.4 0 0 1 22.5 26.9 V37.6 A1.4 1.4 0 0 1 21.1 39 H9.4 A1.4 1.4 0 0 1 8 37.6 V26.9 A1.4 1.4 0 0 1 9.4 25.5 Z"/>
    <path class="ko" d="M26.9 25.5 H38.6 A1.4 1.4 0 0 1 40 26.9 V37.6 A1.4 1.4 0 0 1 38.6 39 H26.9 A1.4 1.4 0 0 1 25.5 37.6 V26.9 A1.4 1.4 0 0 1 26.9 25.5 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M10 9 H20.4 A2 2 0 0 1 22.4 11 V20.6 A2 2 0 0 1 20.4 22.6 H10 A2 2 0 0 1 8 20.6 V11 A2 2 0 0 1 10 9 Z"/>
    <path d="M10 9 H20.4 A2 2 0 0 1 22.4 11 V20.6 A2 2 0 0 1 20.4 22.6 H10 A2 2 0 0 1 8 20.6 V11 A2 2 0 0 1 10 9 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M26.9 9 H38.6 A1.4 1.4 0 0 1 40 10.4 V21.1 A1.4 1.4 0 0 1 38.6 22.5 H26.9 A1.4 1.4 0 0 1 25.5 21.1 V10.4 A1.4 1.4 0 0 1 26.9 9 Z"/>
    <path class="s lt" d="M9.4 25.5 H21.1 A1.4 1.4 0 0 1 22.5 26.9 V37.6 A1.4 1.4 0 0 1 21.1 39 H9.4 A1.4 1.4 0 0 1 8 37.6 V26.9 A1.4 1.4 0 0 1 9.4 25.5 Z"/>
    <path class="s lt" d="M26.9 25.5 H38.6 A1.4 1.4 0 0 1 40 26.9 V37.6 A1.4 1.4 0 0 1 38.6 39 H26.9 A1.4 1.4 0 0 1 25.5 37.6 V26.9 A1.4 1.4 0 0 1 26.9 25.5 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M10 9 H20.4 A2 2 0 0 1 22.4 11 V20.6 A2 2 0 0 1 20.4 22.6 H10 A2 2 0 0 1 8 20.6 V11 A2 2 0 0 1 10 9 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "pop", part: "main", scale: 1.12, sfx: "step" },
  ],
};
