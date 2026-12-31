// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "credit-card-settings", label: "Credit card settings", group: "Card & cash", story: "Card swipes, gear turns", color: "#FF6B5B", accent: "#B98CFF",
  body: "plastic", size: 0.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="front">
    <path class="sh" d="M9 11 H39 A4 4 0 0 1 43 15 V33 A4 4 0 0 1 39 37 H9 A4 4 0 0 1 5 33 V15 A4 4 0 0 1 9 11 Z" fill="#D94A3D" transform="translate(0 2)"/>
    <path d="M9 11 H39 A4 4 0 0 1 43 15 V33 A4 4 0 0 1 39 37 H9 A4 4 0 0 1 5 33 V15 A4 4 0 0 1 9 11 Z" fill="#FF6B5B"/>
    <rect x="10" y="17" width="8.5" height="6.5" rx="1.6" fill="#FFC94D"/>
    <rect class="dt" x="10" y="19.6" width="8.5" height="1.2" fill="#D99A1A"/>
    <circle cx="35.5" cy="30" r="3" fill="#FFDAD4"/>
    <rect class="dt" x="10" y="28" width="5" height="2" rx="1" fill="#FFDAD4"/>
    <rect class="dt" x="16.5" y="28" width="5" height="2" rx="1" fill="#FFDAD4"/>
    <rect class="dt" x="23" y="28" width="5" height="2" rx="1" fill="#FFDAD4"/>
    <rect class="hl" x="24" y="14" width="12" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="back" opacity="0">
    <path class="sh" d="M9 11 H39 A4 4 0 0 1 43 15 V33 A4 4 0 0 1 39 37 H9 A4 4 0 0 1 5 33 V15 A4 4 0 0 1 9 11 Z" fill="#D94A3D" transform="translate(0 2)"/>
    <path d="M9 11 H39 A4 4 0 0 1 43 15 V33 A4 4 0 0 1 39 37 H9 A4 4 0 0 1 5 33 V15 A4 4 0 0 1 9 11 Z" fill="#FF6B5B"/>
    <rect x="5" y="15" width="38" height="5.5" fill="#3A4A7A"/>
    <rect x="19" y="25" width="20" height="4.5" rx="1.5" fill="#FFDAD4"/>
    <rect class="dt" x="11" y="25.8" width="4.5" height="3" rx="1" fill="#D94A3D"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M43.1 31.32 L45.49 31.54 L45.49 34.46 L43.1 34.68 L42.21 36.83 L43.74 38.68 L41.68 40.74 L39.83 39.21 L37.68 40.1 L37.46 42.49 L34.54 42.49 L34.32 40.1 L32.17 39.21 L30.32 40.74 L28.26 38.68 L29.79 36.83 L28.9 34.68 L26.51 34.46 L26.51 31.54 L28.9 31.32 L29.79 29.17 L28.26 27.32 L30.32 25.26 L32.17 26.79 L34.32 25.9 L34.54 23.51 L37.46 23.51 L37.68 25.9 L39.83 26.79 L41.68 25.26 L43.74 27.32 L42.21 29.17 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M43.1 31.32 L45.49 31.54 L45.49 34.46 L43.1 34.68 L42.21 36.83 L43.74 38.68 L41.68 40.74 L39.83 39.21 L37.68 40.1 L37.46 42.49 L34.54 42.49 L34.32 40.1 L32.17 39.21 L30.32 40.74 L28.26 38.68 L29.79 36.83 L28.9 34.68 L26.51 34.46 L26.51 31.54 L28.9 31.32 L29.79 29.17 L28.26 27.32 L30.32 25.26 L32.17 26.79 L34.32 25.9 L34.54 23.51 L37.46 23.51 L37.68 25.9 L39.83 26.79 L41.68 25.26 L43.74 27.32 L42.21 29.17 Z" fill="#B98CFF"/>
    <path d="M32.93 33 A3.07 3.07 0 1 0 39.07 33 A3.07 3.07 0 1 0 32.93 33 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="front">
    <path d="M9 11 H39 A4 4 0 0 1 43 15 V33 A4 4 0 0 1 39 37 H9 A4 4 0 0 1 5 33 V15 A4 4 0 0 1 9 11 Z"/>
    <rect class="ko" x="10" y="17" width="8.5" height="6.5" rx="1.8"/>
    <circle class="ko" cx="35.5" cy="30" r="2.8"/>
    <rect class="ko dt" x="10" y="28" width="18" height="2" rx="1"/>
    </g>
    <g data-part="back" opacity="0">
    <path d="M9 11 H39 A4 4 0 0 1 43 15 V33 A4 4 0 0 1 39 37 H9 A4 4 0 0 1 5 33 V15 A4 4 0 0 1 9 11 Z"/>
    <rect class="ko" x="5" y="15" width="38" height="5"/>
    <rect class="ko" x="19" y="25" width="20" height="4.5" rx="1.8"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M43.1 31.32 L45.49 31.54 L45.49 34.46 L43.1 34.68 L42.21 36.83 L43.74 38.68 L41.68 40.74 L39.83 39.21 L37.68 40.1 L37.46 42.49 L34.54 42.49 L34.32 40.1 L32.17 39.21 L30.32 40.74 L28.26 38.68 L29.79 36.83 L28.9 34.68 L26.51 34.46 L26.51 31.54 L28.9 31.32 L29.79 29.17 L28.26 27.32 L30.32 25.26 L32.17 26.79 L34.32 25.9 L34.54 23.51 L37.46 23.51 L37.68 25.9 L39.83 26.79 L41.68 25.26 L43.74 27.32 L42.21 29.17 Z"/>
    <path d="M43.1 31.32 L45.49 31.54 L45.49 34.46 L43.1 34.68 L42.21 36.83 L43.74 38.68 L41.68 40.74 L39.83 39.21 L37.68 40.1 L37.46 42.49 L34.54 42.49 L34.32 40.1 L32.17 39.21 L30.32 40.74 L28.26 38.68 L29.79 36.83 L28.9 34.68 L26.51 34.46 L26.51 31.54 L28.9 31.32 L29.79 29.17 L28.26 27.32 L30.32 25.26 L32.17 26.79 L34.32 25.9 L34.54 23.51 L37.46 23.51 L37.68 25.9 L39.83 26.79 L41.68 25.26 L43.74 27.32 L42.21 29.17 Z"/>
    <path class="ko" d="M32.93 33 A3.07 3.07 0 1 0 39.07 33 A3.07 3.07 0 1 0 32.93 33 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="front">
    <path class="s" d="M9 11 H39 A4 4 0 0 1 43 15 V33 A4 4 0 0 1 39 37 H9 A4 4 0 0 1 5 33 V15 A4 4 0 0 1 9 11 Z"/>
    <rect class="s lt" x="10" y="17" width="8.5" height="6.5" rx="1.8"/>
    <circle class="dot" cx="35.5" cy="30" r="1.4"/>
    <path class="dt" d="M10.5 29.5 H27"/>
    </g>
    <g data-part="back" opacity="0">
    <path class="s" d="M9 11 H39 A4 4 0 0 1 43 15 V33 A4 4 0 0 1 39 37 H9 A4 4 0 0 1 5 33 V15 A4 4 0 0 1 9 11 Z"/>
    <path d="M5.5 18 H42.5"/>
    <rect class="s lt" x="19" y="24.5" width="20" height="5" rx="2"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M43.1 31.32 L45.49 31.54 L45.49 34.46 L43.1 34.68 L42.21 36.83 L43.74 38.68 L41.68 40.74 L39.83 39.21 L37.68 40.1 L37.46 42.49 L34.54 42.49 L34.32 40.1 L32.17 39.21 L30.32 40.74 L28.26 38.68 L29.79 36.83 L28.9 34.68 L26.51 34.46 L26.51 31.54 L28.9 31.32 L29.79 29.17 L28.26 27.32 L30.32 25.26 L32.17 26.79 L34.32 25.9 L34.54 23.51 L37.46 23.51 L37.68 25.9 L39.83 26.79 L41.68 25.26 L43.74 27.32 L42.21 29.17 Z"/>
    <circle class="s lt" cx="36" cy="33" r="2.88"/>
    </g>`,
  pen: { 0: [20.6, 7.4], 6: "M20.3 27 L37.7 27" },
  parts: { base: null, front: "base", back: "base", mark: null },
  motion: [
    { verb: "slide", by: [5, 0], hold: 50, material: "zip", part: "base" },
    { verb: "spin", part: "mark", pivot: [36, 33], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
