// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sd-card-lock", label: "SD card lock", group: "Device actions", story: "Card clicks in, lock snaps", color: "#4F7BFF", accent: "#FFC83D", accent2: "#FFC940",
  body: "plastic", size: 0.15,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="card">
    <rect class="dt" x="8.5" y="22" width="3" height="5" rx="1" fill="#3257D6"/>
    <path class="sh" d="M14 6 H29 L38 15 V40 A4 4 0 0 1 34 44 H14 A4 4 0 0 1 10 40 V10 A4 4 0 0 1 14 6 Z" fill="#3257D6" transform="translate(0 1.6)"/>
    <path d="M14 6 H29 L38 15 V40 A4 4 0 0 1 34 44 H14 A4 4 0 0 1 10 40 V10 A4 4 0 0 1 14 6 Z" fill="#4F7BFF"/>
    <rect x="14" y="10" width="15" height="7" rx="1.5" fill="#FFC940"/>
    <rect class="dt" x="17.4" y="10" width="1.2" height="7" fill="#D99A1A"/>
    <rect class="dt" x="21" y="10" width="1.2" height="7" fill="#D99A1A"/>
    <rect class="dt" x="24.6" y="10" width="1.2" height="7" fill="#D99A1A"/>
    <rect x="14" y="21" width="20" height="19" rx="2.5" fill="#DDE6FF"/>
    <rect class="dt" x="17" y="25" width="10" height="2" rx="1" fill="#4F7BFF" opacity=".5"/>
    <rect data-part="flash" x="14" y="21" width="20" height="19" rx="2.5" fill="#fff" opacity="0"/>
    <rect class="hl" x="31" y="18" width="4" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <g data-part="card">
    <path d="M14 6 H29 L38 15 V40 A4 4 0 0 1 34 44 H14 A4 4 0 0 1 10 40 V10 A4 4 0 0 1 14 6 Z"/>
    <rect class="ko" x="14" y="10" width="15" height="7" rx="1.5"/>
    <rect class="dt" x="18" y="10" width="1.6" height="7"/>
    <rect class="dt" x="23" y="10" width="1.6" height="7"/>
    <rect class="ko" x="14" y="21" width="20" height="19" rx="2.5"/>
    <rect data-part="flash" x="17" y="24" width="14" height="13" rx="2" opacity="0"/>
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
    <g data-part="card">
    <path class="s" d="M14 6 H29 L38 15 V40 A4 4 0 0 1 34 44 H14 A4 4 0 0 1 10 40 V10 A4 4 0 0 1 14 6 Z"/>
    <rect class="s a2" x="14" y="10" width="15" height="7" rx="1.5"/>
    <rect class="s lt" x="14" y="21" width="20" height="19" rx="2.5"/>
    <path class="dt" d="M17.5 26 H27"/>
    <rect data-part="flash" class="lit" x="14" y="21" width="20" height="19" rx="2.5" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [18.2, 7.4] },
  parts: { base: null, card: "base", flash: "card", mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "click", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
