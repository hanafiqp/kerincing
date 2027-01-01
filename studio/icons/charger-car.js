// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "charger-car", label: "Charger car", group: "Device states", story: "Power flows, car drives off", color: "#34C759", accent: "#5B7CFF", accent2: "#C9D3E0",
  body: "plastic", size: 0.3,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <rect x="16.5" y="4" width="4" height="8" rx="1.2" fill="#C9D3E0"/>
    <rect x="27.5" y="4" width="4" height="8" rx="1.2" fill="#C9D3E0"/>
    <rect x="21.5" y="32" width="5" height="8" fill="#23963F"/>
    <rect x="19" y="38" width="10" height="6" rx="2" fill="#34C759"/>
    <path class="sh" d="M16 10 H32 A5 5 0 0 1 37 15 V29 A5 5 0 0 1 32 34 H16 A5 5 0 0 1 11 29 V15 A5 5 0 0 1 16 10 Z" fill="#23963F" transform="translate(0 1.6)"/>
    <path d="M16 10 H32 A5 5 0 0 1 37 15 V29 A5 5 0 0 1 32 34 H16 A5 5 0 0 1 11 29 V15 A5 5 0 0 1 16 10 Z" fill="#34C759"/>
    <path d="M26 13.5 L18.5 23.5 H23 L21.5 30.5 L29.5 20 H25 Z" fill="#D9F7E1"/>
    <path data-part="boltGlow" d="M26 13.5 L18.5 23.5 H23 L21.5 30.5 L29.5 20 H25 Z" fill="#FFE45C" opacity="0"/>
    <rect class="hl" x="14" y="12" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#5B7CFF"/>
    <path d="M30.9 35.48 Q30.9 34.9 31.4 34.6 L31.56 34.51 Q31.9 34.3 32.01 33.92 L32.52 32.16 Q32.8 31.2 33.8 31.2 L37.4 31.2 Q38.4 31.2 38.68 32.16 L39.19 33.92 Q39.3 34.3 39.64 34.51 L39.8 34.6 Q40.3 34.9 40.3 35.48 L40.3 37.05 Q40.3 37.5 39.85 37.5 L39.6 37.5 Q39.4 37.5 39.4 37.7 L39.4 38.2 Q39.4 38.7 38.9 38.7 L38.1 38.7 Q37.6 38.7 37.6 38.2 L37.6 37.7 Q37.6 37.5 37.4 37.5 L33.8 37.5 Q33.6 37.5 33.6 37.7 L33.6 38.2 Q33.6 38.7 33.1 38.7 L32.3 38.7 Q31.8 38.7 31.8 38.2 L31.8 37.7 Q31.8 37.5 31.6 37.5 L31.35 37.5 Q30.9 37.5 30.9 37.05 Z M34 32.5 Q33.7 32.5 33.61 32.79 L33.29 33.81 Q33.2 34.1 33.5 34.1 L37.7 34.1 Q38 34.1 37.91 33.81 L37.59 32.79 Q37.5 32.5 37.2 32.5 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <rect x="16.5" y="4" width="4" height="8" rx="1.2"/>
    <rect x="27.5" y="4" width="4" height="8" rx="1.2"/>
    <rect x="21.5" y="32" width="5" height="8"/>
    <rect x="19" y="38" width="10" height="6" rx="2"/>
    <path d="M16 10 H32 A5 5 0 0 1 37 15 V29 A5 5 0 0 1 32 34 H16 A5 5 0 0 1 11 29 V15 A5 5 0 0 1 16 10 Z"/>
    <path class="ko" d="M26 13.5 L18.5 23.5 H23 L21.5 30.5 L29.5 20 H25 Z"/>
    <path data-part="boltGlow" d="M24.6 17.5 L21.5 22 H24.5 L23.8 25.5 L27 21.2 H24.2 Z" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M30.9 35.48 Q30.9 34.9 31.4 34.6 L31.56 34.51 Q31.9 34.3 32.01 33.92 L32.52 32.16 Q32.8 31.2 33.8 31.2 L37.4 31.2 Q38.4 31.2 38.68 32.16 L39.19 33.92 Q39.3 34.3 39.64 34.51 L39.8 34.6 Q40.3 34.9 40.3 35.48 L40.3 37.05 Q40.3 37.5 39.85 37.5 L39.6 37.5 Q39.4 37.5 39.4 37.7 L39.4 38.2 Q39.4 38.7 38.9 38.7 L38.1 38.7 Q37.6 38.7 37.6 38.2 L37.6 37.7 Q37.6 37.5 37.4 37.5 L33.8 37.5 Q33.6 37.5 33.6 37.7 L33.6 38.2 Q33.6 38.7 33.1 38.7 L32.3 38.7 Q31.8 38.7 31.8 38.2 L31.8 37.7 Q31.8 37.5 31.6 37.5 L31.35 37.5 Q30.9 37.5 30.9 37.05 Z M34 32.5 Q33.7 32.5 33.61 32.79 L33.29 33.81 Q33.2 34.1 33.5 34.1 L37.7 34.1 Q38 34.1 37.91 33.81 L37.59 32.79 Q37.5 32.5 37.2 32.5 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <rect class="s a2" x="16.5" y="4" width="4" height="8" rx="1.2"/>
    <rect class="s a2" x="27.5" y="4" width="4" height="8" rx="1.2"/>
    <rect class="s" x="21.5" y="32" width="5" height="8"/>
    <rect class="s" x="19" y="38" width="10" height="6" rx="2"/>
    <path class="s" d="M16 10 H32 A5 5 0 0 1 37 15 V29 A5 5 0 0 1 32 34 H16 A5 5 0 0 1 11 29 V15 A5 5 0 0 1 16 10 Z"/>
    <path class="s lt" d="M26 13.5 L18.5 23.5 H23 L21.5 30.5 L29.5 20 H25 Z"/>
    <path data-part="boltGlow" class="lit" d="M26 13.5 L18.5 23.5 H23 L21.5 30.5 L29.5 20 H25 Z" opacity="0"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M30.9 35.48 Q30.9 34.9 31.4 34.6 L31.56 34.51 Q31.9 34.3 32.01 33.92 L32.52 32.16 Q32.8 31.2 33.8 31.2 L37.4 31.2 Q38.4 31.2 38.68 32.16 L39.19 33.92 Q39.3 34.3 39.64 34.51 L39.8 34.6 Q40.3 34.9 40.3 35.48 L40.3 37.05 Q40.3 37.5 39.85 37.5 L39.6 37.5 Q39.4 37.5 39.4 37.7 L39.4 38.2 Q39.4 38.7 38.9 38.7 L38.1 38.7 Q37.6 38.7 37.6 38.2 L37.6 37.7 Q37.6 37.5 37.4 37.5 L33.8 37.5 Q33.6 37.5 33.6 37.7 L33.6 38.2 Q33.6 38.7 33.1 38.7 L32.3 38.7 Q31.8 38.7 31.8 38.2 L31.8 37.7 Q31.8 37.5 31.6 37.5 L31.35 37.5 Q30.9 37.5 30.9 37.05 Z"/>
    <path class="s" d="M34 32.5 Q33.7 32.5 33.61 32.79 L33.29 33.81 Q33.2 34.1 33.5 34.1 L37.7 34.1 Q38 34.1 37.91 33.81 L37.59 32.79 Q37.5 32.5 37.2 32.5 Z"/>
    </g>`,
  pen: { 0: "M18.5 5.3 L18.5 10.7", 1: "M29.5 5.3 L29.5 10.7", 4: [20.6, 6.6], 7: [48.2, 6.2] },
  parts: { base: null, boltGlow: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "charge", part: "base" },
    { part: "mark", verb: "slide", by: [2.8, 0], hold: 70, sfx: "engine", delay: 150 },
  ],
};
