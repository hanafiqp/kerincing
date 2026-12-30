// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "database-sync", label: "Database sync", group: "Databases", story: "Top disc lifts, arrows turn", color: "#FF8A4C", accent: "#16C1C8",
  body: "metal", size: 1.3,
  glass: { front: ["mark"], back: ["can", "top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="can">
    <path class="sh" d="M4.4 10.4 V37.6 A17 6 0 0 0 38.4 37.6 V10.4 Z" fill="#c16b45" transform="translate(0 1.6)"/>
    <path d="M4.4 10.4 V37.6 A17 6 0 0 0 38.4 37.6 V10.4 Z" fill="#FF8A4C"/>
    <path d="M4.4 18.3 A17 6 0 0 0 38.4 18.3 V20.900000000000002 A17 6 0 0 1 4.4 20.900000000000002 Z" fill="#c16b45" opacity=".55"/>
    <path d="M4.4 27.3 A17 6 0 0 0 38.4 27.3 V29.900000000000002 A17 6 0 0 1 4.4 29.900000000000002 Z" fill="#c16b45" opacity=".55"/>
    </g>
    <g data-part="top">
    <path d="M4.4 10.4 A17 6 0 1 0 38.4 10.4 A17 6 0 1 0 4.4 10.4 Z" fill="#ffe5d8"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.9 8.9 0 1 0 44.7 34.6 A8.9 8.9 0 1 0 26.9 34.6 Z" fill="#1494a0" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.9 8.9 0 1 0 44.7 34.6 A8.9 8.9 0 1 0 26.9 34.6 Z" fill="#16C1C8"/>
    <path d="M31.28 31.99 A5.22 5.22 0 0 1 40.77 32.99 L38.63 33.68 A2.97 2.97 0 0 0 33.22 33.11 Z" fill="#fff"/>
    <path d="M40.32 37.21 A5.22 5.22 0 0 1 30.83 36.21 L32.97 35.52 A2.97 2.97 0 0 0 38.38 36.09 Z" fill="#fff"/>
    <path d="M36.95 34.18 L42.35 32.21 L39.6 36.14 Z" fill="#fff"/>
    <path d="M34.65 35.02 L29.25 36.99 L32 33.06 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="can">
    <path d="M4.4 10.4 V37.6 A17 6 0 0 0 38.4 37.6 V10.4 Z"/>
    <path class="ko" d="M4.4 18.3 A17 6 0 0 0 38.4 18.3 V20.900000000000002 A17 6 0 0 1 4.4 20.900000000000002 Z"/>
    <path class="ko" d="M4.4 27.3 A17 6 0 0 0 38.4 27.3 V29.900000000000002 A17 6 0 0 1 4.4 29.900000000000002 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M4.4 10.4 A17 6 0 1 0 38.4 10.4 A17 6 0 1 0 4.4 10.4 Z"/>
    <path d="M4.4 10.4 A17 6 0 1 0 38.4 10.4 A17 6 0 1 0 4.4 10.4 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.9 8.9 0 1 0 44.7 34.6 A8.9 8.9 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.9 8.9 0 1 0 44.7 34.6 A8.9 8.9 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.17 31.93 A5.35 5.35 0 0 1 40.89 32.95 L38.51 33.72 A2.85 2.85 0 0 0 33.33 33.18 Z"/>
    <path class="ko" d="M40.43 37.27 A5.35 5.35 0 0 1 30.71 36.25 L33.09 35.48 A2.85 2.85 0 0 0 38.27 36.02 Z"/>
    <path class="ko" d="M36.95 34.18 L42.35 32.21 L39.6 36.14 Z"/>
    <path class="ko" d="M34.65 35.02 L29.25 36.99 L32 33.06 Z"/>
    </g>`,
  line: `
    <g data-part="can">
    <path class="s" d="M4.4 10.4 V37.6 A17 6 0 0 0 38.4 37.6 V10.4 Z"/>
    <path d="M4.4 19.6 A17 6 0 0 0 38.4 19.6 M4.4 28.6 A17 6 0 0 0 38.4 28.6"/>
    </g>
    <g data-part="top">
    <path class="s lt" d="M4.4 10.4 A17 6 0 1 0 38.4 10.4 A17 6 0 1 0 4.4 10.4 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.8" cy="34.6" r="8.9"/>
    <path d="M31.95 33.2 A4.1 4.1 0 0 1 39.89 34.89 M39.65 36 A4.1 4.1 0 0 1 31.71 34.31 M41.83 32.17 L39.89 34.89 L37.55 33.59 M29.77 37.03 L31.71 34.31 L34.05 35.61"/>
    </g>`,
  pen: { 0: [39.8, 7.4] },
  parts: { can: null, top: null, mark: null },
  motion: [
    { verb: "slide", part: "top", by: [0, -3.4], hold: 120, material: "drawer" },
    { verb: "spin", part: "mark", pivot: [35.8, 34.6], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
