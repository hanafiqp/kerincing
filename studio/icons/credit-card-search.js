// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "credit-card-search", label: "Credit card search", group: "Card & cash", story: "Card swipes, lens looks round", color: "#FF6B5B", accent: "#46C8FF",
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
    <path class="sh" d="M38.54 38.37 A2 2 0 0 1 41.37 35.54 L44.61 38.79 A2 2 0 0 1 41.79 41.61 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.54 38.37 A2 2 0 0 1 41.37 35.54 L44.61 38.79 A2 2 0 0 1 41.79 41.61 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.8 31.4 A6.6 6.6 0 1 0 41 31.4 A6.6 6.6 0 1 0 27.8 31.4 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.8 31.4 A6.6 6.6 0 1 0 41 31.4 A6.6 6.6 0 1 0 27.8 31.4 Z" fill="#46C8FF"/>
    <path d="M30.57 31.4 A3.83 3.83 0 1 0 38.23 31.4 A3.83 3.83 0 1 0 30.57 31.4 Z" fill="#fff"/>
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
    <path class="gap" d="M38.54 38.37 A2 2 0 0 1 41.37 35.54 L44.61 38.79 A2 2 0 0 1 41.79 41.61 Z"/>
    <path class="gap" d="M27.8 31.4 A6.6 6.6 0 1 0 41 31.4 A6.6 6.6 0 1 0 27.8 31.4 Z"/>
    <path d="M38.54 38.37 A2 2 0 0 1 41.37 35.54 L44.61 38.79 A2 2 0 0 1 41.79 41.61 Z"/>
    <path d="M27.8 31.4 A6.6 6.6 0 1 0 41 31.4 A6.6 6.6 0 1 0 27.8 31.4 Z"/>
    <path class="ko" d="M30.77 31.4 A3.63 3.63 0 1 0 38.03 31.4 A3.63 3.63 0 1 0 30.77 31.4 Z"/>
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
    <path class="s ac" d="M38.54 38.37 A2 2 0 0 1 41.37 35.54 L44.61 38.79 A2 2 0 0 1 41.79 41.61 Z"/>
    <circle class="s lt" cx="34.4" cy="31.4" r="6.6"/>
    </g>`,
  pen: { 0: [20.6, 7.4], 6: "M20.3 27 L37.7 27", 7: "M39.6 36.6 L43.55 40.55" },
  parts: { base: null, front: "base", back: "base", mark: null },
  motion: [
    { verb: "slide", by: [5, 0], hold: 50, material: "zip", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
