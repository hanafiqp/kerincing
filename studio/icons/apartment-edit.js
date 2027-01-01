// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "apartment-edit", label: "Apartment edit", group: "Building actions", story: "Someone is home, pencil scribbles", color: "#E07A5F", accent: "#5B7CFF",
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
    <path class="sh" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z" fill="#5B7CFF"/>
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
    <path class="gap" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path class="ko" d="M35.95 29.72 A.9 .9 0 0 1 37.23 28.44 L41.76 32.97 A.9 .9 0 0 1 40.48 34.25 Z"/>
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
    <path class="s ac" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path class="dt" d="M28.95 36.44 L33.76 41.25"/>
    </g>`,
  pen: { 0: [32.6, 7.4] },
  parts: { base: null, w1: "base", w2: "base", w3: "base", w4: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "knock", part: "base" },
    { verb: "ring", part: "mark", pivot: [41.6, 28.6], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
