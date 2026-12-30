// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "home-search", label: "Home search", group: "Basic places & time", story: "Door knocks, lens looks round", color: "#FF8A3D", accent: "#46C8FF",
  body: "wood", size: 2.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <rect x="30.5" y="8" width="5.5" height="11" rx="1.6" fill="#D9661E"/>
    <path class="sh" d="M9 22 H39 V39.5 A3.5 3.5 0 0 1 35.5 43 H12.5 A3.5 3.5 0 0 1 9 39.5 Z" fill="#D9661E" transform="translate(0 2)"/>
    <path d="M9 22 H39 V39.5 A3.5 3.5 0 0 1 35.5 43 H12.5 A3.5 3.5 0 0 1 9 39.5 Z" fill="#FFA766"/>
    <path d="M13 43 V34.5 A4.5 4.5 0 0 1 22 34.5 V43 Z" fill="#FFD84D"/>
    <g data-part="door">
    <path d="M13 43 V34.5 A4.5 4.5 0 0 1 22 34.5 V43 Z" fill="#D9661E"/>
    <circle class="dt" cx="19.6" cy="38" r="1.1" fill="#FFE2C7"/>
    </g>
    <rect x="26" y="28.5" width="9" height="7" rx="2" fill="#FFE2C7"/>
    <rect data-part="glow" x="26" y="28.5" width="9" height="7" rx="2" fill="#FFD84D" opacity="0"/>
    <path class="dt" d="M30.5 28.5 V35.5 M26 32 H35" fill="none" stroke="#FFA766" stroke-width="1.6"/>
    <path class="sh" d="M5.6 21.4 L21.4 7.6 A4 4 0 0 1 26.6 7.6 L42.4 21.4 A2.2 2.2 0 0 1 41 25.2 H7 A2.2 2.2 0 0 1 5.6 21.4 Z" fill="#D9661E" transform="translate(0 1.6)"/>
    <path d="M5.6 21.4 L21.4 7.6 A4 4 0 0 1 26.6 7.6 L42.4 21.4 A2.2 2.2 0 0 1 41 25.2 H7 A2.2 2.2 0 0 1 5.6 21.4 Z" fill="#FF8A3D"/>
    <rect class="hl" x="14" y="18" width="7" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <rect x="30.5" y="8" width="5.5" height="11" rx="1.6"/>
    <path d="M9 22 H39 V39.5 A3.5 3.5 0 0 1 35.5 43 H12.5 A3.5 3.5 0 0 1 9 39.5 Z"/>
    <path class="ko" d="M13 43 V34.5 A4.5 4.5 0 0 1 22 34.5 V43 Z"/>
    <g data-part="door">
    <path class="gap" d="M13 43 V34.5 A4.5 4.5 0 0 1 22 34.5 V43 Z"/>
    <path d="M13 43 V34.5 A4.5 4.5 0 0 1 22 34.5 V43 Z"/>
    <circle class="ko dt" cx="19.6" cy="38" r="1.1"/>
    </g>
    <rect class="ko" x="26" y="28.5" width="9" height="7" rx="2"/>
    <rect data-part="glow" x="28" y="30.5" width="5" height="3" rx="1.5" opacity="0"/>
    <path class="gap" d="M5.6 21.4 L21.4 7.6 A4 4 0 0 1 26.6 7.6 L42.4 21.4 A2.2 2.2 0 0 1 41 25.2 H7 A2.2 2.2 0 0 1 5.6 21.4 Z"/>
    <path d="M5.6 21.4 L21.4 7.6 A4 4 0 0 1 26.6 7.6 L42.4 21.4 A2.2 2.2 0 0 1 41 25.2 H7 A2.2 2.2 0 0 1 5.6 21.4 Z"/>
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
    <rect class="s" x="30.5" y="8" width="5.5" height="11" rx="1.6"/>
    <path class="s" d="M9 22 H39 V39.5 A3.5 3.5 0 0 1 35.5 43 H12.5 A3.5 3.5 0 0 1 9 39.5 Z"/>
    <path class="s lt" d="M13 43 V34.5 A4.5 4.5 0 0 1 22 34.5 V43 Z"/>
    <g data-part="door">
    <path class="s" d="M13 43 V34.5 A4.5 4.5 0 0 1 22 34.5 V43 Z"/>
    </g>
    <rect class="s" x="26" y="28.5" width="9" height="7" rx="2"/>
    <rect data-part="glow" class="lit" x="27.6" y="30.1" width="5.8" height="3.8" rx="1.2" opacity="0"/>
    <path class="s" d="M5.6 21.4 L21.4 7.6 A4 4 0 0 1 26.6 7.6 L42.4 21.4 A2.2 2.2 0 0 1 41 25.2 H7 A2.2 2.2 0 0 1 5.6 21.4 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 1: [54.2, 6.9], 6: [12.8, 6.6], 7: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, door: "base", glow: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 3, cycles: 1, tone: "none", sfx: "touch", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
