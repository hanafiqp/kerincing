// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shop-front-percent", label: "Shop front percent", group: "Stays", story: "Awning flaps, percent tilts", color: "#FF6B8A", accent: "#9B6BFF",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#7754c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#9B6BFF"/>
    <path d="M32.6 38.2 Q33.71 39.13 34.64 38.01 L38.79 33.04 Q39.71 31.93 38.6 31 L38.6 31 Q37.49 30.07 36.56 31.19 L32.41 36.16 Q31.49 37.27 32.6 38.2 Z" fill="#fff"/>
    <path d="M31.4 32.2 A1.5 1.5 0 1 0 34.4 32.2 A1.5 1.5 0 1 0 31.4 32.2 Z" fill="#fff"/>
    <path d="M36.8 37 A1.5 1.5 0 1 0 39.8 37 A1.5 1.5 0 1 0 36.8 37 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M32.6 38.2 Q33.71 39.13 34.64 38.01 L38.79 33.04 Q39.71 31.93 38.6 31 L38.6 31 Q37.49 30.07 36.56 31.19 L32.41 36.16 Q31.49 37.27 32.6 38.2 Z"/>
    <path class="ko" d="M31.4 32.2 A1.5 1.5 0 1 0 34.4 32.2 A1.5 1.5 0 1 0 31.4 32.2 Z"/>
    <path class="ko" d="M36.8 37 A1.5 1.5 0 1 0 39.8 37 A1.5 1.5 0 1 0 36.8 37 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.6 38.2 L38.6 31"/>
    <circle class="s lt" cx="32.9" cy="32.2" r="1.35"/>
    <circle class="s lt" cx="38.3" cy="37" r="1.35"/>
    </g>`,
  pen: { 0: [19.4, 7.4] },
  parts: { base: null, sign: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "bike-bell", part: "base" },
    { part: "mark", verb: "ring", pivot: [35.6, 34.6], amp: 14, cycles: 2, tone: "none", sfx: "percent", delay: 150 },
  ],
};
