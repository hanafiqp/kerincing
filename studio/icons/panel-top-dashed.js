// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "panel-top-dashed", label: "Panel top dashed", group: "Page layouts", story: "The panel may go here", color: "#16B8C4", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#16B8C4"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M10.4 17 H14.8 A2 2 0 0 1 16.8 19 V19.4 A2 2 0 0 1 14.8 21.4 H10.4 A2 2 0 0 1 8.4 19.4 V19 A2 2 0 0 1 10.4 17 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M10.4 17 H14.8 A2 2 0 0 1 16.8 19 V19.4 A2 2 0 0 1 14.8 21.4 H10.4 A2 2 0 0 1 8.4 19.4 V19 A2 2 0 0 1 10.4 17 Z" fill="#FFB52E"/>
    <path class="sh" d="M21.8 17 H26.2 A2 2 0 0 1 28.2 19 V19.4 A2 2 0 0 1 26.2 21.4 H21.8 A2 2 0 0 1 19.8 19.4 V19 A2 2 0 0 1 21.8 17 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M21.8 17 H26.2 A2 2 0 0 1 28.2 19 V19.4 A2 2 0 0 1 26.2 21.4 H21.8 A2 2 0 0 1 19.8 19.4 V19 A2 2 0 0 1 21.8 17 Z" fill="#FFB52E"/>
    <path class="sh" d="M33.2 17 H37.6 A2 2 0 0 1 39.6 19 V19.4 A2 2 0 0 1 37.6 21.4 H33.2 A2 2 0 0 1 31.2 19.4 V19 A2 2 0 0 1 33.2 17 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M33.2 17 H37.6 A2 2 0 0 1 39.6 19 V19.4 A2 2 0 0 1 37.6 21.4 H33.2 A2 2 0 0 1 31.2 19.4 V19 A2 2 0 0 1 33.2 17 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M10.4 17 H14.8 A2 2 0 0 1 16.8 19 V19.4 A2 2 0 0 1 14.8 21.4 H10.4 A2 2 0 0 1 8.4 19.4 V19 A2 2 0 0 1 10.4 17 Z"/>
    <path d="M10.4 17 H14.8 A2 2 0 0 1 16.8 19 V19.4 A2 2 0 0 1 14.8 21.4 H10.4 A2 2 0 0 1 8.4 19.4 V19 A2 2 0 0 1 10.4 17 Z"/>
    <path class="gap" d="M21.8 17 H26.2 A2 2 0 0 1 28.2 19 V19.4 A2 2 0 0 1 26.2 21.4 H21.8 A2 2 0 0 1 19.8 19.4 V19 A2 2 0 0 1 21.8 17 Z"/>
    <path d="M21.8 17 H26.2 A2 2 0 0 1 28.2 19 V19.4 A2 2 0 0 1 26.2 21.4 H21.8 A2 2 0 0 1 19.8 19.4 V19 A2 2 0 0 1 21.8 17 Z"/>
    <path class="gap" d="M33.2 17 H37.6 A2 2 0 0 1 39.6 19 V19.4 A2 2 0 0 1 37.6 21.4 H33.2 A2 2 0 0 1 31.2 19.4 V19 A2 2 0 0 1 33.2 17 Z"/>
    <path d="M33.2 17 H37.6 A2 2 0 0 1 39.6 19 V19.4 A2 2 0 0 1 37.6 21.4 H33.2 A2 2 0 0 1 31.2 19.4 V19 A2 2 0 0 1 33.2 17 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M10.4 17 H14.8 A2 2 0 0 1 16.8 19 V19.4 A2 2 0 0 1 14.8 21.4 H10.4 A2 2 0 0 1 8.4 19.4 V19 A2 2 0 0 1 10.4 17 Z"/>
    <path class="s ac" d="M21.8 17 H26.2 A2 2 0 0 1 28.2 19 V19.4 A2 2 0 0 1 26.2 21.4 H21.8 A2 2 0 0 1 19.8 19.4 V19 A2 2 0 0 1 21.8 17 Z"/>
    <path class="s ac" d="M33.2 17 H37.6 A2 2 0 0 1 39.6 19 V19.4 A2 2 0 0 1 37.6 21.4 H33.2 A2 2 0 0 1 31.2 19.4 V19 A2 2 0 0 1 33.2 17 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "press", part: "main", depth: 1.4, sfx: "dashes" },
  ],
};
