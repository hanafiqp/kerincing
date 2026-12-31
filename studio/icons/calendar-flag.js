// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "calendar-flag", label: "Calendar flag", group: "Plans on the calendar", story: "Page flips, flag waves", color: "#FF6B5E", accent: "#FFC83D",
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
    <path d="M32.7 30.4 Q31.68 30.4 31.68 31.42 L31.68 37.98 Q31.68 39 32.7 39 L32.7 39 Q33.71 39 33.71 37.98 L33.71 31.42 Q33.71 30.4 32.7 30.4 Z" fill="#fff"/>
    <path d="M32.5 30.3 C34.2 29.4 35.6 30 36.8 30.6 C38 31.2 39 31.2 39.9 30.8 V35.8 C38.8 36.4 37.6 36.2 36.4 35.6 C35.2 35 33.8 34.8 32.5 35.6 Z" fill="#fff"/>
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
    <path class="ko" d="M32.7 30.4 Q31.68 30.4 31.68 31.42 L31.68 37.98 Q31.68 39 32.7 39 L32.7 39 Q33.71 39 33.71 37.98 L33.71 31.42 Q33.71 30.4 32.7 30.4 Z"/>
    <path class="ko" d="M32.5 30.3 C34.2 29.4 35.6 30 36.8 30.6 C38 31.2 39 31.2 39.9 30.8 V35.8 C38.8 36.4 37.6 36.2 36.4 35.6 C35.2 35 33.8 34.8 32.5 35.6 Z"/>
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
    <path class="s lt" d="M32.5 30.3 C34.2 29.4 35.6 30 36.8 30.6 C38 31.2 39 31.2 39.9 30.8 V35.8 C38.8 36.4 37.6 36.2 36.4 35.6 C35.2 35 33.8 34.8 32.5 35.6 Z"/>
    <path d="M32.7 30.4 L32.7 39"/>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { board: null, page: null, pins: null, mark: null },
  motion: [
    { verb: "open", part: "page", hinge: [22.6, 18.6], mode: "fold", fold: 0.3, hold: 90, material: "paper" },
    { part: "mark", verb: "ring", pivot: [35.8, 34.6], amp: 9, cycles: 3, tone: "none", sfx: "flap", delay: 150 },
  ],
};
