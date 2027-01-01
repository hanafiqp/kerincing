// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cash-register-clock", label: "Cash register clock", group: "Checkout actions", story: "Drawer rings, hands tick", color: "#3CC4A0", accent: "#B98CFF",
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
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 2: [27.2, 6.7], 5: [69.2, 6.9], 6: 0 },
  parts: { base: null, key: "base", drawer: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "press", depth: 1.8, sfx: "jingle", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
