// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shop-front-clock", label: "Shop front clock", group: "Stays", story: "Awning flaps, hands tick", color: "#FF6B8A", accent: "#B98CFF",
  body: "stone", size: 4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M9.5 8 H38.5 A2.5 2.5 0 0 1 41 10.5 V44 H7 V10.5 A2.5 2.5 0 0 1 9.5 8 Z" fill="#D94468" transform="translate(0 1.4)"/>
    <path d="M9.5 8 H38.5 A2.5 2.5 0 0 1 41 10.5 V44 H7 V10.5 A2.5 2.5 0 0 1 9.5 8 Z" fill="#FF6B8A"/>
    <rect x="10" y="27" width="16" height="13" rx="2" fill="#FFE1E8"/>
    <path d="M29 44 V29 A2 2 0 0 1 31 27 H36 A2 2 0 0 1 38 29 V44 Z" fill="#FFE1E8"/>
    <circle class="dt" cx="35.5" cy="36" r="1" fill="#D94468"/>
    <g data-part="sign">
    <path d="M14.5 31 L18 27.8 L21.5 31" fill="none" stroke="#D94468" stroke-width="1.6" stroke-linejoin="round"/>
    <path class="sh" d="M14.1 31 H21.9 A1.6 1.6 0 0 1 23.5 32.6 V34.9 A1.6 1.6 0 0 1 21.9 36.5 H14.1 A1.6 1.6 0 0 1 12.5 34.9 V32.6 A1.6 1.6 0 0 1 14.1 31 Z" fill="#1F8C79" transform="translate(0 0.8)"/>
    <path d="M14.1 31 H21.9 A1.6 1.6 0 0 1 23.5 32.6 V34.9 A1.6 1.6 0 0 1 21.9 36.5 H14.1 A1.6 1.6 0 0 1 12.5 34.9 V32.6 A1.6 1.6 0 0 1 14.1 31 Z" fill="#2FB8A0"/>
    <rect class="dt" x="14.5" y="33" width="7" height="1.6" rx=".8" fill="#fff" opacity=".8"/>
    </g>
    <path class="sh" d="M5.5 14 H42.5 A1.5 1.5 0 0 1 44 15.5 V20.5 A3.333 3.333 0 0 1 37.333 20.5 A3.333 3.333 0 0 1 30.667 20.5 A3.333 3.333 0 0 1 24 20.5 A3.333 3.333 0 0 1 17.333 20.5 A3.333 3.333 0 0 1 10.667 20.5 A3.333 3.333 0 0 1 4 20.5 V15.5 A1.5 1.5 0 0 1 5.5 14 Z" fill="#D94468" transform="translate(0 1.2)"/>
    <path d="M5.5 14 H42.5 A1.5 1.5 0 0 1 44 15.5 V20.5 A3.333 3.333 0 0 1 37.333 20.5 A3.333 3.333 0 0 1 30.667 20.5 A3.333 3.333 0 0 1 24 20.5 A3.333 3.333 0 0 1 17.333 20.5 A3.333 3.333 0 0 1 10.667 20.5 A3.333 3.333 0 0 1 4 20.5 V15.5 A1.5 1.5 0 0 1 5.5 14 Z" fill="#FFFFFF"/>
    <path d="M10.667 14 H17.333 V20.5 A3.333 3.333 0 0 1 10.667 20.5 Z M24 14 H30.667 V20.5 A3.333 3.333 0 0 1 24 20.5 Z M37.333 14 H42.5 A1.5 1.5 0 0 1 44 15.5 V20.5 A3.333 3.333 0 0 1 37.333 20.5 Z" fill="#FF6B8A"/>
    <rect class="hl" x="10" y="10" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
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
    <path d="M9.5 8 H38.5 A2.5 2.5 0 0 1 41 10.5 V44 H7 V10.5 A2.5 2.5 0 0 1 9.5 8 Z"/>
    <rect class="ko" x="10" y="27" width="16" height="13" rx="2"/>
    <path class="ko" d="M29 44 V29 A2 2 0 0 1 31 27 H36 A2 2 0 0 1 38 29 V44 Z"/>
    <g data-part="sign">
    <path d="M14 31.4 L18 27.6 L22 31.4 L20.6 31.4 L18 29 L15.4 31.4 Z"/>
    <rect x="12.5" y="31" width="11" height="5.5" rx="1.6"/>
    </g>
    <path class="gap" d="M5.5 14 H42.5 A1.5 1.5 0 0 1 44 15.5 V20.5 A3.333 3.333 0 0 1 37.333 20.5 A3.333 3.333 0 0 1 30.667 20.5 A3.333 3.333 0 0 1 24 20.5 A3.333 3.333 0 0 1 17.333 20.5 A3.333 3.333 0 0 1 10.667 20.5 A3.333 3.333 0 0 1 4 20.5 V15.5 A1.5 1.5 0 0 1 5.5 14 Z"/>
    <path d="M5.5 14 H42.5 A1.5 1.5 0 0 1 44 15.5 V20.5 A3.333 3.333 0 0 1 37.333 20.5 A3.333 3.333 0 0 1 30.667 20.5 A3.333 3.333 0 0 1 24 20.5 A3.333 3.333 0 0 1 17.333 20.5 A3.333 3.333 0 0 1 10.667 20.5 A3.333 3.333 0 0 1 4 20.5 V15.5 A1.5 1.5 0 0 1 5.5 14 Z"/>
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
    <path class="s" d="M9.5 8 H38.5 A2.5 2.5 0 0 1 41 10.5 V44 H7 V10.5 A2.5 2.5 0 0 1 9.5 8 Z"/>
    <rect class="s lt" x="10" y="27" width="16" height="13" rx="2"/>
    <path class="s lt" d="M29 44 V29 A2 2 0 0 1 31 27 H36 A2 2 0 0 1 38 29 V44 Z"/>
    <g data-part="sign">
    <path d="M15 31 L18 28.3 L21 31"/>
    <rect class="s" x="12.5" y="31" width="11" height="5.5" rx="1.6"/>
    </g>
    <path class="s" d="M5.5 14 H42.5 A1.5 1.5 0 0 1 44 15.5 V20.5 A3.333 3.333 0 0 1 37.333 20.5 A3.333 3.333 0 0 1 30.667 20.5 A3.333 3.333 0 0 1 24 20.5 A3.333 3.333 0 0 1 17.333 20.5 A3.333 3.333 0 0 1 10.667 20.5 A3.333 3.333 0 0 1 4 20.5 V15.5 A1.5 1.5 0 0 1 5.5 14 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [19.4, 7.4] },
  parts: { base: null, sign: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "press", depth: 1.4, sfx: "bike-bell", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
