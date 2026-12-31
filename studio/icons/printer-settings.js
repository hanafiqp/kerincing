// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "printer-settings", label: "Printer settings", group: "Hardware", story: "Printer hums, gear turns", color: "#EE5B87", accent: "#B98CFF",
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
    <path class="sh" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#B98CFF"/>
    <path d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z" fill="#fff"/>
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
    <path class="gap" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path class="ko" d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z"/>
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
    <path class="s ac" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <circle class="s lt" cx="35.6" cy="34.6" r="2.88"/>
    </g>`,
  pen: { 4: [11.6, 7.4] },
  parts: { base: null, page: "base", led: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "motor", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
