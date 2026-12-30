// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "database", label: "Database", group: "Databases", story: "Top disc lifts and lands", color: "#FF8A4C",
  body: "metal", size: 1.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="can">
    <path class="sh" d="M7 10.4 V37.6 A17 6 0 0 0 41 37.6 V10.4 Z" fill="#c16b45" transform="translate(0 1.6)"/>
    <path d="M7 10.4 V37.6 A17 6 0 0 0 41 37.6 V10.4 Z" fill="#FF8A4C"/>
    <path d="M7 18.3 A17 6 0 0 0 41 18.3 V20.900000000000002 A17 6 0 0 1 7 20.900000000000002 Z" fill="#c16b45" opacity=".55"/>
    <path d="M7 27.3 A17 6 0 0 0 41 27.3 V29.900000000000002 A17 6 0 0 1 7 29.900000000000002 Z" fill="#c16b45" opacity=".55"/>
    </g>
    <g data-part="top">
    <path d="M7 10.4 A17 6 0 1 0 41 10.4 A17 6 0 1 0 7 10.4 Z" fill="#ffe5d8"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="can">
    <path d="M7 10.4 V37.6 A17 6 0 0 0 41 37.6 V10.4 Z"/>
    <path class="ko" d="M7 18.3 A17 6 0 0 0 41 18.3 V20.900000000000002 A17 6 0 0 1 7 20.900000000000002 Z"/>
    <path class="ko" d="M7 27.3 A17 6 0 0 0 41 27.3 V29.900000000000002 A17 6 0 0 1 7 29.900000000000002 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M7 10.4 A17 6 0 1 0 41 10.4 A17 6 0 1 0 7 10.4 Z"/>
    <path d="M7 10.4 A17 6 0 1 0 41 10.4 A17 6 0 1 0 7 10.4 Z"/>
    </g>`,
  line: `
    <g data-part="can">
    <path class="s" d="M7 10.4 V37.6 A17 6 0 0 0 41 37.6 V10.4 Z"/>
    <path d="M7 19.6 A17 6 0 0 0 41 19.6 M7 28.6 A17 6 0 0 0 41 28.6"/>
    </g>
    <g data-part="top">
    <path class="s lt" d="M7 10.4 A17 6 0 1 0 41 10.4 A17 6 0 1 0 7 10.4 Z"/>
    </g>`,
  pen: { 0: [53, 7.4] },
  parts: { can: null, top: null },
  motion: [
    { verb: "slide", part: "top", by: [0, -3.4], hold: 120, material: "drawer" },
  ],
};
