// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layout-shop", label: "Layout shop", group: "Page layouts", story: "The basket slides in", color: "#FF6FA5", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#FF6FA5"/>
    <path d="M10.4 9.4 H14.8 A2 2 0 0 1 16.8 11.4 V20.2 A2 2 0 0 1 14.8 22.2 H10.4 A2 2 0 0 1 8.4 20.2 V11.4 A2 2 0 0 1 10.4 9.4 Z" fill="#ffdfeb"/>
    <path d="M21.4 9.4 H25.4 A2 2 0 0 1 27.4 11.4 V20.2 A2 2 0 0 1 25.4 22.2 H21.4 A2 2 0 0 1 19.4 20.2 V11.4 A2 2 0 0 1 21.4 9.4 Z" fill="#ffdfeb"/>
    <path d="M10.4 25.4 H14.8 A2 2 0 0 1 16.8 27.4 V36.6 A2 2 0 0 1 14.8 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V27.4 A2 2 0 0 1 10.4 25.4 Z" fill="#ffdfeb"/>
    <path d="M21.4 25.4 H25.4 A2 2 0 0 1 27.4 27.4 V36.6 A2 2 0 0 1 25.4 38.6 H21.4 A2 2 0 0 1 19.4 36.6 V27.4 A2 2 0 0 1 21.4 25.4 Z" fill="#ffdfeb"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M32 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V36.6 A2 2 0 0 1 37.6 38.6 H32 A2 2 0 0 1 30 36.6 V11.4 A2 2 0 0 1 32 9.4 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M32 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V36.6 A2 2 0 0 1 37.6 38.6 H32 A2 2 0 0 1 30 36.6 V11.4 A2 2 0 0 1 32 9.4 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M10.4 9.4 H14.8 A2 2 0 0 1 16.8 11.4 V20.2 A2 2 0 0 1 14.8 22.2 H10.4 A2 2 0 0 1 8.4 20.2 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    <path class="ko" d="M21.4 9.4 H25.4 A2 2 0 0 1 27.4 11.4 V20.2 A2 2 0 0 1 25.4 22.2 H21.4 A2 2 0 0 1 19.4 20.2 V11.4 A2 2 0 0 1 21.4 9.4 Z"/>
    <path class="ko" d="M10.4 25.4 H14.8 A2 2 0 0 1 16.8 27.4 V36.6 A2 2 0 0 1 14.8 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V27.4 A2 2 0 0 1 10.4 25.4 Z"/>
    <path class="ko" d="M21.4 25.4 H25.4 A2 2 0 0 1 27.4 27.4 V36.6 A2 2 0 0 1 25.4 38.6 H21.4 A2 2 0 0 1 19.4 36.6 V27.4 A2 2 0 0 1 21.4 25.4 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M32 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V36.6 A2 2 0 0 1 37.6 38.6 H32 A2 2 0 0 1 30 36.6 V11.4 A2 2 0 0 1 32 9.4 Z"/>
    <path d="M32 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V36.6 A2 2 0 0 1 37.6 38.6 H32 A2 2 0 0 1 30 36.6 V11.4 A2 2 0 0 1 32 9.4 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M10.4 9.4 H14.8 A2 2 0 0 1 16.8 11.4 V20.2 A2 2 0 0 1 14.8 22.2 H10.4 A2 2 0 0 1 8.4 20.2 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    <path class="s lt" d="M21.4 9.4 H25.4 A2 2 0 0 1 27.4 11.4 V20.2 A2 2 0 0 1 25.4 22.2 H21.4 A2 2 0 0 1 19.4 20.2 V11.4 A2 2 0 0 1 21.4 9.4 Z"/>
    <path class="s lt" d="M10.4 25.4 H14.8 A2 2 0 0 1 16.8 27.4 V36.6 A2 2 0 0 1 14.8 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V27.4 A2 2 0 0 1 10.4 25.4 Z"/>
    <path class="s lt" d="M21.4 25.4 H25.4 A2 2 0 0 1 27.4 27.4 V36.6 A2 2 0 0 1 25.4 38.6 H21.4 A2 2 0 0 1 19.4 36.6 V27.4 A2 2 0 0 1 21.4 25.4 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M32 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V36.6 A2 2 0 0 1 37.6 38.6 H32 A2 2 0 0 1 30 36.6 V11.4 A2 2 0 0 1 32 9.4 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [-2, 0], hold: 50, sfx: "arrive" },
  ],
};
