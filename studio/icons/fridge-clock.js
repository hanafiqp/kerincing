// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "fridge-clock", label: "Fridge clock", group: "Kitchen & dining actions", story: "Fridge hums, hands tick", color: "#3FC1E3", accent: "#B98CFF",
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
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
    </g>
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
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 8: [50, 6.2] },
  parts: { base: null, inLight: "base", doorBack: "base", door: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "press", depth: 1.6, sfx: "ice", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
