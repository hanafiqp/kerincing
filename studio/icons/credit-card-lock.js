// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "credit-card-lock", label: "Credit card lock", group: "Basic shopping", story: "Card swipes, lock snaps", color: "#FF6B5B", accent: "#FFC83D",
  body: "plastic", size: 0.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="front">
    <path class="sh" d="M9 11 H39 A4 4 0 0 1 43 15 V33 A4 4 0 0 1 39 37 H9 A4 4 0 0 1 5 33 V15 A4 4 0 0 1 9 11 Z" fill="#D94A3D" transform="translate(0 2)"/>
    <path d="M9 11 H39 A4 4 0 0 1 43 15 V33 A4 4 0 0 1 39 37 H9 A4 4 0 0 1 5 33 V15 A4 4 0 0 1 9 11 Z" fill="#FF6B5B"/>
    <rect x="10" y="17" width="8.5" height="6.5" rx="1.6" fill="#FFC94D"/>
    <rect class="dt" x="10" y="19.6" width="8.5" height="1.2" fill="#D99A1A"/>
    <circle cx="35.5" cy="30" r="3" fill="#FFDAD4"/>
    <rect class="dt" x="10" y="28" width="5" height="2" rx="1" fill="#FFDAD4"/>
    <rect class="dt" x="16.5" y="28" width="5" height="2" rx="1" fill="#FFDAD4"/>
    <rect class="dt" x="23" y="28" width="5" height="2" rx="1" fill="#FFDAD4"/>
    <rect class="hl" x="24" y="14" width="12" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="back" opacity="0">
    <path class="sh" d="M9 11 H39 A4 4 0 0 1 43 15 V33 A4 4 0 0 1 39 37 H9 A4 4 0 0 1 5 33 V15 A4 4 0 0 1 9 11 Z" fill="#D94A3D" transform="translate(0 2)"/>
    <path d="M9 11 H39 A4 4 0 0 1 43 15 V33 A4 4 0 0 1 39 37 H9 A4 4 0 0 1 5 33 V15 A4 4 0 0 1 9 11 Z" fill="#FF6B5B"/>
    <rect x="5" y="15" width="38" height="5.5" fill="#3A4A7A"/>
    <rect x="19" y="25" width="20" height="4.5" rx="1.5" fill="#FFDAD4"/>
    <rect class="dt" x="11" y="25.8" width="4.5" height="3" rx="1" fill="#D94A3D"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="sh" d="M30.7 36 V29.6 A5.3 5.3 0 0 1 41.3 29.6 V36 H38.5 V29.6 A2.5 2.5 0 0 0 33.5 29.6 V36 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.7 36 V29.6 A5.3 5.3 0 0 1 41.3 29.6 V36 H38.5 V29.6 A2.5 2.5 0 0 0 33.5 29.6 V36 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M31.6 31.4 H40.4 A2.6 2.6 0 0 1 43 34 V39.2 A2.6 2.6 0 0 1 40.4 41.8 H31.6 A2.6 2.6 0 0 1 29 39.2 V34 A2.6 2.6 0 0 1 31.6 31.4 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.6 31.4 H40.4 A2.6 2.6 0 0 1 43 34 V39.2 A2.6 2.6 0 0 1 40.4 41.8 H31.6 A2.6 2.6 0 0 1 29 39.2 V34 A2.6 2.6 0 0 1 31.6 31.4 Z" fill="#FFC83D"/>
    <path d="M34.4 36.5 A1.6 1.6 0 1 0 37.6 36.5 A1.6 1.6 0 1 0 34.4 36.5 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="front">
    <path d="M9 11 H39 A4 4 0 0 1 43 15 V33 A4 4 0 0 1 39 37 H9 A4 4 0 0 1 5 33 V15 A4 4 0 0 1 9 11 Z"/>
    <rect class="ko" x="10" y="17" width="8.5" height="6.5" rx="1.8"/>
    <circle class="ko" cx="35.5" cy="30" r="2.8"/>
    <rect class="ko dt" x="10" y="28" width="18" height="2" rx="1"/>
    </g>
    <g data-part="back" opacity="0">
    <path d="M9 11 H39 A4 4 0 0 1 43 15 V33 A4 4 0 0 1 39 37 H9 A4 4 0 0 1 5 33 V15 A4 4 0 0 1 9 11 Z"/>
    <rect class="ko" x="5" y="15" width="38" height="5"/>
    <rect class="ko" x="19" y="25" width="20" height="4.5" rx="1.8"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="gap" d="M30.7 36 V29.6 A5.3 5.3 0 0 1 41.3 29.6 V36 H38.5 V29.6 A2.5 2.5 0 0 0 33.5 29.6 V36 Z"/>
    <path d="M30.7 36 V29.6 A5.3 5.3 0 0 1 41.3 29.6 V36 H38.5 V29.6 A2.5 2.5 0 0 0 33.5 29.6 V36 Z"/>
    </g>
    <path class="gap" d="M31.6 31.4 H40.4 A2.6 2.6 0 0 1 43 34 V39.2 A2.6 2.6 0 0 1 40.4 41.8 H31.6 A2.6 2.6 0 0 1 29 39.2 V34 A2.6 2.6 0 0 1 31.6 31.4 Z"/>
    <path d="M31.6 31.4 H40.4 A2.6 2.6 0 0 1 43 34 V39.2 A2.6 2.6 0 0 1 40.4 41.8 H31.6 A2.6 2.6 0 0 1 29 39.2 V34 A2.6 2.6 0 0 1 31.6 31.4 Z"/>
    <path class="ko" d="M34.3 36.5 A1.7 1.7 0 1 0 37.7 36.5 A1.7 1.7 0 1 0 34.3 36.5 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="front">
    <path class="s" d="M9 11 H39 A4 4 0 0 1 43 15 V33 A4 4 0 0 1 39 37 H9 A4 4 0 0 1 5 33 V15 A4 4 0 0 1 9 11 Z"/>
    <rect class="s lt" x="10" y="17" width="8.5" height="6.5" rx="1.8"/>
    <circle class="dot" cx="35.5" cy="30" r="1.4"/>
    <path class="dt" d="M10.5 29.5 H27"/>
    </g>
    <g data-part="back" opacity="0">
    <path class="s" d="M9 11 H39 A4 4 0 0 1 43 15 V33 A4 4 0 0 1 39 37 H9 A4 4 0 0 1 5 33 V15 A4 4 0 0 1 9 11 Z"/>
    <path d="M5.5 18 H42.5"/>
    <rect class="s lt" x="19" y="24.5" width="20" height="5" rx="2"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M32 33 V29.6 A4 4 0 0 1 40 29.6 V33"/>
    </g>
    <path class="s ac" d="M31.6 31.4 H40.4 A2.6 2.6 0 0 1 43 34 V39.2 A2.6 2.6 0 0 1 40.4 41.8 H31.6 A2.6 2.6 0 0 1 29 39.2 V34 A2.6 2.6 0 0 1 31.6 31.4 Z"/>
    <circle class="dot" cx="36" cy="36.5" r="1.4"/>
    </g>`,
  pen: { 0: [20.6, 7.4], 6: "M20.3 27 L37.7 27" },
  parts: { base: null, front: "base", back: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", by: [5, 0], hold: 50, material: "zip", part: "base", sfx: "touch" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
