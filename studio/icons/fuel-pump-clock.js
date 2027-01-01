// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "fuel-pump-clock", label: "Fuel pump clock", group: "Stock & transport actions", story: "Pump runs, hands tick", color: "#2DBE6C", accent: "#B98CFF",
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
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 2: [6.8, 7.4] },
  parts: { base: null, nozzle: "base", screen: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "press", depth: 1.6, sfx: "water", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
