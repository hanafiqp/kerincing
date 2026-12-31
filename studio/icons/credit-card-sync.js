// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "credit-card-sync", label: "Credit card sync", group: "Card & cash", story: "Card swipes, arrows turn", color: "#FF6B5B", accent: "#16C1C8",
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
    <path class="sh" d="M27.1 33 A8.9 8.9 0 1 0 44.9 33 A8.9 8.9 0 1 0 27.1 33 Z" fill="#1494a0" transform="translate(0 1.1)"/>
    <path d="M27.1 33 A8.9 8.9 0 1 0 44.9 33 A8.9 8.9 0 1 0 27.1 33 Z" fill="#16C1C8"/>
    <path d="M31.48 30.39 A5.22 5.22 0 0 1 40.97 31.39 L38.83 32.08 A2.97 2.97 0 0 0 33.42 31.51 Z" fill="#fff"/>
    <path d="M40.52 35.61 A5.22 5.22 0 0 1 31.03 34.61 L33.17 33.92 A2.97 2.97 0 0 0 38.58 34.49 Z" fill="#fff"/>
    <path d="M37.15 32.58 L42.55 30.61 L39.8 34.54 Z" fill="#fff"/>
    <path d="M34.85 33.42 L29.45 35.39 L32.2 31.46 Z" fill="#fff"/>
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
    <path class="gap" d="M27.1 33 A8.9 8.9 0 1 0 44.9 33 A8.9 8.9 0 1 0 27.1 33 Z"/>
    <path d="M27.1 33 A8.9 8.9 0 1 0 44.9 33 A8.9 8.9 0 1 0 27.1 33 Z"/>
    <path class="ko" d="M31.37 30.32 A5.35 5.35 0 0 1 41.09 31.35 L38.71 32.12 A2.85 2.85 0 0 0 33.53 31.57 Z"/>
    <path class="ko" d="M40.63 35.67 A5.35 5.35 0 0 1 30.91 34.65 L33.29 33.88 A2.85 2.85 0 0 0 38.47 34.42 Z"/>
    <path class="ko" d="M37.15 32.58 L42.55 30.61 L39.8 34.54 Z"/>
    <path class="ko" d="M34.85 33.42 L29.45 35.39 L32.2 31.46 Z"/>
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
    <circle class="s ac" cx="36" cy="33" r="8.9"/>
    <path d="M32.15 31.6 A4.1 4.1 0 0 1 40.09 33.29 M39.85 34.4 A4.1 4.1 0 0 1 31.91 32.71 M42.03 30.57 L40.09 33.29 L37.75 31.99 M29.97 35.43 L31.91 32.71 L34.25 34.01"/>
    </g>`,
  pen: { 0: [20.6, 7.4], 6: "M20.3 27 L37.7 27" },
  parts: { base: null, front: "base", back: "base", mark: null },
  motion: [
    { verb: "slide", by: [5, 0], hold: 50, material: "zip", part: "base" },
    { verb: "spin", part: "mark", pivot: [36, 33], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
