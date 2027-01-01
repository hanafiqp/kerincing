// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "loyalty-card-search", label: "Loyalty card search", group: "Checkout actions", story: "Card flips, lens looks round", color: "#EC4899", accent: "#46C8FF", accent2: "#FFC94D",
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
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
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
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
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
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [39.8, 7.4], 6: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, spot3: "base", stamp3: "spot3", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "flap", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
