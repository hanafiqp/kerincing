// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hotel-building-clock", label: "Hotel building clock", group: "Stays", story: "Lift dings, hands tick", color: "#8B5CF6", accent: "#FFC83D",
  body: "stone", size: 7,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M11.5 13 H36.5 A2.5 2.5 0 0 1 39 15.5 V44 H9 V15.5 A2.5 2.5 0 0 1 11.5 13 Z" fill="#6A3FD4" transform="translate(0 1.4)"/>
    <path d="M11.5 13 H36.5 A2.5 2.5 0 0 1 39 15.5 V44 H9 V15.5 A2.5 2.5 0 0 1 11.5 13 Z" fill="#8B5CF6"/>
    <rect x="13" y="19" width="8" height="12" rx="1.8" fill="#EEE6FF"/>
    <rect x="27" y="19" width="8" height="12" rx="1.8" fill="#EEE6FF"/>
    <g data-part="rooms" opacity="0">
    <rect x="13" y="19" width="8" height="12" rx="1.8" fill="#FFD84D"/>
    <rect x="27" y="19" width="8" height="12" rx="1.8" fill="#FFD84D"/>
    </g>
    <path class="dt" d="M13 23 H21 M13 27 H21" stroke="#6A3FD4" stroke-width="1.6"/>
    <path class="dt" d="M27 23 H35 M27 27 H35" stroke="#6A3FD4" stroke-width="1.6"/>
    <path d="M19 44 V38.5 A2 2 0 0 1 21 36.5 H27 A2 2 0 0 1 29 38.5 V44 Z" fill="#EEE6FF"/>
    <path class="sh" d="M9.2 32 H38.8 A2.2 2.2 0 0 1 41 34.2 V34.3 A2.2 2.2 0 0 1 38.8 36.5 H9.2 A2.2 2.2 0 0 1 7 34.3 V34.2 A2.2 2.2 0 0 1 9.2 32 Z" fill="#D99A1A" transform="translate(0 1)"/>
    <path d="M9.2 32 H38.8 A2.2 2.2 0 0 1 41 34.2 V34.3 A2.2 2.2 0 0 1 38.8 36.5 H9.2 A2.2 2.2 0 0 1 7 34.3 V34.2 A2.2 2.2 0 0 1 9.2 32 Z" fill="#FFC94D"/>
    <g data-part="sign">
    <path class="sh" d="M16.5 4 H31.5 A2.5 2.5 0 0 1 34 6.5 V13.5 A2.5 2.5 0 0 1 31.5 16 H16.5 A2.5 2.5 0 0 1 14 13.5 V6.5 A2.5 2.5 0 0 1 16.5 4 Z" fill="#6A3FD4" transform="translate(0 1.2)"/>
    <path d="M16.5 4 H31.5 A2.5 2.5 0 0 1 34 6.5 V13.5 A2.5 2.5 0 0 1 31.5 16 H16.5 A2.5 2.5 0 0 1 14 13.5 V6.5 A2.5 2.5 0 0 1 16.5 4 Z" fill="#EEE6FF"/>
    <path d="M24 5.9 L25.1 8.5 L27.8 8.7 L25.7 10.4 L26.4 13.1 L24 11.6 L21.6 13.1 L22.3 10.4 L20.2 8.7 L22.9 8.5 Z" fill="#FFC94D" stroke="#FFC94D" stroke-width="1" stroke-linejoin="round"/>
    </g>
    <rect class="hl" x="12" y="15" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#FFC83D"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M11.5 13 H36.5 A2.5 2.5 0 0 1 39 15.5 V44 H9 V15.5 A2.5 2.5 0 0 1 11.5 13 Z"/>
    <rect x="13" y="19" width="8" height="12" rx="1.8" class="ko"/>
    <rect x="27" y="19" width="8" height="12" rx="1.8" class="ko"/>
    <g data-part="rooms" opacity="0">
    <rect x="15" y="21" width="4" height="8" rx="1.5"/>
    <rect x="29" y="21" width="4" height="8" rx="1.5"/>
    </g>
    <path class="ko" d="M19 44 V38.5 A2 2 0 0 1 21 36.5 H27 A2 2 0 0 1 29 38.5 V44 Z"/>
    <rect class="gap" x="7" y="32" width="34" height="4.5" rx="2.2"/>
    <rect x="7" y="32" width="34" height="4.5" rx="2.2"/>
    <g data-part="sign">
    <path class="gap" d="M16.5 4 H31.5 A2.5 2.5 0 0 1 34 6.5 V13.5 A2.5 2.5 0 0 1 31.5 16 H16.5 A2.5 2.5 0 0 1 14 13.5 V6.5 A2.5 2.5 0 0 1 16.5 4 Z"/>
    <path d="M16.5 4 H31.5 A2.5 2.5 0 0 1 34 6.5 V13.5 A2.5 2.5 0 0 1 31.5 16 H16.5 A2.5 2.5 0 0 1 14 13.5 V6.5 A2.5 2.5 0 0 1 16.5 4 Z"/>
    <path class="ko" d="M24 5.9 L25.1 8.5 L27.8 8.7 L25.7 10.4 L26.4 13.1 L24 11.6 L21.6 13.1 L22.3 10.4 L20.2 8.7 L22.9 8.5 Z"/>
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
    <path class="s" d="M11.5 13 H36.5 A2.5 2.5 0 0 1 39 15.5 V44 H9 V15.5 A2.5 2.5 0 0 1 11.5 13 Z"/>
    <rect x="13" y="19" width="8" height="12" rx="1.8" class="s lt"/>
    <rect x="27" y="19" width="8" height="12" rx="1.8" class="s lt"/>
    <g data-part="rooms" opacity="0">
    <rect class="lit" x="14.5" y="20.5" width="5" height="9" rx="1.2"/>
    <rect class="lit" x="28.5" y="20.5" width="5" height="9" rx="1.2"/>
    </g>
    <path class="s lt" d="M19 44 V38.5 A2 2 0 0 1 21 36.5 H27 A2 2 0 0 1 29 38.5 V44 Z"/>
    <rect class="s" x="7" y="32" width="34" height="4.5" rx="2.2"/>
    <g data-part="sign">
    <path class="s" d="M16.5 4 H31.5 A2.5 2.5 0 0 1 34 6.5 V13.5 A2.5 2.5 0 0 1 31.5 16 H16.5 A2.5 2.5 0 0 1 14 13.5 V6.5 A2.5 2.5 0 0 1 16.5 4 Z"/>
    <path class="lit" d="M24 5.9 L25.1 8.5 L27.8 8.7 L25.7 10.4 L26.4 13.1 L24 11.6 L21.6 13.1 L22.3 10.4 L20.2 8.7 L22.9 8.5 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [107, 7.4], 6: "M39.7 34.25 L8.3 34.25" },
  parts: { base: null, sign: "base", rooms: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "press", depth: 1.4, sfx: "bike-bell", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
