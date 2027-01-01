// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "taxi-user", label: "Taxi user", group: "Stock & transport actions", story: "Taxi honks, face nods", color: "#FFC21A", accent: "#20C997",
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
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#20C997"/>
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
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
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
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 4: [105.8, 7.4], 5: "M32.8 15.75 L15.2 15.75" },
  parts: { base: null, signGlow: "base", lampL: "base", lampR: "base", mark: null, face: "mark" },
  motion: [
    { verb: "slide", by: [-2.4, 0], hold: 50, sfx: "horn", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
