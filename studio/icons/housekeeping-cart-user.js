// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "housekeeping-cart-user", label: "Housekeeping cart user", group: "Laundry & cleaning actions", story: "Cart rolls on, face nods", color: "#15AABF", accent: "#FFC83D",
  body: "metal", size: 1.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="cart">
    <g data-part="wheelB">
    <circle cx="18" cy="41" r="4" fill="#3A3F4B"/>
    <circle class="dt" cx="18" cy="41" r="1.6" fill="#D2F4F9"/>
    <rect class="dt" x="17.2" y="37.6" width="1.6" height="2.4" rx=".8" fill="#D2F4F9"/>
    </g>
    <g data-part="wheelF">
    <circle cx="36" cy="41" r="4" fill="#3A3F4B"/>
    <circle class="dt" cx="36" cy="41" r="1.6" fill="#D2F4F9"/>
    <rect class="dt" x="35.2" y="37.6" width="1.6" height="2.4" rx=".8" fill="#D2F4F9"/>
    </g>
    <path d="M40 13 H43 V27 H40" fill="none" stroke="#0C7F90" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <path class="sh" d="M17 9 H37 A3 3 0 0 1 40 12 V37 H14 V12 A3 3 0 0 1 17 9 Z" fill="#0C7F90" transform="translate(0 1.2)"/>
    <path d="M17 9 H37 A3 3 0 0 1 40 12 V37 H14 V12 A3 3 0 0 1 17 9 Z" fill="#15AABF"/>
    <path d="M18.5 12.5 H35.5 A1.5 1.5 0 0 1 37 14 V22 H17 V14 A1.5 1.5 0 0 1 18.5 12.5 Z" fill="#D2F4F9"/>
    <path d="M17 25 H37 V34 H17 Z" fill="#D2F4F9"/>
    <path d="M21.5 16 H32.5 A2 2 0 0 1 34.5 18 V22 H19.5 V18 A2 2 0 0 1 21.5 16 Z" fill="#FF8FB1"/>
    <rect class="dt" x="19.5" y="19" width="15" height="1.4" fill="#E0628A"/>
    <path d="M21.5 28 H32.5 A2 2 0 0 1 34.5 30 V34 H19.5 V30 A2 2 0 0 1 21.5 28 Z" fill="#FF8FB1"/>
    <rect class="dt" x="19.5" y="31" width="15" height="1.4" fill="#E0628A"/>
    <path class="sh" d="M5 13 H16 V32 A4.5 4.5 0 0 1 11.5 36.5 H9.5 A4.5 4.5 0 0 1 5 32 Z" fill="#5A3DD6" transform="translate(0 1.2)"/>
    <path d="M5 13 H16 V32 A4.5 4.5 0 0 1 11.5 36.5 H9.5 A4.5 4.5 0 0 1 5 32 Z" fill="#7C5CFA"/>
    <rect class="dt" x="5" y="13" width="11" height="2.4" fill="#5A3DD6"/>
    <rect class="hl" x="7" y="18" width="1.6" height="9" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#FFC83D"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#FFC83D"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="cart">
    <g data-part="wheelB">
    <circle cx="18" cy="41" r="4"/>
    <circle class="ko" cx="18" cy="39.4" r="1.3"/>
    </g>
    <g data-part="wheelF">
    <circle cx="36" cy="41" r="4"/>
    <circle class="ko" cx="36" cy="39.4" r="1.3"/>
    </g>
    <path d="M40 12 H44.2 V28 H40 V25.6 H41.8 V14.4 H40 Z"/>
    <path class="gap" d="M17 9 H37 A3 3 0 0 1 40 12 V37 H14 V12 A3 3 0 0 1 17 9 Z"/>
    <path d="M17 9 H37 A3 3 0 0 1 40 12 V37 H14 V12 A3 3 0 0 1 17 9 Z"/>
    <path class="ko" d="M18.5 12.5 H35.5 A1.5 1.5 0 0 1 37 14 V22 H17 V14 A1.5 1.5 0 0 1 18.5 12.5 Z"/>
    <path class="ko" d="M17 25 H37 V34 H17 Z"/>
    <path d="M21.5 16 H32.5 A2 2 0 0 1 34.5 18 V22 H19.5 V18 A2 2 0 0 1 21.5 16 Z"/>
    <path d="M21.5 28 H32.5 A2 2 0 0 1 34.5 30 V34 H19.5 V30 A2 2 0 0 1 21.5 28 Z"/>
    <path class="gap" d="M5 13 H16 V32 A4.5 4.5 0 0 1 11.5 36.5 H9.5 A4.5 4.5 0 0 1 5 32 Z"/>
    <path d="M5 13 H16 V32 A4.5 4.5 0 0 1 11.5 36.5 H9.5 A4.5 4.5 0 0 1 5 32 Z"/>
    <rect class="ko dt" x="5" y="15.5" width="11" height="1.6"/>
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
    <g data-part="cart">
    <g data-part="wheelB">
    <circle class="s" cx="18" cy="41" r="4"/>
    <circle class="dot" cx="18" cy="39.7" r="1"/>
    </g>
    <g data-part="wheelF">
    <circle class="s" cx="36" cy="41" r="4"/>
    <circle class="dot" cx="36" cy="39.7" r="1"/>
    </g>
    <path d="M40 13 H43 V27 H40"/>
    <path class="s" d="M17 9 H37 A3 3 0 0 1 40 12 V37 H14 V12 A3 3 0 0 1 17 9 Z"/>
    <path class="s lt" d="M18.5 12.5 H35.5 A1.5 1.5 0 0 1 37 14 V22 H17 V14 A1.5 1.5 0 0 1 18.5 12.5 Z"/>
    <path class="s" d="M21.5 16 H32.5 A2 2 0 0 1 34.5 18 V22 H19.5 V18 A2 2 0 0 1 21.5 16 Z"/>
    <path class="s" d="M5 13 H16 V32 A4.5 4.5 0 0 1 11.5 36.5 H9.5 A4.5 4.5 0 0 1 5 32 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 5: [11, 7.3], 7: "M33.2 19 L20.8 19" },
  parts: { base: null, cart: "base", wheelB: "cart", wheelF: "cart", mark: null, face: "mark" },
  motion: [
    { verb: "slide", by: [-3, 0], hold: 50, sfx: "rattle", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
