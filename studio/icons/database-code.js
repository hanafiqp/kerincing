// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "database-code", label: "Database code", group: "Cloud actions", story: "Top disc lifts, brackets type", color: "#FF8A4C", accent: "#B98CFF",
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
    <path class="sh" d="M27.1 34.6 A8.7 8.7 0 1 0 44.5 34.6 A8.7 8.7 0 1 0 27.1 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M27.1 34.6 A8.7 8.7 0 1 0 44.5 34.6 A8.7 8.7 0 1 0 27.1 34.6 Z" fill="#B98CFF"/>
    <path d="M32.86 30.69 A1.45 1.45 0 0 1 34.94 32.71 L32.14 35.61 A1.45 1.45 0 0 1 30.06 33.59 Z" fill="#fff"/>
    <path d="M30.06 35.61 A1.45 1.45 0 0 1 32.14 33.59 L34.94 36.49 A1.45 1.45 0 0 1 32.86 38.51 Z" fill="#fff"/>
    <path d="M36.66 32.71 A1.45 1.45 0 0 1 38.74 30.69 L41.54 33.59 A1.45 1.45 0 0 1 39.46 35.61 Z" fill="#fff"/>
    <path d="M39.46 33.59 A1.45 1.45 0 0 1 41.54 35.61 L38.74 38.51 A1.45 1.45 0 0 1 36.66 36.49 Z" fill="#fff"/>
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
    <path class="gap" d="M27.1 34.6 A8.7 8.7 0 1 0 44.5 34.6 A8.7 8.7 0 1 0 27.1 34.6 Z"/>
    <path d="M27.1 34.6 A8.7 8.7 0 1 0 44.5 34.6 A8.7 8.7 0 1 0 27.1 34.6 Z"/>
    <path class="ko" d="M32.86 30.69 A1.45 1.45 0 0 1 34.94 32.71 L32.14 35.61 A1.45 1.45 0 0 1 30.06 33.59 Z"/>
    <path class="ko" d="M30.06 35.61 A1.45 1.45 0 0 1 32.14 33.59 L34.94 36.49 A1.45 1.45 0 0 1 32.86 38.51 Z"/>
    <path class="ko" d="M36.66 32.71 A1.45 1.45 0 0 1 38.74 30.69 L41.54 33.59 A1.45 1.45 0 0 1 39.46 35.61 Z"/>
    <path class="ko" d="M39.46 33.59 A1.45 1.45 0 0 1 41.54 35.61 L38.74 38.51 A1.45 1.45 0 0 1 36.66 36.49 Z"/>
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
    <circle class="s ac" cx="35.8" cy="34.6" r="8.7"/>
    <path d="M33.9 31.7 L31.1 34.6 L33.9 37.5 M37.7 31.7 L40.5 34.6 L37.7 37.5"/>
    </g>`,
  pen: { 0: [39.8, 7.4] },
  parts: { can: null, top: null, mark: null },
  motion: [
    { verb: "slide", part: "top", by: [0, -3.4], hold: 120, material: "drawer" },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150 },
  ],
};
