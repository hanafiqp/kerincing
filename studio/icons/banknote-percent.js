// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "banknote-percent", label: "Banknote percent", group: "Card & cash", story: "Notes fan out, percent tilts", color: "#4CC38A", accent: "#9B6BFF",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#7754c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#9B6BFF"/>
    <path d="M32.6 38.2 Q33.71 39.13 34.64 38.01 L38.79 33.04 Q39.71 31.93 38.6 31 L38.6 31 Q37.49 30.07 36.56 31.19 L32.41 36.16 Q31.49 37.27 32.6 38.2 Z" fill="#fff"/>
    <path d="M31.4 32.2 A1.5 1.5 0 1 0 34.4 32.2 A1.5 1.5 0 1 0 31.4 32.2 Z" fill="#fff"/>
    <path d="M36.8 37 A1.5 1.5 0 1 0 39.8 37 A1.5 1.5 0 1 0 36.8 37 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M32.6 38.2 Q33.71 39.13 34.64 38.01 L38.79 33.04 Q39.71 31.93 38.6 31 L38.6 31 Q37.49 30.07 36.56 31.19 L32.41 36.16 Q31.49 37.27 32.6 38.2 Z"/>
    <path class="ko" d="M31.4 32.2 A1.5 1.5 0 1 0 34.4 32.2 A1.5 1.5 0 1 0 31.4 32.2 Z"/>
    <path class="ko" d="M36.8 37 A1.5 1.5 0 1 0 39.8 37 A1.5 1.5 0 1 0 36.8 37 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.6 38.2 L38.6 31"/>
    <circle class="s lt" cx="32.9" cy="32.2" r="1.35"/>
    <circle class="s lt" cx="38.3" cy="37" r="1.35"/>
    </g>`,
  pen: { 0: [71.6, 7.1], 1: [20, 7.3] },
  parts: { base: null, note: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [5, 21.5], amp: 8, cycles: 1, tone: "none", sfx: "rustle", part: "note" },
    { part: "mark", verb: "ring", pivot: [35.6, 34.6], amp: 14, cycles: 2, tone: "none", sfx: "percent", delay: 150 },
  ],
};
