// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "gift-card-sync", label: "Gift card sync", group: "Checkout actions", story: "Ribbon shakes, arrows turn", color: "#E546A8", accent: "#16C1C8",
  body: "paper", size: 0.1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="card">
    <path d="M12 13 H36 A3 3 0 0 1 39 16 V35 H9 V16 A3 3 0 0 1 12 13 Z" fill="#E546A8"/>
    <rect x="21.5" y="13" width="5" height="22" fill="#FFC94D"/>
    <rect class="dt" x="9" y="20" width="30" height="2.4" fill="#FFC94D" opacity=".8"/>
    <path d="M24 13 C21 8 15.5 8.6 16.5 12 C17.2 14.4 21 14.6 24 13 Z M24 13 C27 8 32.5 8.6 31.5 12 C30.8 14.4 27 14.6 24 13 Z" fill="#FFC94D"/>
    <circle cx="24" cy="13" r="2" fill="#D99A1A"/>
    <rect class="hl" x="12" y="15.5" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <path class="sh" d="M9 26 H39 A3 3 0 0 1 42 29 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 V29 A3 3 0 0 1 9 26 Z" fill="#5A3BD6" transform="translate(0 1.5)"/>
    <path d="M9 26 H39 A3 3 0 0 1 42 29 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 V29 A3 3 0 0 1 9 26 Z" fill="#7C5CFF"/>
    <rect class="dt" x="10" y="36.5" width="10" height="2" rx="1" fill="#FFD6EE" opacity=".7"/>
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
    <g data-part="card">
    <path d="M12 13 H36 A3 3 0 0 1 39 16 V35 H9 V16 A3 3 0 0 1 12 13 Z"/>
    <rect class="ko" x="22.4" y="16" width="3.2" height="19"/>
    <path d="M24 13 C21 8 15.5 8.6 16.5 12 C17.2 14.4 21 14.6 24 13 Z M24 13 C27 8 32.5 8.6 31.5 12 C30.8 14.4 27 14.6 24 13 Z"/>
    <circle class="ko dt" cx="24" cy="13" r="1"/>
    </g>
    <path class="gap" d="M9 26 H39 A3 3 0 0 1 42 29 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 V29 A3 3 0 0 1 9 26 Z"/>
    <path d="M9 26 H39 A3 3 0 0 1 42 29 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 V29 A3 3 0 0 1 9 26 Z"/>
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
    <g data-part="card">
    <path class="s" d="M12 13 H36 A3 3 0 0 1 39 16 V35 H9 V16 A3 3 0 0 1 12 13 Z"/>
    <path d="M24 16 V27"/>
    <path class="s lt" d="M24 13 C21 8 15.5 8.6 16.5 12 C17.2 14.4 21 14.6 24 13 Z M24 13 C27 8 32.5 8.6 31.5 12 C30.8 14.4 27 14.6 24 13 Z"/>
    </g>
    <path class="s lt" d="M9 26 H39 A3 3 0 0 1 42 29 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 V29 A3 3 0 0 1 9 26 Z"/>
    <path class="dt" d="M10.5 38 H18"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.9"/>
    <path d="M31.75 33.2 A4.1 4.1 0 0 1 39.69 34.89 M39.45 36 A4.1 4.1 0 0 1 31.51 34.31 M41.63 32.17 L39.69 34.89 L37.35 33.59 M29.57 37.03 L31.51 34.31 L33.85 35.61"/>
    </g>`,
  pen: { 0: [26, 7.1], 3: [67.4, 7] },
  parts: { base: null, card: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "rustle", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
