// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "loyalty-card-lock", label: "Loyalty card lock", group: "Checkout actions", story: "Card flips, lock snaps", color: "#EC4899", accent: "#FFC83D", accent2: "#FFC94D",
  body: "plastic", size: 0.1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M8 10 H40 A4 4 0 0 1 44 14 V34 A4 4 0 0 1 40 38 H8 A4 4 0 0 1 4 34 V14 A4 4 0 0 1 8 10 Z" fill="#BE2A73" transform="translate(0 1.6)"/>
    <path d="M8 10 H40 A4 4 0 0 1 44 14 V34 A4 4 0 0 1 40 38 H8 A4 4 0 0 1 4 34 V14 A4 4 0 0 1 8 10 Z" fill="#EC4899"/>
    <rect x="9" y="15" width="16" height="4" rx="2" fill="#FFE0F0"/>
    <rect class="dt" x="28" y="15.6" width="8" height="2.8" rx="1.4" fill="#FFE0F0" opacity=".6"/>
    <path d="M9 28 A4 4 0 1 0 17 28 A4 4 0 1 0 9 28 Z" fill="#FFC94D"/>
    <path class="dt" d="M13.00 25.00 L13.79 26.91 L15.85 27.07 L14.28 28.42 L14.76 30.43 L13.00 29.35 L11.24 30.43 L11.72 28.42 L10.15 27.07 L12.21 26.91 Z" fill="#D99A1A"/>
    <path d="M20 28 A4 4 0 1 0 28 28 A4 4 0 1 0 20 28 Z" fill="#FFC94D"/>
    <path class="dt" d="M24.00 25.00 L24.79 26.91 L26.85 27.07 L25.28 28.42 L25.76 30.43 L24.00 29.35 L22.24 30.43 L22.72 28.42 L21.15 27.07 L23.21 26.91 Z" fill="#D99A1A"/>
    <g data-part="spot3">
    <path d="M31 28 A4 4 0 1 0 39 28 A4 4 0 1 0 31 28 Z" fill="#FFE0F0"/>
    <g data-part="stamp3" opacity="0">
    <path d="M31 28 A4 4 0 1 0 39 28 A4 4 0 1 0 31 28 Z" fill="#FFC94D"/>
    <path d="M35.00 25.00 L35.79 26.91 L37.85 27.07 L36.28 28.42 L36.76 30.43 L35.00 29.35 L33.24 30.43 L33.72 28.42 L32.15 27.07 L34.21 26.91 Z" fill="#fff"/>
    </g>
    </g>
    <rect class="hl" x="9" y="12.5" width="12" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <path d="M8 10 H40 A4 4 0 0 1 44 14 V34 A4 4 0 0 1 40 38 H8 A4 4 0 0 1 4 34 V14 A4 4 0 0 1 8 10 Z"/>
    <rect class="ko" x="9" y="15" width="16" height="4" rx="2"/>
    <path class="ko" d="M9 28 A4 4 0 1 0 17 28 A4 4 0 1 0 9 28 Z M20 28 A4 4 0 1 0 28 28 A4 4 0 1 0 20 28 Z"/>
    <path d="M13.00 25.00 L13.79 26.91 L15.85 27.07 L14.28 28.42 L14.76 30.43 L13.00 29.35 L11.24 30.43 L11.72 28.42 L10.15 27.07 L12.21 26.91 Z M24.00 25.00 L24.79 26.91 L26.85 27.07 L25.28 28.42 L25.76 30.43 L24.00 29.35 L22.24 30.43 L22.72 28.42 L21.15 27.07 L23.21 26.91 Z"/>
    <g data-part="spot3">
    <path class="ko" d="M31 28 A4 4 0 1 0 39 28 A4 4 0 1 0 31 28 Z"/>
    <g data-part="stamp3" opacity="0">
    <path class="lit" d="M31 28 A4 4 0 1 0 39 28 A4 4 0 1 0 31 28 Z"/>
    <path d="M35.00 25.20 L35.74 26.98 L37.66 27.13 L36.20 28.39 L36.65 30.27 L35.00 29.26 L33.35 30.27 L33.80 28.39 L32.34 27.13 L34.26 26.98 Z"/>
    </g>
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
    <path class="s" d="M8 10 H40 A4 4 0 0 1 44 14 V34 A4 4 0 0 1 40 38 H8 A4 4 0 0 1 4 34 V14 A4 4 0 0 1 8 10 Z"/>
    <path d="M10.5 17 H23.5"/>
    <path class="s a2" d="M9 28 A4 4 0 1 0 17 28 A4 4 0 1 0 9 28 Z"/>
    <path class="s a2" d="M20 28 A4 4 0 1 0 28 28 A4 4 0 1 0 20 28 Z"/>
    <g data-part="spot3">
    <path class="s lt" d="M31 28 A4 4 0 1 0 39 28 A4 4 0 1 0 31 28 Z"/>
    <g data-part="stamp3" opacity="0">
    <path class="s a2" d="M31 28 A4 4 0 1 0 39 28 A4 4 0 1 0 31 28 Z"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [39.8, 7.4] },
  parts: { base: null, spot3: "base", stamp3: "spot3", mark: null, shackle: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "flap", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
