// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "keyboard-off", label: "Keyboard off", group: "Basic devices", story: "Keys clatter, line strikes it out", color: "#F472B6", accent: "#FFC83D",
  body: "plastic", size: 1.1,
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
    <path class="sh" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#FFC83D"/>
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
    <path class="gap" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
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
    <path class="s ac" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  pen: { 0: [39.8, 7.4], 1: "M9.3 20.5 L14.7 20.5", 2: "M21.3 20.5 L26.7 20.5", 3: "M33.3 20.5 L38.7 20.5", 4: "M16.3 29.5 L31.7 29.5", 7: "M6.45 5.42 L41.55 42.58" },
  parts: { base: null, keyA: "base", keyB: "base", keyC: "base", space: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "touch", part: "base" },
    { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150 },
  ],
};
