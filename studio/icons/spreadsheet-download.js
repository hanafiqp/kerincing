// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "spreadsheet-download", label: "Spreadsheet download", group: "Desk & paper actions", story: "Cells fill in, arrow drops in", color: "#37B24D", accent: "#FFC83D",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 38.2 A1.45 1.45 0 0 1 34.15 38.2 Z" fill="#fff"/>
    <path d="M31.39 36.34 A1.45 1.45 0 0 1 33.41 34.26 L36.61 37.36 A1.45 1.45 0 0 1 34.59 39.44 Z" fill="#fff"/>
    <path d="M37.79 34.26 A1.45 1.45 0 0 1 39.81 36.34 L36.61 39.44 A1.45 1.45 0 0 1 34.59 37.36 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 38.2 A1.45 1.45 0 0 1 34.15 38.2 Z"/>
    <path class="ko" d="M31.39 36.34 A1.45 1.45 0 0 1 33.41 34.26 L36.61 37.36 A1.45 1.45 0 0 1 34.59 39.44 Z"/>
    <path class="ko" d="M37.79 34.26 A1.45 1.45 0 0 1 39.81 36.34 L36.61 39.44 A1.45 1.45 0 0 1 34.59 37.36 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 30.4 L35.6 38.2 M32.4 35.3 L35.6 38.4 M38.8 35.3 L35.6 38.4"/>
    </g>`,
  pen: { 0: [1.4, 7.4] },
  parts: { base: null, c1: "base", c2: "base", c3: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "rustle", part: "base" },
    { verb: "slide", part: "mark", by: [0, 3.5], hold: 80, sfx: "drop", delay: 150 },
  ],
};
