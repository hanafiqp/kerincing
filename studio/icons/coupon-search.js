// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "coupon-search", label: "Coupon search", group: "Checkout actions", story: "Coupon flutters, lens looks round", color: "#FFC233", accent: "#46C8FF",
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
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#46C8FF"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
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
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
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
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [13.4, 7.1], 5: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, coupon: "base", main: "coupon", stub: "coupon", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "rustle", part: "base" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
