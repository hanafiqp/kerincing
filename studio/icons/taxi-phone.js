// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "taxi-phone", label: "Taxi phone", group: "Stock & transport actions", story: "Taxi honks, phone rings", color: "#FFC21A", accent: "#2FC274",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#2FC274"/>
    <path d="M32.85 30.43 H33.75 A.86 .86 0 0 1 34.57 31.05 L34.95 32.45 A.86 .86 0 0 1 34.7 33.31 L34.01 33.91 A5.59 5.59 0 0 0 36.29 36.19 L36.89 35.5 A.86 .86 0 0 1 37.75 35.25 L39.15 35.63 A.86 .86 0 0 1 39.77 36.45 V37.35 A1.42 1.42 0 0 1 38.27 38.77 C34.53 38.51 31.69 35.67 31.43 31.93 A1.42 1.42 0 0 1 32.85 30.43 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M32.85 30.43 H33.75 A.86 .86 0 0 1 34.57 31.05 L34.95 32.45 A.86 .86 0 0 1 34.7 33.31 L34.01 33.91 A5.59 5.59 0 0 0 36.29 36.19 L36.89 35.5 A.86 .86 0 0 1 37.75 35.25 L39.15 35.63 A.86 .86 0 0 1 39.77 36.45 V37.35 A1.42 1.42 0 0 1 38.27 38.77 C34.53 38.51 31.69 35.67 31.43 31.93 A1.42 1.42 0 0 1 32.85 30.43 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M32.85 30.43 H33.75 A.86 .86 0 0 1 34.57 31.05 L34.95 32.45 A.86 .86 0 0 1 34.7 33.31 L34.01 33.91 A5.59 5.59 0 0 0 36.29 36.19 L36.89 35.5 A.86 .86 0 0 1 37.75 35.25 L39.15 35.63 A.86 .86 0 0 1 39.77 36.45 V37.35 A1.42 1.42 0 0 1 38.27 38.77 C34.53 38.51 31.69 35.67 31.43 31.93 A1.42 1.42 0 0 1 32.85 30.43 Z"/>
    </g>`,
  pen: { 4: [105.8, 7.4], 5: "M32.8 15.75 L15.2 15.75" },
  parts: { base: null, signGlow: "base", lampL: "base", lampR: "base", mark: null },
  motion: [
    { verb: "slide", by: [-2.4, 0], hold: 50, sfx: "horn", part: "base" },
    { part: "mark", verb: "ring", pivot: [35.6, 34.6], amp: 14, cycles: 3, tone: "none", style: "rattle", sfx: "phone-ring", delay: 150 },
  ],
};
