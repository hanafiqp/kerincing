// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "calendar-search", label: "Calendar search", group: "Time", story: "Page flips, lens looks round", color: "#FF6B5E", accent: "#46C8FF",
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
    <path class="sh" d="M38.34 39.97 A2 2 0 0 1 41.17 37.14 L44.41 40.39 A2 2 0 0 1 41.59 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.34 39.97 A2 2 0 0 1 41.17 37.14 L44.41 40.39 A2 2 0 0 1 41.59 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.6 33 A6.6 6.6 0 1 0 40.8 33 A6.6 6.6 0 1 0 27.6 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.6 33 A6.6 6.6 0 1 0 40.8 33 A6.6 6.6 0 1 0 27.6 33 Z" fill="#46C8FF"/>
    <path d="M30.37 33 A3.83 3.83 0 1 0 38.03 33 A3.83 3.83 0 1 0 30.37 33 Z" fill="#fff"/>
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
    <path class="gap" d="M38.34 39.97 A2 2 0 0 1 41.17 37.14 L44.41 40.39 A2 2 0 0 1 41.59 43.21 Z"/>
    <path class="gap" d="M27.6 33 A6.6 6.6 0 1 0 40.8 33 A6.6 6.6 0 1 0 27.6 33 Z"/>
    <path d="M38.34 39.97 A2 2 0 0 1 41.17 37.14 L44.41 40.39 A2 2 0 0 1 41.59 43.21 Z"/>
    <path d="M27.6 33 A6.6 6.6 0 1 0 40.8 33 A6.6 6.6 0 1 0 27.6 33 Z"/>
    <path class="ko" d="M30.57 33 A3.63 3.63 0 1 0 37.83 33 A3.63 3.63 0 1 0 30.57 33 Z"/>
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
    <path class="s ac" d="M38.34 39.97 A2 2 0 0 1 41.17 37.14 L44.41 40.39 A2 2 0 0 1 41.59 43.21 Z"/>
    <circle class="s lt" cx="34.2" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [35.6, 7.4], 5: "M39.4 38.2 L43.35 42.15" },
  parts: { board: null, page: null, pins: null, mark: null },
  motion: [
    { verb: "open", part: "page", hinge: [22.6, 18.6], mode: "fold", fold: 0.3, hold: 90, material: "paper" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
