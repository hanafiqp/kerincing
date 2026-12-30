// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "keyboard-bluetooth", label: "Keyboard bluetooth", group: "Device actions", story: "Keys clatter, rune pulses", color: "#F472B6", accent: "#3F9BFF",
  body: "plastic", size: 0.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M8 13 H40 A4 4 0 0 1 44 17 V33 A4 4 0 0 1 40 37 H8 A4 4 0 0 1 4 33 V17 A4 4 0 0 1 8 13 Z" fill="#C94C8E" transform="translate(0 1.6)"/>
    <path d="M8 13 H40 A4 4 0 0 1 44 17 V33 A4 4 0 0 1 40 37 H8 A4 4 0 0 1 4 33 V17 A4 4 0 0 1 8 13 Z" fill="#F472B6"/>
    <rect data-part="keyA" fill="#FFE3F1" x="8" y="17.5" width="8" height="6" rx="1.8"/>
    <rect data-part="keyB" fill="#FFE3F1" x="20" y="17.5" width="8" height="6" rx="1.8"/>
    <rect data-part="keyC" fill="#FFE3F1" x="32" y="17.5" width="8" height="6" rx="1.8"/>
    <rect data-part="space" x="15" y="26.5" width="18" height="6" rx="1.8" fill="#FFE3F1"/>
    <rect class="dt" fill="#FFE3F1" x="8" y="26.5" width="4" height="6" rx="1.4"/>
    <rect class="dt" fill="#FFE3F1" x="36" y="26.5" width="4" height="6" rx="1.4"/>
    <rect class="hl" x="9" y="14.8" width="10" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3378c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#3F9BFF"/>
    <path d="M33.2 32.3 Q32.44 33.1 33.23 33.86 L36.11 36.61 Q36.31 36.8 36.5 36.61 L36.5 36.61 Q36.7 36.42 36.7 36.15 L36.7 33.05 Q36.7 32.78 36.5 32.59 L36.5 32.59 Q36.31 32.4 36.11 32.59 L33.23 35.34 Q32.44 36.1 33.2 36.9 L33.2 36.9 Q33.96 37.7 34.76 36.93 L38.92 32.95 Q39.49 32.4 38.92 31.85 L35.08 28.17 Q34.5 27.62 34.5 28.42 L34.5 40.78 Q34.5 41.58 35.08 41.03 L38.92 37.35 Q39.49 36.8 38.92 36.25 L34.76 32.27 Q33.96 31.5 33.2 32.3 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M8 13 H40 A4 4 0 0 1 44 17 V33 A4 4 0 0 1 40 37 H8 A4 4 0 0 1 4 33 V17 A4 4 0 0 1 8 13 Z"/>
    <rect data-part="keyA" class="ko" x="8" y="17.5" width="8" height="6" rx="1.8"/>
    <rect data-part="keyB" class="ko" x="20" y="17.5" width="8" height="6" rx="1.8"/>
    <rect data-part="keyC" class="ko" x="32" y="17.5" width="8" height="6" rx="1.8"/>
    <rect data-part="space" class="ko" x="15" y="26.5" width="18" height="6" rx="1.8"/>
    <rect class="ko dt" x="8" y="26.5" width="4" height="6" rx="1.4"/>
    <rect class="ko dt" x="36" y="26.5" width="4" height="6" rx="1.4"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M33.2 32.3 Q32.44 33.1 33.23 33.86 L36.11 36.61 Q36.31 36.8 36.5 36.61 L36.5 36.61 Q36.7 36.42 36.7 36.15 L36.7 33.05 Q36.7 32.78 36.5 32.59 L36.5 32.59 Q36.31 32.4 36.11 32.59 L33.23 35.34 Q32.44 36.1 33.2 36.9 L33.2 36.9 Q33.96 37.7 34.76 36.93 L38.92 32.95 Q39.49 32.4 38.92 31.85 L35.08 28.17 Q34.5 27.62 34.5 28.42 L34.5 40.78 Q34.5 41.58 35.08 41.03 L38.92 37.35 Q39.49 36.8 38.92 36.25 L34.76 32.27 Q33.96 31.5 33.2 32.3 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M8 13 H40 A4 4 0 0 1 44 17 V33 A4 4 0 0 1 40 37 H8 A4 4 0 0 1 4 33 V17 A4 4 0 0 1 8 13 Z"/>
    <rect data-part="keyA" class="s lt" x="8" y="17.5" width="8" height="6" rx="1.8"/>
    <rect data-part="keyB" class="s lt" x="20" y="17.5" width="8" height="6" rx="1.8"/>
    <rect data-part="keyC" class="s lt" x="32" y="17.5" width="8" height="6" rx="1.8"/>
    <rect data-part="space" class="s lt" x="15" y="26.5" width="18" height="6" rx="1.8"/>
    <rect class="s lt dt" x="8" y="26.5" width="4" height="6" rx="1.4"/>
    <rect class="s lt dt" x="36" y="26.5" width="4" height="6" rx="1.4"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M33.2 32.3 L37.9 36.8 L35.6 39 L35.6 30.2 L37.9 32.4 L33.2 36.9"/>
    </g>`,
  pen: { 0: [23, 7.4], 1: "M9.3 20.5 L14.7 20.5", 2: "M21.3 20.5 L26.7 20.5", 3: "M33.3 20.5 L38.7 20.5", 4: "M16.3 29.5 L31.7 29.5" },
  parts: { base: null, keyA: "base", keyB: "base", keyC: "base", space: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 1.6], hold: 50, sfx: "typing", part: "base" },
    { part: "mark", verb: "pop", scale: 1.3, beats: 2, gap: 160, sfx: "connect", delay: 150 },
  ],
};
