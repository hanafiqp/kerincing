// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "table-filter", label: "Table filter", group: "Tables", story: "Only the matching rows stay", color: "#3F9BFF", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#3F9BFF"/>
    <path d="M10 19.4 H18 A2 2 0 0 1 20 21.4 V26.6 A2 2 0 0 1 18 28.6 H10 A2 2 0 0 1 8 26.6 V21.4 A2 2 0 0 1 10 19.4 Z" fill="#d5e9ff"/>
    <path d="M25 19.4 H38 A2 2 0 0 1 40 21.4 V26.6 A2 2 0 0 1 38 28.6 H25 A2 2 0 0 1 23 26.6 V21.4 A2 2 0 0 1 25 19.4 Z" fill="#d5e9ff"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M10 9 H38 A2 2 0 0 1 40 11 V14 A2 2 0 0 1 38 16 H10 A2 2 0 0 1 8 14 V11 A2 2 0 0 1 10 9 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M10 9 H38 A2 2 0 0 1 40 11 V14 A2 2 0 0 1 38 16 H10 A2 2 0 0 1 8 14 V11 A2 2 0 0 1 10 9 Z" fill="#FFB52E"/>
    <path class="sh" d="M10 32 H38 A2 2 0 0 1 40 34 V37 A2 2 0 0 1 38 39 H10 A2 2 0 0 1 8 37 V34 A2 2 0 0 1 10 32 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M10 32 H38 A2 2 0 0 1 40 34 V37 A2 2 0 0 1 38 39 H10 A2 2 0 0 1 8 37 V34 A2 2 0 0 1 10 32 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M10 19.4 H18 A2 2 0 0 1 20 21.4 V26.6 A2 2 0 0 1 18 28.6 H10 A2 2 0 0 1 8 26.6 V21.4 A2 2 0 0 1 10 19.4 Z"/>
    <path class="ko" d="M25 19.4 H38 A2 2 0 0 1 40 21.4 V26.6 A2 2 0 0 1 38 28.6 H25 A2 2 0 0 1 23 26.6 V21.4 A2 2 0 0 1 25 19.4 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M10 9 H38 A2 2 0 0 1 40 11 V14 A2 2 0 0 1 38 16 H10 A2 2 0 0 1 8 14 V11 A2 2 0 0 1 10 9 Z"/>
    <path d="M10 9 H38 A2 2 0 0 1 40 11 V14 A2 2 0 0 1 38 16 H10 A2 2 0 0 1 8 14 V11 A2 2 0 0 1 10 9 Z"/>
    <path class="gap" d="M10 32 H38 A2 2 0 0 1 40 34 V37 A2 2 0 0 1 38 39 H10 A2 2 0 0 1 8 37 V34 A2 2 0 0 1 10 32 Z"/>
    <path d="M10 32 H38 A2 2 0 0 1 40 34 V37 A2 2 0 0 1 38 39 H10 A2 2 0 0 1 8 37 V34 A2 2 0 0 1 10 32 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M10 19.4 H18 A2 2 0 0 1 20 21.4 V26.6 A2 2 0 0 1 18 28.6 H10 A2 2 0 0 1 8 26.6 V21.4 A2 2 0 0 1 10 19.4 Z"/>
    <path class="s lt" d="M25 19.4 H38 A2 2 0 0 1 40 21.4 V26.6 A2 2 0 0 1 38 28.6 H25 A2 2 0 0 1 23 26.6 V21.4 A2 2 0 0 1 25 19.4 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M10 9 H38 A2 2 0 0 1 40 11 V14 A2 2 0 0 1 38 16 H10 A2 2 0 0 1 8 14 V11 A2 2 0 0 1 10 9 Z"/>
    <path class="s ac" d="M10 32 H38 A2 2 0 0 1 40 34 V37 A2 2 0 0 1 38 39 H10 A2 2 0 0 1 8 37 V34 A2 2 0 0 1 10 32 Z"/>
    </g>`,
  pen: { 0: [35, 7.4], 3: "M9.3 12.5 L38.7 12.5", 4: "M9.3 35.5 L38.7 35.5" },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [2.4, 0], hold: 50, sfx: "fall" },
  ],
};
