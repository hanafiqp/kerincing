// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "database-user", label: "Database user", group: "Cloud actions", story: "Top disc lifts, face nods", color: "#FF8A4C", accent: "#20C997",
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
    <path class="sh" d="M27.48 43.18 V41.88 A6.24 6.24 0 0 1 33.72 36.16 H37.88 A6.24 6.24 0 0 1 44.12 41.88 V43.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.48 43.18 V41.88 A6.24 6.24 0 0 1 33.72 36.16 H37.88 A6.24 6.24 0 0 1 44.12 41.88 V43.18 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.51 30.18 A4.29 4.29 0 1 0 40.09 30.18 A4.29 4.29 0 1 0 31.51 30.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.51 30.18 A4.29 4.29 0 1 0 40.09 30.18 A4.29 4.29 0 1 0 31.51 30.18 Z" fill="#20C997"/>
    </g>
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
    <path class="gap" d="M27.48 43.18 V41.88 A6.24 6.24 0 0 1 33.72 36.16 H37.88 A6.24 6.24 0 0 1 44.12 41.88 V43.18 Z"/>
    <path d="M27.48 43.18 V41.88 A6.24 6.24 0 0 1 33.72 36.16 H37.88 A6.24 6.24 0 0 1 44.12 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.51 30.18 A4.29 4.29 0 1 0 40.09 30.18 A4.29 4.29 0 1 0 31.51 30.18 Z"/>
    <path d="M31.51 30.18 A4.29 4.29 0 1 0 40.09 30.18 A4.29 4.29 0 1 0 31.51 30.18 Z"/>
    </g>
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
    <path class="s ac" d="M27.48 43.18 V41.88 A6.24 6.24 0 0 1 33.72 36.16 H37.88 A6.24 6.24 0 0 1 44.12 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.51 30.18 A4.29 4.29 0 1 0 40.09 30.18 A4.29 4.29 0 1 0 31.51 30.18 Z"/>
    </g>
    </g>`,
  pen: { 0: [37.4, 7.4] },
  parts: { can: null, top: null, mark: null, face: "mark" },
  motion: [
    { verb: "slide", part: "top", by: [0, -3.4], hold: 120, material: "drawer" },
    { verb: "ring", part: "face", pivot: [35.8, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
