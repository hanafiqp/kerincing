// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "apartment-settings", label: "Apartment settings", group: "Building actions", story: "Someone is home, gear turns", color: "#E07A5F", accent: "#B98CFF",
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
    <path class="sh" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z" fill="#B98CFF"/>
    <path d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z" fill="#fff"/>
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
    <path class="gap" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <path class="ko" d="M32.53 34.6 A3.07 3.07 0 1 0 38.67 34.6 A3.07 3.07 0 1 0 32.53 34.6 Z"/>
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
    <path class="s ac" d="M42.7 32.92 L45.09 33.14 L45.09 36.06 L42.7 36.28 L41.81 38.43 L43.34 40.28 L41.28 42.34 L39.43 40.81 L37.28 41.7 L37.06 44.09 L34.14 44.09 L33.92 41.7 L31.77 40.81 L29.92 42.34 L27.86 40.28 L29.39 38.43 L28.5 36.28 L26.11 36.06 L26.11 33.14 L28.5 32.92 L29.39 30.77 L27.86 28.92 L29.92 26.86 L31.77 28.39 L33.92 27.5 L34.14 25.11 L37.06 25.11 L37.28 27.5 L39.43 28.39 L41.28 26.86 L43.34 28.92 L41.81 30.77 Z"/>
    <circle class="s lt" cx="35.6" cy="34.6" r="2.88"/>
    </g>`,
  pen: { 0: [32.6, 7.4] },
  parts: { base: null, w1: "base", w2: "base", w3: "base", w4: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "knock", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 900, sfx: "cog", delay: 150 },
  ],
};
