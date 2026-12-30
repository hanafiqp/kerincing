// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mouse-lock", label: "Mouse lock", group: "Device actions", story: "Mouse clicks, lock snaps", color: "#4ADBA6", accent: "#FFC83D",
  body: "plastic", size: 0.5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M24 5 C31.5 5 36 10.5 36 19 V31 C36 39 31 44 24 44 C17 44 12 39 12 31 V19 C12 10.5 16.5 5 24 5 Z" fill="#22B07E" transform="translate(0 2)"/>
    <path d="M24 5 C31.5 5 36 10.5 36 19 V31 C36 39 31 44 24 44 C17 44 12 39 12 31 V19 C12 10.5 16.5 5 24 5 Z" fill="#4ADBA6"/>
    <path class="dt" d="M24 5 V10 M24 19 V23.5 M13 23.5 H35" fill="none" stroke="#22B07E" stroke-width="1.6" stroke-linecap="round"/>
    <g data-part="left">
    <path d="M21 7 C16.5 7.6 13.8 11.5 13.8 19 V20 A2 2 0 0 0 15.8 22 H19 A2 2 0 0 0 21 20 Z" fill="#4ADBA6"/>
    <path data-part="leftGlow" d="M21 7 C16.5 7.6 13.8 11.5 13.8 19 V20 A2 2 0 0 0 15.8 22 H19 A2 2 0 0 0 21 20 Z" fill="#38BDF8" opacity="0"/>
    </g>
    <rect class="sh" x="21.5" y="10" width="5" height="9.5" rx="2.5" fill="#22B07E"/>
    <rect data-part="wheel" x="22" y="10.5" width="4" height="8" rx="2" fill="#38BDF8"/>
    <rect class="hl" x="27.5" y="9" width="5" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <path d="M24 5 C31.5 5 36 10.5 36 19 V31 C36 39 31 44 24 44 C17 44 12 39 12 31 V19 C12 10.5 16.5 5 24 5 Z"/>
    <rect class="ko dt" x="24" y="21.8" width="12" height="1.4" rx=".7"/>
    <g data-part="left">
    <path class="gap" d="M23 5 C16.5 5.3 12 10.5 12 19 V22.5 H23 Z"/>
    <path d="M23 5 C16.5 5.3 12 10.5 12 19 V22.5 H23 Z"/>
    <path data-part="leftGlow" class="lit" d="M21 7 C16.5 7.6 13.8 11.5 13.8 19 V20 A2 2 0 0 0 15.8 22 H19 A2 2 0 0 0 21 20 Z" opacity="0"/>
    </g>
    <g data-part="wheel">
    <rect class="gap" x="22" y="10.5" width="4" height="8" rx="2"/>
    <rect x="22" y="10.5" width="4" height="8" rx="2"/>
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
    <path class="s" d="M24 5 C31.5 5 36 10.5 36 19 V31 C36 39 31 44 24 44 C17 44 12 39 12 31 V19 C12 10.5 16.5 5 24 5 Z"/>
    <path d="M24 23 H35.6"/>
    <g data-part="left">
    <path d="M24 20.5 V23 H12.4"/>
    <path data-part="leftGlow" class="lit" d="M21 7 C16.5 7.6 13.8 11.5 13.8 19 V20 A2 2 0 0 0 15.8 22 H19 A2 2 0 0 0 21 20 Z" opacity="0"/>
    </g>
    <rect data-part="wheel" class="s lt" x="22" y="10.5" width="4" height="8" rx="2"/>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [10.4, 7.3], 4: "M24 11.8 L24 17.2" },
  parts: { base: null, left: "base", leftGlow: "left", wheel: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "press", depth: 1.6, sfx: "click", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
