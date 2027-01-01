// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "table-sync", label: "Table sync", group: "Chart actions", story: "Rows line up, arrows turn", color: "#3B82F6", accent: "#16C1C8",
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
    <path class="sh" d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z" fill="#1494a0" transform="translate(0 1.1)"/>
    <path d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z" fill="#16C1C8"/>
    <path d="M31.08 31.99 A5.22 5.22 0 0 1 40.57 32.99 L38.43 33.68 A2.97 2.97 0 0 0 33.02 33.11 Z" fill="#fff"/>
    <path d="M40.12 37.21 A5.22 5.22 0 0 1 30.63 36.21 L32.77 35.52 A2.97 2.97 0 0 0 38.18 36.09 Z" fill="#fff"/>
    <path d="M36.75 34.18 L42.15 32.21 L39.4 36.14 Z" fill="#fff"/>
    <path d="M34.45 35.02 L29.05 36.99 L31.8 33.06 Z" fill="#fff"/>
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
    <path class="gap" d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z"/>
    <path d="M26.7 34.6 A8.9 8.9 0 1 0 44.5 34.6 A8.9 8.9 0 1 0 26.7 34.6 Z"/>
    <path class="ko" d="M30.97 31.93 A5.35 5.35 0 0 1 40.69 32.95 L38.31 33.72 A2.85 2.85 0 0 0 33.13 33.18 Z"/>
    <path class="ko" d="M40.23 37.27 A5.35 5.35 0 0 1 30.51 36.25 L32.89 35.48 A2.85 2.85 0 0 0 38.07 36.02 Z"/>
    <path class="ko" d="M36.75 34.18 L42.15 32.21 L39.4 36.14 Z"/>
    <path class="ko" d="M34.45 35.02 L29.05 36.99 L31.8 33.06 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.9"/>
    <path d="M31.75 33.2 A4.1 4.1 0 0 1 39.69 34.89 M39.45 36 A4.1 4.1 0 0 1 31.51 34.31 M41.63 32.17 L39.69 34.89 L37.35 33.59 M29.57 37.03 L31.51 34.31 L33.85 35.61"/>
    </g>`,
  pen: { 0: [99.2, 7.4] },
  parts: { base: null, r1: "base", r2: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "rows", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
