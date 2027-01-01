// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "loyalty-card-gift", label: "Loyalty card gift", group: "Checkout actions", story: "Card flips, bow wiggles", color: "#EC4899", accent: "#FFC83D", accent2: "#FFC94D",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M35.6 32.2 Q36.19 31.64 35.63 31.05 L34.85 30.23 Q34.29 29.64 33.7 30.2 L33.7 30.2 Q33.11 30.76 33.67 31.35 L34.45 32.17 Q35.01 32.76 35.6 32.2 Z" fill="#fff"/>
    <path d="M35.6 32.2 Q36.19 32.76 36.75 32.17 L37.53 31.35 Q38.09 30.76 37.5 30.2 L37.5 30.2 Q36.91 29.64 36.35 30.23 L35.57 31.05 Q35.01 31.64 35.6 32.2 Z" fill="#fff"/>
    <path d="M31.8 32.4 H39.4 A.6 .6 0 0 1 40 33 V34.1 A.6 .6 0 0 1 39.4 34.7 H31.8 A.6 .6 0 0 1 31.2 34.1 V33 A.6 .6 0 0 1 31.8 32.4 Z" fill="#fff"/>
    <path d="M31.9 35.7 Q31.9 35.5 32.1 35.5 L39.1 35.5 Q39.3 35.5 39.3 35.7 L39.3 38 Q39.3 39.1 38.2 39.1 L33 39.1 Q31.9 39.1 31.9 38 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M35.6 32.2 Q36.19 31.64 35.63 31.05 L34.85 30.23 Q34.29 29.64 33.7 30.2 L33.7 30.2 Q33.11 30.76 33.67 31.35 L34.45 32.17 Q35.01 32.76 35.6 32.2 Z"/>
    <path class="ko" d="M35.6 32.2 Q36.19 32.76 36.75 32.17 L37.53 31.35 Q38.09 30.76 37.5 30.2 L37.5 30.2 Q36.91 29.64 36.35 30.23 L35.57 31.05 Q35.01 31.64 35.6 32.2 Z"/>
    <path class="ko" d="M31.8 32.4 H39.4 A.6 .6 0 0 1 40 33 V34.1 A.6 .6 0 0 1 39.4 34.7 H31.8 A.6 .6 0 0 1 31.2 34.1 V33 A.6 .6 0 0 1 31.8 32.4 Z"/>
    <path class="ko" d="M31.9 35.7 Q31.9 35.5 32.1 35.5 L39.1 35.5 Q39.3 35.5 39.3 35.7 L39.3 38 Q39.3 39.1 38.2 39.1 L33 39.1 Q31.9 39.1 31.9 38 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M31.8 32.4 H39.4 A.6 .6 0 0 1 40 33 V34.1 A.6 .6 0 0 1 39.4 34.7 H31.8 A.6 .6 0 0 1 31.2 34.1 V33 A.6 .6 0 0 1 31.8 32.4 Z"/>
    <path class="s lt" d="M31.9 35.7 Q31.9 35.5 32.1 35.5 L39.1 35.5 Q39.3 35.5 39.3 35.7 L39.3 38 Q39.3 39.1 38.2 39.1 L33 39.1 Q31.9 39.1 31.9 38 Z"/>
    <path d="M35.6 32.2 L33.7 30.2 M35.6 32.2 L37.5 30.2"/>
    </g>`,
  pen: { 0: [38.6, 7.4] },
  parts: { base: null, spot3: "base", stamp3: "spot3", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "flap", part: "base" },
    { part: "mark", verb: "ring", pivot: [35.6, 34.6], amp: 9, cycles: 2, tone: "none", sfx: "sparkle", delay: 150 },
  ],
};
