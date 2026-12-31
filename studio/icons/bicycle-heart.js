// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bicycle-heart", label: "Bicycle heart", group: "Rides", story: "Bike rolls off, heart beats", color: "#E14FA8", accent: "#FFC83D",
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
    <path class="sh" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z" fill="#FFC83D"/>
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
    <path class="gap" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    <path d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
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
    <path class="s ac" d="M35.6 42.8 C31.18 39.68 26.5 36.04 26.5 31.88 C26.5 26.42 33.26 25.38 35.6 30.32 C37.94 25.38 44.7 26.42 44.7 31.88 C44.7 36.04 40.02 39.68 35.6 42.8 Z"/>
    </g>`,
  pen: { 0: [35, 6.2] },
  parts: { base: null, wheelB: "base", wheelF: "base", crank: "base", mark: null },
  motion: [
    { verb: "slide", by: [3, 0], hold: 50, sfx: "bike-bell", part: "base" },
    { verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150 },
  ],
};
