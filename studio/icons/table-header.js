// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "table-header", label: "Table header", group: "Tables", story: "Header row lights up", color: "#5B7CFF", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#5B7CFF"/>
    <path d="M9.4 19.4 H21.1 A1.4 1.4 0 0 1 22.5 20.8 V26.3 A1.4 1.4 0 0 1 21.1 27.7 H9.4 A1.4 1.4 0 0 1 8 26.3 V20.8 A1.4 1.4 0 0 1 9.4 19.4 Z" fill="#dbe2ff"/>
    <path d="M26.9 19.4 H38.6 A1.4 1.4 0 0 1 40 20.8 V26.3 A1.4 1.4 0 0 1 38.6 27.7 H26.9 A1.4 1.4 0 0 1 25.5 26.3 V20.8 A1.4 1.4 0 0 1 26.9 19.4 Z" fill="#dbe2ff"/>
    <path d="M9.4 30.7 H21.1 A1.4 1.4 0 0 1 22.5 32.1 V37.6 A1.4 1.4 0 0 1 21.1 39 H9.4 A1.4 1.4 0 0 1 8 37.6 V32.1 A1.4 1.4 0 0 1 9.4 30.7 Z" fill="#dbe2ff"/>
    <path d="M26.9 30.7 H38.6 A1.4 1.4 0 0 1 40 32.1 V37.6 A1.4 1.4 0 0 1 38.6 39 H26.9 A1.4 1.4 0 0 1 25.5 37.6 V32.1 A1.4 1.4 0 0 1 26.9 30.7 Z" fill="#dbe2ff"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M10 9 H38 A2 2 0 0 1 40 11 V14.4 A2 2 0 0 1 38 16.4 H10 A2 2 0 0 1 8 14.4 V11 A2 2 0 0 1 10 9 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M10 9 H38 A2 2 0 0 1 40 11 V14.4 A2 2 0 0 1 38 16.4 H10 A2 2 0 0 1 8 14.4 V11 A2 2 0 0 1 10 9 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M9.4 19.4 H21.1 A1.4 1.4 0 0 1 22.5 20.8 V26.3 A1.4 1.4 0 0 1 21.1 27.7 H9.4 A1.4 1.4 0 0 1 8 26.3 V20.8 A1.4 1.4 0 0 1 9.4 19.4 Z"/>
    <path class="ko" d="M26.9 19.4 H38.6 A1.4 1.4 0 0 1 40 20.8 V26.3 A1.4 1.4 0 0 1 38.6 27.7 H26.9 A1.4 1.4 0 0 1 25.5 26.3 V20.8 A1.4 1.4 0 0 1 26.9 19.4 Z"/>
    <path class="ko" d="M9.4 30.7 H21.1 A1.4 1.4 0 0 1 22.5 32.1 V37.6 A1.4 1.4 0 0 1 21.1 39 H9.4 A1.4 1.4 0 0 1 8 37.6 V32.1 A1.4 1.4 0 0 1 9.4 30.7 Z"/>
    <path class="ko" d="M26.9 30.7 H38.6 A1.4 1.4 0 0 1 40 32.1 V37.6 A1.4 1.4 0 0 1 38.6 39 H26.9 A1.4 1.4 0 0 1 25.5 37.6 V32.1 A1.4 1.4 0 0 1 26.9 30.7 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M10 9 H38 A2 2 0 0 1 40 11 V14.4 A2 2 0 0 1 38 16.4 H10 A2 2 0 0 1 8 14.4 V11 A2 2 0 0 1 10 9 Z"/>
    <path d="M10 9 H38 A2 2 0 0 1 40 11 V14.4 A2 2 0 0 1 38 16.4 H10 A2 2 0 0 1 8 14.4 V11 A2 2 0 0 1 10 9 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M9.4 19.4 H21.1 A1.4 1.4 0 0 1 22.5 20.8 V26.3 A1.4 1.4 0 0 1 21.1 27.7 H9.4 A1.4 1.4 0 0 1 8 26.3 V20.8 A1.4 1.4 0 0 1 9.4 19.4 Z"/>
    <path class="s lt" d="M26.9 19.4 H38.6 A1.4 1.4 0 0 1 40 20.8 V26.3 A1.4 1.4 0 0 1 38.6 27.7 H26.9 A1.4 1.4 0 0 1 25.5 26.3 V20.8 A1.4 1.4 0 0 1 26.9 19.4 Z"/>
    <path class="s lt" d="M9.4 30.7 H21.1 A1.4 1.4 0 0 1 22.5 32.1 V37.6 A1.4 1.4 0 0 1 21.1 39 H9.4 A1.4 1.4 0 0 1 8 37.6 V32.1 A1.4 1.4 0 0 1 9.4 30.7 Z"/>
    <path class="s lt" d="M26.9 30.7 H38.6 A1.4 1.4 0 0 1 40 32.1 V37.6 A1.4 1.4 0 0 1 38.6 39 H26.9 A1.4 1.4 0 0 1 25.5 37.6 V32.1 A1.4 1.4 0 0 1 26.9 30.7 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M10 9 H38 A2 2 0 0 1 40 11 V14.4 A2 2 0 0 1 38 16.4 H10 A2 2 0 0 1 8 14.4 V11 A2 2 0 0 1 10 9 Z"/>
    </g>`,
  pen: { 0: [34.4, 7.4], 5: "M9.3 12.7 L38.7 12.7" },
  parts: { frame: null, main: null },
  motion: [
    { verb: "pop", part: "main", scale: 1.08, sfx: "latch" },
  ],
};
