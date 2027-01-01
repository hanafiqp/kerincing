// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "spreadsheet-search", label: "Spreadsheet search", group: "Desk & paper actions", story: "Cells fill in, lens looks round", color: "#37B24D", accent: "#46C8FF",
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
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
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
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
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
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [1.4, 7.4], 7: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, c1: "base", c2: "base", c3: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "rustle", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
