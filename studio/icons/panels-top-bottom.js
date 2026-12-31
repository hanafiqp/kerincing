// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "panels-top-bottom", label: "Panels top bottom", group: "Page layouts", story: "Top and bottom close in", color: "#2FC274", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#2FC274"/>
    <path d="M10.4 19.4 H37.6 A2 2 0 0 1 39.6 21.4 V26.6 A2 2 0 0 1 37.6 28.6 H10.4 A2 2 0 0 1 8.4 26.6 V21.4 A2 2 0 0 1 10.4 19.4 Z" fill="#d1f2e0"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V14.4 A2 2 0 0 1 37.6 16.4 H10.4 A2 2 0 0 1 8.4 14.4 V11.4 A2 2 0 0 1 10.4 9.4 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V14.4 A2 2 0 0 1 37.6 16.4 H10.4 A2 2 0 0 1 8.4 14.4 V11.4 A2 2 0 0 1 10.4 9.4 Z" fill="#FFB52E"/>
    <path class="sh" d="M10.4 31.6 H37.6 A2 2 0 0 1 39.6 33.6 V36.6 A2 2 0 0 1 37.6 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V33.6 A2 2 0 0 1 10.4 31.6 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M10.4 31.6 H37.6 A2 2 0 0 1 39.6 33.6 V36.6 A2 2 0 0 1 37.6 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V33.6 A2 2 0 0 1 10.4 31.6 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M10.4 19.4 H37.6 A2 2 0 0 1 39.6 21.4 V26.6 A2 2 0 0 1 37.6 28.6 H10.4 A2 2 0 0 1 8.4 26.6 V21.4 A2 2 0 0 1 10.4 19.4 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V14.4 A2 2 0 0 1 37.6 16.4 H10.4 A2 2 0 0 1 8.4 14.4 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    <path d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V14.4 A2 2 0 0 1 37.6 16.4 H10.4 A2 2 0 0 1 8.4 14.4 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    <path class="gap" d="M10.4 31.6 H37.6 A2 2 0 0 1 39.6 33.6 V36.6 A2 2 0 0 1 37.6 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V33.6 A2 2 0 0 1 10.4 31.6 Z"/>
    <path d="M10.4 31.6 H37.6 A2 2 0 0 1 39.6 33.6 V36.6 A2 2 0 0 1 37.6 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V33.6 A2 2 0 0 1 10.4 31.6 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M10.4 19.4 H37.6 A2 2 0 0 1 39.6 21.4 V26.6 A2 2 0 0 1 37.6 28.6 H10.4 A2 2 0 0 1 8.4 26.6 V21.4 A2 2 0 0 1 10.4 19.4 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M10.4 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V14.4 A2 2 0 0 1 37.6 16.4 H10.4 A2 2 0 0 1 8.4 14.4 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    <path class="s ac" d="M10.4 31.6 H37.6 A2 2 0 0 1 39.6 33.6 V36.6 A2 2 0 0 1 37.6 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V33.6 A2 2 0 0 1 10.4 31.6 Z"/>
    </g>`,
  pen: { 0: [35, 7.4], 2: "M9.7 12.9 L38.3 12.9", 3: "M9.7 35.1 L38.3 35.1" },
  parts: { frame: null, main: null },
  motion: [
    { verb: "pop", part: "main", scale: 1.05, sfx: "latch" },
  ],
};
