// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "list-share", label: "List share", group: "Lists & layers", story: "Lines slide, share spreads", color: "#FF9F1C", accent: "#3F9BFF",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3378c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3F9BFF"/>
    <path d="M38.5 31.6 Q38.1 30.83 37.33 31.23 L31.52 34.23 Q30.81 34.6 31.52 34.97 L37.33 37.97 Q38.1 38.37 38.5 37.6 L38.5 37.6 Q38.9 36.83 38.13 36.43 L35.3 34.97 Q34.59 34.6 35.3 34.23 L38.13 32.77 Q38.9 32.37 38.5 31.6 Z" fill="#fff"/>
    <path d="M36.95 31.6 A1.55 1.55 0 1 0 40.05 31.6 A1.55 1.55 0 1 0 36.95 31.6 Z" fill="#fff"/>
    <path d="M31.15 34.6 A1.55 1.55 0 1 0 34.25 34.6 A1.55 1.55 0 1 0 31.15 34.6 Z" fill="#fff"/>
    <path d="M36.95 37.6 A1.55 1.55 0 1 0 40.05 37.6 A1.55 1.55 0 1 0 36.95 37.6 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M38.5 31.6 Q38.1 30.83 37.33 31.23 L31.52 34.23 Q30.81 34.6 31.52 34.97 L37.33 37.97 Q38.1 38.37 38.5 37.6 L38.5 37.6 Q38.9 36.83 38.13 36.43 L35.3 34.97 Q34.59 34.6 35.3 34.23 L38.13 32.77 Q38.9 32.37 38.5 31.6 Z"/>
    <path class="ko" d="M36.95 31.6 A1.55 1.55 0 1 0 40.05 31.6 A1.55 1.55 0 1 0 36.95 31.6 Z"/>
    <path class="ko" d="M31.15 34.6 A1.55 1.55 0 1 0 34.25 34.6 A1.55 1.55 0 1 0 31.15 34.6 Z"/>
    <path class="ko" d="M36.95 37.6 A1.55 1.55 0 1 0 40.05 37.6 A1.55 1.55 0 1 0 36.95 37.6 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M38.5 31.6 L32.7 34.6 L38.5 37.6"/>
    <circle class="s lt" cx="38.5" cy="31.6" r="1.4"/>
    <circle class="s lt" cx="32.7" cy="34.6" r="1.4"/>
    <circle class="s lt" cx="38.5" cy="37.6" r="1.4"/>
    </g>`,
  pen: { 0: [35.6, 7.4], 1: "M35.7 13 L22.8 13", 3: "M31.7 24 L22.8 24", 5: "M35.7 35 L22.8 35" },
  parts: { base: null, row1: "base", row2: "base", row3: "base", dot1: "base", dot2: "base", dot3: "base", mark: null },
  motion: [
    { verb: "slide", by: [2.5, 0], hold: 50, material: "switch", part: "row1" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "spread", delay: 150 },
  ],
};
