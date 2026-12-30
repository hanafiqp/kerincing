// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "fingerprint-lock", label: "Fingerprint lock", group: "Device actions", story: "Finger presses, lock snaps", color: "#14B8A6", accent: "#FFC83D",
  body: "creature", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="pad">
    <path class="sh" d="M10 24 A14 19 0 1 0 38 24 A14 19 0 1 0 10 24 Z" fill="#0E8F81" transform="translate(0 1.6)"/>
    <path d="M10 24 A14 19 0 1 0 38 24 A14 19 0 1 0 10 24 Z" fill="#14B8A6"/>
    <path d="M19.8 31 V25 A4.2 4.2 0 0 1 28.2 25 V29.5 H25.8 V25 A1.8 1.8 0 0 0 22.2 25 V31 Z" fill="#CFF7F1"/>
    <path d="M15.8 36 V25 A8.2 8.2 0 0 1 32.2 25 V33 H29.8 V25 A5.8 5.8 0 0 0 18.2 25 V36 Z" fill="#CFF7F1"/>
    <path d="M11.8 27.5 V25 A12.2 12.2 0 0 1 36.2 25 V29 H33.8 V25 A9.8 9.8 0 0 0 14.2 25 V27.5 Z" fill="#CFF7F1"/>
    <path class="hl" d="M14.5 17 A12 15 0 0 1 19 10.5" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g data-part="scan">
    <rect data-part="beam" x="6" y="5" width="36" height="3" rx="1.5" fill="#FF4D6D" opacity="0"/>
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
    <g data-part="pad">
    <path d="M10 24 A14 19 0 1 0 38 24 A14 19 0 1 0 10 24 Z"/>
    <path class="ko" d="M19.8 31 V25 A4.2 4.2 0 0 1 28.2 25 V29.5 H25.8 V25 A1.8 1.8 0 0 0 22.2 25 V31 Z"/>
    <path class="ko" d="M15.8 36 V25 A8.2 8.2 0 0 1 32.2 25 V33 H29.8 V25 A5.8 5.8 0 0 0 18.2 25 V36 Z"/>
    <path class="ko" d="M11.8 27.5 V25 A12.2 12.2 0 0 1 36.2 25 V29 H33.8 V25 A9.8 9.8 0 0 0 14.2 25 V27.5 Z"/>
    </g>
    <g data-part="scan">
    <rect data-part="beam" class="lit" x="6" y="5" width="36" height="3" rx="1.5" opacity="0"/>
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
    <g data-part="pad">
    <path class="s" d="M10 24 A14 19 0 1 0 38 24 A14 19 0 1 0 10 24 Z"/>
    <path d="M21 31 V25 A3 3 0 0 1 27 25 V29.5"/>
    <path d="M17 36 V25 A7 7 0 0 1 31 25 V33"/>
    <path d="M13 27.5 V25 A11 11 0 0 1 35 25 V29"/>
    </g>
    <g data-part="scan">
    <rect data-part="beam" class="lit" x="6" y="5" width="36" height="3" rx="1.5" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [59.6, 7.2] },
  parts: { base: null, pad: "base", scan: "base", beam: "scan", mark: null, shackle: "mark" },
  motion: [
    { verb: "press", depth: 2, sfx: "query", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
