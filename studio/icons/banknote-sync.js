// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "banknote-sync", label: "Banknote sync", group: "Card & cash", story: "Notes fan out, arrows turn", color: "#4CC38A", accent: "#16C1C8",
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
    <path class="sh" d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z" fill="#1494a0" transform="translate(0 1.1)"/>
    <path d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z" fill="#16C1C8"/>
    <path d="M31.08 31.99 A5.22 5.22 0 0 1 40.57 32.99 L38.43 33.68 A2.97 2.97 0 0 0 33.02 33.11 Z" fill="#fff"/>
    <path d="M40.12 37.21 A5.22 5.22 0 0 1 30.63 36.21 L32.77 35.52 A2.97 2.97 0 0 0 38.18 36.09 Z" fill="#fff"/>
    <path d="M36.75 34.18 L42.15 32.21 L39.4 36.14 Z" fill="#fff"/>
    <path d="M34.45 35.02 L29.05 36.99 L31.8 33.06 Z" fill="#fff"/>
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
    <path class="gap" d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z"/>
    <path d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z"/>
    <path class="ko" d="M30.97 31.93 A5.35 5.35 0 0 1 40.69 32.95 L38.31 33.72 A2.85 2.85 0 0 0 33.13 33.18 Z"/>
    <path class="ko" d="M40.23 37.27 A5.35 5.35 0 0 1 30.51 36.25 L32.89 35.48 A2.85 2.85 0 0 0 38.07 36.02 Z"/>
    <path class="ko" d="M36.75 34.18 L42.15 32.21 L39.4 36.14 Z"/>
    <path class="ko" d="M34.45 35.02 L29.05 36.99 L31.8 33.06 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.9"/>
    <path d="M31.75 33.2 A4.1 4.1 0 0 1 39.69 34.89 M39.45 36 A4.1 4.1 0 0 1 31.51 34.31 M41.63 32.17 L39.69 34.89 L37.35 33.59 M29.57 37.03 L31.51 34.31 L33.85 35.61"/>
    </g>`,
  pen: { 0: [71.6, 7.1], 1: [20, 7.3] },
  parts: { base: null, note: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [5, 21.5], amp: 8, cycles: 1, tone: "none", sfx: "rustle", part: "note" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
