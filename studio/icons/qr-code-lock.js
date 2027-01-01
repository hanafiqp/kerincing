// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "qr-code-lock", label: "QR code lock", group: "Checkout actions", story: "Code scans, lock snaps", color: "#10B981", accent: "#FFC83D",
  body: "ui", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M10 6 H38 A4 4 0 0 1 42 10 V38 A4 4 0 0 1 38 42 H10 A4 4 0 0 1 6 38 V10 A4 4 0 0 1 10 6 Z" fill="#0B8A60" transform="translate(0 2)"/>
    <path d="M10 6 H38 A4 4 0 0 1 42 10 V38 A4 4 0 0 1 38 42 H10 A4 4 0 0 1 6 38 V10 A4 4 0 0 1 10 6 Z" fill="#10B981"/>
    <rect x="9.5" y="9.5" width="29" height="29" rx="2.5" fill="#D1FAE5"/>
    <rect x="12" y="12" width="9" height="9" rx="2" fill="#10B981"/>
    <rect x="14.5" y="14.5" width="4" height="4" rx="1" fill="#D1FAE5"/>
    <rect data-part="f1" x="14.5" y="14.5" width="4" height="4" rx="1" fill="#FFD23F" opacity="0"/>
    <rect x="27" y="12" width="9" height="9" rx="2" fill="#10B981"/>
    <rect x="29.5" y="14.5" width="4" height="4" rx="1" fill="#D1FAE5"/>
    <rect data-part="f2" x="29.5" y="14.5" width="4" height="4" rx="1" fill="#FFD23F" opacity="0"/>
    <rect x="12" y="27" width="9" height="9" rx="2" fill="#10B981"/>
    <rect x="14.5" y="29.5" width="4" height="4" rx="1" fill="#D1FAE5"/>
    <rect data-part="f3" x="14.5" y="29.5" width="4" height="4" rx="1" fill="#FFD23F" opacity="0"/>
    <rect class="dt" x="28" y="28" width="3" height="3" rx=".8" fill="#10B981"/>
    <rect class="dt" x="32.5" y="28" width="3" height="3" rx=".8" fill="#10B981"/>
    <rect class="dt" x="28" y="32.5" width="3" height="3" rx=".8" fill="#10B981"/>
    <rect class="dt" x="32.5" y="32.5" width="3" height="3" rx=".8" fill="#10B981"/>
    <rect class="dt" x="23" y="13" width="3" height="3" rx=".8" fill="#10B981"/>
    <rect class="dt" x="23" y="18" width="3" height="3" rx=".8" fill="#10B981"/>
    <rect class="dt" x="13" y="23" width="3" height="3" rx=".8" fill="#10B981"/>
    <rect class="dt" x="18" y="23" width="3" height="3" rx=".8" fill="#10B981"/>
    <rect class="dt" x="23" y="23" width="3" height="3" rx=".8" fill="#10B981"/>
    <g data-part="beam">
    <rect data-part="beamGlow" x="8" y="10.5" width="32" height="2.4" rx="1.2" fill="#FF4D6D" opacity="0"/>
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
    <path d="M10 6 H38 A4 4 0 0 1 42 10 V38 A4 4 0 0 1 38 42 H10 A4 4 0 0 1 6 38 V10 A4 4 0 0 1 10 6 Z"/>
    <rect class="ko" x="9.5" y="9.5" width="29" height="29" rx="2.5"/>
    <rect x="12" y="12" width="9" height="9" rx="2"/>
    <rect class="ko" x="14.5" y="14.5" width="4" height="4" rx="1"/>
    <rect data-part="f1" x="14.5" y="14.5" width="4" height="4" rx="1" opacity="0"/>
    <rect x="27" y="12" width="9" height="9" rx="2"/>
    <rect class="ko" x="29.5" y="14.5" width="4" height="4" rx="1"/>
    <rect data-part="f2" x="29.5" y="14.5" width="4" height="4" rx="1" opacity="0"/>
    <rect x="12" y="27" width="9" height="9" rx="2"/>
    <rect class="ko" x="14.5" y="29.5" width="4" height="4" rx="1"/>
    <rect data-part="f3" x="14.5" y="29.5" width="4" height="4" rx="1" opacity="0"/>
    <rect class="dt" x="28" y="28" width="3" height="3" rx=".8"/>
    <rect class="dt" x="32.5" y="28" width="3" height="3" rx=".8"/>
    <rect class="dt" x="28" y="32.5" width="3" height="3" rx=".8"/>
    <rect class="dt" x="32.5" y="32.5" width="3" height="3" rx=".8"/>
    <rect class="dt" x="23" y="13" width="3" height="3" rx=".8"/>
    <rect class="dt" x="23" y="18" width="3" height="3" rx=".8"/>
    <rect class="dt" x="13" y="23" width="3" height="3" rx=".8"/>
    <rect class="dt" x="18" y="23" width="3" height="3" rx=".8"/>
    <rect class="dt" x="23" y="23" width="3" height="3" rx=".8"/>
    <g data-part="beam">
    <rect data-part="beamGlow" x="8" y="10.5" width="32" height="2.4" rx="1.2" opacity="0"/>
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
    <path class="s lt" d="M10 6 H38 A4 4 0 0 1 42 10 V38 A4 4 0 0 1 38 42 H10 A4 4 0 0 1 6 38 V10 A4 4 0 0 1 10 6 Z"/>
    <rect class="s" x="12" y="12" width="9" height="9" rx="2"/>
    <rect data-part="f1" class="lit" x="14.2" y="14.2" width="4.6" height="4.6" rx="1" opacity="0"/>
    <rect class="s" x="27" y="12" width="9" height="9" rx="2"/>
    <rect data-part="f2" class="lit" x="29.2" y="14.2" width="4.6" height="4.6" rx="1" opacity="0"/>
    <rect class="s" x="12" y="27" width="9" height="9" rx="2"/>
    <rect data-part="f3" class="lit" x="14.2" y="29.2" width="4.6" height="4.6" rx="1" opacity="0"/>
    <path class="dt" d="M29 29.5 H35 M29 34.5 H31 M23.5 14 V19.5 M14 24 H24"/>
    <g data-part="beam">
    <rect data-part="beamGlow" class="lit" x="8" y="10.5" width="32" height="2.4" rx="1.2" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { base: null, f1: "base", f2: "base", f3: "base", beam: "base", beamGlow: "beam", mark: null, shackle: "mark" },
  motion: [
    { verb: "press", depth: 1.6, sfx: "beep", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
