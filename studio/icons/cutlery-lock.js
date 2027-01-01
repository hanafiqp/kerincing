// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cutlery-lock", label: "Cutlery lock", group: "Kitchen & dining actions", story: "Fork taps, lock snaps", color: "#4C9BF5", accent: "#FFC83D",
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
    <g data-part="shackle">
    <path class="sh" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#FFC83D"/>
    <path d="M34 38.1 A1.6 1.6 0 1 0 37.2 38.1 A1.6 1.6 0 1 0 34 38.1 Z" fill="#fff"/>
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
    <g data-part="shackle">
    <path class="gap" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    </g>
    <path class="gap" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path class="ko" d="M33.9 38.1 A1.7 1.7 0 1 0 37.3 38.1 A1.7 1.7 0 1 0 33.9 38.1 Z"/>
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
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [15.8, 6.6], 2: "M32 6.5 L32 42.2 M36.23 19.89 L32 6.5 L27.77 19.89" },
  parts: { base: null, fork: "base", knife: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clink", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
