// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "coupon-warning", label: "Coupon warning", group: "Checkout actions", story: "Coupon flutters, warning wobbles", color: "#FFC233", accent: "#FF5263",
  body: "paper", size: 0.1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="coupon">
    <g data-part="main">
    <path class="sh" d="M7 12 H30.5 A2.5 2.5 0 0 0 33 14.5 V33.5 A2.5 2.5 0 0 0 30.5 36 H7 A3 3 0 0 1 4 33 V15 A3 3 0 0 1 7 12 Z" fill="#E09A00" transform="translate(0 1.6)"/>
    <path d="M7 12 H30.5 A2.5 2.5 0 0 0 33 14.5 V33.5 A2.5 2.5 0 0 0 30.5 36 H7 A3 3 0 0 1 4 33 V15 A3 3 0 0 1 7 12 Z" fill="#FFC233"/>
    <circle cx="13.5" cy="19.5" r="3" fill="#FFF4D1"/>
    <circle cx="24.5" cy="28.5" r="3" fill="#FFF4D1"/>
    <path d="M23.2 15.8 L25.4 17.4 L14.8 32.2 L12.6 30.6 Z" fill="#FFF4D1"/>
    <rect class="dt" x="32.3" y="16.2" width="1.4" height="1.6" rx=".7" fill="#E09A00"/>
    <rect class="dt" x="32.3" y="19.7" width="1.4" height="1.6" rx=".7" fill="#E09A00"/>
    <rect class="dt" x="32.3" y="23.2" width="1.4" height="1.6" rx=".7" fill="#E09A00"/>
    <rect class="dt" x="32.3" y="26.7" width="1.4" height="1.6" rx=".7" fill="#E09A00"/>
    <rect class="dt" x="32.3" y="30.2" width="1.4" height="1.6" rx=".7" fill="#E09A00"/>
    <rect class="hl" x="8" y="14.5" width="10" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="stub">
    <path class="sh" d="M35.5 12 H41 A3 3 0 0 1 44 15 V33 A3 3 0 0 1 41 36 H35.5 A2.5 2.5 0 0 0 33 33.5 V14.5 A2.5 2.5 0 0 0 35.5 12 Z" fill="#E09A00" transform="translate(0 1.6)"/>
    <path d="M35.5 12 H41 A3 3 0 0 1 44 15 V33 A3 3 0 0 1 41 36 H35.5 A2.5 2.5 0 0 0 33 33.5 V14.5 A2.5 2.5 0 0 0 35.5 12 Z" fill="#FFC233"/>
    <rect class="dt" x="37.4" y="17" width="2.4" height="14" rx="1.2" fill="#C27C00" opacity=".45"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF5263"/>
    <path d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 35.3 A1.45 1.45 0 0 1 34.15 35.3 Z" fill="#fff"/>
    <path d="M33.92 38.6 A1.68 1.68 0 1 0 37.28 38.6 A1.68 1.68 0 1 0 33.92 38.6 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="coupon">
    <g data-part="main">
    <path d="M7 12 H30.5 A2.5 2.5 0 0 0 33 14.5 V33.5 A2.5 2.5 0 0 0 30.5 36 H7 A3 3 0 0 1 4 33 V15 A3 3 0 0 1 7 12 Z"/>
    <circle class="ko" cx="13.5" cy="19.5" r="3"/>
    <circle class="ko" cx="24.5" cy="28.5" r="3"/>
    <path class="ko" d="M23.2 15.8 L25.4 17.4 L14.8 32.2 L12.6 30.6 Z"/>
    </g>
    <g data-part="stub">
    <path class="gap" d="M35.5 12 H41 A3 3 0 0 1 44 15 V33 A3 3 0 0 1 41 36 H35.5 A2.5 2.5 0 0 0 33 33.5 V14.5 A2.5 2.5 0 0 0 35.5 12 Z"/>
    <path d="M35.5 12 H41 A3 3 0 0 1 44 15 V33 A3 3 0 0 1 41 36 H35.5 A2.5 2.5 0 0 0 33 33.5 V14.5 A2.5 2.5 0 0 0 35.5 12 Z"/>
    <rect class="ko dt" x="37.4" y="17" width="2.4" height="14" rx="1.2"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 35.3 A1.45 1.45 0 0 1 34.15 35.3 Z"/>
    <path class="ko" d="M33.92 38.6 A1.68 1.68 0 1 0 37.28 38.6 A1.68 1.68 0 1 0 33.92 38.6 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="coupon">
    <g data-part="main">
    <path class="s" d="M7 12 H30.5 A2.5 2.5 0 0 0 33 14.5 V33.5 A2.5 2.5 0 0 0 30.5 36 H7 A3 3 0 0 1 4 33 V15 A3 3 0 0 1 7 12 Z"/>
    <circle class="s lt" cx="13.5" cy="19.5" r="2.8"/>
    <circle class="s lt" cx="24.5" cy="28.5" r="2.8"/>
    <path d="M24 17 L14 31"/>
    </g>
    <g data-part="stub">
    <path class="s" d="M35.5 12 H41 A3 3 0 0 1 44 15 V33 A3 3 0 0 1 41 36 H35.5 A2.5 2.5 0 0 0 33 33.5 V14.5 A2.5 2.5 0 0 0 35.5 12 Z"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 30.4 L35.6 35.3"/>
    <circle class="dot" cx="35.6" cy="38.6" r="1.4"/>
    </g>`,
  pen: { 0: [13.4, 7.1] },
  parts: { base: null, coupon: "base", main: "coupon", stub: "coupon", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "rustle", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150 },
  ],
};
