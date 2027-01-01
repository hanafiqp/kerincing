// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "table-search", label: "Table search", group: "Chart actions", story: "Rows line up, lens looks round", color: "#3B82F6", accent: "#FFC83D",
  body: "ui", size: 0.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M8 7 H40 A4 4 0 0 1 44 11 V37 A4 4 0 0 1 40 41 H8 A4 4 0 0 1 4 37 V11 A4 4 0 0 1 8 7 Z" fill="#2461C2" transform="translate(0 1.8)"/>
    <path d="M8 7 H40 A4 4 0 0 1 44 11 V37 A4 4 0 0 1 40 41 H8 A4 4 0 0 1 4 37 V11 A4 4 0 0 1 8 7 Z" fill="#F3F8FF"/>
    <rect data-part="r1" x="6" y="18.7" width="36" height="8.6" rx="1.6" fill="#FFD65C" opacity="0"/>
    <rect data-part="r2" x="6" y="30.7" width="36" height="8.6" rx="1.6" fill="#FFD65C" opacity="0"/>
    <path d="M17.5 17 V41 M30.5 17 V41 M4 29 H44" fill="none" stroke="#A9C8F7" stroke-width="2"/>
    <path d="M8 7 H40 A4 4 0 0 1 44 11 V17 H4 V11 A4 4 0 0 1 8 7 Z" fill="#3B82F6"/>
    <rect class="hl" x="9" y="9" width="12" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#FFC83D"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#FFC83D"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M8 7 H40 A4 4 0 0 1 44 11 V37 A4 4 0 0 1 40 41 H8 A4 4 0 0 1 4 37 V11 A4 4 0 0 1 8 7 Z"/>
    <rect class="ko" x="7.4" y="18.9" width="8.8" height="8.8" rx="1.4"/>
    <rect class="ko" x="18.8" y="18.9" width="10.4" height="8.8" rx="1.4"/>
    <rect class="ko" x="31.8" y="18.9" width="8.8" height="8.8" rx="1.4"/>
    <rect class="ko" x="7.4" y="30.3" width="8.8" height="7.3" rx="1.4"/>
    <rect class="ko" x="18.8" y="30.3" width="10.4" height="7.3" rx="1.4"/>
    <rect class="ko" x="31.8" y="30.3" width="8.8" height="7.3" rx="1.4"/>
    <g data-part="r1" opacity="0">
    <rect x="9.3" y="21.3" width="29.4" height="4" rx="2"/>
    </g>
    <g data-part="r2" opacity="0">
    <rect x="9.3" y="32" width="29.4" height="4" rx="2"/>
    </g>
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
    <path class="s lt" d="M8 7 H40 A4 4 0 0 1 44 11 V37 A4 4 0 0 1 40 41 H8 A4 4 0 0 1 4 37 V11 A4 4 0 0 1 8 7 Z"/>
    <rect data-part="r1" class="lit" x="6" y="18.7" width="36" height="8.6" rx="1.6" opacity="0"/>
    <rect data-part="r2" class="lit" x="6" y="30.7" width="36" height="8.6" rx="1.6" opacity="0"/>
    <path d="M17.5 17 V41 M30.5 17 V41 M4 29 H44"/>
    <path class="s" d="M8 7 H40 A4 4 0 0 1 44 11 V17 H4 V11 A4 4 0 0 1 8 7 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [99.2, 7.4], 5: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, r1: "base", r2: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "rows", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
