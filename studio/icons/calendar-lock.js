// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "calendar-lock", label: "Calendar lock", group: "Time", story: "Page flips, lock snaps", color: "#FF6B5E", accent: "#FFC83D",
  body: "paper", size: 0.8,
  glass: { front: ["mark"], back: ["board", "pins"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="board">
    <path class="sh" d="M9.6 7 H35.6 A5 5 0 0 1 40.6 12 V37 A5 5 0 0 1 35.6 42 H9.6 A5 5 0 0 1 4.6 37 V12 A5 5 0 0 1 9.6 7 Z" fill="#c15452" transform="translate(0 1.6)"/>
    <path d="M9.6 7 H35.6 A5 5 0 0 1 40.6 12 V37 A5 5 0 0 1 35.6 42 H9.6 A5 5 0 0 1 4.6 37 V12 A5 5 0 0 1 9.6 7 Z" fill="#FF6B5E"/>
    </g>
    <g data-part="page">
    <path d="M11.4 18.6 H33.8 A3 3 0 0 1 36.8 21.6 V35.2 A3 3 0 0 1 33.8 38.2 H11.4 A3 3 0 0 1 8.4 35.2 V21.6 A3 3 0 0 1 11.4 18.6 Z" fill="#fff"/>
    <path d="M13.4 26.5 A1.5 1.5 0 0 1 13.4 23.5 L28 23.5 A1.5 1.5 0 0 1 28 26.5 Z" fill="#ffdedc"/>
    </g>
    <g data-part="pins">
    <path class="sh" d="M13.7 3 H13.7 A2.3 2.3 0 0 1 16 5.3 V9.7 A2.3 2.3 0 0 1 13.7 12 H13.7 A2.3 2.3 0 0 1 11.4 9.7 V5.3 A2.3 2.3 0 0 1 13.7 3 Z" fill="#c15452" transform="translate(0 0)"/>
    <path d="M13.7 3 H13.7 A2.3 2.3 0 0 1 16 5.3 V9.7 A2.3 2.3 0 0 1 13.7 12 H13.7 A2.3 2.3 0 0 1 11.4 9.7 V5.3 A2.3 2.3 0 0 1 13.7 3 Z" fill="#c15452"/>
    <path class="sh" d="M31.5 3 H31.5 A2.3 2.3 0 0 1 33.8 5.3 V9.7 A2.3 2.3 0 0 1 31.5 12 H31.5 A2.3 2.3 0 0 1 29.2 9.7 V5.3 A2.3 2.3 0 0 1 31.5 3 Z" fill="#c15452" transform="translate(0 0)"/>
    <path d="M31.5 3 H31.5 A2.3 2.3 0 0 1 33.8 5.3 V9.7 A2.3 2.3 0 0 1 31.5 12 H31.5 A2.3 2.3 0 0 1 29.2 9.7 V5.3 A2.3 2.3 0 0 1 31.5 3 Z" fill="#c15452"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="sh" d="M30.5 37.6 V31.2 A5.3 5.3 0 0 1 41.1 31.2 V37.6 H38.3 V31.2 A2.5 2.5 0 0 0 33.3 31.2 V37.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.5 37.6 V31.2 A5.3 5.3 0 0 1 41.1 31.2 V37.6 H38.3 V31.2 A2.5 2.5 0 0 0 33.3 31.2 V37.6 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M31.4 33 H40.2 A2.6 2.6 0 0 1 42.8 35.6 V40.8 A2.6 2.6 0 0 1 40.2 43.4 H31.4 A2.6 2.6 0 0 1 28.8 40.8 V35.6 A2.6 2.6 0 0 1 31.4 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.4 33 H40.2 A2.6 2.6 0 0 1 42.8 35.6 V40.8 A2.6 2.6 0 0 1 40.2 43.4 H31.4 A2.6 2.6 0 0 1 28.8 40.8 V35.6 A2.6 2.6 0 0 1 31.4 33 Z" fill="#FFC83D"/>
    <path d="M34.2 38.1 A1.6 1.6 0 1 0 37.4 38.1 A1.6 1.6 0 1 0 34.2 38.1 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="board">
    <path class="gap" d="M9.6 7 H35.6 A5 5 0 0 1 40.6 12 V37 A5 5 0 0 1 35.6 42 H9.6 A5 5 0 0 1 4.6 37 V12 A5 5 0 0 1 9.6 7 Z"/>
    <path d="M9.6 7 H35.6 A5 5 0 0 1 40.6 12 V37 A5 5 0 0 1 35.6 42 H9.6 A5 5 0 0 1 4.6 37 V12 A5 5 0 0 1 9.6 7 Z"/>
    </g>
    <g data-part="page">
    <path class="ko" d="M11.4 18.6 H33.8 A3 3 0 0 1 36.8 21.6 V35.2 A3 3 0 0 1 33.8 38.2 H11.4 A3 3 0 0 1 8.4 35.2 V21.6 A3 3 0 0 1 11.4 18.6 Z"/>
    <path class="dt" d="M13.4 26.7 A1.7 1.7 0 0 1 13.4 23.3 L28 23.3 A1.7 1.7 0 0 1 28 26.7 Z"/>
    </g>
    <g data-part="pins">
    <path class="gap" d="M13.7 3 H13.7 A2.3 2.3 0 0 1 16 5.3 V9.7 A2.3 2.3 0 0 1 13.7 12 H13.7 A2.3 2.3 0 0 1 11.4 9.7 V5.3 A2.3 2.3 0 0 1 13.7 3 Z"/>
    <path d="M13.7 3 H13.7 A2.3 2.3 0 0 1 16 5.3 V9.7 A2.3 2.3 0 0 1 13.7 12 H13.7 A2.3 2.3 0 0 1 11.4 9.7 V5.3 A2.3 2.3 0 0 1 13.7 3 Z"/>
    <path class="gap" d="M31.5 3 H31.5 A2.3 2.3 0 0 1 33.8 5.3 V9.7 A2.3 2.3 0 0 1 31.5 12 H31.5 A2.3 2.3 0 0 1 29.2 9.7 V5.3 A2.3 2.3 0 0 1 31.5 3 Z"/>
    <path d="M31.5 3 H31.5 A2.3 2.3 0 0 1 33.8 5.3 V9.7 A2.3 2.3 0 0 1 31.5 12 H31.5 A2.3 2.3 0 0 1 29.2 9.7 V5.3 A2.3 2.3 0 0 1 31.5 3 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="gap" d="M30.5 37.6 V31.2 A5.3 5.3 0 0 1 41.1 31.2 V37.6 H38.3 V31.2 A2.5 2.5 0 0 0 33.3 31.2 V37.6 Z"/>
    <path d="M30.5 37.6 V31.2 A5.3 5.3 0 0 1 41.1 31.2 V37.6 H38.3 V31.2 A2.5 2.5 0 0 0 33.3 31.2 V37.6 Z"/>
    </g>
    <path class="gap" d="M31.4 33 H40.2 A2.6 2.6 0 0 1 42.8 35.6 V40.8 A2.6 2.6 0 0 1 40.2 43.4 H31.4 A2.6 2.6 0 0 1 28.8 40.8 V35.6 A2.6 2.6 0 0 1 31.4 33 Z"/>
    <path d="M31.4 33 H40.2 A2.6 2.6 0 0 1 42.8 35.6 V40.8 A2.6 2.6 0 0 1 40.2 43.4 H31.4 A2.6 2.6 0 0 1 28.8 40.8 V35.6 A2.6 2.6 0 0 1 31.4 33 Z"/>
    <path class="ko" d="M34.1 38.1 A1.7 1.7 0 1 0 37.5 38.1 A1.7 1.7 0 1 0 34.1 38.1 Z"/>
    </g>`,
  line: `
    <g data-part="board">
    <path class="s" d="M9.6 7 H35.6 A5 5 0 0 1 40.6 12 V37 A5 5 0 0 1 35.6 42 H9.6 A5 5 0 0 1 4.6 37 V12 A5 5 0 0 1 9.6 7 Z"/>
    </g>
    <g data-part="page">
    <path class="s lt" d="M11.4 18.6 H33.8 A3 3 0 0 1 36.8 21.6 V35.2 A3 3 0 0 1 33.8 38.2 H11.4 A3 3 0 0 1 8.4 35.2 V21.6 A3 3 0 0 1 11.4 18.6 Z"/>
    <path d="M13.6 25 H27"/>
    </g>
    <g data-part="pins">
    <path class="s" d="M13.7 3 H13.7 A2.3 2.3 0 0 1 16 5.3 V9.7 A2.3 2.3 0 0 1 13.7 12 H13.7 A2.3 2.3 0 0 1 11.4 9.7 V5.3 A2.3 2.3 0 0 1 13.7 3 Z"/>
    <path class="s" d="M31.5 3 H31.5 A2.3 2.3 0 0 1 33.8 5.3 V9.7 A2.3 2.3 0 0 1 31.5 12 H31.5 A2.3 2.3 0 0 1 29.2 9.7 V5.3 A2.3 2.3 0 0 1 31.5 3 Z"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.8 34.6 V31.2 A4 4 0 0 1 39.8 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.4 33 H40.2 A2.6 2.6 0 0 1 42.8 35.6 V40.8 A2.6 2.6 0 0 1 40.2 43.4 H31.4 A2.6 2.6 0 0 1 28.8 40.8 V35.6 A2.6 2.6 0 0 1 31.4 33 Z"/>
    <circle class="dot" cx="35.8" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { board: null, page: null, pins: null, mark: null, shackle: "mark" },
  motion: [
    { verb: "open", part: "page", hinge: [22.6, 18.6], mode: "fold", fold: 0.3, hold: 90, material: "paper" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
