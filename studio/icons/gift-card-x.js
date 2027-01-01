// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "gift-card-x", label: "Gift card x", group: "Checkout actions", story: "Ribbon shakes, x shakes no", color: "#E546A8", accent: "#FF5263",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF5263"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 0: [26, 7.1], 3: [67.4, 7] },
  parts: { base: null, card: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "rustle", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
