// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "banknote-search", label: "Banknote search", group: "Card & cash", story: "Notes fan out, lens looks round", color: "#4CC38A", accent: "#46C8FF",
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
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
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
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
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
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [70.4, 7.1], 1: [20, 7.3], 4: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, note: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [5, 21.5], amp: 8, cycles: 1, tone: "none", sfx: "rustle", part: "note" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
