// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "fridge-settings", label: "Fridge settings", group: "Kitchen & dining actions", story: "Fridge hums, gear turns", color: "#3FC1E3", accent: "#B98CFF",
  body: "metal", size: 2.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <rect class="dt" x="13" y="41" width="4" height="3" rx="1" fill="#176F8C"/>
    <rect class="dt" x="31" y="41" width="4" height="3" rx="1" fill="#176F8C"/>
    <path class="sh" d="M14 5 H34 A3 3 0 0 1 37 8 V40 A2 2 0 0 1 35 42 H13 A2 2 0 0 1 11 40 V8 A3 3 0 0 1 14 5 Z" fill="#176F8C" transform="translate(0 1.6)"/>
    <path d="M14 5 H34 A3 3 0 0 1 37 8 V40 A2 2 0 0 1 35 42 H13 A2 2 0 0 1 11 40 V8 A3 3 0 0 1 14 5 Z" fill="#1F8FB3"/>
    <rect x="14" y="21.5" width="20" height="17.5" rx="1.5" fill="#EEFAFF"/>
    <rect data-part="inLight" x="14" y="21.5" width="20" height="17.5" rx="1.5" fill="#FFF4BF" opacity="0"/>
    <rect class="dt" x="14" y="29" width="20" height="1.6" fill="#D3F2FB"/>
    <rect class="dt" x="17" y="23.5" width="4" height="5.5" rx="1" fill="#3FC1E3"/>
    <rect class="dt" x="25" y="32" width="6" height="7" rx="1.2" fill="#FF8A65"/>
    <path d="M14 5 H34 A3 3 0 0 1 37 8 V16 H11 V8 A3 3 0 0 1 14 5 Z" fill="#3FC1E3"/>
    <rect x="31" y="8.5" width="3" height="5" rx="1.5" fill="#D3F2FB"/>
    <rect class="hl" x="14" y="8" width="8" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <path data-part="doorBack" d="M11 19 H37 V40 A2 2 0 0 1 35 42 H13 A2 2 0 0 1 11 40 Z" fill="#D3F2FB" opacity="0"/>
    <g data-part="door">
    <path d="M11 19 H37 V40 A2 2 0 0 1 35 42 H13 A2 2 0 0 1 11 40 Z" fill="#3FC1E3"/>
    <rect x="31" y="22" width="3" height="9" rx="1.5" fill="#D3F2FB"/>
    <rect class="hl" x="14" y="22" width="8" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#B98CFF"/>
    <path d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <rect class="dt" x="13" y="41" width="4" height="3" rx="1"/>
    <rect class="dt" x="31" y="41" width="4" height="3" rx="1"/>
    <path d="M14 5 H34 A3 3 0 0 1 37 8 V40 A2 2 0 0 1 35 42 H13 A2 2 0 0 1 11 40 V8 A3 3 0 0 1 14 5 Z"/>
    <rect class="ko" x="14" y="21.5" width="20" height="17.5" rx="1.5"/>
    <rect data-part="inLight" x="16" y="23.5" width="16" height="13.5" rx="1" opacity="0"/>
    <rect class="dt" x="14" y="29" width="20" height="1.6"/>
    <rect class="ko" x="11" y="16.5" width="26" height="2"/>
    <rect class="ko" x="31" y="8.5" width="3" height="5" rx="1.5"/>
    <g data-part="doorBack" opacity="0">
    <path class="gap" d="M11 19 H37 V40 A2 2 0 0 1 35 42 H13 A2 2 0 0 1 11 40 Z"/>
    <path d="M11 19 H37 V40 A2 2 0 0 1 35 42 H13 A2 2 0 0 1 11 40 Z"/>
    <rect class="ko dt" x="14" y="27" width="20" height="2" rx="1"/>
    </g>
    <g data-part="door">
    <path d="M11 19 H37 V40 A2 2 0 0 1 35 42 H13 A2 2 0 0 1 11 40 Z"/>
    <rect class="ko" x="31" y="22" width="3" height="9" rx="1.5"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path class="ko" d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M14 5 H34 A3 3 0 0 1 37 8 V40 A2 2 0 0 1 35 42 H13 A2 2 0 0 1 11 40 V8 A3 3 0 0 1 14 5 Z"/>
    <rect class="s lt" x="14" y="21.5" width="20" height="17.5" rx="2"/>
    <rect data-part="inLight" class="lit" x="17" y="24.5" width="14" height="11.5" rx="1" opacity="0"/>
    <path class="s" d="M14 5 H34 A3 3 0 0 1 37 8 V16 H11 V8 A3 3 0 0 1 14 5 Z"/>
    <path d="M32.5 9.5 V12.5"/>
    <path data-part="doorBack" class="s" d="M11 19 H37 V40 A2 2 0 0 1 35 42 H13 A2 2 0 0 1 11 40 Z" opacity="0"/>
    <g data-part="door">
    <path class="s" d="M11 19 H37 V40 A2 2 0 0 1 35 42 H13 A2 2 0 0 1 11 40 Z"/>
    <path d="M32.5 23 V30"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <circle class="s lt" cx="35.6" cy="34.6" r="2.88"/>
    </g>`,
  pen: { 6: [14.6, 6.8] },
  parts: { base: null, inLight: "base", doorBack: "base", door: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "ice", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
