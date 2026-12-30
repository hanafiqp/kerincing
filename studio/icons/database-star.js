// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "database-star", label: "Database star", group: "Databases", story: "Top disc lifts, star twirls", color: "#FF8A4C", accent: "#5B7CFF",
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
    <path class="sh" d="M35.8 24.8 L38.86 30.99 L45.69 31.99 L40.75 36.81 L41.91 43.61 L35.8 40.4 L29.69 43.61 L30.85 36.81 L25.91 31.99 L32.74 30.99 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M35.8 24.8 L38.86 30.99 L45.69 31.99 L40.75 36.81 L41.91 43.61 L35.8 40.4 L29.69 43.61 L30.85 36.81 L25.91 31.99 L32.74 30.99 Z" fill="#5B7CFF"/>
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
    <path class="gap" d="M35.8 24.8 L38.86 30.99 L45.69 31.99 L40.75 36.81 L41.91 43.61 L35.8 40.4 L29.69 43.61 L30.85 36.81 L25.91 31.99 L32.74 30.99 Z"/>
    <path d="M35.8 24.8 L38.86 30.99 L45.69 31.99 L40.75 36.81 L41.91 43.61 L35.8 40.4 L29.69 43.61 L30.85 36.81 L25.91 31.99 L32.74 30.99 Z"/>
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
    <path class="s ac" d="M35.8 24.8 L38.86 30.99 L45.69 31.99 L40.75 36.81 L41.91 43.61 L35.8 40.4 L29.69 43.61 L30.85 36.81 L25.91 31.99 L32.74 30.99 Z"/>
    </g>`,
  pen: { 0: [39.8, 7.4] },
  parts: { can: null, top: null, mark: null },
  motion: [
    { verb: "slide", part: "top", by: [0, -3.4], hold: 120, material: "drawer" },
    { verb: "spin", part: "mark", pivot: [35.8, 35.2], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
