// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cpu-lock", label: "Cpu lock", group: "Hardware", story: "Chip clicks, lock snaps", color: "#22B07D", accent: "#FFC83D",
  body: "metal", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="chip">
    <g fill="#F2B33D">
    <rect x="14.4" y="4" width="3.2" height="40" rx="1.6"/>
    <rect x="4" y="14.4" width="40" height="3.2" rx="1.6"/>
    <rect x="22.4" y="4" width="3.2" height="40" rx="1.6"/>
    <rect x="4" y="22.4" width="40" height="3.2" rx="1.6"/>
    <rect x="30.4" y="4" width="3.2" height="40" rx="1.6"/>
    <rect x="4" y="30.4" width="40" height="3.2" rx="1.6"/>
    </g>
    <path class="sh" d="M14 9 H34 A5 5 0 0 1 39 14 V34 A5 5 0 0 1 34 39 H14 A5 5 0 0 1 9 34 V14 A5 5 0 0 1 14 9 Z" fill="#14805A" transform="translate(0 1.6)"/>
    <path d="M14 9 H34 A5 5 0 0 1 39 14 V34 A5 5 0 0 1 34 39 H14 A5 5 0 0 1 9 34 V14 A5 5 0 0 1 14 9 Z" fill="#22B07D"/>
    <rect x="16" y="16" width="16" height="16" rx="2.5" fill="#D8F7EA"/>
    <rect data-part="glow" x="16" y="16" width="16" height="16" rx="2.5" fill="#FFD65C" opacity="0"/>
    <circle class="dt" cx="13.6" cy="34.4" r="1.4" fill="#D8F7EA"/>
    <rect class="hl" x="14" y="11.2" width="9" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <g data-part="chip">
    <g>
    <rect x="14.4" y="4" width="3.2" height="40" rx="1.6"/>
    <rect x="4" y="14.4" width="40" height="3.2" rx="1.6"/>
    <rect x="22.4" y="4" width="3.2" height="40" rx="1.6"/>
    <rect x="4" y="22.4" width="40" height="3.2" rx="1.6"/>
    <rect x="30.4" y="4" width="3.2" height="40" rx="1.6"/>
    <rect x="4" y="30.4" width="40" height="3.2" rx="1.6"/>
    </g>
    <path d="M14 9 H34 A5 5 0 0 1 39 14 V34 A5 5 0 0 1 34 39 H14 A5 5 0 0 1 9 34 V14 A5 5 0 0 1 14 9 Z"/>
    <rect class="ko" x="16" y="16" width="16" height="16" rx="2.5"/>
    <rect data-part="glow" x="19" y="19" width="10" height="10" rx="2" opacity="0"/>
    <circle class="ko dt" cx="13.6" cy="34.4" r="1.4"/>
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
    <g data-part="chip">
    <path d="M16 4.5 V9 M16 39 V43.5 M4.5 16 H9 M39 16 H43.5 M24 4.5 V9 M24 39 V43.5 M4.5 24 H9 M39 24 H43.5 M32 4.5 V9 M32 39 V43.5 M4.5 32 H9 M39 32 H43.5"/>
    <path class="s" d="M14 9 H34 A5 5 0 0 1 39 14 V34 A5 5 0 0 1 34 39 H14 A5 5 0 0 1 9 34 V14 A5 5 0 0 1 14 9 Z"/>
    <rect class="s lt" x="16" y="16" width="16" height="16" rx="2.5"/>
    <rect data-part="glow" class="lit" x="17" y="17" width="14" height="14" rx="1.8" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 2: [3.2, 6.2] },
  parts: { base: null, chip: "base", glow: "chip", mark: null, shackle: "mark" },
  motion: [
    { verb: "press", depth: 1.4, sfx: "click", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
