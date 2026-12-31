// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cutlery-star", label: "Cutlery star", group: "Everyday actions", story: "Fork taps, star twirls", color: "#4C9BF5", accent: "#FFC83D",
  body: "metal", size: 0.3,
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
    <path class="sh" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z" fill="#FFC83D"/>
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
    <path class="gap" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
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
    <path class="s ac" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    </g>`,
  pen: { 0: [15.8, 6.6], 2: "M32 6.5 L32 42.2 M36.23 19.89 L32 6.5 L27.77 19.89" },
  parts: { base: null, fork: "base", knife: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clink", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 35.2], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
