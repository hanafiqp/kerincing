// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "loyalty-card-percent", label: "Loyalty card percent", group: "Checkout actions", story: "Card flips, percent tilts", color: "#EC4899", accent: "#9B6BFF", accent2: "#FFC94D",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#7754c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#9B6BFF"/>
    <path d="M32.6 38.2 Q33.71 39.13 34.64 38.01 L38.79 33.04 Q39.71 31.93 38.6 31 L38.6 31 Q37.49 30.07 36.56 31.19 L32.41 36.16 Q31.49 37.27 32.6 38.2 Z" fill="#fff"/>
    <path d="M31.4 32.2 A1.5 1.5 0 1 0 34.4 32.2 A1.5 1.5 0 1 0 31.4 32.2 Z" fill="#fff"/>
    <path d="M36.8 37 A1.5 1.5 0 1 0 39.8 37 A1.5 1.5 0 1 0 36.8 37 Z" fill="#fff"/>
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
    <path class="ko" d="M32.6 38.2 Q33.71 39.13 34.64 38.01 L38.79 33.04 Q39.71 31.93 38.6 31 L38.6 31 Q37.49 30.07 36.56 31.19 L32.41 36.16 Q31.49 37.27 32.6 38.2 Z"/>
    <path class="ko" d="M31.4 32.2 A1.5 1.5 0 1 0 34.4 32.2 A1.5 1.5 0 1 0 31.4 32.2 Z"/>
    <path class="ko" d="M36.8 37 A1.5 1.5 0 1 0 39.8 37 A1.5 1.5 0 1 0 36.8 37 Z"/>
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
    <path d="M32.6 38.2 L38.6 31"/>
    <circle class="s lt" cx="32.9" cy="32.2" r="1.35"/>
    <circle class="s lt" cx="38.3" cy="37" r="1.35"/>
    </g>`,
  pen: { 0: [38.6, 7.4] },
  parts: { base: null, spot3: "base", stamp3: "spot3", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "flap", part: "base" },
    { part: "mark", verb: "ring", pivot: [35.6, 34.6], amp: 14, cycles: 2, tone: "none", sfx: "percent", delay: 150 },
  ],
};
