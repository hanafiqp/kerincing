// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "taxi-clock", label: "Taxi clock", group: "Stock & transport actions", story: "Taxi honks, hands tick", color: "#FFC21A", accent: "#B98CFF",
  body: "metal", size: 2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <rect x="8" y="33" width="7" height="9" rx="2" fill="#3A3A42"/>
    <rect x="33" y="33" width="7" height="9" rx="2" fill="#3A3A42"/>
    <rect x="18" y="4.5" width="12" height="6" rx="1.6" fill="#3A3A42"/>
    <rect data-part="signGlow" x="18" y="4.5" width="12" height="6" rx="1.6" fill="#FFC21A" opacity="0"/>
    <path class="sh" d="M15.5 10 H32.5 A2.5 2.5 0 0 1 34.9 11.8 L38 20 H40 A3 3 0 0 1 43 23 V33 A3 3 0 0 1 40 36 H8 A3 3 0 0 1 5 33 V23 A3 3 0 0 1 8 20 H10 L13.1 11.8 A2.5 2.5 0 0 1 15.5 10 Z" fill="#D99A00" transform="translate(0 1.5)"/>
    <path d="M15.5 10 H32.5 A2.5 2.5 0 0 1 34.9 11.8 L38 20 H40 A3 3 0 0 1 43 23 V33 A3 3 0 0 1 40 36 H8 A3 3 0 0 1 5 33 V23 A3 3 0 0 1 8 20 H10 L13.1 11.8 A2.5 2.5 0 0 1 15.5 10 Z" fill="#FFC21A"/>
    <path d="M16.6 13.5 H31.4 A1 1 0 0 1 32.3 14.1 L34.1 18 H13.9 L15.7 14.1 A1 1 0 0 1 16.6 13.5 Z" fill="#5A6275"/>
    <rect class="hl" x="17.5" y="14.6" width="7" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <rect class="dt" x="11" y="30" width="2" height="2" fill="#3A3A42"/>
    <rect class="dt" x="15" y="32" width="2" height="2" fill="#3A3A42"/>
    <rect class="dt" x="19" y="30" width="2" height="2" fill="#3A3A42"/>
    <rect class="dt" x="23" y="32" width="2" height="2" fill="#3A3A42"/>
    <rect class="dt" x="27" y="30" width="2" height="2" fill="#3A3A42"/>
    <rect class="dt" x="31" y="32" width="2" height="2" fill="#3A3A42"/>
    <rect class="dt" x="35" y="30" width="2" height="2" fill="#3A3A42"/>
    <rect class="dt" x="18" y="24.5" width="12" height="3.2" rx="1.6" fill="#D99A00"/>
    <circle cx="11.5" cy="26" r="3" fill="#FFF0BF"/>
    <circle cx="36.5" cy="26" r="3" fill="#FFF0BF"/>
    <circle data-part="lampL" cx="11.5" cy="26" r="3" fill="#FFF7D6" opacity="0"/>
    <circle data-part="lampR" cx="36.5" cy="26" r="3" fill="#FFF7D6" opacity="0"/>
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
    <rect x="8" y="33" width="7" height="9" rx="2"/>
    <rect x="33" y="33" width="7" height="9" rx="2"/>
    <rect x="18" y="4.5" width="12" height="6" rx="3"/>
    <rect data-part="signGlow" class="lit" x="20.5" y="6.2" width="7" height="2.4" rx="1.2" opacity="0"/>
    <path class="gap" d="M15.5 10 H32.5 A2.5 2.5 0 0 1 34.9 11.8 L38 20 H40 A3 3 0 0 1 43 23 V33 A3 3 0 0 1 40 36 H8 A3 3 0 0 1 5 33 V23 A3 3 0 0 1 8 20 H10 L13.1 11.8 A2.5 2.5 0 0 1 15.5 10 Z"/>
    <path d="M15.5 10 H32.5 A2.5 2.5 0 0 1 34.9 11.8 L38 20 H40 A3 3 0 0 1 43 23 V33 A3 3 0 0 1 40 36 H8 A3 3 0 0 1 5 33 V23 A3 3 0 0 1 8 20 H10 L13.1 11.8 A2.5 2.5 0 0 1 15.5 10 Z"/>
    <path class="ko" d="M16.6 13.5 H31.4 A1 1 0 0 1 32.3 14.1 L34.1 18 H13.9 L15.7 14.1 A1 1 0 0 1 16.6 13.5 Z"/>
    <rect class="ko dt" x="18" y="24.5" width="12" height="3.2" rx="1.6"/>
    <rect class="ko dt" x="11" y="30" width="2" height="2"/>
    <rect class="ko dt" x="15" y="32" width="2" height="2"/>
    <rect class="ko dt" x="19" y="30" width="2" height="2"/>
    <rect class="ko dt" x="23" y="32" width="2" height="2"/>
    <rect class="ko dt" x="27" y="30" width="2" height="2"/>
    <rect class="ko dt" x="31" y="32" width="2" height="2"/>
    <rect class="ko dt" x="35" y="30" width="2" height="2"/>
    <circle class="ko" cx="11.5" cy="26" r="3"/>
    <circle class="ko" cx="36.5" cy="26" r="3"/>
    <circle data-part="lampL" cx="11.5" cy="26" r="1.6" opacity="0"/>
    <circle data-part="lampR" cx="36.5" cy="26" r="1.6" opacity="0"/>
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
    <rect class="s" x="8" y="33" width="7" height="9" rx="3"/>
    <rect class="s" x="33" y="33" width="7" height="9" rx="3"/>
    <rect class="s" x="18" y="4.5" width="12" height="6" rx="3"/>
    <rect data-part="signGlow" class="lit" x="20.5" y="6.5" width="7" height="2" rx="1" opacity="0"/>
    <path class="s" d="M15.5 10 H32.5 A2.5 2.5 0 0 1 34.9 11.8 L38 20 H40 A3 3 0 0 1 43 23 V33 A3 3 0 0 1 40 36 H8 A3 3 0 0 1 5 33 V23 A3 3 0 0 1 8 20 H10 L13.1 11.8 A2.5 2.5 0 0 1 15.5 10 Z"/>
    <path class="s lt" d="M16.6 13.5 H31.4 A1 1 0 0 1 32.3 14.1 L34.1 18 H13.9 L15.7 14.1 A1 1 0 0 1 16.6 13.5 Z"/>
    <path class="dt" d="M19.5 26.5 H28.5"/>
    <circle class="s lt" cx="11.5" cy="26" r="2.6"/>
    <circle class="s lt" cx="36.5" cy="26" r="2.6"/>
    <circle data-part="lampL" class="lit" cx="11.5" cy="26" r="2.6" opacity="0"/>
    <circle data-part="lampR" class="lit" cx="36.5" cy="26" r="2.6" opacity="0"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 4: [105.8, 7.4], 5: "M32.8 15.75 L15.2 15.75" },
  parts: { base: null, signGlow: "base", lampL: "base", lampR: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "slide", by: [-2.4, 0], hold: 50, sfx: "horn", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
