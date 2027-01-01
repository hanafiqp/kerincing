// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "keycard-lock", label: "Room keycard lock", group: "Room & key actions", story: "Card taps in, lock snaps", color: "#D6409F", accent: "#FFC83D",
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
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 2: [18.8, 7.4] },
  parts: { base: null, rays: "base", card: "base", lit: "card", mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", by: [0, -2.4], hold: 50, sfx: "swipe", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
