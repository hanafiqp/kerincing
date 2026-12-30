// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "calendar-question", label: "Calendar question", group: "Calls & calendar", story: "Page flips, question tilts", color: "#FF6B5E", accent: "#FFC83D",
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
    <path class="sh" d="M27.1 34.6 A8.7 8.7 0 1 0 44.5 34.6 A8.7 8.7 0 1 0 27.1 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.1 34.6 A8.7 8.7 0 1 0 44.5 34.6 A8.7 8.7 0 1 0 27.1 34.6 Z" fill="#FFC83D"/>
    <path d="M34.85 34.56 A1.45 1.45 0 0 1 37.55 35.64 L37.15 36.64 A1.45 1.45 0 0 1 34.45 35.56 Z" fill="#fff"/>
    <path d="M31.91 32.01 A3.95 3.95 0 1 1 37.15 36.41 L36.16 33.69 A1.05 1.05 0 1 0 34.77 32.52 Z" fill="#fff"/>
    <path d="M34.12 38.9 A1.68 1.68 0 1 0 37.48 38.9 A1.68 1.68 0 1 0 34.12 38.9 Z" fill="#fff"/>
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
    <path class="gap" d="M27.1 34.6 A8.7 8.7 0 1 0 44.5 34.6 A8.7 8.7 0 1 0 27.1 34.6 Z"/>
    <path d="M27.1 34.6 A8.7 8.7 0 1 0 44.5 34.6 A8.7 8.7 0 1 0 27.1 34.6 Z"/>
    <path class="ko" d="M34.85 34.56 A1.45 1.45 0 0 1 37.55 35.64 L37.15 36.64 A1.45 1.45 0 0 1 34.45 35.56 Z"/>
    <path class="ko" d="M31.91 32.01 A3.95 3.95 0 1 1 37.15 36.41 L36.16 33.69 A1.05 1.05 0 1 0 34.77 32.52 Z"/>
    <path class="ko" d="M34.12 38.9 A1.68 1.68 0 1 0 37.48 38.9 A1.68 1.68 0 1 0 34.12 38.9 Z"/>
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
    <circle class="s ac" cx="35.8" cy="34.6" r="8.7"/>
    <path d="M33.34 32.27 A2.5 2.5 0 1 1 36.66 35.05 L35.8 36.1"/>
    <circle class="dot" cx="35.8" cy="38.9" r="1.4"/>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { board: null, page: null, pins: null, mark: null },
  motion: [
    { verb: "open", part: "page", hinge: [22.6, 18.6], mode: "fold", fold: 0.3, hold: 90, material: "paper" },
    { verb: "ring", part: "mark", pivot: [35.8, 38.6], amp: 18, cycles: 2, tone: "none", sfx: "query", delay: 150 },
  ],
};
