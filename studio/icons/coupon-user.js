// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "coupon-user", label: "Coupon user", group: "Checkout actions", story: "Coupon flutters, face nods", color: "#FFC233", accent: "#20C997",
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
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#20C997"/>
    </g>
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
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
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
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 0: [13.4, 7.1] },
  parts: { base: null, coupon: "base", main: "coupon", stub: "coupon", mark: null, face: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "rustle", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
