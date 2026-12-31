// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "newspaper-share", label: "Newspaper share", group: "Reading & notes", story: "Pages rustle, share spreads", color: "#3F7BF2", accent: "#FFC83D",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M38.5 31.6 Q38.1 30.83 37.33 31.23 L31.52 34.23 Q30.81 34.6 31.52 34.97 L37.33 37.97 Q38.1 38.37 38.5 37.6 L38.5 37.6 Q38.9 36.83 38.13 36.43 L35.3 34.97 Q34.59 34.6 35.3 34.23 L38.13 32.77 Q38.9 32.37 38.5 31.6 Z" fill="#fff"/>
    <path d="M36.95 31.6 A1.55 1.55 0 1 0 40.05 31.6 A1.55 1.55 0 1 0 36.95 31.6 Z" fill="#fff"/>
    <path d="M31.15 34.6 A1.55 1.55 0 1 0 34.25 34.6 A1.55 1.55 0 1 0 31.15 34.6 Z" fill="#fff"/>
    <path d="M36.95 37.6 A1.55 1.55 0 1 0 40.05 37.6 A1.55 1.55 0 1 0 36.95 37.6 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M38.5 31.6 Q38.1 30.83 37.33 31.23 L31.52 34.23 Q30.81 34.6 31.52 34.97 L37.33 37.97 Q38.1 38.37 38.5 37.6 L38.5 37.6 Q38.9 36.83 38.13 36.43 L35.3 34.97 Q34.59 34.6 35.3 34.23 L38.13 32.77 Q38.9 32.37 38.5 31.6 Z"/>
    <path class="ko" d="M36.95 31.6 A1.55 1.55 0 1 0 40.05 31.6 A1.55 1.55 0 1 0 36.95 31.6 Z"/>
    <path class="ko" d="M31.15 34.6 A1.55 1.55 0 1 0 34.25 34.6 A1.55 1.55 0 1 0 31.15 34.6 Z"/>
    <path class="ko" d="M36.95 37.6 A1.55 1.55 0 1 0 40.05 37.6 A1.55 1.55 0 1 0 36.95 37.6 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M38.5 31.6 L32.7 34.6 L38.5 37.6"/>
    <circle class="s lt" cx="38.5" cy="31.6" r="1.4"/>
    <circle class="s lt" cx="32.7" cy="34.6" r="1.4"/>
    <circle class="s lt" cx="38.5" cy="37.6" r="1.4"/>
    </g>`,
  pen: { 0: [1.4, 6.9], 1: "M19.7 13.75 L10.3 13.75", 4: [6.2, 6.9], 9: "M37.7 13.75 L28.3 13.75" },
  parts: { base: null, page: "base", pageBack: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "rustle", part: "base" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "spread", delay: 150 },
  ],
};
