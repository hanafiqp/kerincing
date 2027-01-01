// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "towel-stack-sync", label: "Towel stack sync", group: "Laundry & cleaning actions", story: "Towels settle, arrows turn", color: "#F06595", accent: "#16C1C8",
  body: "cloth", size: 0.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M9 34 H39 A4 4 0 0 1 43 38 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V38 A4 4 0 0 1 9 34 Z" fill="#C2255C" transform="translate(0 1.4)"/>
    <path d="M9 34 H39 A4 4 0 0 1 43 38 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V38 A4 4 0 0 1 9 34 Z" fill="#F06595"/>
    <rect class="dt" x="5" y="40" width="38" height="1.6" fill="#fff" opacity=".6"/>
    <path class="sh" d="M10 25 H38 A4 4 0 0 1 42 29 V30 A4 4 0 0 1 38 34 H10 A4 4 0 0 1 6 30 V29 A4 4 0 0 1 10 25 Z" fill="#E8CFB0" transform="translate(0 1.2)"/>
    <path d="M10 25 H38 A4 4 0 0 1 42 29 V30 A4 4 0 0 1 38 34 H10 A4 4 0 0 1 6 30 V29 A4 4 0 0 1 10 25 Z" fill="#FFF4E6"/>
    <rect class="dt" x="6" y="31" width="36" height="1.6" fill="#F06595" opacity=".5"/>
    <path class="sh" d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z" fill="#C2255C" transform="translate(0 1.2)"/>
    <path d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z" fill="#F06595"/>
    <rect class="dt" x="7" y="22" width="34" height="1.6" fill="#fff" opacity=".6"/>
    <g data-part="fold">
    <path d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z" fill="#F06595"/>
    <rect class="dt" x="7" y="22" width="34" height="1.6" fill="#fff" opacity=".6"/>
    <rect class="hl" x="11" y="18" width="10" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="foldBack" opacity="0">
    <path d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z" fill="#FFDEEB"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z" fill="#1494a0" transform="translate(0 1.1)"/>
    <path d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z" fill="#16C1C8"/>
    <path d="M31.08 31.99 A5.22 5.22 0 0 1 40.57 32.99 L38.43 33.68 A2.97 2.97 0 0 0 33.02 33.11 Z" fill="#fff"/>
    <path d="M40.12 37.21 A5.22 5.22 0 0 1 30.63 36.21 L32.77 35.52 A2.97 2.97 0 0 0 38.18 36.09 Z" fill="#fff"/>
    <path d="M36.75 34.18 L42.15 32.21 L39.4 36.14 Z" fill="#fff"/>
    <path d="M34.45 35.02 L29.05 36.99 L31.8 33.06 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M9 34 H39 A4 4 0 0 1 43 38 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V38 A4 4 0 0 1 9 34 Z"/>
    <path class="gap" d="M10 25 H38 A4 4 0 0 1 42 29 V30 A4 4 0 0 1 38 34 H10 A4 4 0 0 1 6 30 V29 A4 4 0 0 1 10 25 Z"/>
    <path d="M10 25 H38 A4 4 0 0 1 42 29 V30 A4 4 0 0 1 38 34 H10 A4 4 0 0 1 6 30 V29 A4 4 0 0 1 10 25 Z"/>
    <path class="gap" d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z"/>
    <path d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z"/>
    <rect class="ko dt" x="6" y="31" width="36" height="1.6"/>
    <g data-part="fold">
    <path class="gap" d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z"/>
    <path d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z"/>
    <rect class="ko dt" x="7" y="22" width="34" height="1.6"/>
    </g>
    <g data-part="foldBack" opacity="0">
    <path class="gap" d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z"/>
    <path class="t2" d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z"/>
    <path d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z"/>
    <path class="ko" d="M30.97 31.93 A5.35 5.35 0 0 1 40.69 32.95 L38.31 33.72 A2.85 2.85 0 0 0 33.13 33.18 Z"/>
    <path class="ko" d="M40.23 37.27 A5.35 5.35 0 0 1 30.51 36.25 L32.89 35.48 A2.85 2.85 0 0 0 38.07 36.02 Z"/>
    <path class="ko" d="M36.75 34.18 L42.15 32.21 L39.4 36.14 Z"/>
    <path class="ko" d="M34.45 35.02 L29.05 36.99 L31.8 33.06 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M9 34 H39 A4 4 0 0 1 43 38 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V38 A4 4 0 0 1 9 34 Z"/>
    <path class="s lt" d="M10 25 H38 A4 4 0 0 1 42 29 V30 A4 4 0 0 1 38 34 H10 A4 4 0 0 1 6 30 V29 A4 4 0 0 1 10 25 Z"/>
    <path class="s" d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z"/>
    <path class="dt" d="M10 39 H38"/>
    <g data-part="fold">
    <path class="s" d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z"/>
    <path class="dt" d="M11 21 H37"/>
    </g>
    <g data-part="foldBack" opacity="0">
    <path class="s lt" d="M11 16 H37 A4 4 0 0 1 41 20 V21 A4 4 0 0 1 37 25 H11 A4 4 0 0 1 7 21 V20 A4 4 0 0 1 11 16 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.9"/>
    <path d="M31.75 33.2 A4.1 4.1 0 0 1 39.69 34.89 M39.45 36 A4.1 4.1 0 0 1 31.51 34.31 M41.63 32.17 L39.69 34.89 L37.35 33.59 M29.57 37.03 L31.51 34.31 L33.85 35.61"/>
    </g>`,
  pen: { 0: [60.8, 6.4] },
  parts: { base: null, fold: "base", foldBack: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "flap", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
