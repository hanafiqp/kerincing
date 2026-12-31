// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ship-star", label: "Ship star", group: "Rides", story: "Ship rocks, star twirls", color: "#4F7BFF", accent: "#FFC83D",
  body: "metal", size: 9,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="smoke">
    <path data-part="puff" d="M24 9.5 A3 3 0 0 1 25.8 4 A3.8 3.8 0 0 1 32.8 3.6 A3 3 0 0 1 34.8 9.5 Z" fill="#F2F4F8" opacity="0"/>
    </g>
    <g data-part="hull">
    <path d="M21.5 16 L22.6 9.4 A1.6 1.6 0 0 1 24.2 8 H29.4 A1.6 1.6 0 0 1 31 9.6 L30 16 Z" fill="#FF6B5B"/>
    <rect class="dt" x="22.4" y="11" width="8.4" height="1.8" fill="#fff" opacity=".7"/>
    <path class="sh" d="M4 25 H12 V18 A3 3 0 0 1 15 15 H31 A3 3 0 0 1 34 18 V25 H44 L39.4 35.6 A2 2 0 0 1 37.6 36.8 H9.6 A2 2 0 0 1 7.8 35.7 Z" fill="#3157D6" transform="translate(0 1.4)"/>
    <path d="M4 25 H12 V18 A3 3 0 0 1 15 15 H31 A3 3 0 0 1 34 18 V25 H44 L39.4 35.6 A2 2 0 0 1 37.6 36.8 H9.6 A2 2 0 0 1 7.8 35.7 Z" fill="#4F7BFF"/>
    <path d="M16.5 18 H29.5 A1.5 1.5 0 0 1 31 19.5 V20.5 A1.5 1.5 0 0 1 29.5 22 H16.5 A1.5 1.5 0 0 1 15 20.5 V19.5 A1.5 1.5 0 0 1 16.5 18 Z" fill="#DDE6FF"/>
    <circle class="dt" cx="13" cy="29" r="1.3" fill="#DDE6FF"/>
    <circle class="dt" cx="19" cy="29" r="1.3" fill="#DDE6FF"/>
    <circle class="dt" cx="25" cy="29" r="1.3" fill="#DDE6FF"/>
    <circle class="dt" cx="31" cy="29" r="1.3" fill="#DDE6FF"/>
    <rect class="dt" x="6" y="32.5" width="34" height="1.6" fill="#3157D6"/>
    <rect class="hl" x="6" y="26.4" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <path class="dt" d="M6 41.5 Q9.5 39.5 13 41.5 T20 41.5 T27 41.5 T34 41.5 T41 41.5" fill="none" stroke="#7FB2FF" stroke-width="2.2" stroke-linecap="round"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z" fill="#FFC83D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="smoke">
    <path data-part="puff" d="M24 9.5 A3 3 0 0 1 25.8 4 A3.8 3.8 0 0 1 32.8 3.6 A3 3 0 0 1 34.8 9.5 Z" opacity="0"/>
    </g>
    <g data-part="hull">
    <path d="M21.5 16 L22.6 9.4 A1.6 1.6 0 0 1 24.2 8 H29.4 A1.6 1.6 0 0 1 31 9.6 L30 16 Z"/>
    <path class="gap" d="M4 25 H12 V18 A3 3 0 0 1 15 15 H31 A3 3 0 0 1 34 18 V25 H44 L39.4 35.6 A2 2 0 0 1 37.6 36.8 H9.6 A2 2 0 0 1 7.8 35.7 Z"/>
    <path d="M4 25 H12 V18 A3 3 0 0 1 15 15 H31 A3 3 0 0 1 34 18 V25 H44 L39.4 35.6 A2 2 0 0 1 37.6 36.8 H9.6 A2 2 0 0 1 7.8 35.7 Z"/>
    <path class="ko" d="M16.5 18 H29.5 A1.5 1.5 0 0 1 31 19.5 V20.5 A1.5 1.5 0 0 1 29.5 22 H16.5 A1.5 1.5 0 0 1 15 20.5 V19.5 A1.5 1.5 0 0 1 16.5 18 Z"/>
    <circle class="ko dt" cx="13" cy="29.5" r="1.4"/>
    <circle class="ko dt" cx="19" cy="29.5" r="1.4"/>
    <circle class="ko dt" cx="25" cy="29.5" r="1.4"/>
    <circle class="ko dt" cx="31" cy="29.5" r="1.4"/>
    </g>
    <path class="dt" d="M6 40.5 Q9.5 38.5 13 40.5 T20 40.5 T27 40.5 T34 40.5 T41 40.5 V42.7 Q37.5 40.7 34 42.7 T27 42.7 T20 42.7 T13 42.7 T6 42.7 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="smoke">
    <path data-part="puff" class="s lt" d="M24 9.5 A3 3 0 0 1 25.8 4 A3.8 3.8 0 0 1 32.8 3.6 A3 3 0 0 1 34.8 9.5 Z" opacity="0"/>
    </g>
    <g data-part="hull">
    <path class="s" d="M21.5 16 L22.6 9.4 A1.6 1.6 0 0 1 24.2 8 H29.4 A1.6 1.6 0 0 1 31 9.6 L30 16 Z"/>
    <path class="s" d="M4 25 H12 V18 A3 3 0 0 1 15 15 H31 A3 3 0 0 1 34 18 V25 H44 L39.4 35.6 A2 2 0 0 1 37.6 36.8 H9.6 A2 2 0 0 1 7.8 35.7 Z"/>
    <path class="s lt" d="M16.5 18 H29.5 A1.5 1.5 0 0 1 31 19.5 V20.5 A1.5 1.5 0 0 1 29.5 22 H16.5 A1.5 1.5 0 0 1 15 20.5 V19.5 A1.5 1.5 0 0 1 16.5 18 Z"/>
    </g>
    <path class="dt" d="M6 41.5 Q9.5 39.5 13 41.5 T20 41.5 T27 41.5 T34 41.5 T41 41.5"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    </g>`,
  pen: { 2: [88.4, 7.4], 3: "M16.3 20 L29.7 20" },
  parts: { base: null, smoke: "base", puff: "smoke", hull: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "ship-horn", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 35.2], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
