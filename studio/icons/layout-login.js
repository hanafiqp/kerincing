// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layout-login", label: "Layout login", group: "Page layouts", story: "Two fields and a key", color: "#8B6CFF", accent: "#FFB52E",
  body: "ui", size: 1,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z" fill="#8B6CFF"/>
    <path d="M16 11 H32 A2 2 0 0 1 34 13 V15.4 A2 2 0 0 1 32 17.4 H16 A2 2 0 0 1 14 15.4 V13 A2 2 0 0 1 16 11 Z" fill="#e5dfff"/>
    <path d="M16 20.4 H32 A2 2 0 0 1 34 22.4 V24.8 A2 2 0 0 1 32 26.8 H16 A2 2 0 0 1 14 24.8 V22.4 A2 2 0 0 1 16 20.4 Z" fill="#e5dfff"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M16.6 30 H31.4 A2.6 2.6 0 0 1 34 32.6 V34.4 A2.6 2.6 0 0 1 31.4 37 H16.6 A2.6 2.6 0 0 1 14 34.4 V32.6 A2.6 2.6 0 0 1 16.6 30 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M16.6 30 H31.4 A2.6 2.6 0 0 1 34 32.6 V34.4 A2.6 2.6 0 0 1 31.4 37 H16.6 A2.6 2.6 0 0 1 14 34.4 V32.6 A2.6 2.6 0 0 1 16.6 30 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="ko" d="M16 11 H32 A2 2 0 0 1 34 13 V15.4 A2 2 0 0 1 32 17.4 H16 A2 2 0 0 1 14 15.4 V13 A2 2 0 0 1 16 11 Z"/>
    <path class="ko" d="M16 20.4 H32 A2 2 0 0 1 34 22.4 V24.8 A2 2 0 0 1 32 26.8 H16 A2 2 0 0 1 14 24.8 V22.4 A2 2 0 0 1 16 20.4 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M16.6 30 H31.4 A2.6 2.6 0 0 1 34 32.6 V34.4 A2.6 2.6 0 0 1 31.4 37 H16.6 A2.6 2.6 0 0 1 14 34.4 V32.6 A2.6 2.6 0 0 1 16.6 30 Z"/>
    <path d="M16.6 30 H31.4 A2.6 2.6 0 0 1 34 32.6 V34.4 A2.6 2.6 0 0 1 31.4 37 H16.6 A2.6 2.6 0 0 1 14 34.4 V32.6 A2.6 2.6 0 0 1 16.6 30 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M10 5 H38 A6 6 0 0 1 44 11 V37 A6 6 0 0 1 38 43 H10 A6 6 0 0 1 4 37 V11 A6 6 0 0 1 10 5 Z"/>
    <path class="s lt" d="M16 11 H32 A2 2 0 0 1 34 13 V15.4 A2 2 0 0 1 32 17.4 H16 A2 2 0 0 1 14 15.4 V13 A2 2 0 0 1 16 11 Z"/>
    <path class="s lt" d="M16 20.4 H32 A2 2 0 0 1 34 22.4 V24.8 A2 2 0 0 1 32 26.8 H16 A2 2 0 0 1 14 24.8 V22.4 A2 2 0 0 1 16 20.4 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M16.6 30 H31.4 A2.6 2.6 0 0 1 34 32.6 V34.4 A2.6 2.6 0 0 1 31.4 37 H16.6 A2.6 2.6 0 0 1 14 34.4 V32.6 A2.6 2.6 0 0 1 16.6 30 Z"/>
    </g>`,
  pen: { 0: [39.2, 7.4], 1: "M15.3 14.2 L32.7 14.2", 2: "M15.3 23.6 L32.7 23.6" },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [0, 1.8], hold: 50, sfx: "latch" },
  ],
};
