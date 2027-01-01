// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "table-download", label: "Table download", group: "Chart actions", story: "Rows line up, arrow drops in", color: "#3B82F6", accent: "#2FC274",
  body: "ui", size: 0.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M8 7 H40 A4 4 0 0 1 44 11 V37 A4 4 0 0 1 40 41 H8 A4 4 0 0 1 4 37 V11 A4 4 0 0 1 8 7 Z" fill="#2461C2" transform="translate(0 1.8)"/>
    <path d="M8 7 H40 A4 4 0 0 1 44 11 V37 A4 4 0 0 1 40 41 H8 A4 4 0 0 1 4 37 V11 A4 4 0 0 1 8 7 Z" fill="#F3F8FF"/>
    <rect data-part="r1" x="6" y="18.7" width="36" height="8.6" rx="1.6" fill="#FFD65C" opacity="0"/>
    <rect data-part="r2" x="6" y="30.7" width="36" height="8.6" rx="1.6" fill="#FFD65C" opacity="0"/>
    <path d="M17.5 17 V41 M30.5 17 V41 M4 29 H44" fill="none" stroke="#A9C8F7" stroke-width="2"/>
    <path d="M8 7 H40 A4 4 0 0 1 44 11 V17 H4 V11 A4 4 0 0 1 8 7 Z" fill="#3B82F6"/>
    <rect class="hl" x="9" y="9" width="12" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#2FC274"/>
    <path d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 38.2 A1.45 1.45 0 0 1 34.15 38.2 Z" fill="#fff"/>
    <path d="M31.39 36.34 A1.45 1.45 0 0 1 33.41 34.26 L36.61 37.36 A1.45 1.45 0 0 1 34.59 39.44 Z" fill="#fff"/>
    <path d="M37.79 34.26 A1.45 1.45 0 0 1 39.81 36.34 L36.61 39.44 A1.45 1.45 0 0 1 34.59 37.36 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M8 7 H40 A4 4 0 0 1 44 11 V37 A4 4 0 0 1 40 41 H8 A4 4 0 0 1 4 37 V11 A4 4 0 0 1 8 7 Z"/>
    <rect class="ko" x="7.4" y="18.9" width="8.8" height="8.8" rx="1.4"/>
    <rect class="ko" x="18.8" y="18.9" width="10.4" height="8.8" rx="1.4"/>
    <rect class="ko" x="31.8" y="18.9" width="8.8" height="8.8" rx="1.4"/>
    <rect class="ko" x="7.4" y="30.3" width="8.8" height="7.3" rx="1.4"/>
    <rect class="ko" x="18.8" y="30.3" width="10.4" height="7.3" rx="1.4"/>
    <rect class="ko" x="31.8" y="30.3" width="8.8" height="7.3" rx="1.4"/>
    <g data-part="r1" opacity="0">
    <rect x="9.3" y="21.3" width="29.4" height="4" rx="2"/>
    </g>
    <g data-part="r2" opacity="0">
    <rect x="9.3" y="32" width="29.4" height="4" rx="2"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M34.15 30.4 A1.45 1.45 0 0 1 37.05 30.4 L37.05 38.2 A1.45 1.45 0 0 1 34.15 38.2 Z"/>
    <path class="ko" d="M31.39 36.34 A1.45 1.45 0 0 1 33.41 34.26 L36.61 37.36 A1.45 1.45 0 0 1 34.59 39.44 Z"/>
    <path class="ko" d="M37.79 34.26 A1.45 1.45 0 0 1 39.81 36.34 L36.61 39.44 A1.45 1.45 0 0 1 34.59 37.36 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s lt" d="M8 7 H40 A4 4 0 0 1 44 11 V37 A4 4 0 0 1 40 41 H8 A4 4 0 0 1 4 37 V11 A4 4 0 0 1 8 7 Z"/>
    <rect data-part="r1" class="lit" x="6" y="18.7" width="36" height="8.6" rx="1.6" opacity="0"/>
    <rect data-part="r2" class="lit" x="6" y="30.7" width="36" height="8.6" rx="1.6" opacity="0"/>
    <path d="M17.5 17 V41 M30.5 17 V41 M4 29 H44"/>
    <path class="s" d="M8 7 H40 A4 4 0 0 1 44 11 V17 H4 V11 A4 4 0 0 1 8 7 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M35.6 30.4 L35.6 38.2 M32.4 35.3 L35.6 38.4 M38.8 35.3 L35.6 38.4"/>
    </g>`,
  pen: { 0: [99.2, 7.4] },
  parts: { base: null, r1: "base", r2: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "rows", part: "base" },
    { verb: "slide", part: "mark", by: [0, 3.5], hold: 80, sfx: "drop", delay: 150 },
  ],
};
