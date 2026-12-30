// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "database-search", label: "Database search", group: "Databases", story: "Top disc lifts, lens looks round", color: "#FF8A4C", accent: "#46C8FF",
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
    <path class="sh" d="M38.34 39.97 A2 2 0 0 1 41.17 37.14 L44.41 40.39 A2 2 0 0 1 41.59 43.21 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M38.34 39.97 A2 2 0 0 1 41.17 37.14 L44.41 40.39 A2 2 0 0 1 41.59 43.21 Z" fill="#46C8FF"/>
    <path class="sh" d="M27.6 33 A6.6 6.6 0 1 0 40.8 33 A6.6 6.6 0 1 0 27.6 33 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M27.6 33 A6.6 6.6 0 1 0 40.8 33 A6.6 6.6 0 1 0 27.6 33 Z" fill="#46C8FF"/>
    <path d="M30.37 33 A3.83 3.83 0 1 0 38.03 33 A3.83 3.83 0 1 0 30.37 33 Z" fill="#fff"/>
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
    <path class="gap" d="M38.34 39.97 A2 2 0 0 1 41.17 37.14 L44.41 40.39 A2 2 0 0 1 41.59 43.21 Z"/>
    <path class="gap" d="M27.6 33 A6.6 6.6 0 1 0 40.8 33 A6.6 6.6 0 1 0 27.6 33 Z"/>
    <path d="M38.34 39.97 A2 2 0 0 1 41.17 37.14 L44.41 40.39 A2 2 0 0 1 41.59 43.21 Z"/>
    <path d="M27.6 33 A6.6 6.6 0 1 0 40.8 33 A6.6 6.6 0 1 0 27.6 33 Z"/>
    <path class="ko" d="M30.57 33 A3.63 3.63 0 1 0 37.83 33 A3.63 3.63 0 1 0 30.57 33 Z"/>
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
    <path class="s ac" d="M38.34 39.97 A2 2 0 0 1 41.17 37.14 L44.41 40.39 A2 2 0 0 1 41.59 43.21 Z"/>
    <circle class="s lt" cx="34.2" cy="33" r="6.6"/>
    </g>`,
  pen: { 0: [42.8, 7.4], 3: "M39.4 38.2 L43.35 42.15" },
  parts: { can: null, top: null, mark: null },
  motion: [
    { verb: "slide", part: "top", by: [0, -3.4], hold: 120, material: "drawer" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
