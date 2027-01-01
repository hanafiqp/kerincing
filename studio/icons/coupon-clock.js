// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "coupon-clock", label: "Coupon clock", group: "Checkout actions", story: "Coupon flutters, hands tick", color: "#FFC233", accent: "#B98CFF",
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
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [13.4, 7.1], 5: [8, 6.2] },
  parts: { base: null, coupon: "base", main: "coupon", stub: "coupon", mark: null, hands: "mark" },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "rustle", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
