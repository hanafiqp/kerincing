// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "banknote-lock", label: "Banknote lock", group: "Card & cash", story: "Notes fan out, lock snaps", color: "#4CC38A", accent: "#FFC83D",
  body: "paper", size: 0.5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M11 19 H40 A3 3 0 0 1 43 22 V35 A3 3 0 0 1 40 38 H11 A3 3 0 0 1 8 35 V22 A3 3 0 0 1 11 19 Z" fill="#2E9C66" transform="translate(0 1.5)"/>
    <path d="M11 19 H40 A3 3 0 0 1 43 22 V35 A3 3 0 0 1 40 38 H11 A3 3 0 0 1 8 35 V22 A3 3 0 0 1 11 19 Z" fill="#36A874"/>
    <g data-part="note">
    <path class="sh" d="M8 11 H37 A3 3 0 0 1 40 14 V29 A3 3 0 0 1 37 32 H8 A3 3 0 0 1 5 29 V14 A3 3 0 0 1 8 11 Z" fill="#2E9C66" transform="translate(0 1.5)"/>
    <path d="M8 11 H37 A3 3 0 0 1 40 14 V29 A3 3 0 0 1 37 32 H8 A3 3 0 0 1 5 29 V14 A3 3 0 0 1 8 11 Z" fill="#4CC38A"/>
    <rect class="dt" x="8" y="14" width="29" height="15" rx="1.6" fill="none" stroke="#CFF5E1" stroke-opacity=".7" stroke-width="1.2"/>
    <circle cx="22.5" cy="21.5" r="5" fill="#CFF5E1"/>
    <circle class="dt" cx="22.5" cy="21.5" r="2.4" fill="#4CC38A"/>
    <g fill="#CFF5E1">
    <circle class="dt" cx="11" cy="17" r="1.4"/>
    <circle class="dt" cx="34" cy="26" r="1.4"/>
    </g>
    <rect class="hl" x="9" y="12.6" width="7" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <path d="M11 19 H40 A3 3 0 0 1 43 22 V35 A3 3 0 0 1 40 38 H11 A3 3 0 0 1 8 35 V22 A3 3 0 0 1 11 19 Z"/>
    <g data-part="note">
    <path class="gap" d="M8 11 H37 A3 3 0 0 1 40 14 V29 A3 3 0 0 1 37 32 H8 A3 3 0 0 1 5 29 V14 A3 3 0 0 1 8 11 Z"/>
    <path d="M8 11 H37 A3 3 0 0 1 40 14 V29 A3 3 0 0 1 37 32 H8 A3 3 0 0 1 5 29 V14 A3 3 0 0 1 8 11 Z"/>
    <circle class="ko" cx="22.5" cy="21.5" r="4.6"/>
    <circle class="ko dt" cx="11" cy="17" r="1.4"/>
    <circle class="ko dt" cx="34" cy="26" r="1.4"/>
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
    <path class="s" d="M11 19 H40 A3 3 0 0 1 43 22 V35 A3 3 0 0 1 40 38 H11 A3 3 0 0 1 8 35 V22 A3 3 0 0 1 11 19 Z"/>
    <g data-part="note">
    <path class="s" d="M8 11 H37 A3 3 0 0 1 40 14 V29 A3 3 0 0 1 37 32 H8 A3 3 0 0 1 5 29 V14 A3 3 0 0 1 8 11 Z"/>
    <circle class="s lt" cx="22.5" cy="21.5" r="4.5"/>
    <path class="dt" d="M10 17 H12 M33 26 H35"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [70.4, 7.1], 1: [20, 7.3] },
  parts: { base: null, note: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "ring", pivot: [5, 21.5], amp: 8, cycles: 1, tone: "none", sfx: "rustle", part: "note" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
