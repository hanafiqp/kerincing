// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "list-settings", label: "List settings", group: "Lists & layers", story: "Lines slide, gear turns", color: "#FF9F1C", accent: "#B98CFF",
  body: "ui", size: 1.1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M10 4 H38 A4 4 0 0 1 42 8 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V8 A4 4 0 0 1 10 4 Z" fill="#D97C06" transform="translate(0 2)"/>
    <path d="M10 4 H38 A4 4 0 0 1 42 8 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V8 A4 4 0 0 1 10 4 Z" fill="#FF9F1C"/>
    <rect class="hl" x="9" y="6" width="10" height="1.4" rx=".7" fill="#fff" opacity=".35"/>
    <path data-part="row1" d="M24.25 10.25 H34.25 A2.75 2.75 0 0 1 34.25 15.75 H24.25 A2.75 2.75 0 0 1 24.25 10.25 Z" fill="#FFEFD2"/>
    <circle data-part="dot1" cx="14.3" cy="13" r="3" fill="#fff"/>
    <path data-part="row2" d="M24.25 21.25 H30.25 A2.75 2.75 0 0 1 30.25 26.75 H24.25 A2.75 2.75 0 0 1 24.25 21.25 Z" fill="#FFEFD2"/>
    <circle data-part="dot2" cx="14.3" cy="24" r="3" fill="#fff"/>
    <path data-part="row3" d="M24.25 32.25 H34.25 A2.75 2.75 0 0 1 34.25 37.75 H24.25 A2.75 2.75 0 0 1 24.25 32.25 Z" fill="#FFEFD2"/>
    <circle data-part="dot3" cx="14.3" cy="35" r="3" fill="#fff"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#B98CFF"/>
    <path d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M10 4 H38 A4 4 0 0 1 42 8 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V8 A4 4 0 0 1 10 4 Z"/>
    <path data-part="row1" class="ko" d="M24.25 10.25 H34.25 A2.75 2.75 0 0 1 34.25 15.75 H24.25 A2.75 2.75 0 0 1 24.25 10.25 Z"/>
    <circle data-part="dot1" class="ko" cx="14.3" cy="13" r="3"/>
    <path data-part="row2" class="ko" d="M24.25 21.25 H30.25 A2.75 2.75 0 0 1 30.25 26.75 H24.25 A2.75 2.75 0 0 1 24.25 21.25 Z"/>
    <circle data-part="dot2" class="ko" cx="14.3" cy="24" r="3"/>
    <path data-part="row3" class="ko" d="M24.25 32.25 H34.25 A2.75 2.75 0 0 1 34.25 37.75 H24.25 A2.75 2.75 0 0 1 24.25 32.25 Z"/>
    <circle data-part="dot3" class="ko" cx="14.3" cy="35" r="3"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path class="ko" d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M10 4 H38 A4 4 0 0 1 42 8 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V8 A4 4 0 0 1 10 4 Z"/>
    <path data-part="row1" class="s lt" d="M24.25 10.25 H34.25 A2.75 2.75 0 0 1 34.25 15.75 H24.25 A2.75 2.75 0 0 1 24.25 10.25 Z"/>
    <circle data-part="dot1" class="s lt" cx="14.3" cy="13" r="3"/>
    <path data-part="row2" class="s lt" d="M24.25 21.25 H30.25 A2.75 2.75 0 0 1 30.25 26.75 H24.25 A2.75 2.75 0 0 1 24.25 21.25 Z"/>
    <circle data-part="dot2" class="s lt" cx="14.3" cy="24" r="3"/>
    <path data-part="row3" class="s lt" d="M24.25 32.25 H34.25 A2.75 2.75 0 0 1 34.25 37.75 H24.25 A2.75 2.75 0 0 1 24.25 32.25 Z"/>
    <circle data-part="dot3" class="s lt" cx="14.3" cy="35" r="3"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <circle class="s lt" cx="35.6" cy="34.6" r="2.88"/>
    </g>`,
  pen: { 0: [35.6, 7.4], 1: "M35.7 13 L22.8 13", 3: "M31.7 24 L22.8 24", 5: "M35.7 35 L22.8 35" },
  parts: { base: null, row1: "base", row2: "base", row3: "base", dot1: "base", dot2: "base", dot3: "base", mark: null },
  motion: [
    { verb: "slide", by: [2.5, 0], hold: 50, material: "switch", part: "row1" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
