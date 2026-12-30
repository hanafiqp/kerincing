// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "copy-minus", label: "Copy minus", group: "Basic documents", story: "Pages shuffle, minus slides", color: "#3D7BFF", accent: "#FF8F4A", accent2: "#A9C8FF",
  body: "paper", size: 0.8,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M10 5 H28 A3 3 0 0 1 31 8 V32 A3 3 0 0 1 28 35 H10 A3 3 0 0 1 7 32 V8 A3 3 0 0 1 10 5 Z" fill="#7FA6E8" transform="translate(0 1.4)"/>
    <path d="M10 5 H28 A3 3 0 0 1 31 8 V32 A3 3 0 0 1 28 35 H10 A3 3 0 0 1 7 32 V8 A3 3 0 0 1 10 5 Z" fill="#A9C8FF"/>
    <g data-part="copy">
    <path class="sh" d="M20 13 H33 L41 21 V41 A3 3 0 0 1 38 44 H20 A3 3 0 0 1 17 41 V16 A3 3 0 0 1 20 13 Z" fill="#2457D1" transform="translate(0 1.6)"/>
    <path d="M20 13 H33 L41 21 V41 A3 3 0 0 1 38 44 H20 A3 3 0 0 1 17 41 V16 A3 3 0 0 1 20 13 Z" fill="#3D7BFF"/>
    <path d="M33 13 V18 A3 3 0 0 0 36 21 H41 Z" fill="#DCE7FF"/>
    <rect class="dt" x="21.5" y="27" width="14" height="2.4" rx="1.2" fill="#DCE7FF"/>
    <rect class="dt" x="21.5" y="33" width="10" height="2.4" rx="1.2" fill="#DCE7FF"/>
    <rect class="hl" x="20" y="16" width="8" height="1.6" rx=".8" fill="#fff" opacity=".4"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF8F4A"/>
    <path d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M10 5 H28 A3 3 0 0 1 31 8 V32 A3 3 0 0 1 28 35 H10 A3 3 0 0 1 7 32 V8 A3 3 0 0 1 10 5 Z"/>
    <g data-part="copy">
    <path class="gap" d="M20 13 H33 L41 21 V41 A3 3 0 0 1 38 44 H20 A3 3 0 0 1 17 41 V16 A3 3 0 0 1 20 13 Z"/>
    <path d="M20 13 H33 L41 21 V41 A3 3 0 0 1 38 44 H20 A3 3 0 0 1 17 41 V16 A3 3 0 0 1 20 13 Z"/>
    <path class="ko" d="M33 13 V18 A3 3 0 0 0 36 21 H41 L33 13 Z"/>
    <rect class="ko dt" x="21.5" y="27" width="14" height="2.4" rx="1.2"/>
    <rect class="ko dt" x="21.5" y="33" width="10" height="2.4" rx="1.2"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s a2" d="M10 5 H28 A3 3 0 0 1 31 8 V32 A3 3 0 0 1 28 35 H10 A3 3 0 0 1 7 32 V8 A3 3 0 0 1 10 5 Z"/>
    <g data-part="copy">
    <path class="s" d="M20 13 H33 L41 21 V41 A3 3 0 0 1 38 44 H20 A3 3 0 0 1 17 41 V16 A3 3 0 0 1 20 13 Z"/>
    <path class="s lt" d="M33 13 V18 A3 3 0 0 0 36 21 H41 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.6 L39.5 34.6"/>
    </g>`,
  pen: { 0: [9.2, 7.1], 1: [87.8, 7.1] },
  parts: { base: null, copy: "base", mark: null },
  motion: [
    { verb: "slide", by: [-3, -3], hold: 50, sfx: "touch", part: "copy" },
    { verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150 },
  ],
};
