// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "table-split", label: "Table split", group: "Tables", story: "One cell splits", color: "#16B8C4", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#16B8C4"/>
    <path d="M10 9 H38 A2 2 0 0 1 40 11 V20.4 A2 2 0 0 1 38 22.4 H10 A2 2 0 0 1 8 20.4 V11 A2 2 0 0 1 10 9 Z" fill="#cceff2"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M10 25.6 H20.4 A2 2 0 0 1 22.4 27.6 V37 A2 2 0 0 1 20.4 39 H10 A2 2 0 0 1 8 37 V27.6 A2 2 0 0 1 10 25.6 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M10 25.6 H20.4 A2 2 0 0 1 22.4 27.6 V37 A2 2 0 0 1 20.4 39 H10 A2 2 0 0 1 8 37 V27.6 A2 2 0 0 1 10 25.6 Z" fill="#FFB52E"/>
    <path class="sh" d="M27.6 25.6 H38 A2 2 0 0 1 40 27.6 V37 A2 2 0 0 1 38 39 H27.6 A2 2 0 0 1 25.6 37 V27.6 A2 2 0 0 1 27.6 25.6 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M27.6 25.6 H38 A2 2 0 0 1 40 27.6 V37 A2 2 0 0 1 38 39 H27.6 A2 2 0 0 1 25.6 37 V27.6 A2 2 0 0 1 27.6 25.6 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M10 9 H38 A2 2 0 0 1 40 11 V20.4 A2 2 0 0 1 38 22.4 H10 A2 2 0 0 1 8 20.4 V11 A2 2 0 0 1 10 9 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M10 25.6 H20.4 A2 2 0 0 1 22.4 27.6 V37 A2 2 0 0 1 20.4 39 H10 A2 2 0 0 1 8 37 V27.6 A2 2 0 0 1 10 25.6 Z"/>
    <path d="M10 25.6 H20.4 A2 2 0 0 1 22.4 27.6 V37 A2 2 0 0 1 20.4 39 H10 A2 2 0 0 1 8 37 V27.6 A2 2 0 0 1 10 25.6 Z"/>
    <path class="gap" d="M27.6 25.6 H38 A2 2 0 0 1 40 27.6 V37 A2 2 0 0 1 38 39 H27.6 A2 2 0 0 1 25.6 37 V27.6 A2 2 0 0 1 27.6 25.6 Z"/>
    <path d="M27.6 25.6 H38 A2 2 0 0 1 40 27.6 V37 A2 2 0 0 1 38 39 H27.6 A2 2 0 0 1 25.6 37 V27.6 A2 2 0 0 1 27.6 25.6 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M10 9 H38 A2 2 0 0 1 40 11 V20.4 A2 2 0 0 1 38 22.4 H10 A2 2 0 0 1 8 20.4 V11 A2 2 0 0 1 10 9 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M10 25.6 H20.4 A2 2 0 0 1 22.4 27.6 V37 A2 2 0 0 1 20.4 39 H10 A2 2 0 0 1 8 37 V27.6 A2 2 0 0 1 10 25.6 Z"/>
    <path class="s ac" d="M27.6 25.6 H38 A2 2 0 0 1 40 27.6 V37 A2 2 0 0 1 38 39 H27.6 A2 2 0 0 1 25.6 37 V27.6 A2 2 0 0 1 27.6 25.6 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "pop", part: "main", scale: 1.06, sfx: "split" },
  ],
};
