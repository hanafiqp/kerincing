// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "car-lock", label: "Car lock", group: "Travel actions", story: "Car idles, lock snaps", color: "#E5484D", accent: "#FFC83D",
  body: "metal", size: 2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M4 26 A4 4 0 0 1 8 22 H10.5 L15 14 A3.5 3.5 0 0 1 18 12.5 H30 A3.5 3.5 0 0 1 32.8 13.9 L38 21.5 L41 22.3 A4 4 0 0 1 44 26.2 V32 A2 2 0 0 1 42 34 H41.5 A7.5 7.5 0 0 0 26.5 34 H21.5 A7.5 7.5 0 0 0 6.5 34 H6 A2 2 0 0 1 4 32 Z" fill="#B42A32" transform="translate(0 1.5)"/>
    <path d="M4 26 A4 4 0 0 1 8 22 H10.5 L15 14 A3.5 3.5 0 0 1 18 12.5 H30 A3.5 3.5 0 0 1 32.8 13.9 L38 21.5 L41 22.3 A4 4 0 0 1 44 26.2 V32 A2 2 0 0 1 42 34 H41.5 A7.5 7.5 0 0 0 26.5 34 H21.5 A7.5 7.5 0 0 0 6.5 34 H6 A2 2 0 0 1 4 32 Z" fill="#E5484D"/>
    <path d="M18 20.5 L20.2 16.7 A1.5 1.5 0 0 1 21.5 16 H29.4 A1.5 1.5 0 0 1 30.6 16.6 L33.3 20.5 Z" fill="#FFD5D6"/>
    <rect class="dt" x="25" y="16" width="1.8" height="4.5" fill="#E5484D"/>
    <rect class="dt" x="20" y="25" width="4" height="1.6" rx=".8" fill="#B42A32"/>
    <rect class="hl" x="8" y="24.5" width="8" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <rect class="dt" x="39.5" y="24.6" width="3.5" height="3" rx="1.2" fill="#FFE6A3"/>
    <rect data-part="lamp" x="39.5" y="24.6" width="3.5" height="3" rx="1.2" fill="#FFD23F" opacity="0"/>
    <g data-part="wheelB">
    <circle cx="14" cy="34" r="4.5" fill="#3A3F4B"/>
    <rect class="dt" x="13.2" y="31" width="1.6" height="6" rx=".8" fill="#FFD5D6"/>
    <rect class="dt" x="11" y="33.2" width="6" height="1.6" rx=".8" fill="#FFD5D6"/>
    </g>
    <g data-part="wheelF">
    <circle cx="34" cy="34" r="4.5" fill="#3A3F4B"/>
    <rect class="dt" x="33.2" y="31" width="1.6" height="6" rx=".8" fill="#FFD5D6"/>
    <rect class="dt" x="31" y="33.2" width="6" height="1.6" rx=".8" fill="#FFD5D6"/>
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
    <path d="M4 26 A4 4 0 0 1 8 22 H10.5 L15 14 A3.5 3.5 0 0 1 18 12.5 H30 A3.5 3.5 0 0 1 32.8 13.9 L38 21.5 L41 22.3 A4 4 0 0 1 44 26.2 V32 A2 2 0 0 1 42 34 H41.5 A7.5 7.5 0 0 0 26.5 34 H21.5 A7.5 7.5 0 0 0 6.5 34 H6 A2 2 0 0 1 4 32 Z"/>
    <path class="ko" d="M17.2 21.5 L19.8 16.3 A1.5 1.5 0 0 1 21.1 15.5 H29.6 A1.5 1.5 0 0 1 30.8 16.1 L34.3 21.5 Z"/>
    <rect class="dt" x="25" y="15.5" width="1.8" height="6"/>
    <rect class="ko dt" x="39.5" y="24.6" width="3.5" height="3" rx="1.2"/>
    <rect data-part="lamp" class="lit" x="39" y="24.2" width="4" height="3.8" rx="1.4" opacity="0"/>
    <g data-part="wheelB">
    <circle cx="14" cy="34" r="4.5"/>
    <circle class="ko" cx="14" cy="34" r="1.6"/>
    <rect class="ko dt" x="13.3" y="29.5" width="1.4" height="2.4"/>
    </g>
    <g data-part="wheelF">
    <circle cx="34" cy="34" r="4.5"/>
    <circle class="ko" cx="34" cy="34" r="1.6"/>
    <rect class="ko dt" x="33.3" y="29.5" width="1.4" height="2.4"/>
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
    <path class="s" d="M4 26 A4 4 0 0 1 8 22 H10.5 L15 14 A3.5 3.5 0 0 1 18 12.5 H30 A3.5 3.5 0 0 1 32.8 13.9 L38 21.5 L41 22.3 A4 4 0 0 1 44 26.2 V32 A3 3 0 0 1 41 35 H7 A3 3 0 0 1 4 32 Z"/>
    <path class="s lt" d="M17.2 21.5 L19.8 16.3 A1.5 1.5 0 0 1 21.1 15.5 H29.6 A1.5 1.5 0 0 1 30.8 16.1 L34.3 21.5 Z"/>
    <circle class="dot" cx="40.5" cy="26" r="1"/>
    <circle data-part="lamp" class="lit" cx="40.5" cy="26" r="2.2" opacity="0"/>
    <g data-part="wheelB">
    <circle class="s lt" cx="14" cy="34" r="5"/>
    <path d="M14 31 V32.5"/>
    </g>
    <g data-part="wheelF">
    <circle class="s lt" cx="34" cy="34" r="5"/>
    <path d="M34 31 V32.5"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [24.2, 7.4], 1: "M33 18.5 L18.5 18.5" },
  parts: { base: null, lamp: "base", wheelB: "base", wheelF: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", by: [-2.4, 0], hold: 50, sfx: "engine", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
