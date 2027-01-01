// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cash-register-percent", label: "Cash register percent", group: "Checkout actions", story: "Drawer rings, percent tilts", color: "#3CC4A0", accent: "#9B6BFF",
  body: "metal", size: 1.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <rect x="29.5" y="9" width="3" height="5" fill="#24957A"/>
    <rect x="24" y="3.5" width="14" height="6.5" rx="2" fill="#3CC4A0"/>
    <rect class="dt" x="26" y="5.3" width="10" height="2.9" rx="1" fill="#CFF3E9"/>
    <path class="sh" d="M12 13 H36 A3 3 0 0 1 38.9 15.3 L41 29 H7 L9.1 15.3 A3 3 0 0 1 12 13 Z" fill="#24957A" transform="translate(0 1.6)"/>
    <path d="M12 13 H36 A3 3 0 0 1 38.9 15.3 L41 29 H7 L9.1 15.3 A3 3 0 0 1 12 13 Z" fill="#3CC4A0"/>
    <rect class="dt" x="12.5" y="17.5" width="3.5" height="2.6" rx="1" fill="#CFF3E9"/>
    <rect class="dt" x="12.5" y="22.5" width="3.5" height="2.6" rx="1" fill="#CFF3E9"/>
    <rect class="dt" x="17.5" y="17.5" width="3.5" height="2.6" rx="1" fill="#CFF3E9"/>
    <rect class="dt" x="17.5" y="22.5" width="3.5" height="2.6" rx="1" fill="#CFF3E9"/>
    <rect class="dt" x="22.5" y="17.5" width="3.5" height="2.6" rx="1" fill="#CFF3E9"/>
    <rect class="dt" x="22.5" y="22.5" width="3.5" height="2.6" rx="1" fill="#CFF3E9"/>
    <rect class="hl" x="13" y="14.5" width="10" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <rect data-part="key" x="29" y="18" width="6.5" height="6" rx="1.6" fill="#FFC845"/>
    <path class="sh" d="M6 29 H42 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 Z" fill="#24957A" transform="translate(0 2)"/>
    <path d="M6 29 H42 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 Z" fill="#3CC4A0"/>
    <g data-part="drawer">
    <rect x="10" y="32" width="28" height="8" rx="2" fill="#CFF3E9"/>
    <rect class="dt" x="20" y="35" width="8" height="2" rx="1" fill="#3CC4A0"/>
    </g>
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
    <rect x="29.5" y="9" width="3" height="5"/>
    <rect x="24" y="3.5" width="14" height="6.5" rx="3"/>
    <rect class="ko dt" x="26" y="5.3" width="10" height="2.9" rx="1"/>
    <path d="M12 13 H36 A3 3 0 0 1 38.9 15.3 L41 29 H7 L9.1 15.3 A3 3 0 0 1 12 13 Z"/>
    <rect class="ko dt" x="12.5" y="17.5" width="3.5" height="2.6" rx="1"/>
    <rect class="ko dt" x="12.5" y="22.5" width="3.5" height="2.6" rx="1"/>
    <rect class="ko dt" x="17.5" y="17.5" width="3.5" height="2.6" rx="1"/>
    <rect class="ko dt" x="17.5" y="22.5" width="3.5" height="2.6" rx="1"/>
    <rect class="ko dt" x="22.5" y="17.5" width="3.5" height="2.6" rx="1"/>
    <rect class="ko dt" x="22.5" y="22.5" width="3.5" height="2.6" rx="1"/>
    <rect data-part="key" class="ko" x="29" y="18" width="6.5" height="6" rx="1.6"/>
    <path class="gap" d="M6 29 H42 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 Z"/>
    <path d="M6 29 H42 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 Z"/>
    <g data-part="drawer">
    <rect class="gap" x="10" y="32" width="28" height="8" rx="3"/>
    <rect x="10" y="32" width="28" height="8" rx="3"/>
    <rect class="ko" x="19.5" y="34.6" width="9" height="2.8" rx="1.4"/>
    </g>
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
    <path d="M31 10 V13"/>
    <rect class="s lt" x="24" y="3.5" width="14" height="6.5" rx="3"/>
    <path class="s" d="M12 13 H36 A3 3 0 0 1 38.9 15.3 L41 29 H7 L9.1 15.3 A3 3 0 0 1 12 13 Z"/>
    <path class="dt" d="M13 19 H24 M13 24 H24"/>
    <rect data-part="key" class="s lt" x="29" y="18" width="6.5" height="6" rx="2.5"/>
    <path class="s" d="M6 29 H42 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 Z"/>
    <g data-part="drawer">
    <rect class="s" x="10" y="32" width="28" height="8" rx="3"/>
    <path d="M21 36 H27"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.6 38.2 L38.6 31"/>
    <circle class="s lt" cx="32.9" cy="32.2" r="1.35"/>
    <circle class="s lt" cx="38.3" cy="37" r="1.35"/>
    </g>`,
  pen: { 2: [27.2, 6.7], 5: [68.6, 6.9], 6: 0 },
  parts: { base: null, key: "base", drawer: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.8, sfx: "jingle", part: "base" },
    { part: "mark", verb: "ring", pivot: [35.6, 34.6], amp: 14, cycles: 2, tone: "none", sfx: "percent", delay: 150 },
  ],
};
