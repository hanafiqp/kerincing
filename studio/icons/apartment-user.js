// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "apartment-user", label: "Apartment user", group: "Building actions", story: "Someone is home, face nods", color: "#E07A5F", accent: "#20C997",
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
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#20C997"/>
    </g>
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
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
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
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 0: [32.6, 7.4] },
  parts: { base: null, w1: "base", w2: "base", w3: "base", w4: "base", mark: null, face: "mark" },
  motion: [
    { verb: "press", depth: 1.4, sfx: "knock", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
