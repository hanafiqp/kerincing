// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cash-register-lock", label: "Cash register lock", group: "Checkout actions", story: "Drawer rings, lock snaps", color: "#3CC4A0", accent: "#FFC83D",
  body: "metal", size: 1.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <rect x="29.5" y="9" width="3" height="5" fill="#24957A"/>
    <rect x="24" y="3.5" width="14" height="6.5" rx="2" fill="#3CC4A0"/>
    <rect class="dt" x="26" y="5.3" width="10" height="2.9" rx="1" fill="#CFF3E9"/>
    <path class="sh" d="M12 13 H36 A3 3 0 0 1 38.9 15.3 L41 29 H7 L9.1 15.3 A3 3 0 0 1 12 13 Z" fill="#24957A" transform="translate(0 1.6)"/>
    <path d="M12 13 H36 A3 3 0 0 1 38.9 15.3 L41 29 H7 L9.1 15.3 A3 3 0 0 1 12 13 Z" fill="#3CC4A0"/>
    <rect class="dt" x="12.5" y="17.5" width="3.5" height="2.6" rx="1" fill="#CFF3E9"/>
    <rect class="dt" x="12.5" y="22.5" width="3.5" height="2.6" rx="1" fill="#CFF3E9"/>
    <rect class="dt" x="17.5" y="17.5" width="3.5" height="2.6" rx="1" fill="#CFF3E9"/>
    <rect class="dt" x="17.5" y="22.5" width="3.5" height="2.6" rx="1" fill="#CFF3E9"/>
    <rect class="dt" x="22.5" y="17.5" width="3.5" height="2.6" rx="1" fill="#CFF3E9"/>
    <rect class="dt" x="22.5" y="22.5" width="3.5" height="2.6" rx="1" fill="#CFF3E9"/>
    <rect class="hl" x="13" y="14.5" width="10" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <rect data-part="key" x="29" y="18" width="6.5" height="6" rx="1.6" fill="#FFC845"/>
    <path class="sh" d="M6 29 H42 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 Z" fill="#24957A" transform="translate(0 2)"/>
    <path d="M6 29 H42 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 Z" fill="#3CC4A0"/>
    <g data-part="drawer">
    <rect x="10" y="32" width="28" height="8" rx="2" fill="#CFF3E9"/>
    <rect class="dt" x="20" y="35" width="8" height="2" rx="1" fill="#3CC4A0"/>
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
    <rect x="29.5" y="9" width="3" height="5"/>
    <rect x="24" y="3.5" width="14" height="6.5" rx="3"/>
    <rect class="ko dt" x="26" y="5.3" width="10" height="2.9" rx="1"/>
    <path d="M12 13 H36 A3 3 0 0 1 38.9 15.3 L41 29 H7 L9.1 15.3 A3 3 0 0 1 12 13 Z"/>
    <rect class="ko dt" x="12.5" y="17.5" width="3.5" height="2.6" rx="1"/>
    <rect class="ko dt" x="12.5" y="22.5" width="3.5" height="2.6" rx="1"/>
    <rect class="ko dt" x="17.5" y="17.5" width="3.5" height="2.6" rx="1"/>
    <rect class="ko dt" x="17.5" y="22.5" width="3.5" height="2.6" rx="1"/>
    <rect class="ko dt" x="22.5" y="17.5" width="3.5" height="2.6" rx="1"/>
    <rect class="ko dt" x="22.5" y="22.5" width="3.5" height="2.6" rx="1"/>
    <rect data-part="key" class="ko" x="29" y="18" width="6.5" height="6" rx="1.6"/>
    <path class="gap" d="M6 29 H42 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 Z"/>
    <path d="M6 29 H42 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 Z"/>
    <g data-part="drawer">
    <rect class="gap" x="10" y="32" width="28" height="8" rx="3"/>
    <rect x="10" y="32" width="28" height="8" rx="3"/>
    <rect class="ko" x="19.5" y="34.6" width="9" height="2.8" rx="1.4"/>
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
    <path d="M31 10 V13"/>
    <rect class="s lt" x="24" y="3.5" width="14" height="6.5" rx="3"/>
    <path class="s" d="M12 13 H36 A3 3 0 0 1 38.9 15.3 L41 29 H7 L9.1 15.3 A3 3 0 0 1 12 13 Z"/>
    <path class="dt" d="M13 19 H24 M13 24 H24"/>
    <rect data-part="key" class="s lt" x="29" y="18" width="6.5" height="6" rx="2.5"/>
    <path class="s" d="M6 29 H42 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 Z"/>
    <g data-part="drawer">
    <rect class="s" x="10" y="32" width="28" height="8" rx="3"/>
    <path d="M21 36 H27"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 2: [29, 6.7], 5: [69.8, 6.9], 6: 0 },
  parts: { base: null, key: "base", drawer: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "press", depth: 1.8, sfx: "jingle", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
