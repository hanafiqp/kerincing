// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cutlery-percent", label: "Cutlery percent", group: "Kitchen & dining actions", story: "Fork taps, percent tilts", color: "#4C9BF5", accent: "#9B6BFF",
  body: "metal", size: 0.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="fork">
    <path class="sh" d="M11 7 A2 2 0 0 1 13 5 H21 A2 2 0 0 1 23 7 V14 C23 17.5 21.5 19.2 20 20.2 V40.5 A3 3 0 0 1 14 40.5 V20.2 C12.5 19.2 11 17.5 11 14 Z" fill="#2F74C9" transform="translate(0 1.4)"/>
    <path d="M11 7 A2 2 0 0 1 13 5 H21 A2 2 0 0 1 23 7 V14 C23 17.5 21.5 19.2 20 20.2 V40.5 A3 3 0 0 1 14 40.5 V20.2 C12.5 19.2 11 17.5 11 14 Z" fill="#4C9BF5"/>
    <rect class="dt" x="14.2" y="5" width="1.6" height="8" rx=".8" fill="#2F74C9"/>
    <rect class="dt" x="18.2" y="5" width="1.6" height="8" rx=".8" fill="#2F74C9"/>
    <rect class="hl" x="15.6" y="23" width="1.6" height="14" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="knife">
    <path class="sh" d="M29.5 5 C33.8 5 36.5 10.5 36.5 18 V23.5 A2 2 0 0 1 35 25.4 V40.5 A3 3 0 0 1 29 40.5 V25.4 A2 2 0 0 1 27.5 23.5 V7 A2 2 0 0 1 29.5 5 Z" fill="#2F74C9" transform="translate(0 1.4)"/>
    <path d="M29.5 5 C33.8 5 36.5 10.5 36.5 18 V23.5 A2 2 0 0 1 35 25.4 V40.5 A3 3 0 0 1 29 40.5 V25.4 A2 2 0 0 1 27.5 23.5 V7 A2 2 0 0 1 29.5 5 Z" fill="#4C9BF5"/>
    <rect class="dt" x="30.5" y="8" width="1.6" height="13" rx=".8" fill="#D8E9FF" opacity=".7"/>
    <rect class="dt" x="27.5" y="23.4" width="9" height="2" rx="1" fill="#2F74C9"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#7754c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#9B6BFF"/>
    <path d="M32.6 38.2 Q33.71 39.13 34.64 38.01 L38.79 33.04 Q39.71 31.93 38.6 31 L38.6 31 Q37.49 30.07 36.56 31.19 L32.41 36.16 Q31.49 37.27 32.6 38.2 Z" fill="#fff"/>
    <path d="M31.4 32.2 A1.5 1.5 0 1 0 34.4 32.2 A1.5 1.5 0 1 0 31.4 32.2 Z" fill="#fff"/>
    <path d="M36.8 37 A1.5 1.5 0 1 0 39.8 37 A1.5 1.5 0 1 0 36.8 37 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="fork">
    <path d="M11 7 A2 2 0 0 1 13 5 H21 A2 2 0 0 1 23 7 V14 C23 17.5 21.5 19.2 20 20.2 V40.5 A3 3 0 0 1 14 40.5 V20.2 C12.5 19.2 11 17.5 11 14 Z"/>
    <rect class="ko dt" x="14.2" y="4" width="1.8" height="9" rx=".9"/>
    <rect class="ko dt" x="18" y="4" width="1.8" height="9" rx=".9"/>
    </g>
    <g data-part="knife">
    <path d="M29.5 5 C33.8 5 36.5 10.5 36.5 18 V23.5 A2 2 0 0 1 35 25.4 V40.5 A3 3 0 0 1 29 40.5 V25.4 A2 2 0 0 1 27.5 23.5 V7 A2 2 0 0 1 29.5 5 Z"/>
    <rect class="ko dt" x="29" y="23.6" width="5" height="1.6" rx=".8"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M32.6 38.2 Q33.71 39.13 34.64 38.01 L38.79 33.04 Q39.71 31.93 38.6 31 L38.6 31 Q37.49 30.07 36.56 31.19 L32.41 36.16 Q31.49 37.27 32.6 38.2 Z"/>
    <path class="ko" d="M31.4 32.2 A1.5 1.5 0 1 0 34.4 32.2 A1.5 1.5 0 1 0 31.4 32.2 Z"/>
    <path class="ko" d="M36.8 37 A1.5 1.5 0 1 0 39.8 37 A1.5 1.5 0 1 0 36.8 37 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="fork">
    <path class="s" d="M11 7 A2 2 0 0 1 13 5 H21 A2 2 0 0 1 23 7 V14 C23 17.5 21.5 19.2 20 20.2 V40.5 A3 3 0 0 1 14 40.5 V20.2 C12.5 19.2 11 17.5 11 14 Z"/>
    <path d="M15 5.5 V12 M19 5.5 V12"/>
    </g>
    <g data-part="knife">
    <path class="s" d="M29.5 5 C33.8 5 36.5 10.5 36.5 18 V23.5 A2 2 0 0 1 35 25.4 V40.5 A3 3 0 0 1 29 40.5 V25.4 A2 2 0 0 1 27.5 23.5 V7 A2 2 0 0 1 29.5 5 Z"/>
    <path class="dt" d="M29 25.4 H35"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.6 38.2 L38.6 31"/>
    <circle class="s lt" cx="32.9" cy="32.2" r="1.35"/>
    <circle class="s lt" cx="38.3" cy="37" r="1.35"/>
    </g>`,
  pen: { 0: [15.8, 6.6], 2: "M32 6.5 L32 42.2 M36.23 19.89 L32 6.5 L27.77 19.89", 4: [46.4, 6.2] },
  parts: { base: null, fork: "base", knife: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clink", part: "base" },
    { part: "mark", verb: "ring", pivot: [35.6, 34.6], amp: 14, cycles: 2, tone: "none", sfx: "percent", delay: 150 },
  ],
};
