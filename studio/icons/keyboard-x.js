// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "keyboard-x", label: "Keyboard x", group: "Hardware", story: "Keys clatter, x shakes no", color: "#F472B6", accent: "#FFC83D",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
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
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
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
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 0: [23, 7.4], 1: "M9.3 20.5 L14.7 20.5", 2: "M21.3 20.5 L26.7 20.5", 3: "M33.3 20.5 L38.7 20.5", 4: "M16.3 29.5 L31.7 29.5" },
  parts: { base: null, keyA: "base", keyB: "base", keyC: "base", space: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, 1.6], hold: 50, sfx: "typing", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
