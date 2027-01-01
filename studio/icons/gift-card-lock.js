// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "gift-card-lock", label: "Gift card lock", group: "Checkout actions", story: "Ribbon shakes, lock snaps", color: "#E546A8", accent: "#FFC83D",
  body: "paper", size: 0.1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="card">
    <path d="M12 13 H36 A3 3 0 0 1 39 16 V35 H9 V16 A3 3 0 0 1 12 13 Z" fill="#E546A8"/>
    <rect x="21.5" y="13" width="5" height="22" fill="#FFC94D"/>
    <rect class="dt" x="9" y="20" width="30" height="2.4" fill="#FFC94D" opacity=".8"/>
    <path d="M24 13 C21 8 15.5 8.6 16.5 12 C17.2 14.4 21 14.6 24 13 Z M24 13 C27 8 32.5 8.6 31.5 12 C30.8 14.4 27 14.6 24 13 Z" fill="#FFC94D"/>
    <circle cx="24" cy="13" r="2" fill="#D99A1A"/>
    <rect class="hl" x="12" y="15.5" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <path class="sh" d="M9 26 H39 A3 3 0 0 1 42 29 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 V29 A3 3 0 0 1 9 26 Z" fill="#5A3BD6" transform="translate(0 1.5)"/>
    <path d="M9 26 H39 A3 3 0 0 1 42 29 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 V29 A3 3 0 0 1 9 26 Z" fill="#7C5CFF"/>
    <rect class="dt" x="10" y="36.5" width="10" height="2" rx="1" fill="#FFD6EE" opacity=".7"/>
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
    <g data-part="card">
    <path d="M12 13 H36 A3 3 0 0 1 39 16 V35 H9 V16 A3 3 0 0 1 12 13 Z"/>
    <rect class="ko" x="22.4" y="16" width="3.2" height="19"/>
    <path d="M24 13 C21 8 15.5 8.6 16.5 12 C17.2 14.4 21 14.6 24 13 Z M24 13 C27 8 32.5 8.6 31.5 12 C30.8 14.4 27 14.6 24 13 Z"/>
    <circle class="ko dt" cx="24" cy="13" r="1"/>
    </g>
    <path class="gap" d="M9 26 H39 A3 3 0 0 1 42 29 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 V29 A3 3 0 0 1 9 26 Z"/>
    <path d="M9 26 H39 A3 3 0 0 1 42 29 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 V29 A3 3 0 0 1 9 26 Z"/>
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
    <g data-part="card">
    <path class="s" d="M12 13 H36 A3 3 0 0 1 39 16 V35 H9 V16 A3 3 0 0 1 12 13 Z"/>
    <path d="M24 16 V27"/>
    <path class="s lt" d="M24 13 C21 8 15.5 8.6 16.5 12 C17.2 14.4 21 14.6 24 13 Z M24 13 C27 8 32.5 8.6 31.5 12 C30.8 14.4 27 14.6 24 13 Z"/>
    </g>
    <path class="s lt" d="M9 26 H39 A3 3 0 0 1 42 29 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 V29 A3 3 0 0 1 9 26 Z"/>
    <path class="dt" d="M10.5 38 H18"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [26, 7.1], 3: [68, 7] },
  parts: { base: null, card: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "rustle", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
