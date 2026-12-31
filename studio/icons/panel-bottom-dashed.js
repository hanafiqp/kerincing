// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "panel-bottom-dashed", label: "Panel bottom dashed", group: "Page layouts", story: "The panel may go here", color: "#FF8F4A", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#FF8F4A"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M10.4 27.8 H14.8 A2 2 0 0 1 16.8 29.8 V30.2 A2 2 0 0 1 14.8 32.2 H10.4 A2 2 0 0 1 8.4 30.2 V29.8 A2 2 0 0 1 10.4 27.8 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M10.4 27.8 H14.8 A2 2 0 0 1 16.8 29.8 V30.2 A2 2 0 0 1 14.8 32.2 H10.4 A2 2 0 0 1 8.4 30.2 V29.8 A2 2 0 0 1 10.4 27.8 Z" fill="#FFB52E"/>
    <path class="sh" d="M21.8 27.8 H26.2 A2 2 0 0 1 28.2 29.8 V30.2 A2 2 0 0 1 26.2 32.2 H21.8 A2 2 0 0 1 19.8 30.2 V29.8 A2 2 0 0 1 21.8 27.8 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M21.8 27.8 H26.2 A2 2 0 0 1 28.2 29.8 V30.2 A2 2 0 0 1 26.2 32.2 H21.8 A2 2 0 0 1 19.8 30.2 V29.8 A2 2 0 0 1 21.8 27.8 Z" fill="#FFB52E"/>
    <path class="sh" d="M33.2 27.8 H37.6 A2 2 0 0 1 39.6 29.8 V30.2 A2 2 0 0 1 37.6 32.2 H33.2 A2 2 0 0 1 31.2 30.2 V29.8 A2 2 0 0 1 33.2 27.8 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M33.2 27.8 H37.6 A2 2 0 0 1 39.6 29.8 V30.2 A2 2 0 0 1 37.6 32.2 H33.2 A2 2 0 0 1 31.2 30.2 V29.8 A2 2 0 0 1 33.2 27.8 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M10.4 27.8 H14.8 A2 2 0 0 1 16.8 29.8 V30.2 A2 2 0 0 1 14.8 32.2 H10.4 A2 2 0 0 1 8.4 30.2 V29.8 A2 2 0 0 1 10.4 27.8 Z"/>
    <path d="M10.4 27.8 H14.8 A2 2 0 0 1 16.8 29.8 V30.2 A2 2 0 0 1 14.8 32.2 H10.4 A2 2 0 0 1 8.4 30.2 V29.8 A2 2 0 0 1 10.4 27.8 Z"/>
    <path class="gap" d="M21.8 27.8 H26.2 A2 2 0 0 1 28.2 29.8 V30.2 A2 2 0 0 1 26.2 32.2 H21.8 A2 2 0 0 1 19.8 30.2 V29.8 A2 2 0 0 1 21.8 27.8 Z"/>
    <path d="M21.8 27.8 H26.2 A2 2 0 0 1 28.2 29.8 V30.2 A2 2 0 0 1 26.2 32.2 H21.8 A2 2 0 0 1 19.8 30.2 V29.8 A2 2 0 0 1 21.8 27.8 Z"/>
    <path class="gap" d="M33.2 27.8 H37.6 A2 2 0 0 1 39.6 29.8 V30.2 A2 2 0 0 1 37.6 32.2 H33.2 A2 2 0 0 1 31.2 30.2 V29.8 A2 2 0 0 1 33.2 27.8 Z"/>
    <path d="M33.2 27.8 H37.6 A2 2 0 0 1 39.6 29.8 V30.2 A2 2 0 0 1 37.6 32.2 H33.2 A2 2 0 0 1 31.2 30.2 V29.8 A2 2 0 0 1 33.2 27.8 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M10.4 27.8 H14.8 A2 2 0 0 1 16.8 29.8 V30.2 A2 2 0 0 1 14.8 32.2 H10.4 A2 2 0 0 1 8.4 30.2 V29.8 A2 2 0 0 1 10.4 27.8 Z"/>
    <path class="s ac" d="M21.8 27.8 H26.2 A2 2 0 0 1 28.2 29.8 V30.2 A2 2 0 0 1 26.2 32.2 H21.8 A2 2 0 0 1 19.8 30.2 V29.8 A2 2 0 0 1 21.8 27.8 Z"/>
    <path class="s ac" d="M33.2 27.8 H37.6 A2 2 0 0 1 39.6 29.8 V30.2 A2 2 0 0 1 37.6 32.2 H33.2 A2 2 0 0 1 31.2 30.2 V29.8 A2 2 0 0 1 33.2 27.8 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "press", part: "main", depth: 1.4, sfx: "dashes" },
  ],
};
