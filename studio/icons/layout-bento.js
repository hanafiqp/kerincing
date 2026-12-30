// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layout-bento", label: "Layout bento", group: "Layout", story: "Boxes settle in", color: "#FF8F4A", accent: "#5B7CFF",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#FF8F4A"/>
    <path d="M32 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V15.4 A2 2 0 0 1 37.6 17.4 H32 A2 2 0 0 1 30 15.4 V11.4 A2 2 0 0 1 32 9.4 Z" fill="#ffe6d7"/>
    <path d="M32 20.4 H37.6 A2 2 0 0 1 39.6 22.4 V36.6 A2 2 0 0 1 37.6 38.6 H32 A2 2 0 0 1 30 36.6 V22.4 A2 2 0 0 1 32 20.4 Z" fill="#ffe6d7"/>
    <path d="M10.4 31 H24.8 A2 2 0 0 1 26.8 33 V36.6 A2 2 0 0 1 24.8 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V33 A2 2 0 0 1 10.4 31 Z" fill="#ffe6d7"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M10.4 9.4 H24.8 A2 2 0 0 1 26.8 11.4 V25.8 A2 2 0 0 1 24.8 27.8 H10.4 A2 2 0 0 1 8.4 25.8 V11.4 A2 2 0 0 1 10.4 9.4 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M10.4 9.4 H24.8 A2 2 0 0 1 26.8 11.4 V25.8 A2 2 0 0 1 24.8 27.8 H10.4 A2 2 0 0 1 8.4 25.8 V11.4 A2 2 0 0 1 10.4 9.4 Z" fill="#5B7CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M32 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V15.4 A2 2 0 0 1 37.6 17.4 H32 A2 2 0 0 1 30 15.4 V11.4 A2 2 0 0 1 32 9.4 Z"/>
    <path class="ko" d="M32 20.4 H37.6 A2 2 0 0 1 39.6 22.4 V36.6 A2 2 0 0 1 37.6 38.6 H32 A2 2 0 0 1 30 36.6 V22.4 A2 2 0 0 1 32 20.4 Z"/>
    <path class="ko" d="M10.4 31 H24.8 A2 2 0 0 1 26.8 33 V36.6 A2 2 0 0 1 24.8 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V33 A2 2 0 0 1 10.4 31 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M10.4 9.4 H24.8 A2 2 0 0 1 26.8 11.4 V25.8 A2 2 0 0 1 24.8 27.8 H10.4 A2 2 0 0 1 8.4 25.8 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    <path d="M10.4 9.4 H24.8 A2 2 0 0 1 26.8 11.4 V25.8 A2 2 0 0 1 24.8 27.8 H10.4 A2 2 0 0 1 8.4 25.8 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M32 9.4 H37.6 A2 2 0 0 1 39.6 11.4 V15.4 A2 2 0 0 1 37.6 17.4 H32 A2 2 0 0 1 30 15.4 V11.4 A2 2 0 0 1 32 9.4 Z"/>
    <path class="s lt" d="M32 20.4 H37.6 A2 2 0 0 1 39.6 22.4 V36.6 A2 2 0 0 1 37.6 38.6 H32 A2 2 0 0 1 30 36.6 V22.4 A2 2 0 0 1 32 20.4 Z"/>
    <path class="s lt" d="M10.4 31 H24.8 A2 2 0 0 1 26.8 33 V36.6 A2 2 0 0 1 24.8 38.6 H10.4 A2 2 0 0 1 8.4 36.6 V33 A2 2 0 0 1 10.4 31 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M10.4 9.4 H24.8 A2 2 0 0 1 26.8 11.4 V25.8 A2 2 0 0 1 24.8 27.8 H10.4 A2 2 0 0 1 8.4 25.8 V11.4 A2 2 0 0 1 10.4 9.4 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "pop", part: "main", scale: 1.08, sfx: "dots" },
  ],
};
