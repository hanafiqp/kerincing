// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layout-profile", label: "Layout profile", group: "Page layouts", story: "A face and a few lines", color: "#16B8C4", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#16B8C4"/>
    <path d="M15.4 27 H32.6 A2 2 0 0 1 34.6 29 V29.4 A2 2 0 0 1 32.6 31.4 H15.4 A2 2 0 0 1 13.4 29.4 V29 A2 2 0 0 1 15.4 27 Z" fill="#cceff2"/>
    <path d="M19.4 34.2 H28.6 A2 2 0 0 1 30.6 36.2 V36.6 A2 2 0 0 1 28.6 38.6 H19.4 A2 2 0 0 1 17.4 36.6 V36.2 A2 2 0 0 1 19.4 34.2 Z" fill="#cceff2"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M17.6 17 A6.4 6.4 0 1 0 30.4 17 A6.4 6.4 0 1 0 17.6 17 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M17.6 17 A6.4 6.4 0 1 0 30.4 17 A6.4 6.4 0 1 0 17.6 17 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M15.4 27 H32.6 A2 2 0 0 1 34.6 29 V29.4 A2 2 0 0 1 32.6 31.4 H15.4 A2 2 0 0 1 13.4 29.4 V29 A2 2 0 0 1 15.4 27 Z"/>
    <path class="ko" d="M19.4 34.2 H28.6 A2 2 0 0 1 30.6 36.2 V36.6 A2 2 0 0 1 28.6 38.6 H19.4 A2 2 0 0 1 17.4 36.6 V36.2 A2 2 0 0 1 19.4 34.2 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M17.6 17 A6.4 6.4 0 1 0 30.4 17 A6.4 6.4 0 1 0 17.6 17 Z"/>
    <path d="M17.6 17 A6.4 6.4 0 1 0 30.4 17 A6.4 6.4 0 1 0 17.6 17 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M15.4 27 H32.6 A2 2 0 0 1 34.6 29 V29.4 A2 2 0 0 1 32.6 31.4 H15.4 A2 2 0 0 1 13.4 29.4 V29 A2 2 0 0 1 15.4 27 Z"/>
    <path class="s lt" d="M19.4 34.2 H28.6 A2 2 0 0 1 30.6 36.2 V36.6 A2 2 0 0 1 28.6 38.6 H19.4 A2 2 0 0 1 17.4 36.6 V36.2 A2 2 0 0 1 19.4 34.2 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M17.6 17 A6.4 6.4 0 1 0 30.4 17 A6.4 6.4 0 1 0 17.6 17 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4], 1: "M33.3 29.2 L14.7 29.2", 2: "M29.3 36.4 L18.7 36.4" },
  parts: { frame: null, main: null },
  motion: [
    { verb: "pop", part: "main", scale: 1.14, sfx: "greet" },
  ],
};
