// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "fridge-x", label: "Fridge x", group: "Kitchen & dining actions", story: "Fridge hums, x shakes no", color: "#3FC1E3", accent: "#FF5263",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF5263"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 8: [48.2, 6.2] },
  parts: { base: null, inLight: "base", doorBack: "base", door: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "ice", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
