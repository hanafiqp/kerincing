// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wallet-arrow-down", label: "Wallet arrow down", group: "Money actions", story: "Wallet flips, arrow darts", color: "#2FA36B", accent: "#FF8F4A",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF8F4A"/>
    <path d="M35.6 30.5 Q34.15 30.5 34.15 31.95 L34.15 36.85 Q34.15 38.3 35.6 38.3 L35.6 38.3 Q37.05 38.3 37.05 36.85 L37.05 31.95 Q37.05 30.5 35.6 30.5 Z" fill="#fff"/>
    <path d="M39.1 35 Q38.07 33.97 37.05 35 L36.17 35.88 Q35.6 36.45 35.03 35.88 L34.15 35 Q33.13 33.97 32.1 35 L32.1 35 Q31.07 36.03 32.1 37.05 L35.03 39.98 Q35.6 40.55 36.17 39.98 L39.1 37.05 Q40.13 36.03 39.1 35 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M35.6 30.5 Q34.15 30.5 34.15 31.95 L34.15 36.85 Q34.15 38.3 35.6 38.3 L35.6 38.3 Q37.05 38.3 37.05 36.85 L37.05 31.95 Q37.05 30.5 35.6 30.5 Z"/>
    <path class="ko" d="M39.1 35 Q38.07 33.97 37.05 35 L36.17 35.88 Q35.6 36.45 35.03 35.88 L34.15 35 Q33.13 33.97 32.1 35 L32.1 35 Q31.07 36.03 32.1 37.05 L35.03 39.98 Q35.6 40.55 36.17 39.98 L39.1 37.05 Q40.13 36.03 39.1 35 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 30.5 L35.6 38.3 M39.1 35 L35.6 38.5 L32.1 35"/>
    </g>`,
  pen: { 1: [8, 7.4] },
  parts: { base: null, card: "base", body: "base", flap: "base", snap: "flap", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "clasp", part: "base" },
    { part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150 },
  ],
};
