// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "printer-sync", label: "Printer sync", group: "Hardware", story: "Printer hums, arrows turn", color: "#EE5B87", accent: "#16C1C8",
  body: "plastic", size: 1.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="page">
    <path class="sh" d="M13 20 H35 V34 A1 1 0 0 1 34 35 H14 A1 1 0 0 1 13 34 Z" fill="#D9D1C4" transform="translate(0 1.2)"/>
    <path d="M13 20 H35 V34 A1 1 0 0 1 34 35 H14 A1 1 0 0 1 13 34 Z" fill="#FBF8F3"/>
    <rect x="16" y="29" width="16" height="4" rx="1" fill="#EE5B87"/>
    <rect class="dt" x="16" y="25" width="11" height="2" rx="1" fill="#D9D1C4"/>
    </g>
    <path class="sh" d="M14.5 6 H33.5 A1.5 1.5 0 0 1 35 7.5 V20 H13 V7.5 A1.5 1.5 0 0 1 14.5 6 Z" fill="#D9D1C4" transform="translate(0 1.2)"/>
    <path d="M14.5 6 H33.5 A1.5 1.5 0 0 1 35 7.5 V20 H13 V7.5 A1.5 1.5 0 0 1 14.5 6 Z" fill="#FBF8F3"/>
    <rect class="dt" x="16" y="9.5" width="12" height="2" rx="1" fill="#D9D1C4"/>
    <rect class="dt" x="16" y="13.5" width="16" height="2" rx="1" fill="#D9D1C4"/>
    <path class="sh" d="M9 16 H39 A4 4 0 0 1 43 20 V33 A3 3 0 0 1 40 36 H8 A3 3 0 0 1 5 33 V20 A4 4 0 0 1 9 16 Z" fill="#BE3A62" transform="translate(0 2)"/>
    <path d="M9 16 H39 A4 4 0 0 1 43 20 V33 A3 3 0 0 1 40 36 H8 A3 3 0 0 1 5 33 V20 A4 4 0 0 1 9 16 Z" fill="#EE5B87"/>
    <rect class="hl" x="9" y="18.5" width="9" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <rect class="dt" x="10" y="30" width="28" height="1.8" rx=".9" fill="#BE3A62"/>
    <rect class="dt" x="26" y="21.5" width="5" height="2.2" rx="1.1" fill="#FBD0DE"/>
    <circle cx="37" cy="22.6" r="2.2" fill="#FBD0DE"/>
    <circle data-part="led" cx="37" cy="22.6" r="2.2" fill="#4BE08A" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z" fill="#1494a0" transform="translate(0 1.1)"/>
    <path d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z" fill="#16C1C8"/>
    <path d="M31.08 31.99 A5.22 5.22 0 0 1 40.57 32.99 L38.43 33.68 A2.97 2.97 0 0 0 33.02 33.11 Z" fill="#fff"/>
    <path d="M40.12 37.21 A5.22 5.22 0 0 1 30.63 36.21 L32.77 35.52 A2.97 2.97 0 0 0 38.18 36.09 Z" fill="#fff"/>
    <path d="M36.75 34.18 L42.15 32.21 L39.4 36.14 Z" fill="#fff"/>
    <path d="M34.45 35.02 L29.05 36.99 L31.8 33.06 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="page">
    <rect x="13" y="20" width="22" height="15" rx="3"/>
    <rect class="ko" x="16" y="29" width="16" height="4" rx="1"/>
    </g>
    <path d="M16 6 H32 A3 3 0 0 1 35 9 V20 H13 V9 A3 3 0 0 1 16 6 Z"/>
    <rect class="ko dt" x="16" y="9.5" width="12" height="2" rx="1"/>
    <rect class="ko dt" x="16" y="13.5" width="16" height="2" rx="1"/>
    <path class="gap" d="M9 16 H39 A4 4 0 0 1 43 20 V33 A3 3 0 0 1 40 36 H8 A3 3 0 0 1 5 33 V20 A4 4 0 0 1 9 16 Z"/>
    <path d="M9 16 H39 A4 4 0 0 1 43 20 V33 A3 3 0 0 1 40 36 H8 A3 3 0 0 1 5 33 V20 A4 4 0 0 1 9 16 Z"/>
    <rect class="ko dt" x="10" y="30" width="28" height="1.8" rx=".9"/>
    <circle class="ko" cx="37" cy="22.6" r="2.6"/>
    <circle data-part="led" cx="37" cy="22.6" r="1.4" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z"/>
    <path d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z"/>
    <path class="ko" d="M30.97 31.93 A5.35 5.35 0 0 1 40.69 32.95 L38.31 33.72 A2.85 2.85 0 0 0 33.13 33.18 Z"/>
    <path class="ko" d="M40.23 37.27 A5.35 5.35 0 0 1 30.51 36.25 L32.89 35.48 A2.85 2.85 0 0 0 38.07 36.02 Z"/>
    <path class="ko" d="M36.75 34.18 L42.15 32.21 L39.4 36.14 Z"/>
    <path class="ko" d="M34.45 35.02 L29.05 36.99 L31.8 33.06 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="page">
    <rect class="s lt" x="13" y="20" width="22" height="15" rx="3"/>
    <path d="M17 31 H31"/>
    </g>
    <path class="s lt" d="M16 6 H32 A3 3 0 0 1 35 9 V20 H13 V9 A3 3 0 0 1 16 6 Z"/>
    <path class="dt" d="M17 10.5 H27"/>
    <path class="s" d="M9 16 H39 A4 4 0 0 1 43 20 V33 A3 3 0 0 1 40 36 H8 A3 3 0 0 1 5 33 V20 A4 4 0 0 1 9 16 Z"/>
    <path class="dt" d="M11 30.5 H37"/>
    <circle class="s lt" cx="36.5" cy="22.8" r="2.2"/>
    <circle data-part="led" class="lit" cx="36.5" cy="22.8" r="2.2" opacity="0"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.9"/>
    <path d="M31.75 33.2 A4.1 4.1 0 0 1 39.69 34.89 M39.45 36 A4.1 4.1 0 0 1 31.51 34.31 M41.63 32.17 L39.69 34.89 L37.35 33.59 M29.57 37.03 L31.51 34.31 L33.85 35.61"/>
    </g>`,
  pen: { 4: [11.6, 7.4], 8: [5.6, 6.2] },
  parts: { base: null, page: "base", led: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "motor", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
