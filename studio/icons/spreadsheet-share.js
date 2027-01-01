// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "spreadsheet-share", label: "Spreadsheet share", group: "Desk & paper actions", story: "Cells fill in, share spreads", color: "#37B24D", accent: "#3F9BFF",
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
    <path class="ko" d="M38.5 31.6 Q38.1 30.83 37.33 31.23 L31.52 34.23 Q30.81 34.6 31.52 34.97 L37.33 37.97 Q38.1 38.37 38.5 37.6 L38.5 37.6 Q38.9 36.83 38.13 36.43 L35.3 34.97 Q34.59 34.6 35.3 34.23 L38.13 32.77 Q38.9 32.37 38.5 31.6 Z"/>
    <path class="ko" d="M36.95 31.6 A1.55 1.55 0 1 0 40.05 31.6 A1.55 1.55 0 1 0 36.95 31.6 Z"/>
    <path class="ko" d="M31.15 34.6 A1.55 1.55 0 1 0 34.25 34.6 A1.55 1.55 0 1 0 31.15 34.6 Z"/>
    <path class="ko" d="M36.95 37.6 A1.55 1.55 0 1 0 40.05 37.6 A1.55 1.55 0 1 0 36.95 37.6 Z"/>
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
    <path d="M38.5 31.6 L32.7 34.6 L38.5 37.6"/>
    <circle class="s lt" cx="38.5" cy="31.6" r="1.4"/>
    <circle class="s lt" cx="32.7" cy="34.6" r="1.4"/>
    <circle class="s lt" cx="38.5" cy="37.6" r="1.4"/>
    </g>`,
  pen: { 0: [1.4, 7.4] },
  parts: { base: null, c1: "base", c2: "base", c3: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "rustle", part: "base" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "spread", delay: 150 },
  ],
};
