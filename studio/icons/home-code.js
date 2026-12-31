// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "home-code", label: "Home code", group: "Home actions", story: "Door knocks, brackets type", color: "#FF8A3D", accent: "#B98CFF",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#B98CFF"/>
    <path d="M32.66 30.69 A1.45 1.45 0 0 1 34.74 32.71 L31.94 35.61 A1.45 1.45 0 0 1 29.86 33.59 Z" fill="#fff"/>
    <path d="M29.86 35.61 A1.45 1.45 0 0 1 31.94 33.59 L34.74 36.49 A1.45 1.45 0 0 1 32.66 38.51 Z" fill="#fff"/>
    <path d="M36.46 32.71 A1.45 1.45 0 0 1 38.54 30.69 L41.34 33.59 A1.45 1.45 0 0 1 39.26 35.61 Z" fill="#fff"/>
    <path d="M39.26 33.59 A1.45 1.45 0 0 1 41.34 35.61 L38.54 38.51 A1.45 1.45 0 0 1 36.46 36.49 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M32.66 30.69 A1.45 1.45 0 0 1 34.74 32.71 L31.94 35.61 A1.45 1.45 0 0 1 29.86 33.59 Z"/>
    <path class="ko" d="M29.86 35.61 A1.45 1.45 0 0 1 31.94 33.59 L34.74 36.49 A1.45 1.45 0 0 1 32.66 38.51 Z"/>
    <path class="ko" d="M36.46 32.71 A1.45 1.45 0 0 1 38.54 30.69 L41.34 33.59 A1.45 1.45 0 0 1 39.26 35.61 Z"/>
    <path class="ko" d="M39.26 33.59 A1.45 1.45 0 0 1 41.34 35.61 L38.54 38.51 A1.45 1.45 0 0 1 36.46 36.49 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M33.7 31.7 L30.9 34.6 L33.7 37.5 M37.5 31.7 L40.3 34.6 L37.5 37.5"/>
    </g>`,
  pen: { 1: [83.6, 6.9], 6: [12.8, 6.6] },
  parts: { base: null, door: "base", glow: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 3, cycles: 1, tone: "none", sfx: "chop", part: "base" },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150 },
  ],
};
