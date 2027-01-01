// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "coupon-gift", label: "Coupon gift", group: "Checkout actions", story: "Coupon flutters, bow wiggles", color: "#FFC233", accent: "#FF6FA5",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c15787" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF6FA5"/>
    <path d="M35.6 32.2 Q36.19 31.64 35.63 31.05 L34.85 30.23 Q34.29 29.64 33.7 30.2 L33.7 30.2 Q33.11 30.76 33.67 31.35 L34.45 32.17 Q35.01 32.76 35.6 32.2 Z" fill="#fff"/>
    <path d="M35.6 32.2 Q36.19 32.76 36.75 32.17 L37.53 31.35 Q38.09 30.76 37.5 30.2 L37.5 30.2 Q36.91 29.64 36.35 30.23 L35.57 31.05 Q35.01 31.64 35.6 32.2 Z" fill="#fff"/>
    <path d="M31.8 32.4 H39.4 A.6 .6 0 0 1 40 33 V34.1 A.6 .6 0 0 1 39.4 34.7 H31.8 A.6 .6 0 0 1 31.2 34.1 V33 A.6 .6 0 0 1 31.8 32.4 Z" fill="#fff"/>
    <path d="M31.9 35.7 Q31.9 35.5 32.1 35.5 L39.1 35.5 Q39.3 35.5 39.3 35.7 L39.3 38 Q39.3 39.1 38.2 39.1 L33 39.1 Q31.9 39.1 31.9 38 Z" fill="#fff"/>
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
    <path class="ko" d="M35.6 32.2 Q36.19 31.64 35.63 31.05 L34.85 30.23 Q34.29 29.64 33.7 30.2 L33.7 30.2 Q33.11 30.76 33.67 31.35 L34.45 32.17 Q35.01 32.76 35.6 32.2 Z"/>
    <path class="ko" d="M35.6 32.2 Q36.19 32.76 36.75 32.17 L37.53 31.35 Q38.09 30.76 37.5 30.2 L37.5 30.2 Q36.91 29.64 36.35 30.23 L35.57 31.05 Q35.01 31.64 35.6 32.2 Z"/>
    <path class="ko" d="M31.8 32.4 H39.4 A.6 .6 0 0 1 40 33 V34.1 A.6 .6 0 0 1 39.4 34.7 H31.8 A.6 .6 0 0 1 31.2 34.1 V33 A.6 .6 0 0 1 31.8 32.4 Z"/>
    <path class="ko" d="M31.9 35.7 Q31.9 35.5 32.1 35.5 L39.1 35.5 Q39.3 35.5 39.3 35.7 L39.3 38 Q39.3 39.1 38.2 39.1 L33 39.1 Q31.9 39.1 31.9 38 Z"/>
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
    <path class="s lt" d="M31.8 32.4 H39.4 A.6 .6 0 0 1 40 33 V34.1 A.6 .6 0 0 1 39.4 34.7 H31.8 A.6 .6 0 0 1 31.2 34.1 V33 A.6 .6 0 0 1 31.8 32.4 Z"/>
    <path class="s lt" d="M31.9 35.7 Q31.9 35.5 32.1 35.5 L39.1 35.5 Q39.3 35.5 39.3 35.7 L39.3 38 Q39.3 39.1 38.2 39.1 L33 39.1 Q31.9 39.1 31.9 38 Z"/>
    <path d="M35.6 32.2 L33.7 30.2 M35.6 32.2 L37.5 30.2"/>
    </g>`,
  pen: { 0: [13.4, 7.1] },
  parts: { base: null, coupon: "base", main: "coupon", stub: "coupon", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "rustle", part: "base" },
    { part: "mark", verb: "ring", pivot: [35.6, 34.6], amp: 9, cycles: 2, tone: "none", sfx: "sparkle", delay: 150 },
  ],
};
