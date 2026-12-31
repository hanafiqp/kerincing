// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "router-x", label: "Router x", group: "Hardware", story: "Lights go out, x shakes no", color: "#DB2777", accent: "#FFC83D",
  body: "plastic", size: 0.9,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <rect x="8.8" y="8" width="3.4" height="21" rx="1.7" fill="#A8175A"/>
    <rect x="35.8" y="8" width="3.4" height="21" rx="1.7" fill="#A8175A"/>
    <g class="dt" opacity=".25">
    <circle cx="24" cy="23" r="2.2" fill="#DB2777"/>
    <path d="M19.05 18.05 A7 7 0 0 1 28.95 18.05" fill="none" stroke="#DB2777" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M15.09 14.09 A12.6 12.6 0 0 1 32.91 14.09" fill="none" stroke="#DB2777" stroke-width="2.6" stroke-linecap="round"/>
    </g>
    <circle data-part="sig1" opacity="0" cx="24" cy="23" r="2.2" fill="#DB2777"/>
    <path data-part="sig2" opacity="0" d="M19.05 18.05 A7 7 0 0 1 28.95 18.05" fill="none" stroke="#DB2777" stroke-width="2.6" stroke-linecap="round"/>
    <path data-part="sig3" opacity="0" d="M15.09 14.09 A12.6 12.6 0 0 1 32.91 14.09" fill="none" stroke="#DB2777" stroke-width="2.6" stroke-linecap="round"/>
    <path class="sh" d="M10 27 H38 A5 5 0 0 1 43 32 V35 A5 5 0 0 1 38 40 H10 A5 5 0 0 1 5 35 V32 A5 5 0 0 1 10 27 Z" fill="#A8175A" transform="translate(0 2)"/>
    <path d="M10 27 H38 A5 5 0 0 1 43 32 V35 A5 5 0 0 1 38 40 H10 A5 5 0 0 1 5 35 V32 A5 5 0 0 1 10 27 Z" fill="#DB2777"/>
    <rect class="hl" x="10" y="29" width="10" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <circle class="dt" cx="29" cy="34" r="1.1" fill="#7CF2B0"/>
    <circle class="dt" cx="33" cy="34" r="1.1" fill="#7CF2B0"/>
    <circle class="dt" cx="37" cy="34" r="1.1" fill="#FCE0EE"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <rect x="8.8" y="8" width="3.4" height="21" rx="1.7"/>
    <rect x="35.8" y="8" width="3.4" height="21" rx="1.7"/>
    <circle data-part="sig1" opacity="0" cx="24" cy="23" r="2.2"/>
    <path data-part="sig2" opacity="0" d="M18.13 17.13 A8.3 8.3 0 0 1 29.87 17.13 L28.03 18.97 A5.7 5.7 0 0 0 19.97 18.97 Z"/>
    <path data-part="sig3" opacity="0" d="M14.17 13.17 A13.9 13.9 0 0 1 33.83 13.17 L31.99 15.01 A11.299999999999999 11.299999999999999 0 0 0 16.01 15.01 Z"/>
    <path d="M10 27 H38 A5 5 0 0 1 43 32 V35 A5 5 0 0 1 38 40 H10 A5 5 0 0 1 5 35 V32 A5 5 0 0 1 10 27 Z"/>
    <circle class="ko dt" cx="30" cy="33.5" r="1.3"/>
    <circle class="ko dt" cx="35" cy="33.5" r="1.3"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <rect class="s" x="8.8" y="8" width="3.4" height="21" rx="1.7"/>
    <rect class="s" x="35.8" y="8" width="3.4" height="21" rx="1.7"/>
    <circle data-part="sig1" opacity="0" class="dot" cx="24" cy="23" r="2.2"/>
    <path data-part="sig2" opacity="0" d="M19.05 18.05 A7 7 0 0 1 28.95 18.05"/>
    <path data-part="sig3" opacity="0" d="M15.09 14.09 A12.6 12.6 0 0 1 32.91 14.09"/>
    <path class="s" d="M10 27 H38 A5 5 0 0 1 43 32 V35 A5 5 0 0 1 38 40 H10 A5 5 0 0 1 5 35 V32 A5 5 0 0 1 10 27 Z"/>
    <circle class="dot dt" cx="30" cy="33.5" r="1.1"/>
    <circle class="dot dt" cx="35" cy="33.5" r="1.1"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 0: "M10.5 9.3 L10.5 27.7", 1: "M37.5 9.3 L37.5 27.7", 5: [6.8, 6.7] },
  parts: { base: null, sig1: "base", sig2: "base", sig3: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "beep", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
