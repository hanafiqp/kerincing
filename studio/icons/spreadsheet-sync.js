// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "spreadsheet-sync", label: "Spreadsheet sync", group: "Desk & paper actions", story: "Cells fill in, arrows turn", color: "#37B24D", accent: "#16C1C8",
  body: "paper", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M14 5 H29 L37 13 V40 A3 3 0 0 1 34 43 H14 A3 3 0 0 1 11 40 V8 A3 3 0 0 1 14 5 Z" fill="#2B8A3E" transform="translate(0 1.5)"/>
    <path d="M14 5 H29 L37 13 V40 A3 3 0 0 1 34 43 H14 A3 3 0 0 1 11 40 V8 A3 3 0 0 1 14 5 Z" fill="#37B24D"/>
    <path d="M29 5 V10.5 A2.5 2.5 0 0 0 31.5 13 H37 Z" fill="#EBFBEE"/>
    <rect x="14.5" y="17" width="19" height="21" rx="2" fill="#EBFBEE"/>
    <rect data-part="c1" x="22.5" y="32.5" width="9.5" height="4" rx="1.5" fill="#37B24D" opacity="0"/>
    <rect data-part="c2" x="22.5" y="25.5" width="7.5" height="4" rx="1.5" fill="#37B24D" opacity="0"/>
    <rect data-part="c3" x="22.5" y="18.5" width="5" height="4" rx="1.5" fill="#37B24D" opacity="0"/>
    <path d="M21 17 V38 M14.5 24 H33.5 M14.5 31 H33.5" fill="none" stroke="#2B8A3E" stroke-opacity=".45" stroke-width="1.6"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z" fill="#1494a0" transform="translate(0 1.1)"/>
    <path d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z" fill="#16C1C8"/>
    <path d="M31.08 31.99 A5.22 5.22 0 0 1 40.57 32.99 L38.43 33.68 A2.97 2.97 0 0 0 33.02 33.11 Z" fill="#fff"/>
    <path d="M40.12 37.21 A5.22 5.22 0 0 1 30.63 36.21 L32.77 35.52 A2.97 2.97 0 0 0 38.18 36.09 Z" fill="#fff"/>
    <path d="M36.75 34.18 L42.15 32.21 L39.4 36.14 Z" fill="#fff"/>
    <path d="M34.45 35.02 L29.05 36.99 L31.8 33.06 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M14 5 H29 L37 13 V40 A3 3 0 0 1 34 43 H14 A3 3 0 0 1 11 40 V8 A3 3 0 0 1 14 5 Z"/>
    <path class="gap" d="M29 5 V10.5 A2.5 2.5 0 0 0 31.5 13 H37 Z"/>
    <path d="M29 5 V10.5 A2.5 2.5 0 0 0 31.5 13 H37 Z"/>
    <rect class="ko" x="14.5" y="17" width="19" height="21" rx="2"/>
    <path d="M20 17 h2 v21 h-2 Z"/>
    <path d="M14.5 23 H33.5 v2 H14.5 Z"/>
    <path d="M14.5 30 H33.5 v2 H14.5 Z"/>
    <rect data-part="c1" x="23" y="33" width="9" height="3.5" rx="1.5" opacity="0"/>
    <rect data-part="c2" x="23" y="26" width="7" height="3.5" rx="1.5" opacity="0"/>
    <rect data-part="c3" x="23" y="19" width="4.5" height="3.5" rx="1.5" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z"/>
    <path d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z"/>
    <path class="ko" d="M30.97 31.93 A5.35 5.35 0 0 1 40.69 32.95 L38.31 33.72 A2.85 2.85 0 0 0 33.13 33.18 Z"/>
    <path class="ko" d="M40.23 37.27 A5.35 5.35 0 0 1 30.51 36.25 L32.89 35.48 A2.85 2.85 0 0 0 38.07 36.02 Z"/>
    <path class="ko" d="M36.75 34.18 L42.15 32.21 L39.4 36.14 Z"/>
    <path class="ko" d="M34.45 35.02 L29.05 36.99 L31.8 33.06 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M14 5 H29 L37 13 V40 A3 3 0 0 1 34 43 H14 A3 3 0 0 1 11 40 V8 A3 3 0 0 1 14 5 Z"/>
    <path class="s lt" d="M29 5 V10.5 A2.5 2.5 0 0 0 31.5 13 H37 Z"/>
    <rect class="s lt" x="14.5" y="17" width="19" height="21" rx="2"/>
    <rect data-part="c1" class="lit" x="23.5" y="33.5" width="8" height="2" rx="1" opacity="0"/>
    <rect data-part="c2" class="lit" x="23.5" y="26.5" width="6" height="2" rx="1" opacity="0"/>
    <rect data-part="c3" class="lit" x="23.5" y="19.5" width="3.5" height="2" rx="1" opacity="0"/>
    <path d="M21 17 V38 M14.5 24 H33.5 M14.5 31 H33.5"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.9"/>
    <path d="M31.75 33.2 A4.1 4.1 0 0 1 39.69 34.89 M39.45 36 A4.1 4.1 0 0 1 31.51 34.31 M41.63 32.17 L39.69 34.89 L37.35 33.59 M29.57 37.03 L31.51 34.31 L33.85 35.61"/>
    </g>`,
  pen: { 0: [1.4, 7.4] },
  parts: { base: null, c1: "base", c2: "base", c3: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "rustle", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
