// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "home-settings", label: "Home settings", group: "Home actions", story: "Door knocks, gear turns", color: "#FF8A3D", accent: "#B98CFF",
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
    <path class="sh" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#B98CFF"/>
    <path d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z" fill="#fff"/>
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
    <path class="gap" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path class="ko" d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z"/>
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
    <path class="s ac" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <circle class="s lt" cx="35.6" cy="34.6" r="2.88"/>
    </g>`,
  pen: { 1: [83.6, 6.9], 6: [12.8, 6.6] },
  parts: { base: null, door: "base", glow: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 3, cycles: 1, tone: "none", sfx: "chop", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
