// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "battery-lock", label: "Battery lock", group: "Device states", story: "Cells fill up, lock snaps", color: "#84CC16", accent: "#FFC83D",
  body: "metal", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M9 13 H35 A5 5 0 0 1 40 18 V19 H42 A2 2 0 0 1 44 21 V27 A2 2 0 0 1 42 29 H40 V30 A5 5 0 0 1 35 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z" fill="#5F9A0B" transform="translate(0 2)"/>
    <path d="M9 13 H35 A5 5 0 0 1 40 18 V19 H42 A2 2 0 0 1 44 21 V27 A2 2 0 0 1 42 29 H40 V30 A5 5 0 0 1 35 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z" fill="#84CC16"/>
    <rect x="7.5" y="16.5" width="29" height="15" rx="3" fill="#EAF8CF"/>
    <rect data-part="cell1" fill="#65A30D" x="10" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    <rect data-part="cell2" fill="#65A30D" x="19" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    <rect data-part="cell3" fill="#65A30D" x="28" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    <rect class="hl" x="9" y="14.2" width="10" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <path d="M9 13 H35 A5 5 0 0 1 40 18 V19 H42 A2 2 0 0 1 44 21 V27 A2 2 0 0 1 42 29 H40 V30 A5 5 0 0 1 35 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z"/>
    <rect class="ko" x="7.5" y="16.5" width="29" height="15" rx="3"/>
    <rect data-part="cell1" x="10" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    <rect data-part="cell2" x="19" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    <rect data-part="cell3" x="28" y="19.5" width="6" height="9" rx="2" opacity="0"/>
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
    <path class="s" d="M9 13 H35 A5 5 0 0 1 40 18 V19 H42 A2 2 0 0 1 44 21 V27 A2 2 0 0 1 42 29 H40 V30 A5 5 0 0 1 35 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z"/>
    <rect class="s lt" x="7.5" y="16.5" width="29" height="15" rx="3"/>
    <rect data-part="cell1" class="s" x="10" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    <rect data-part="cell2" class="s" x="19" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    <rect data-part="cell3" class="s" x="28" y="19.5" width="6" height="9" rx="2" opacity="0"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [17, 7.4], 1: 0 },
  parts: { base: null, cell1: "base", cell2: "base", cell3: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "charge", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
