// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "office-tower-search", label: "Office tower search", group: "Travel actions", story: "Lift dings, lens looks round", color: "#3BA7F0", accent: "#FFC83D",
  body: "stone", size: 8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M30 22 H39.5 A2.5 2.5 0 0 1 42 24.5 V44 H30 Z" fill="#1F7FC4" transform="translate(0 1.4)"/>
    <path d="M30 22 H39.5 A2.5 2.5 0 0 1 42 24.5 V44 H30 Z" fill="#6CC0F5"/>
    <rect x="34" y="27" width="4.5" height="9" rx="1.5" fill="#D6EEFF"/>
    <path class="sh" d="M8.5 9.8 L28.6 4.6 A2.5 2.5 0 0 1 31.5 7 V44 H6 V12.3 A2.5 2.5 0 0 1 8.5 9.8 Z" fill="#1F7FC4" transform="translate(0 1.4)"/>
    <path d="M8.5 9.8 L28.6 4.6 A2.5 2.5 0 0 1 31.5 7 V44 H6 V12.3 A2.5 2.5 0 0 1 8.5 9.8 Z" fill="#3BA7F0"/>
    <path d="M11.7 14.2 L26.5 10.6 A1.2 1.2 0 0 1 28 11.8 V40 H10 V16.4 A2.2 2.2 0 0 1 11.7 14.2 Z" fill="#D6EEFF"/>
    <rect x="11.5" y="34" width="15" height="5" rx="1.4" data-part="floor1" fill="#FFD84D" opacity="0"/>
    <rect x="11.5" y="26.5" width="15" height="5" rx="1.4" data-part="floor2" fill="#FFD84D" opacity="0"/>
    <rect x="11.5" y="19" width="15" height="5" rx="1.4" data-part="floor3" fill="#FFD84D" opacity="0"/>
    <path class="dt" d="M10 25 H28 M10 32.5 H28 M19 13 V40" stroke="#3BA7F0" stroke-width="1.4" opacity=".45"/>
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
    <path d="M30 22 H39.5 A2.5 2.5 0 0 1 42 24.5 V44 H30 Z"/>
    <rect class="ko" x="34" y="27" width="4.5" height="9" rx="1.5"/>
    <path class="gap" d="M8.5 9.8 L28.6 4.6 A2.5 2.5 0 0 1 31.5 7 V44 H6 V12.3 A2.5 2.5 0 0 1 8.5 9.8 Z"/>
    <path d="M8.5 9.8 L28.6 4.6 A2.5 2.5 0 0 1 31.5 7 V44 H6 V12.3 A2.5 2.5 0 0 1 8.5 9.8 Z"/>
    <path class="ko" d="M11.7 14.2 L26.5 10.6 A1.2 1.2 0 0 1 28 11.8 V40 H10 V16.4 A2.2 2.2 0 0 1 11.7 14.2 Z"/>
    <rect x="10" y="24.5" width="18" height="1.6"/>
    <rect x="10" y="32" width="18" height="1.6"/>
    <rect data-part="floor1" x="12.5" y="35" width="13" height="3" rx="1.5" opacity="0"/>
    <rect data-part="floor2" x="12.5" y="27.5" width="13" height="3" rx="1.5" opacity="0"/>
    <rect data-part="floor3" x="12.5" y="20" width="13" height="3" rx="1.5" opacity="0"/>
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
    <path class="s" d="M30 22 H39.5 A2.5 2.5 0 0 1 42 24.5 V44 H30 Z"/>
    <path class="dt" d="M36 28 V35"/>
    <path class="s" d="M8.5 9.8 L28.6 4.6 A2.5 2.5 0 0 1 31.5 7 V44 H6 V12.3 A2.5 2.5 0 0 1 8.5 9.8 Z"/>
    <path class="s lt" d="M11.7 14.2 L26.5 10.6 A1.2 1.2 0 0 1 28 11.8 V40 H10 V16.4 A2.2 2.2 0 0 1 11.7 14.2 Z"/>
    <path d="M19 13 V39"/>
    <rect x="11.5" y="34" width="15" height="5" rx="1.4" data-part="floor1" class="lit" opacity="0"/>
    <rect x="11.5" y="26.5" width="15" height="5" rx="1.4" data-part="floor2" class="lit" opacity="0"/>
    <rect x="11.5" y="19" width="15" height="5" rx="1.4" data-part="floor3" class="lit" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 2: [27.2, 7.4], 3: [78.8, 6.5], 8: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, floor1: "base", floor2: "base", floor3: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "chop", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
