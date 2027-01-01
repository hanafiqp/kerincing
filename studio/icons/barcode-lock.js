// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "barcode-lock", label: "Barcode lock", group: "Checkout actions", story: "Scanner reads, lock snaps", color: "#14B8A6", accent: "#FFC83D",
  body: "paper", size: 0.1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M9 9 H39 A4 4 0 0 1 43 13 V35 A4 4 0 0 1 39 39 H9 A4 4 0 0 1 5 35 V13 A4 4 0 0 1 9 9 Z" fill="#0C8577" transform="translate(0 1.6)"/>
    <path d="M9 9 H39 A4 4 0 0 1 43 13 V35 A4 4 0 0 1 39 39 H9 A4 4 0 0 1 5 35 V13 A4 4 0 0 1 9 9 Z" fill="#14B8A6"/>
    <rect x="8" y="13" width="32" height="18.5" rx="2" fill="#FBFAF4"/>
    <path d="M10.5 15.5 h3.2 v13.5 h-3.2 Z M16.7 15.5 h2.4 v13.5 h-2.4 Z M22.1 15.5 h4.2 v13.5 h-4.2 Z M29.3 15.5 h2.4 v13.5 h-2.4 Z M34.7 15.5 h3 v13.5 h-3 Z" fill="#24304D"/>
    <rect class="dt" x="14.7" y="15.5" width=".8" height="13.5" fill="#24304D"/>
    <rect class="dt" x="20.200000000000003" y="15.5" width=".8" height="13.5" fill="#24304D"/>
    <rect class="dt" x="27.400000000000002" y="15.5" width=".8" height="13.5" fill="#24304D"/>
    <rect class="dt" x="32.800000000000004" y="15.5" width=".8" height="13.5" fill="#24304D"/>
    <rect class="dt" x="11" y="34" width="9" height="1.8" rx=".9" fill="#FBFAF4" opacity=".8"/>
    <rect class="dt" x="23" y="34" width="14" height="1.8" rx=".9" fill="#FBFAF4" opacity=".8"/>
    <rect data-part="flash" x="8" y="13" width="32" height="18.5" rx="2" fill="#fff" opacity="0"/>
    <g data-part="laser">
    <rect class="hl" x="3" y="15.8" width="42" height="4.4" rx="2.2" fill="#FF3B4A" opacity=".25"/>
    <rect x="3" y="17" width="42" height="2" rx="1" fill="#FF3B4A"/>
    </g>
    <rect class="hl" x="10" y="10.6" width="10" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <path d="M9 9 H39 A4 4 0 0 1 43 13 V35 A4 4 0 0 1 39 39 H9 A4 4 0 0 1 5 35 V13 A4 4 0 0 1 9 9 Z"/>
    <rect class="ko" x="8" y="13" width="32" height="18.5" rx="2"/>
    <path d="M10.5 15.5 h3.2 v13.5 h-3.2 Z M16.7 15.5 h2.4 v13.5 h-2.4 Z M22.1 15.5 h4.2 v13.5 h-4.2 Z M29.3 15.5 h2.4 v13.5 h-2.4 Z M34.7 15.5 h3 v13.5 h-3 Z"/>
    <rect class="ko dt" x="11" y="34" width="26" height="1.8" rx=".9"/>
    <rect data-part="flash" class="lit" x="8" y="13" width="32" height="18.5" rx="2" opacity="0"/>
    <g data-part="laser">
    <rect class="gap" x="3" y="16.8" width="42" height="2.4" rx="1.2"/>
    <rect x="3" y="16.8" width="42" height="2.4" rx="1.2"/>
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
    <path class="s" d="M9 9 H39 A4 4 0 0 1 43 13 V35 A4 4 0 0 1 39 39 H9 A4 4 0 0 1 5 35 V13 A4 4 0 0 1 9 9 Z"/>
    <rect class="s lt" x="8" y="13" width="32" height="18.5" rx="2.5"/>
    <path d="M13 16.5 V28 M19 16.5 V28 M25 16.5 V28 M32 16.5 V28"/>
    <rect data-part="flash" class="lit" x="8" y="13" width="32" height="18.5" rx="2.5" opacity="0"/>
    <g data-part="laser">
    <rect class="lit" x="2.5" y="16.5" width="43" height="3" rx="1.5"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { base: null, flash: "base", laser: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", by: [0, 1.6], hold: 50, sfx: "beep", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
