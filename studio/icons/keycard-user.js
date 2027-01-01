// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "keycard-user", label: "Room keycard user", group: "Room & key actions", story: "Card taps in, face nods", color: "#D6409F", accent: "#20C997",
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
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#20C997"/>
    </g>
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
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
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
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 2: [18.8, 7.4] },
  parts: { base: null, rays: "base", card: "base", lit: "card", mark: null, face: "mark" },
  motion: [
    { verb: "slide", by: [0, -2.4], hold: 50, sfx: "swipe", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
