// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "database-plus", label: "Database plus", group: "Databases", story: "Top disc lifts, plus spins in", color: "#FF8A4C", accent: "#5B7CFF",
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
    <path class="sh" d="M27.1 34.6 A8.7 8.7 0 1 0 44.5 34.6 A8.7 8.7 0 1 0 27.1 34.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M27.1 34.6 A8.7 8.7 0 1 0 44.5 34.6 A8.7 8.7 0 1 0 27.1 34.6 Z" fill="#5B7CFF"/>
    <path d="M31.9 36.05 A1.45 1.45 0 0 1 31.9 33.15 L39.7 33.15 A1.45 1.45 0 0 1 39.7 36.05 Z" fill="#fff"/>
    <path d="M34.35 30.7 A1.45 1.45 0 0 1 37.25 30.7 L37.25 38.5 A1.45 1.45 0 0 1 34.35 38.5 Z" fill="#fff"/>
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
    <path class="ko" d="M31.9 36.05 A1.45 1.45 0 0 1 31.9 33.15 L39.7 33.15 A1.45 1.45 0 0 1 39.7 36.05 Z"/>
    <path class="ko" d="M34.35 30.7 A1.45 1.45 0 0 1 37.25 30.7 L37.25 38.5 A1.45 1.45 0 0 1 34.35 38.5 Z"/>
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
    <path d="M31.9 34.6 L39.7 34.6 M35.8 30.7 L35.8 38.5"/>
    </g>`,
  pen: { 0: [39.8, 7.4] },
  parts: { can: null, top: null, mark: null },
  motion: [
    { verb: "slide", part: "top", by: [0, -3.4], hold: 120, material: "drawer" },
    { verb: "spin", part: "mark", pivot: [35.8, 34.6], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
