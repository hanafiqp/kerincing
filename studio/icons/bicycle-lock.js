// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bicycle-lock", label: "Bicycle lock", group: "Rides", story: "Bike rolls off, lock snaps", color: "#E14FA8", accent: "#FFC83D",
  body: "metal", size: 1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="wheelB">
    <circle class="sh" cx="12.5" cy="32.2" r="7.5" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="3"/>
    <circle cx="12.5" cy="31" r="7.5" fill="none" stroke="#3A3F4B" stroke-width="3"/>
    <g class="dt" stroke="#3A3F4B" stroke-width="1.6" stroke-linecap="round" opacity=".55">
    <path d="M12.5 25 V37"/>
    <path d="M6.5 31 H18.5"/>
    </g>
    </g>
    <g data-part="wheelF">
    <circle class="sh" cx="35.5" cy="32.2" r="7.5" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="3"/>
    <circle cx="35.5" cy="31" r="7.5" fill="none" stroke="#3A3F4B" stroke-width="3"/>
    <g class="dt" stroke="#3A3F4B" stroke-width="1.6" stroke-linecap="round" opacity=".55">
    <path d="M35.5 25 V37"/>
    <path d="M29.5 31 H41.5"/>
    </g>
    </g>
    <path d="M12.5 31 L23 31 L18.5 19 M12.5 31 L18.5 19 H31 L23 31 M31 19 L35.5 31 M31 19 L29.5 13 H33.5" fill="none" stroke="#E14FA8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="14" y="14.5" width="8" height="3.4" rx="1.7" fill="#3A3F4B"/>
    <g data-part="crank">
    <circle cx="23" cy="31" r="3.2" fill="#FFD3EE"/>
    <path d="M23 31 L25.5 34.6" stroke="#B02F80" stroke-width="2" stroke-linecap="round"/>
    <rect class="dt" x="24" y="34.3" width="3.4" height="1.6" rx=".8" fill="#3A3F4B"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="sh" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#FFC83D"/>
    <path d="M34 38.1 A1.6 1.6 0 1 0 37.2 38.1 A1.6 1.6 0 1 0 34 38.1 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="wheelB">
    <circle cx="12.5" cy="31" r="9"/>
    <circle class="ko" cx="12.5" cy="31" r="6"/>
    <rect class="dt" x="11.7" y="25" width="1.6" height="12"/>
    <rect class="dt" x="6.5" y="30.2" width="12" height="1.6"/>
    </g>
    <g data-part="wheelF">
    <circle cx="35.5" cy="31" r="9"/>
    <circle class="ko" cx="35.5" cy="31" r="6"/>
    <rect class="dt" x="34.7" y="25" width="1.6" height="12"/>
    <rect class="dt" x="29.5" y="30.2" width="12" height="1.6"/>
    </g>
    <rect x="11" y="29.5" width="13.5" height="3" rx="1.5" transform="rotate(0.00 17.75 31)"/>
    <rect x="12.841997191011853" y="23.5" width="15.816005617976295" height="3" rx="1.5" transform="rotate(-110.56 20.75 25)"/>
    <rect x="7.291796067500631" y="23.5" width="16.41640786499874" height="3" rx="1.5" transform="rotate(-63.43 15.5 25)"/>
    <rect x="17" y="17.5" width="15.5" height="3" rx="1.5" transform="rotate(0.00 24.75 19)"/>
    <rect x="18.28889744907202" y="23.5" width="17.42220510185596" height="3" rx="1.5" transform="rotate(123.69 27 25)"/>
    <rect x="25.341997191011853" y="23.5" width="15.816005617976295" height="3" rx="1.5" transform="rotate(69.44 33.25 25)"/>
    <rect x="25.657670780786756" y="14.5" width="9.18465843842649" height="3" rx="1.5" transform="rotate(-104.04 30.25 16)"/>
    <rect x="28" y="11.5" width="7" height="3" rx="1.5" transform="rotate(0.00 31.5 13)"/>
    <rect x="14" y="14.5" width="8" height="3.4" rx="1.7"/>
    <g data-part="crank">
    <circle class="gap" cx="23" cy="31" r="3.2"/>
    <circle cx="23" cy="31" r="3.2"/>
    <circle class="ko" cx="23" cy="31" r="1.2"/>
    <rect x="21.058539299918888" y="31.799999999999997" width="6.3829214001622265" height="2" rx="1" transform="rotate(55.22 24.25 32.8)"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="gap" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    </g>
    <path class="gap" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path class="ko" d="M33.9 38.1 A1.7 1.7 0 1 0 37.3 38.1 A1.7 1.7 0 1 0 33.9 38.1 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="wheelB">
    <circle class="s lt" cx="12.5" cy="31" r="9"/>
    <path d="M12.5 26 V36"/>
    </g>
    <g data-part="wheelF">
    <circle class="s lt" cx="35.5" cy="31" r="9"/>
    <path d="M35.5 26 V36"/>
    </g>
    <path d="M31 19 L35.5 31 M31 19 L29.5 13 H33.5"/>
    <path class="s" d="M12.5 31 L18.5 19 H31 L23 31 Z"/>
    <path d="M23 31 L18.5 19"/>
    <rect class="s" x="13.5" y="13.5" width="9" height="4.5" rx="2.25"/>
    <g data-part="crank">
    <circle class="s" cx="23" cy="31" r="3"/>
    <path d="M24.7 33.4 L26 35.2"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [35, 6.2], 2: [47.6, 6.2] },
  parts: { base: null, wheelB: "base", wheelF: "base", crank: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", by: [3, 0], hold: 50, sfx: "bike-bell", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
