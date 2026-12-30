// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-lock", label: "File lock", group: "File actions", story: "Page lifts, lock snaps", color: "#4D8BF5", accent: "#FFC83D",
  body: "paper", size: 0.9,
  glass: { front: ["mark"], back: ["page"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#3d6cc2" transform="translate(0 1.6)"/>
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#4D8BF5"/>
    <path d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z" fill="#d8e5fd"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="sh" d="M29.5 37.6 V31.2 A5.3 5.3 0 0 1 40.1 31.2 V37.6 H37.3 V31.2 A2.5 2.5 0 0 0 32.3 31.2 V37.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M29.5 37.6 V31.2 A5.3 5.3 0 0 1 40.1 31.2 V37.6 H37.3 V31.2 A2.5 2.5 0 0 0 32.3 31.2 V37.6 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M30.4 33 H39.2 A2.6 2.6 0 0 1 41.8 35.6 V40.8 A2.6 2.6 0 0 1 39.2 43.4 H30.4 A2.6 2.6 0 0 1 27.8 40.8 V35.6 A2.6 2.6 0 0 1 30.4 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.4 33 H39.2 A2.6 2.6 0 0 1 41.8 35.6 V40.8 A2.6 2.6 0 0 1 39.2 43.4 H30.4 A2.6 2.6 0 0 1 27.8 40.8 V35.6 A2.6 2.6 0 0 1 30.4 33 Z" fill="#FFC83D"/>
    <path d="M33.2 38.1 A1.6 1.6 0 1 0 36.4 38.1 A1.6 1.6 0 1 0 33.2 38.1 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="ko" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="gap" d="M29.5 37.6 V31.2 A5.3 5.3 0 0 1 40.1 31.2 V37.6 H37.3 V31.2 A2.5 2.5 0 0 0 32.3 31.2 V37.6 Z"/>
    <path d="M29.5 37.6 V31.2 A5.3 5.3 0 0 1 40.1 31.2 V37.6 H37.3 V31.2 A2.5 2.5 0 0 0 32.3 31.2 V37.6 Z"/>
    </g>
    <path class="gap" d="M30.4 33 H39.2 A2.6 2.6 0 0 1 41.8 35.6 V40.8 A2.6 2.6 0 0 1 39.2 43.4 H30.4 A2.6 2.6 0 0 1 27.8 40.8 V35.6 A2.6 2.6 0 0 1 30.4 33 Z"/>
    <path d="M30.4 33 H39.2 A2.6 2.6 0 0 1 41.8 35.6 V40.8 A2.6 2.6 0 0 1 39.2 43.4 H30.4 A2.6 2.6 0 0 1 27.8 40.8 V35.6 A2.6 2.6 0 0 1 30.4 33 Z"/>
    <path class="ko" d="M33.1 38.1 A1.7 1.7 0 1 0 36.5 38.1 A1.7 1.7 0 1 0 33.1 38.1 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="s lt" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M30.8 34.6 V31.2 A4 4 0 0 1 38.8 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M30.4 33 H39.2 A2.6 2.6 0 0 1 41.8 35.6 V40.8 A2.6 2.6 0 0 1 39.2 43.4 H30.4 A2.6 2.6 0 0 1 27.8 40.8 V35.6 A2.6 2.6 0 0 1 30.4 33 Z"/>
    <circle class="dot" cx="34.8" cy="38.1" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [0.8, 7.4] },
  parts: { page: null, mark: "page", shackle: "mark" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
