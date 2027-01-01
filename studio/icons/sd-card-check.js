// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sd-card-check", label: "SD card check", group: "Device actions", story: "Card clicks in, check lands", color: "#4F7BFF", accent: "#2FC274", accent2: "#FFC940",
  body: "plastic", size: 0.15,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="card">
    <rect class="dt" x="8.5" y="22" width="3" height="5" rx="1" fill="#3257D6"/>
    <path class="sh" d="M14 6 H29 L38 15 V40 A4 4 0 0 1 34 44 H14 A4 4 0 0 1 10 40 V10 A4 4 0 0 1 14 6 Z" fill="#3257D6" transform="translate(0 1.6)"/>
    <path d="M14 6 H29 L38 15 V40 A4 4 0 0 1 34 44 H14 A4 4 0 0 1 10 40 V10 A4 4 0 0 1 14 6 Z" fill="#4F7BFF"/>
    <rect x="14" y="10" width="15" height="7" rx="1.5" fill="#FFC940"/>
    <rect class="dt" x="17.4" y="10" width="1.2" height="7" fill="#D99A1A"/>
    <rect class="dt" x="21" y="10" width="1.2" height="7" fill="#D99A1A"/>
    <rect class="dt" x="24.6" y="10" width="1.2" height="7" fill="#D99A1A"/>
    <rect x="14" y="21" width="20" height="19" rx="2.5" fill="#DDE6FF"/>
    <rect class="dt" x="17" y="25" width="10" height="2" rx="1" fill="#4F7BFF" opacity=".5"/>
    <rect data-part="flash" x="14" y="21" width="20" height="19" rx="2.5" fill="#fff" opacity="0"/>
    <rect class="hl" x="31" y="18" width="4" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#2FC274"/>
    <path d="M30.67 35.93 A1.45 1.45 0 0 1 32.73 33.87 L35.33 36.47 A1.45 1.45 0 0 1 33.27 38.53 Z" fill="#fff"/>
    <path d="M35.37 38.48 A1.45 1.45 0 0 1 33.23 36.52 L38.43 30.82 A1.45 1.45 0 0 1 40.57 32.78 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="card">
    <path d="M14 6 H29 L38 15 V40 A4 4 0 0 1 34 44 H14 A4 4 0 0 1 10 40 V10 A4 4 0 0 1 14 6 Z"/>
    <rect class="ko" x="14" y="10" width="15" height="7" rx="1.5"/>
    <rect class="dt" x="18" y="10" width="1.6" height="7"/>
    <rect class="dt" x="23" y="10" width="1.6" height="7"/>
    <rect class="ko" x="14" y="21" width="20" height="19" rx="2.5"/>
    <rect data-part="flash" x="17" y="24" width="14" height="13" rx="2" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M30.67 35.93 A1.45 1.45 0 0 1 32.73 33.87 L35.33 36.47 A1.45 1.45 0 0 1 33.27 38.53 Z"/>
    <path class="ko" d="M35.37 38.48 A1.45 1.45 0 0 1 33.23 36.52 L38.43 30.82 A1.45 1.45 0 0 1 40.57 32.78 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="card">
    <path class="s" d="M14 6 H29 L38 15 V40 A4 4 0 0 1 34 44 H14 A4 4 0 0 1 10 40 V10 A4 4 0 0 1 14 6 Z"/>
    <rect class="s a2" x="14" y="10" width="15" height="7" rx="1.5"/>
    <rect class="s lt" x="14" y="21" width="20" height="19" rx="2.5"/>
    <path class="dt" d="M17.5 26 H27"/>
    <rect data-part="flash" class="lit" x="14" y="21" width="20" height="19" rx="2.5" opacity="0"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.9 L34.3 37.5 L39.5 31.8"/>
    </g>`,
  pen: { 0: [18.2, 7.4] },
  parts: { base: null, card: "base", flash: "card", mark: null },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "click", part: "base" },
    { verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150 },
  ],
};
