// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bank-lock", label: "Bank lock", group: "Work & school", story: "Vault thumps, lock snaps", color: "#16A394", accent: "#FFC83D",
  body: "stone", size: 6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <rect x="10" y="22" width="5" height="14" rx="1.8" fill="#0E7A6E"/>
    <rect x="21.5" y="22" width="5" height="14" rx="1.8" fill="#0E7A6E"/>
    <rect x="33" y="22" width="5" height="14" rx="1.8" fill="#0E7A6E"/>
    <rect class="dt" x="11.8" y="23" width="1.4" height="12" rx=".7" fill="#16A394"/>
    <rect class="dt" x="23.3" y="23" width="1.4" height="12" rx=".7" fill="#16A394"/>
    <rect class="dt" x="34.8" y="23" width="1.4" height="12" rx=".7" fill="#16A394"/>
    <path class="sh" d="M7 39 H41 A2.5 2.5 0 0 1 43.5 41.5 A2.5 2.5 0 0 1 41 44 H7 A2.5 2.5 0 0 1 4.5 41.5 A2.5 2.5 0 0 1 7 39 Z" fill="#0E7A6E" transform="translate(0 1.2)"/>
    <path d="M7 39 H41 A2.5 2.5 0 0 1 43.5 41.5 A2.5 2.5 0 0 1 41 44 H7 A2.5 2.5 0 0 1 4.5 41.5 A2.5 2.5 0 0 1 7 39 Z" fill="#16A394"/>
    <path class="sh" d="M22 4.8 Q24 3.6 26 4.8 L42.6 14 A2 2 0 0 1 43.5 15.7 V17 A2 2 0 0 1 41.5 19 H6.5 A2 2 0 0 1 4.5 17 V15.7 A2 2 0 0 1 5.4 14 Z" fill="#0E7A6E" transform="translate(0 1.4)"/>
    <path d="M22 4.8 Q24 3.6 26 4.8 L42.6 14 A2 2 0 0 1 43.5 15.7 V17 A2 2 0 0 1 41.5 19 H6.5 A2 2 0 0 1 4.5 17 V15.7 A2 2 0 0 1 5.4 14 Z" fill="#16A394"/>
    <rect class="hl" x="14" y="15.8" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <g data-part="coin">
    <path d="M20.4 12.5 A3.6 3.6 0 1 0 27.6 12.5 A3.6 3.6 0 1 0 20.4 12.5 Z" fill="#FFC94D"/>
    <rect class="dt" x="23.3" y="10.5" width="1.4" height="4" rx=".7" fill="#D99A1A"/>
    </g>
    <g data-part="coinBack" opacity="0">
    <path d="M20.4 12.5 A3.6 3.6 0 1 0 27.6 12.5 A3.6 3.6 0 1 0 20.4 12.5 Z" fill="#D99A1A"/>
    <circle class="dt" cx="24" cy="12.5" r="1.4" fill="#FFC94D"/>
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
    <rect x="10" y="22" width="5" height="14" rx="1.8"/>
    <rect x="21.5" y="22" width="5" height="14" rx="1.8"/>
    <rect x="33" y="22" width="5" height="14" rx="1.8"/>
    <path d="M7 39 H41 A2.5 2.5 0 0 1 43.5 41.5 A2.5 2.5 0 0 1 41 44 H7 A2.5 2.5 0 0 1 4.5 41.5 A2.5 2.5 0 0 1 7 39 Z"/>
    <path d="M22 4.8 Q24 3.6 26 4.8 L42.6 14 A2 2 0 0 1 43.5 15.7 V17 A2 2 0 0 1 41.5 19 H6.5 A2 2 0 0 1 4.5 17 V15.7 A2 2 0 0 1 5.4 14 Z"/>
    <g data-part="coin">
    <path class="ko" d="M20.4 12.5 A3.6 3.6 0 1 0 27.6 12.5 A3.6 3.6 0 1 0 20.4 12.5 Z"/>
    <path d="M22 12.5 A2 2 0 1 0 26 12.5 A2 2 0 1 0 22 12.5 Z"/>
    </g>
    <g data-part="coinBack" opacity="0">
    <path class="ko" d="M20.4 12.5 A3.6 3.6 0 1 0 27.6 12.5 A3.6 3.6 0 1 0 20.4 12.5 Z"/>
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
    <rect class="s" x="8.5" y="18" width="31" height="22"/>
    <rect class="s lt" x="15.5" y="19" width="5" height="20"/>
    <rect class="s lt" x="27.5" y="19" width="5" height="20"/>
    <path class="s" d="M7 39 H41 A2.5 2.5 0 0 1 43.5 41.5 A2.5 2.5 0 0 1 41 44 H7 A2.5 2.5 0 0 1 4.5 41.5 A2.5 2.5 0 0 1 7 39 Z"/>
    <path class="s" d="M22 4.8 Q24 3.6 26 4.8 L42.6 14 A2 2 0 0 1 43.5 15.7 V17 A2 2 0 0 1 41.5 19 H6.5 A2 2 0 0 1 4.5 17 V15.7 A2 2 0 0 1 5.4 14 Z"/>
    <g data-part="coin">
    <path class="s lt" d="M20.6 12.5 A3.4 3.4 0 1 0 27.4 12.5 A3.4 3.4 0 1 0 20.6 12.5 Z"/>
    </g>
    <g data-part="coinBack" opacity="0">
    <path class="s lt" d="M20.6 12.5 A3.4 3.4 0 1 0 27.4 12.5 A3.4 3.4 0 1 0 20.6 12.5 Z"/>
    <circle class="dot" cx="24" cy="12.5" r="1"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [90.8, 7.3], 1: "M18 20.3 L18 37.7", 2: "M30 20.3 L30 37.7", 3: "M42.2 41.5 L5.8 41.5", 4: [9.8, 6.5] },
  parts: { base: null, coin: "base", coinBack: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "press", depth: 1.4, sfx: "latch", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
