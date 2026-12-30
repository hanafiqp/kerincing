// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "table-pivot", label: "Table pivot", group: "Tables", story: "Rows turn into columns", color: "#FF6B5E", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#c15452" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#FF6B5E"/>
    <path d="M20.8 19.6 H26.8 A1.4 1.4 0 0 1 28.2 21 V26.4 A1.4 1.4 0 0 1 26.8 27.8 H20.8 A1.4 1.4 0 0 1 19.4 26.4 V21 A1.4 1.4 0 0 1 20.8 19.6 Z" fill="#ffdedc"/>
    <path d="M32.6 19.6 H38.6 A1.4 1.4 0 0 1 40 21 V26.4 A1.4 1.4 0 0 1 38.6 27.8 H32.6 A1.4 1.4 0 0 1 31.2 26.4 V21 A1.4 1.4 0 0 1 32.6 19.6 Z" fill="#ffdedc"/>
    <path d="M20.8 30.8 H26.8 A1.4 1.4 0 0 1 28.2 32.2 V37.6 A1.4 1.4 0 0 1 26.8 39 H20.8 A1.4 1.4 0 0 1 19.4 37.6 V32.2 A1.4 1.4 0 0 1 20.8 30.8 Z" fill="#ffdedc"/>
    <path d="M32.6 30.8 H38.6 A1.4 1.4 0 0 1 40 32.2 V37.6 A1.4 1.4 0 0 1 38.6 39 H32.6 A1.4 1.4 0 0 1 31.2 37.6 V32.2 A1.4 1.4 0 0 1 32.6 30.8 Z" fill="#ffdedc"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M10 9 H38 A2 2 0 0 1 40 11 V14.4 A2 2 0 0 1 38 16.4 H15.6 V37 A2 2 0 0 1 13.6 39 H10 A2 2 0 0 1 8 37 V11 A2 2 0 0 1 10 9 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M10 9 H38 A2 2 0 0 1 40 11 V14.4 A2 2 0 0 1 38 16.4 H15.6 V37 A2 2 0 0 1 13.6 39 H10 A2 2 0 0 1 8 37 V11 A2 2 0 0 1 10 9 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M20.8 19.6 H26.8 A1.4 1.4 0 0 1 28.2 21 V26.4 A1.4 1.4 0 0 1 26.8 27.8 H20.8 A1.4 1.4 0 0 1 19.4 26.4 V21 A1.4 1.4 0 0 1 20.8 19.6 Z"/>
    <path class="ko" d="M32.6 19.6 H38.6 A1.4 1.4 0 0 1 40 21 V26.4 A1.4 1.4 0 0 1 38.6 27.8 H32.6 A1.4 1.4 0 0 1 31.2 26.4 V21 A1.4 1.4 0 0 1 32.6 19.6 Z"/>
    <path class="ko" d="M20.8 30.8 H26.8 A1.4 1.4 0 0 1 28.2 32.2 V37.6 A1.4 1.4 0 0 1 26.8 39 H20.8 A1.4 1.4 0 0 1 19.4 37.6 V32.2 A1.4 1.4 0 0 1 20.8 30.8 Z"/>
    <path class="ko" d="M32.6 30.8 H38.6 A1.4 1.4 0 0 1 40 32.2 V37.6 A1.4 1.4 0 0 1 38.6 39 H32.6 A1.4 1.4 0 0 1 31.2 37.6 V32.2 A1.4 1.4 0 0 1 32.6 30.8 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M10 9 H38 A2 2 0 0 1 40 11 V14.4 A2 2 0 0 1 38 16.4 H15.6 V37 A2 2 0 0 1 13.6 39 H10 A2 2 0 0 1 8 37 V11 A2 2 0 0 1 10 9 Z"/>
    <path d="M10 9 H38 A2 2 0 0 1 40 11 V14.4 A2 2 0 0 1 38 16.4 H15.6 V37 A2 2 0 0 1 13.6 39 H10 A2 2 0 0 1 8 37 V11 A2 2 0 0 1 10 9 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M20.8 19.6 H26.8 A1.4 1.4 0 0 1 28.2 21 V26.4 A1.4 1.4 0 0 1 26.8 27.8 H20.8 A1.4 1.4 0 0 1 19.4 26.4 V21 A1.4 1.4 0 0 1 20.8 19.6 Z"/>
    <path class="s lt" d="M32.6 19.6 H38.6 A1.4 1.4 0 0 1 40 21 V26.4 A1.4 1.4 0 0 1 38.6 27.8 H32.6 A1.4 1.4 0 0 1 31.2 26.4 V21 A1.4 1.4 0 0 1 32.6 19.6 Z"/>
    <path class="s lt" d="M20.8 30.8 H26.8 A1.4 1.4 0 0 1 28.2 32.2 V37.6 A1.4 1.4 0 0 1 26.8 39 H20.8 A1.4 1.4 0 0 1 19.4 37.6 V32.2 A1.4 1.4 0 0 1 20.8 30.8 Z"/>
    <path class="s lt" d="M32.6 30.8 H38.6 A1.4 1.4 0 0 1 40 32.2 V37.6 A1.4 1.4 0 0 1 38.6 39 H32.6 A1.4 1.4 0 0 1 31.2 37.6 V32.2 A1.4 1.4 0 0 1 32.6 30.8 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M10 9 H38 A2 2 0 0 1 40 11 V14.4 A2 2 0 0 1 38 16.4 H15.6 V37 A2 2 0 0 1 13.6 39 H10 A2 2 0 0 1 8 37 V11 A2 2 0 0 1 10 9 Z"/>
    </g>`,
  pen: { 0: [35, 7.4], 5: "M11.8 37.7 L11.8 12.7 L38.7 12.7" },
  parts: { frame: null, main: null },
  motion: [
    { verb: "pop", part: "main", scale: 1.05, sfx: "loop" },
  ],
};
