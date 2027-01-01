// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "keycard-sync", label: "Room keycard sync", group: "Room & key actions", story: "Card taps in, arrows turn", color: "#D6409F", accent: "#16C1C8",
  body: "plastic", size: 0.1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="rays" opacity="0" fill="none" stroke="#D6409F" stroke-width="2.6" stroke-linecap="round">
    <path d="M30.4 14.1 A6 6 0 0 1 39.6 14.1"/>
    <path d="M26.6 10.9 A11 11 0 0 1 43.4 10.9"/>
    </g>
    <g data-part="card">
    <path class="sh" d="M9 20 H37 A4 4 0 0 1 41 24 V38 A4 4 0 0 1 37 42 H9 A4 4 0 0 1 5 38 V24 A4 4 0 0 1 9 20 Z" fill="#A52A7A" transform="translate(0 2)"/>
    <path d="M9 20 H37 A4 4 0 0 1 41 24 V38 A4 4 0 0 1 37 42 H9 A4 4 0 0 1 5 38 V24 A4 4 0 0 1 9 20 Z" fill="#D6409F"/>
    <rect class="dt" x="21" y="25" width="15" height="2.2" rx="1.1" fill="#F8CCE7"/>
    <rect class="dt" x="21" y="30" width="11" height="2.2" rx="1.1" fill="#F8CCE7" opacity=".7"/>
    <rect class="dt" x="21" y="35" width="15" height="2.2" rx="1.1" fill="#F8CCE7" opacity=".7"/>
    <path d="M13 24 A3.2 3.2 0 0 1 14.7 29.9 L15.5 35 H10.5 L11.3 29.9 A3.2 3.2 0 0 1 13 24 Z" fill="#F8CCE7"/>
    <path data-part="lit" d="M13 24 A3.2 3.2 0 0 1 14.7 29.9 L15.5 35 H10.5 L11.3 29.9 A3.2 3.2 0 0 1 13 24 Z" fill="#3FD98A" opacity="0"/>
    <rect class="hl" x="9" y="22.5" width="10" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <g data-part="rays" opacity="0">
    <path d="M29.41 13.31 A7.3 7.3 0 0 1 40.59 13.31 L38.60 14.98 A4.7 4.7 0 0 0 31.40 14.98 Z"/>
    <path d="M25.58 10.09 A12.3 12.3 0 0 1 44.42 10.09 L42.43 11.76 A9.7 9.7 0 0 0 27.57 11.76 Z"/>
    </g>
    <g data-part="card">
    <path d="M9 20 H37 A4 4 0 0 1 41 24 V38 A4 4 0 0 1 37 42 H9 A4 4 0 0 1 5 38 V24 A4 4 0 0 1 9 20 Z"/>
    <path class="ko" d="M13 24 A3.2 3.2 0 0 1 14.7 29.9 L15.5 35 H10.5 L11.3 29.9 A3.2 3.2 0 0 1 13 24 Z"/>
    <rect class="ko dt" x="21" y="25" width="15" height="2.2" rx="1.1"/>
    <rect class="ko dt" x="21" y="30" width="11" height="2.2" rx="1.1"/>
    <circle data-part="lit" cx="13" cy="27.2" r="1.5" opacity="0"/>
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
    <g data-part="rays" opacity="0">
    <path d="M30.4 14.1 A6 6 0 0 1 39.6 14.1"/>
    <path d="M26.6 10.9 A11 11 0 0 1 43.4 10.9"/>
    </g>
    <g data-part="card">
    <path class="s" d="M9 20 H37 A4 4 0 0 1 41 24 V38 A4 4 0 0 1 37 42 H9 A4 4 0 0 1 5 38 V24 A4 4 0 0 1 9 20 Z"/>
    <circle class="dot" cx="13" cy="27" r="2"/>
    <path d="M13 28 V33.5"/>
    <path class="dt" d="M22 26 H35 M22 31 H31"/>
    <circle data-part="lit" class="lit" cx="13" cy="27" r="3.2" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.9"/>
    <path d="M31.75 33.2 A4.1 4.1 0 0 1 39.69 34.89 M39.45 36 A4.1 4.1 0 0 1 31.51 34.31 M41.63 32.17 L39.69 34.89 L37.35 33.59 M29.57 37.03 L31.51 34.31 L33.85 35.61"/>
    </g>`,
  pen: { 2: [18.8, 7.4] },
  parts: { base: null, rays: "base", card: "base", lit: "card", mark: null },
  motion: [
    { verb: "slide", by: [0, -2.4], hold: 50, sfx: "swipe", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
