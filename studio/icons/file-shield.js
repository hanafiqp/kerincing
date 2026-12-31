// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-shield", label: "File shield", group: "File types & states", story: "Page lifts, shield holds", color: "#4D8BF5", accent: "#FFC83D",
  body: "paper", size: 0.9,
  glass: { front: ["mark"], back: ["page"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#3d6cc2" transform="translate(0 1.6)"/>
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#4D8BF5"/>
    <path d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z" fill="#d8e5fd"/>
    <g data-part="mark">
    <path class="sh" d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z" fill="#FFC83D"/>
    <path d="M34.8 30 C36 30.51 37.1 30.83 38.07 30.94 A.62 .62 0 0 1 38.62 31.56 V34.14 C38.62 36.49 37.05 38.23 34.8 39.29 C32.55 38.23 30.98 36.49 30.98 34.14 V31.56 A.62 .62 0 0 1 31.53 30.94 C32.5 30.83 33.6 30.51 34.8 30 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="ko" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <path class="gap" d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z"/>
    <path d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z"/>
    <path class="ko" d="M34.8 30 C36 30.51 37.1 30.83 38.07 30.94 A.62 .62 0 0 1 38.62 31.56 V34.14 C38.62 36.49 37.05 38.23 34.8 39.29 C32.55 38.23 30.98 36.49 30.98 34.14 V31.56 A.62 .62 0 0 1 31.53 30.94 C32.5 30.83 33.6 30.51 34.8 30 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="s lt" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <circle class="s ac" cx="34.8" cy="34.6" r="8.7"/>
    <path class="s lt" d="M34.8 30 C36 30.51 37.1 30.83 38.07 30.94 A.62 .62 0 0 1 38.62 31.56 V34.14 C38.62 36.49 37.05 38.23 34.8 39.29 C32.55 38.23 30.98 36.49 30.98 34.14 V31.56 A.62 .62 0 0 1 31.53 30.94 C32.5 30.83 33.6 30.51 34.8 30 Z"/>
    </g>
    </g>`,
  pen: { 0: [0.8, 7.4] },
  parts: { page: null, mark: "page" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { part: "mark", verb: "press", depth: 1.8, sfx: "clink", delay: 150 },
  ],
};
