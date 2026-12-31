// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "credit-card-percent", label: "Credit card percent", group: "Card & cash", story: "Card swipes, percent tilts", color: "#FF6B5B", accent: "#9B6BFF",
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
    <path class="sh" d="M27.3 33 A8.7 8.7 0 1 0 44.7 33 A8.7 8.7 0 1 0 27.3 33 Z" fill="#7754c9" transform="translate(0 1.1)"/>
    <path d="M27.3 33 A8.7 8.7 0 1 0 44.7 33 A8.7 8.7 0 1 0 27.3 33 Z" fill="#9B6BFF"/>
    <path d="M33 36.6 Q34.11 37.53 35.04 36.41 L39.19 31.44 Q40.11 30.33 39 29.4 L39 29.4 Q37.89 28.47 36.96 29.59 L32.81 34.56 Q31.89 35.67 33 36.6 Z" fill="#fff"/>
    <path d="M31.8 30.6 A1.5 1.5 0 1 0 34.8 30.6 A1.5 1.5 0 1 0 31.8 30.6 Z" fill="#fff"/>
    <path d="M37.2 35.4 A1.5 1.5 0 1 0 40.2 35.4 A1.5 1.5 0 1 0 37.2 35.4 Z" fill="#fff"/>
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
    <path class="gap" d="M27.3 33 A8.7 8.7 0 1 0 44.7 33 A8.7 8.7 0 1 0 27.3 33 Z"/>
    <path d="M27.3 33 A8.7 8.7 0 1 0 44.7 33 A8.7 8.7 0 1 0 27.3 33 Z"/>
    <path class="ko" d="M33 36.6 Q34.11 37.53 35.04 36.41 L39.19 31.44 Q40.11 30.33 39 29.4 L39 29.4 Q37.89 28.47 36.96 29.59 L32.81 34.56 Q31.89 35.67 33 36.6 Z"/>
    <path class="ko" d="M31.8 30.6 A1.5 1.5 0 1 0 34.8 30.6 A1.5 1.5 0 1 0 31.8 30.6 Z"/>
    <path class="ko" d="M37.2 35.4 A1.5 1.5 0 1 0 40.2 35.4 A1.5 1.5 0 1 0 37.2 35.4 Z"/>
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
    <circle class="s ac" cx="36" cy="33" r="8.7"/>
    <path d="M33 36.6 L39 29.4"/>
    <circle class="s lt" cx="33.3" cy="30.6" r="1.35"/>
    <circle class="s lt" cx="38.7" cy="35.4" r="1.35"/>
    </g>`,
  pen: { 0: [20.6, 7.4], 6: "M20.3 27 L37.7 27" },
  parts: { base: null, front: "base", back: "base", mark: null },
  motion: [
    { verb: "slide", by: [5, 0], hold: 50, material: "zip", part: "base" },
    { part: "mark", verb: "ring", pivot: [36, 33], amp: 14, cycles: 2, tone: "none", sfx: "percent", delay: 150 },
  ],
};
