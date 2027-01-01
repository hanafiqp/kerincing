// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "apartment-x", label: "Apartment x", group: "Building actions", story: "Someone is home, x shakes no", color: "#E07A5F", accent: "#FFC83D",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FFC83D"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 0: [32.6, 7.4] },
  parts: { base: null, w1: "base", w2: "base", w3: "base", w4: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "knock", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
