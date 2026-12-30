// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "keyboard-lock", label: "Keyboard lock", group: "Device actions", story: "Keys clatter, lock snaps", color: "#F472B6", accent: "#FFC83D",
  body: "plastic", size: 0.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M8 13 H40 A4 4 0 0 1 44 17 V33 A4 4 0 0 1 40 37 H8 A4 4 0 0 1 4 33 V17 A4 4 0 0 1 8 13 Z" fill="#C94C8E" transform="translate(0 1.6)"/>
    <path d="M8 13 H40 A4 4 0 0 1 44 17 V33 A4 4 0 0 1 40 37 H8 A4 4 0 0 1 4 33 V17 A4 4 0 0 1 8 13 Z" fill="#F472B6"/>
    <rect data-part="keyA" fill="#FFE3F1" x="8" y="17.5" width="8" height="6" rx="1.8"/>
    <rect data-part="keyB" fill="#FFE3F1" x="20" y="17.5" width="8" height="6" rx="1.8"/>
    <rect data-part="keyC" fill="#FFE3F1" x="32" y="17.5" width="8" height="6" rx="1.8"/>
    <rect data-part="space" x="15" y="26.5" width="18" height="6" rx="1.8" fill="#FFE3F1"/>
    <rect class="dt" fill="#FFE3F1" x="8" y="26.5" width="4" height="6" rx="1.4"/>
    <rect class="dt" fill="#FFE3F1" x="36" y="26.5" width="4" height="6" rx="1.4"/>
    <rect class="hl" x="9" y="14.8" width="10" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <path d="M8 13 H40 A4 4 0 0 1 44 17 V33 A4 4 0 0 1 40 37 H8 A4 4 0 0 1 4 33 V17 A4 4 0 0 1 8 13 Z"/>
    <rect data-part="keyA" class="ko" x="8" y="17.5" width="8" height="6" rx="1.8"/>
    <rect data-part="keyB" class="ko" x="20" y="17.5" width="8" height="6" rx="1.8"/>
    <rect data-part="keyC" class="ko" x="32" y="17.5" width="8" height="6" rx="1.8"/>
    <rect data-part="space" class="ko" x="15" y="26.5" width="18" height="6" rx="1.8"/>
    <rect class="ko dt" x="8" y="26.5" width="4" height="6" rx="1.4"/>
    <rect class="ko dt" x="36" y="26.5" width="4" height="6" rx="1.4"/>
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
    <path class="s" d="M8 13 H40 A4 4 0 0 1 44 17 V33 A4 4 0 0 1 40 37 H8 A4 4 0 0 1 4 33 V17 A4 4 0 0 1 8 13 Z"/>
    <rect data-part="keyA" class="s lt" x="8" y="17.5" width="8" height="6" rx="1.8"/>
    <rect data-part="keyB" class="s lt" x="20" y="17.5" width="8" height="6" rx="1.8"/>
    <rect data-part="keyC" class="s lt" x="32" y="17.5" width="8" height="6" rx="1.8"/>
    <rect data-part="space" class="s lt" x="15" y="26.5" width="18" height="6" rx="1.8"/>
    <rect class="s lt dt" x="8" y="26.5" width="4" height="6" rx="1.4"/>
    <rect class="s lt dt" x="36" y="26.5" width="4" height="6" rx="1.4"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [39.8, 7.4], 1: "M9.3 20.5 L14.7 20.5", 2: "M21.3 20.5 L26.7 20.5", 3: "M33.3 20.5 L38.7 20.5", 4: "M16.3 29.5 L31.7 29.5" },
  parts: { base: null, keyA: "base", keyB: "base", keyC: "base", space: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", by: [0, 1.6], hold: 50, sfx: "typing", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
