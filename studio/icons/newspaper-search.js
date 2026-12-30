// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "newspaper-search", label: "Newspaper search", group: "Orders & delivery", story: "Pages rustle, lens looks round", color: "#3F7BF2", accent: "#FFC83D",
  body: "paper", size: 0.5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M9 8 H24 V40 H9 A3 3 0 0 1 6 37 V11 A3 3 0 0 1 9 8 Z" fill="#DCD5C6" transform="translate(0 1.5)"/>
    <path d="M9 8 H24 V40 H9 A3 3 0 0 1 6 37 V11 A3 3 0 0 1 9 8 Z" fill="#FBF8F1"/>
    <rect x="9" y="12" width="12" height="3.5" rx="1.5" fill="#3F7BF2"/>
    <rect x="9" y="19" width="12" height="8" rx="1.5" fill="#3F7BF2" opacity=".55"/>
    <rect class="dt" x="9" y="30.5" width="12" height="1.4" rx=".7" fill="#9AA1B0"/>
    <rect class="dt" x="9" y="34" width="12" height="1.4" rx=".7" fill="#9AA1B0"/>
    <g data-part="page">
    <path class="sh" d="M24 8 H39 A3 3 0 0 1 42 11 V37 A3 3 0 0 1 39 40 H24 Z" fill="#DCD5C6" transform="translate(0 1.5)"/>
    <path d="M24 8 H39 A3 3 0 0 1 42 11 V37 A3 3 0 0 1 39 40 H24 Z" fill="#FBF8F1"/>
    <rect x="27" y="12" width="12" height="9" rx="1.5" fill="#3F7BF2" opacity=".55"/>
    <rect x="27" y="24" width="12" height="3.5" rx="1.5" fill="#3F7BF2"/>
    <rect class="dt" x="27" y="30.5" width="12" height="1.4" rx=".7" fill="#9AA1B0"/>
    <rect class="dt" x="27" y="34" width="12" height="1.4" rx=".7" fill="#9AA1B0"/>
    <rect class="sh" x="24" y="8" width="1.6" height="32" fill="#DCD5C6"/>
    </g>
    <g data-part="pageBack" opacity="0">
    <path class="sh" d="M24 8 H39 A3 3 0 0 1 42 11 V37 A3 3 0 0 1 39 40 H24 Z" fill="#DCD5C6" transform="translate(0 1.5)"/>
    <path d="M24 8 H39 A3 3 0 0 1 42 11 V37 A3 3 0 0 1 39 40 H24 Z" fill="#FBF8F1"/>
    <rect x="27" y="12" width="12" height="3.5" rx="1.5" fill="#3F7BF2"/>
    <rect x="27" y="19" width="12" height="15" rx="1.5" fill="#3F7BF2" opacity=".55"/>
    </g>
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
    <path d="M9 8 H24 V40 H9 A3 3 0 0 1 6 37 V11 A3 3 0 0 1 9 8 Z"/>
    <rect class="ko" x="9" y="12" width="12" height="3.5" rx="1.5"/>
    <rect class="ko" x="9" y="19" width="12" height="8" rx="1.5"/>
    <rect class="ko dt" x="9" y="30.5" width="12" height="1.4" rx=".7"/>
    <rect class="ko dt" x="9" y="34" width="12" height="1.4" rx=".7"/>
    <g data-part="page">
    <path class="gap" d="M24 8 H39 A3 3 0 0 1 42 11 V37 A3 3 0 0 1 39 40 H24 Z"/>
    <path d="M24 8 H39 A3 3 0 0 1 42 11 V37 A3 3 0 0 1 39 40 H24 Z"/>
    <rect class="ko" x="27" y="12" width="12" height="9" rx="1.5"/>
    <rect class="ko" x="27" y="24" width="12" height="3.5" rx="1.5"/>
    <rect class="ko dt" x="27" y="30.5" width="12" height="1.4" rx=".7"/>
    <rect class="ko dt" x="27" y="34" width="12" height="1.4" rx=".7"/>
    </g>
    <g data-part="pageBack" opacity="0">
    <path class="gap" d="M24 8 H39 A3 3 0 0 1 42 11 V37 A3 3 0 0 1 39 40 H24 Z"/>
    <path d="M24 8 H39 A3 3 0 0 1 42 11 V37 A3 3 0 0 1 39 40 H24 Z"/>
    <rect class="ko" x="27" y="12" width="12" height="3.5" rx="1.5"/>
    <rect class="ko" x="27" y="19" width="12" height="15" rx="1.5"/>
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
    <path class="s lt" d="M9 8 H24 V40 H9 A3 3 0 0 1 6 37 V11 A3 3 0 0 1 9 8 Z"/>
    <rect class="s" x="9" y="12" width="12" height="3.5" rx="1.75"/>
    <path d="M9.5 21 H20.5"/>
    <path class="dt" d="M9.5 25 H20.5 M9.5 29 H17"/>
    <g data-part="page">
    <path class="s lt" d="M24 8 H39 A3 3 0 0 1 42 11 V37 A3 3 0 0 1 39 40 H24 Z"/>
    <rect class="s" x="27" y="12" width="12" height="9" rx="2"/>
    <path d="M27.5 25 H38.5"/>
    <path class="dt" d="M27.5 29 H38.5 M27.5 33 H34"/>
    </g>
    <g data-part="pageBack" opacity="0">
    <path class="s lt" d="M24 8 H39 A3 3 0 0 1 42 11 V37 A3 3 0 0 1 39 40 H24 Z"/>
    <rect class="s" x="27" y="12" width="12" height="3.5" rx="1.75"/>
    <path d="M27.5 21 H38.5"/>
    <path class="dt" d="M27.5 25 H38.5"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [1.4, 6.9], 1: "M19.7 13.75 L10.3 13.75", 4: [6.2, 6.9], 9: "M37.7 13.75 L28.3 13.75", 12: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, page: "base", pageBack: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "rustle", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
