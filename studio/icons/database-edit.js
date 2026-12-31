// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "database-edit", label: "Database edit", group: "Cloud actions", story: "Top disc lifts, pencil scribbles", color: "#FF8A4C", accent: "#5B7CFF",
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
    <path class="sh" d="M28.73 41.67 L29.15 36.44 L38.63 26.96 Q40.18 25.41 41.74 26.96 L43.44 28.66 Q44.99 30.22 43.44 31.77 L33.96 41.25 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M28.73 41.67 L29.15 36.44 L38.63 26.96 Q40.18 25.41 41.74 26.96 L43.44 28.66 Q44.99 30.22 43.44 31.77 L33.96 41.25 Z" fill="#5B7CFF"/>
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
    <path class="gap" d="M28.73 41.67 L29.15 36.44 L38.63 26.96 Q40.18 25.41 41.74 26.96 L43.44 28.66 Q44.99 30.22 43.44 31.77 L33.96 41.25 Z"/>
    <path d="M28.73 41.67 L29.15 36.44 L38.63 26.96 Q40.18 25.41 41.74 26.96 L43.44 28.66 Q44.99 30.22 43.44 31.77 L33.96 41.25 Z"/>
    <path class="ko" d="M36.15 29.72 A.9 .9 0 0 1 37.43 28.44 L41.96 32.97 A.9 .9 0 0 1 40.68 34.25 Z"/>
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
    <path class="s ac" d="M28.73 41.67 L29.15 36.44 L38.63 26.96 Q40.18 25.41 41.74 26.96 L43.44 28.66 Q44.99 30.22 43.44 31.77 L33.96 41.25 Z"/>
    <path class="dt" d="M29.15 36.44 L33.96 41.25"/>
    </g>`,
  pen: { 0: [38.6, 7.4] },
  parts: { can: null, top: null, mark: null },
  motion: [
    { verb: "slide", part: "top", by: [0, -3.4], hold: 120, material: "drawer" },
    { verb: "ring", part: "mark", pivot: [41.8, 28.6], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
