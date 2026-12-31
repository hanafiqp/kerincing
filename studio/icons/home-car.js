// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "home-car", label: "Home car", group: "Home actions", story: "Door knocks, car drives off", color: "#FF8A3D", accent: "#5B7CFF",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#5B7CFF"/>
    <path d="M30.9 35.48 Q30.9 34.9 31.4 34.6 L31.56 34.51 Q31.9 34.3 32.01 33.92 L32.52 32.16 Q32.8 31.2 33.8 31.2 L37.4 31.2 Q38.4 31.2 38.68 32.16 L39.19 33.92 Q39.3 34.3 39.64 34.51 L39.8 34.6 Q40.3 34.9 40.3 35.48 L40.3 37.05 Q40.3 37.5 39.85 37.5 L39.6 37.5 Q39.4 37.5 39.4 37.7 L39.4 38.2 Q39.4 38.7 38.9 38.7 L38.1 38.7 Q37.6 38.7 37.6 38.2 L37.6 37.7 Q37.6 37.5 37.4 37.5 L33.8 37.5 Q33.6 37.5 33.6 37.7 L33.6 38.2 Q33.6 38.7 33.1 38.7 L32.3 38.7 Q31.8 38.7 31.8 38.2 L31.8 37.7 Q31.8 37.5 31.6 37.5 L31.35 37.5 Q30.9 37.5 30.9 37.05 Z M34 32.5 Q33.7 32.5 33.61 32.79 L33.29 33.81 Q33.2 34.1 33.5 34.1 L37.7 34.1 Q38 34.1 37.91 33.81 L37.59 32.79 Q37.5 32.5 37.2 32.5 Z" fill="#fff"/>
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
    <path class="ko" d="M30.9 35.48 Q30.9 34.9 31.4 34.6 L31.56 34.51 Q31.9 34.3 32.01 33.92 L32.52 32.16 Q32.8 31.2 33.8 31.2 L37.4 31.2 Q38.4 31.2 38.68 32.16 L39.19 33.92 Q39.3 34.3 39.64 34.51 L39.8 34.6 Q40.3 34.9 40.3 35.48 L40.3 37.05 Q40.3 37.5 39.85 37.5 L39.6 37.5 Q39.4 37.5 39.4 37.7 L39.4 38.2 Q39.4 38.7 38.9 38.7 L38.1 38.7 Q37.6 38.7 37.6 38.2 L37.6 37.7 Q37.6 37.5 37.4 37.5 L33.8 37.5 Q33.6 37.5 33.6 37.7 L33.6 38.2 Q33.6 38.7 33.1 38.7 L32.3 38.7 Q31.8 38.7 31.8 38.2 L31.8 37.7 Q31.8 37.5 31.6 37.5 L31.35 37.5 Q30.9 37.5 30.9 37.05 Z M34 32.5 Q33.7 32.5 33.61 32.79 L33.29 33.81 Q33.2 34.1 33.5 34.1 L37.7 34.1 Q38 34.1 37.91 33.81 L37.59 32.79 Q37.5 32.5 37.2 32.5 Z"/>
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
    <path class="s lt" d="M30.9 35.48 Q30.9 34.9 31.4 34.6 L31.56 34.51 Q31.9 34.3 32.01 33.92 L32.52 32.16 Q32.8 31.2 33.8 31.2 L37.4 31.2 Q38.4 31.2 38.68 32.16 L39.19 33.92 Q39.3 34.3 39.64 34.51 L39.8 34.6 Q40.3 34.9 40.3 35.48 L40.3 37.05 Q40.3 37.5 39.85 37.5 L39.6 37.5 Q39.4 37.5 39.4 37.7 L39.4 38.2 Q39.4 38.7 38.9 38.7 L38.1 38.7 Q37.6 38.7 37.6 38.2 L37.6 37.7 Q37.6 37.5 37.4 37.5 L33.8 37.5 Q33.6 37.5 33.6 37.7 L33.6 38.2 Q33.6 38.7 33.1 38.7 L32.3 38.7 Q31.8 38.7 31.8 38.2 L31.8 37.7 Q31.8 37.5 31.6 37.5 L31.35 37.5 Q30.9 37.5 30.9 37.05 Z"/>
    <path class="s" d="M34 32.5 Q33.7 32.5 33.61 32.79 L33.29 33.81 Q33.2 34.1 33.5 34.1 L37.7 34.1 Q38 34.1 37.91 33.81 L37.59 32.79 Q37.5 32.5 37.2 32.5 Z"/>
    </g>`,
  pen: { 1: [83.6, 6.9], 6: [12.8, 6.6] },
  parts: { base: null, door: "base", glow: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 3, cycles: 1, tone: "none", sfx: "chop", part: "base" },
    { part: "mark", verb: "slide", by: [2.8, 0], hold: 70, sfx: "engine", delay: 150 },
  ],
};
