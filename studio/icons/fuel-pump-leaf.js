// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "fuel-pump-leaf", label: "Fuel pump leaf", group: "Stock & transport actions", story: "Pump runs, leaf flutters", color: "#2DBE6C", accent: "#FFC83D",
  body: "metal", size: 1.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="nozzle">
    <path d="M39.5 27 V33 C39.5 38.5 34 38.5 30 36.5 L22 36.5" fill="none" stroke="#2F3A45" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M33 13.5 H40.5 A2.5 2.5 0 0 1 43 16 V25 A2.5 2.5 0 0 1 40.5 27.5 H38.5 A2.5 2.5 0 0 1 36 25 V17.5 H33 A2 2 0 0 1 33 13.5 Z" fill="#2F3A45"/>
    <rect class="dt" x="37.5" y="19" width="4" height="1.6" rx=".8" fill="#C8F0D6"/>
    </g>
    <path class="sh" d="M9 6 H25 A3 3 0 0 1 28 9 V39 H28.5 A1.5 1.5 0 0 1 30 40.5 V42.5 A1.5 1.5 0 0 1 28.5 44 H5.5 A1.5 1.5 0 0 1 4 42.5 V40.5 A1.5 1.5 0 0 1 5.5 39 H6 V9 A3 3 0 0 1 9 6 Z" fill="#1E9452" transform="translate(0 1.5)"/>
    <path d="M9 6 H25 A3 3 0 0 1 28 9 V39 H28.5 A1.5 1.5 0 0 1 30 40.5 V42.5 A1.5 1.5 0 0 1 28.5 44 H5.5 A1.5 1.5 0 0 1 4 42.5 V40.5 A1.5 1.5 0 0 1 5.5 39 H6 V9 A3 3 0 0 1 9 6 Z" fill="#2DBE6C"/>
    <rect x="10" y="10" width="14" height="9" rx="1.6" fill="#C8F0D6"/>
    <rect data-part="screen" x="10" y="10" width="14" height="9" rx="1.6" fill="#7CFFB0" opacity="0"/>
    <rect class="dt" x="12.5" y="12.5" width="7" height="1.6" rx=".8" fill="#1E9452"/>
    <rect class="dt" x="12.5" y="15.5" width="9" height="1.6" rx=".8" fill="#1E9452" opacity=".6"/>
    <rect class="dt" x="10" y="24" width="14" height="5" rx="1.6" fill="#1E9452"/>
    <rect class="hl" x="8.5" y="31.5" width="8" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M33.8 36.8 Q33.25 36.25 32.69 36.8 L31.6 37.89 Q31.05 38.45 31.6 39 L31.6 39 Q32.15 39.55 32.71 39 L33.8 37.91 Q34.35 37.35 33.8 36.8 Z" fill="#fff"/>
    <path d="M39.9 30.3 C40.5 35.4 38.6 38.6 35 38.6 A3.6 3.6 0 0 1 32 35 C32 31.6 35.4 30.1 39.9 30.3 Z M34.3 36 Q34.87 36.53 35.41 35.96 L37.04 34.21 Q37.57 33.63 37 33.1 L37 33.1 Q36.43 32.57 35.89 33.14 L34.26 34.89 Q33.73 35.47 34.3 36 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="nozzle">
    <path d="M40.9 27 V31 A6.4 6.4 0 0 1 34.5 37.4 H22 V34.6 H34.5 A3.6 3.6 0 0 0 38.1 31 V27 Z"/>
    <path d="M33 13.5 H40.5 A2.5 2.5 0 0 1 43 16 V25 A2.5 2.5 0 0 1 40.5 27.5 H38.5 A2.5 2.5 0 0 1 36 25 V17.5 H33 A2 2 0 0 1 33 13.5 Z"/>
    <rect class="ko dt" x="37.5" y="19" width="4" height="1.6" rx=".8"/>
    </g>
    <path d="M9 6 H25 A3 3 0 0 1 28 9 V39 A2.5 2.5 0 0 1 30.5 41.5 A2.5 2.5 0 0 1 28 44 H6.5 A2.5 2.5 0 0 1 4 41.5 A2.5 2.5 0 0 1 6.5 39 H6 V9 A3 3 0 0 1 9 6 Z"/>
    <rect class="ko" x="10" y="10" width="14" height="9" rx="3"/>
    <rect data-part="screen" x="12.5" y="12.5" width="9" height="4" rx="1" opacity="0"/>
    <rect class="ko dt" x="10" y="24" width="14" height="5" rx="1.6"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M33.8 36.8 Q33.25 36.25 32.69 36.8 L31.6 37.89 Q31.05 38.45 31.6 39 L31.6 39 Q32.15 39.55 32.71 39 L33.8 37.91 Q34.35 37.35 33.8 36.8 Z"/>
    <path class="ko" d="M39.9 30.3 C40.5 35.4 38.6 38.6 35 38.6 A3.6 3.6 0 0 1 32 35 C32 31.6 35.4 30.1 39.9 30.3 Z M34.3 36 Q34.87 36.53 35.41 35.96 L37.04 34.21 Q37.57 33.63 37 33.1 L37 33.1 Q36.43 32.57 35.89 33.14 L34.26 34.89 Q33.73 35.47 34.3 36 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="nozzle">
    <path d="M39.5 27 V31 A5 5 0 0 1 34.5 36 H22"/>
    <path class="s" d="M33 13.5 H40.5 A2.5 2.5 0 0 1 43 16 V25 A2.5 2.5 0 0 1 40.5 27.5 H38.5 A2.5 2.5 0 0 1 36 25 V17.5 H33 A2 2 0 0 1 33 13.5 Z"/>
    </g>
    <path class="s" d="M9 6 H25 A3 3 0 0 1 28 9 V39 A2.5 2.5 0 0 1 30.5 41.5 A2.5 2.5 0 0 1 28 44 H6.5 A2.5 2.5 0 0 1 4 41.5 A2.5 2.5 0 0 1 6.5 39 H6 V9 A3 3 0 0 1 9 6 Z"/>
    <rect class="s lt" x="10" y="10" width="14" height="9" rx="3"/>
    <rect data-part="screen" class="lit" x="13" y="13" width="8" height="3" rx="1.5" opacity="0"/>
    <path class="dt" d="M11 26.5 H23"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M39.9 30.3 C40.5 35.4 38.6 38.6 35 38.6 A3.6 3.6 0 0 1 32 35 C32 31.6 35.4 30.1 39.9 30.3 Z"/>
    <path d="M33.8 36.8 L31.6 39 M37 33.1 L34.3 36"/>
    </g>`,
  pen: { 2: [6.8, 7.4] },
  parts: { base: null, nozzle: "base", screen: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "water", part: "base" },
    { part: "mark", verb: "ring", pivot: [35.6, 34.6], amp: 14, cycles: 2, tone: "none", sfx: "flap", delay: 150 },
  ],
};
