// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wallet-sync", label: "Wallet sync", group: "Card & cash", story: "Wallet flips, arrows turn", color: "#2FA36B", accent: "#16C1C8",
  body: "leather", size: 0.4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="card">
    <rect x="13" y="8.5" width="17" height="8" rx="1.6" fill="#FFC94D"/>
    <rect class="dt" x="13" y="11" width="17" height="2" fill="#E8A92A"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M10 13 H36 A4 4 0 0 1 40 17 V35 A4 4 0 0 1 36 39 H10 A4 4 0 0 1 6 35 V17 A4 4 0 0 1 10 13 Z" fill="#1D7A4D" transform="translate(0 2)"/>
    <path d="M10 13 H36 A4 4 0 0 1 40 17 V35 A4 4 0 0 1 36 39 H10 A4 4 0 0 1 6 35 V17 A4 4 0 0 1 10 13 Z" fill="#2FA36B"/>
    <rect class="dt" x="9.5" y="16.5" width="27" height="19" rx="2.5" fill="none" stroke="#A9E8C8" stroke-opacity=".55" stroke-width="1.2" stroke-dasharray="1.6 2.2"/>
    </g>
    <g data-part="flap">
    <path class="sh" d="M30 19.5 H41 A3 3 0 0 1 44 22.5 V29.5 A3 3 0 0 1 41 32.5 H30 A6.5 6.5 0 0 1 30 19.5 Z" fill="#1D7A4D" transform="translate(-1 1.8)"/>
    <path d="M30 19.5 H41 A3 3 0 0 1 44 22.5 V29.5 A3 3 0 0 1 41 32.5 H30 A6.5 6.5 0 0 1 30 19.5 Z" fill="#3DBB7E"/>
    <g data-part="snap">
    <circle cx="29" cy="26" r="2.6" fill="#A9E8C8"/>
    <circle class="dt" cx="29" cy="26" r="1" fill="#1D7A4D"/>
    </g>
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
    <g data-part="card">
    <rect x="13" y="5.5" width="17" height="9" rx="3"/>
    <rect class="ko dt" x="13" y="8.5" width="17" height="1.8"/>
    </g>
    <g data-part="body">
    <rect class="gap" x="12" y="11" width="19" height="1.6"/>
    <path d="M10 13 H36 A4 4 0 0 1 40 17 V35 A4 4 0 0 1 36 39 H10 A4 4 0 0 1 6 35 V17 A4 4 0 0 1 10 13 Z"/>
    </g>
    <g data-part="flap">
    <path class="gap" d="M30 19.5 H41 A3 3 0 0 1 44 22.5 V29.5 A3 3 0 0 1 41 32.5 H30 A6.5 6.5 0 0 1 30 19.5 Z"/>
    <path d="M30 19.5 H41 A3 3 0 0 1 44 22.5 V29.5 A3 3 0 0 1 41 32.5 H30 A6.5 6.5 0 0 1 30 19.5 Z"/>
    <g data-part="snap">
    <circle class="ko" cx="29" cy="26" r="2.4"/>
    </g>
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
    <g data-part="card">
    <rect class="s lt" x="13" y="8.5" width="17" height="10" rx="3"/>
    </g>
    <g data-part="body">
    <path class="s" d="M10 13 H36 A4 4 0 0 1 40 17 V35 A4 4 0 0 1 36 39 H10 A4 4 0 0 1 6 35 V17 A4 4 0 0 1 10 13 Z"/>
    <path class="dt" d="M10 18.5 H21"/>
    </g>
    <g data-part="flap">
    <path class="s" d="M30 19.5 H41 A3 3 0 0 1 44 22.5 V29.5 A3 3 0 0 1 41 32.5 H30 A6.5 6.5 0 0 1 30 19.5 Z"/>
    <g data-part="snap">
    <circle class="dot" cx="29" cy="26" r="2"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.9"/>
    <path d="M31.75 33.2 A4.1 4.1 0 0 1 39.69 34.89 M39.45 36 A4.1 4.1 0 0 1 31.51 34.31 M41.63 32.17 L39.69 34.89 L37.35 33.59 M29.57 37.03 L31.51 34.31 L33.85 35.61"/>
    </g>`,
  pen: { 1: [8, 7.4] },
  parts: { base: null, card: "base", body: "base", flap: "base", snap: "flap", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clasp", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
