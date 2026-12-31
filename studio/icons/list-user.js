// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "list-user", label: "List user", group: "Lists & layers", story: "Lines slide, face nods", color: "#FF9F1C", accent: "#20C997",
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
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#20C997"/>
    </g>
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
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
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
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4], 1: "M35.7 13 L22.8 13", 3: "M31.7 24 L22.8 24", 5: "M35.7 35 L22.8 35" },
  parts: { base: null, row1: "base", row2: "base", row3: "base", dot1: "base", dot2: "base", dot3: "base", mark: null, face: "mark" },
  motion: [
    { verb: "slide", by: [2.5, 0], hold: 50, material: "switch", part: "row1" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
