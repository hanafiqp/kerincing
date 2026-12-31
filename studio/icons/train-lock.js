// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "train-lock", label: "Train lock", group: "Rides", story: "Train pulls in, lock snaps", color: "#2DB36F", accent: "#FFC83D",
  body: "metal", size: 5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="steam">
    <path data-part="puff" d="M29.5 10.5 A3.2 3.2 0 0 1 31.2 4.6 A4 4 0 0 1 38.8 4.2 A3.3 3.3 0 0 1 41 10.5 Z" fill="#F4F7FA" opacity="0"/>
    </g>
    <path class="sh" d="M6 31 V12.5 H5.5 A1.5 1.5 0 0 1 5.5 9.5 H18.5 A1.5 1.5 0 0 1 18.5 12.5 H18 V18 H31 V12 H30.5 A1.5 1.5 0 0 1 30.5 9 H37.5 A1.5 1.5 0 0 1 37.5 12 H37 V18 H38 A4 4 0 0 1 42 22 V29 L44.5 34 A1 1 0 0 1 43.6 35.5 H38.5 V31 Z" fill="#1E8A52" transform="translate(0 1.5)"/>
    <path d="M6 31 V12.5 H5.5 A1.5 1.5 0 0 1 5.5 9.5 H18.5 A1.5 1.5 0 0 1 18.5 12.5 H18 V18 H31 V12 H30.5 A1.5 1.5 0 0 1 30.5 9 H37.5 A1.5 1.5 0 0 1 37.5 12 H37 V18 H38 A4 4 0 0 1 42 22 V29 L44.5 34 A1 1 0 0 1 43.6 35.5 H38.5 V31 Z" fill="#2DB36F"/>
    <path d="M10.5 14.5 H14 A1.5 1.5 0 0 1 15.5 16 V21.5 H9 V16 A1.5 1.5 0 0 1 10.5 14.5 Z" fill="#D2F5E0"/>
    <rect class="dt" x="23" y="18" width="1.8" height="13" fill="#1E8A52"/>
    <rect class="dt" x="29" y="18" width="1.8" height="13" fill="#1E8A52"/>
    <rect class="dt" x="38.6" y="22" width="2.4" height="3.4" rx="1" fill="#FFE6A3"/>
    <rect class="hl" x="20" y="20" width="9" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <g data-part="wheelB">
    <circle cx="12" cy="34" r="5.5" fill="#3A3F4B"/>
    <circle cx="12" cy="34" r="3" fill="#1E8A52"/>
    <circle cx="12" cy="31.2" r="1.3" fill="#D2F5E0"/>
    </g>
    <g data-part="wheelF">
    <circle cx="30" cy="34" r="5.5" fill="#3A3F4B"/>
    <circle cx="30" cy="34" r="3" fill="#1E8A52"/>
    <circle cx="30" cy="31.2" r="1.3" fill="#D2F5E0"/>
    </g>
    <rect class="dt" x="12" y="30.4" width="18" height="1.6" rx=".8" fill="#3A3F4B"/>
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
    <g data-part="steam">
    <path data-part="puff" d="M29.5 10.5 A3.2 3.2 0 0 1 31.2 4.6 A4 4 0 0 1 38.8 4.2 A3.3 3.3 0 0 1 41 10.5 Z" opacity="0"/>
    </g>
    <path d="M6 31 V12.5 H5.5 A1.5 1.5 0 0 1 5.5 9.5 H18.5 A1.5 1.5 0 0 1 18.5 12.5 H18 V18 H31 V12 H30.5 A1.5 1.5 0 0 1 30.5 9 H37.5 A1.5 1.5 0 0 1 37.5 12 H37 V18 H38 A4 4 0 0 1 42 22 V29 L44.5 34 A1 1 0 0 1 43.6 35.5 H38.5 V31 Z"/>
    <path class="ko" d="M10.5 14.5 H14 A1.5 1.5 0 0 1 15.5 16 V21.5 H9 V16 A1.5 1.5 0 0 1 10.5 14.5 Z"/>
    <rect class="ko dt" x="38.6" y="22" width="2.4" height="3.4" rx="1"/>
    <g data-part="wheelB">
    <circle class="gap" cx="12" cy="34" r="5.5"/>
    <circle cx="12" cy="34" r="5.5"/>
    <circle class="ko" cx="12" cy="31.4" r="1.6"/>
    </g>
    <g data-part="wheelF">
    <circle class="gap" cx="30" cy="34" r="5.5"/>
    <circle cx="30" cy="34" r="5.5"/>
    <circle class="ko" cx="30" cy="31.4" r="1.6"/>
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
    <g data-part="steam">
    <path data-part="puff" class="s lt" d="M29.5 10.5 A3.2 3.2 0 0 1 31.2 4.6 A4 4 0 0 1 38.8 4.2 A3.3 3.3 0 0 1 41 10.5 Z" opacity="0"/>
    </g>
    <path class="s" d="M6 31 V12.5 H5.5 A1.5 1.5 0 0 1 5.5 9.5 H18.5 A1.5 1.5 0 0 1 18.5 12.5 H18 V18 H31 V12 H30.5 A1.5 1.5 0 0 1 30.5 9 H37.5 A1.5 1.5 0 0 1 37.5 12 H37 V18 H38 A4 4 0 0 1 42 22 V29 L44.5 34 A1 1 0 0 1 43.6 35.5 H38.5 V31 Z"/>
    <path class="s lt" d="M10.5 14.5 H14 A1.5 1.5 0 0 1 15.5 16 V21.5 H9 V16 A1.5 1.5 0 0 1 10.5 14.5 Z"/>
    <g data-part="wheelB">
    <circle class="s" cx="12" cy="34" r="5"/>
    <circle class="dot" cx="12" cy="31.6" r="1"/>
    </g>
    <g data-part="wheelF">
    <circle class="s" cx="30" cy="34" r="5"/>
    <circle class="dot" cx="30" cy="31.6" r="1"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 1: [51.2, 7.4] },
  parts: { base: null, steam: "base", puff: "steam", wheelB: "base", wheelF: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", by: [0, -1.8], hold: 50, sfx: "train", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
