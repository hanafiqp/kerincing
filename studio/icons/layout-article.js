// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layout-article", label: "Layout article", group: "Page layouts", story: "One wide column", color: "#4B5BD6", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#4B5BD6"/>
    <path d="M13.6 19.6 H34.4 A1.6 1.6 0 0 1 36 21.2 V21.6 A1.6 1.6 0 0 1 34.4 23.2 H13.6 A1.6 1.6 0 0 1 12 21.6 V21.2 A1.6 1.6 0 0 1 13.6 19.6 Z" fill="#d7dbf6"/>
    <path d="M13.6 26.6 H34.4 A1.6 1.6 0 0 1 36 28.2 V28.6 A1.6 1.6 0 0 1 34.4 30.2 H13.6 A1.6 1.6 0 0 1 12 28.6 V28.2 A1.6 1.6 0 0 1 13.6 26.6 Z" fill="#d7dbf6"/>
    <path d="M13.6 33.6 H25.4 A1.6 1.6 0 0 1 27 35.2 V35.6 A1.6 1.6 0 0 1 25.4 37.2 H13.6 A1.6 1.6 0 0 1 12 35.6 V35.2 A1.6 1.6 0 0 1 13.6 33.6 Z" fill="#d7dbf6"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M14 9.4 H34 A2 2 0 0 1 36 11.4 V13.8 A2 2 0 0 1 34 15.8 H14 A2 2 0 0 1 12 13.8 V11.4 A2 2 0 0 1 14 9.4 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M14 9.4 H34 A2 2 0 0 1 36 11.4 V13.8 A2 2 0 0 1 34 15.8 H14 A2 2 0 0 1 12 13.8 V11.4 A2 2 0 0 1 14 9.4 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M13.6 19.6 H34.4 A1.6 1.6 0 0 1 36 21.2 V21.6 A1.6 1.6 0 0 1 34.4 23.2 H13.6 A1.6 1.6 0 0 1 12 21.6 V21.2 A1.6 1.6 0 0 1 13.6 19.6 Z"/>
    <path class="ko" d="M13.6 26.6 H34.4 A1.6 1.6 0 0 1 36 28.2 V28.6 A1.6 1.6 0 0 1 34.4 30.2 H13.6 A1.6 1.6 0 0 1 12 28.6 V28.2 A1.6 1.6 0 0 1 13.6 26.6 Z"/>
    <path class="ko" d="M13.6 33.6 H25.4 A1.6 1.6 0 0 1 27 35.2 V35.6 A1.6 1.6 0 0 1 25.4 37.2 H13.6 A1.6 1.6 0 0 1 12 35.6 V35.2 A1.6 1.6 0 0 1 13.6 33.6 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M14 9.4 H34 A2 2 0 0 1 36 11.4 V13.8 A2 2 0 0 1 34 15.8 H14 A2 2 0 0 1 12 13.8 V11.4 A2 2 0 0 1 14 9.4 Z"/>
    <path d="M14 9.4 H34 A2 2 0 0 1 36 11.4 V13.8 A2 2 0 0 1 34 15.8 H14 A2 2 0 0 1 12 13.8 V11.4 A2 2 0 0 1 14 9.4 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M13.6 19.6 H34.4 A1.6 1.6 0 0 1 36 21.2 V21.6 A1.6 1.6 0 0 1 34.4 23.2 H13.6 A1.6 1.6 0 0 1 12 21.6 V21.2 A1.6 1.6 0 0 1 13.6 19.6 Z"/>
    <path class="s lt" d="M13.6 26.6 H34.4 A1.6 1.6 0 0 1 36 28.2 V28.6 A1.6 1.6 0 0 1 34.4 30.2 H13.6 A1.6 1.6 0 0 1 12 28.6 V28.2 A1.6 1.6 0 0 1 13.6 26.6 Z"/>
    <path class="s lt" d="M13.6 33.6 H25.4 A1.6 1.6 0 0 1 27 35.2 V35.6 A1.6 1.6 0 0 1 25.4 37.2 H13.6 A1.6 1.6 0 0 1 12 35.6 V35.2 A1.6 1.6 0 0 1 13.6 33.6 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M14 9.4 H34 A2 2 0 0 1 36 11.4 V13.8 A2 2 0 0 1 34 15.8 H14 A2 2 0 0 1 12 13.8 V11.4 A2 2 0 0 1 14 9.4 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4], 1: "M13.3 21.4 L34.7 21.4", 2: "M13.3 28.4 L34.7 28.4", 3: "M13.3 35.4 L25.7 35.4", 4: "M13.3 12.6 L34.7 12.6" },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [2, 0], hold: 50, sfx: "write" },
  ],
};
