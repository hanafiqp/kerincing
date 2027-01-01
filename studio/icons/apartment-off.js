// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "apartment-off", label: "Apartment off", group: "Building actions", story: "Someone is home, line strikes it out", color: "#E07A5F", accent: "#FFC83D",
  body: "stone", size: 7,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M10.5 6 H37.5 A2.5 2.5 0 0 1 40 8.5 V44 H8 V8.5 A2.5 2.5 0 0 1 10.5 6 Z" fill="#B9573E" transform="translate(0 1.4)"/>
    <path d="M10.5 6 H37.5 A2.5 2.5 0 0 1 40 8.5 V44 H8 V8.5 A2.5 2.5 0 0 1 10.5 6 Z" fill="#E07A5F"/>
    <rect class="dt" x="8" y="20.5" width="32" height="1.6" fill="#B9573E" opacity=".6"/>
    <rect x="12" y="10" width="9" height="9" rx="1.8" fill="#FFE6DC"/>
    <rect x="12" y="10" width="9" height="9" rx="1.8" data-part="w1" fill="#FFD84D" opacity="0"/>
    <rect x="27" y="10" width="9" height="9" rx="1.8" fill="#FFE6DC"/>
    <rect x="27" y="10" width="9" height="9" rx="1.8" data-part="w2" fill="#FFD84D" opacity="0"/>
    <rect x="12" y="23" width="9" height="9" rx="1.8" fill="#FFE6DC"/>
    <rect x="12" y="23" width="9" height="9" rx="1.8" data-part="w3" fill="#FFD84D" opacity="0"/>
    <rect x="27" y="23" width="9" height="9" rx="1.8" fill="#FFE6DC"/>
    <rect x="27" y="23" width="9" height="9" rx="1.8" data-part="w4" fill="#FFD84D" opacity="0"/>
    <path d="M19.5 44 V37.5 A2.5 2.5 0 0 1 22 35 H26 A2.5 2.5 0 0 1 28.5 37.5 V44 Z" fill="#FFE6DC"/>
    <rect class="hl" x="11" y="7.6" width="6" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#FFC83D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M10.5 6 H37.5 A2.5 2.5 0 0 1 40 8.5 V44 H8 V8.5 A2.5 2.5 0 0 1 10.5 6 Z"/>
    <rect x="12" y="10" width="9" height="9" rx="1.8" class="ko"/>
    <rect x="13.5" y="11.5" width="6" height="6" rx="1.2" data-part="w1" opacity="0"/>
    <rect x="27" y="10" width="9" height="9" rx="1.8" class="ko"/>
    <rect x="28.5" y="11.5" width="6" height="6" rx="1.2" data-part="w2" opacity="0"/>
    <rect x="12" y="23" width="9" height="9" rx="1.8" class="ko"/>
    <rect x="13.5" y="24.5" width="6" height="6" rx="1.2" data-part="w3" opacity="0"/>
    <rect x="27" y="23" width="9" height="9" rx="1.8" class="ko"/>
    <rect x="28.5" y="24.5" width="6" height="6" rx="1.2" data-part="w4" opacity="0"/>
    <path class="ko" d="M19.5 44 V37.5 A2.5 2.5 0 0 1 22 35 H26 A2.5 2.5 0 0 1 28.5 37.5 V44 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M10.5 6 H37.5 A2.5 2.5 0 0 1 40 8.5 V44 H8 V8.5 A2.5 2.5 0 0 1 10.5 6 Z"/>
    <rect x="12" y="10" width="9" height="9" rx="1.8" class="s lt"/>
    <rect x="13.5" y="11.5" width="6" height="6" rx="1.2" data-part="w1" class="lit" opacity="0"/>
    <rect x="27" y="10" width="9" height="9" rx="1.8" class="s lt"/>
    <rect x="28.5" y="11.5" width="6" height="6" rx="1.2" data-part="w2" class="lit" opacity="0"/>
    <rect x="12" y="23" width="9" height="9" rx="1.8" class="s lt"/>
    <rect x="13.5" y="24.5" width="6" height="6" rx="1.2" data-part="w3" class="lit" opacity="0"/>
    <rect x="27" y="23" width="9" height="9" rx="1.8" class="s lt"/>
    <rect x="28.5" y="24.5" width="6" height="6" rx="1.2" data-part="w4" class="lit" opacity="0"/>
    <path class="s lt" d="M19.5 44 V37.5 A2.5 2.5 0 0 1 22 35 H26 A2.5 2.5 0 0 1 28.5 37.5 V44 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  pen: { 0: [32.6, 7.4], 10: "M6.45 5.42 L41.55 42.58" },
  parts: { base: null, w1: "base", w2: "base", w3: "base", w4: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "knock", part: "base" },
    { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150 },
  ],
};
