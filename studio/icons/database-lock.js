// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "database-lock", label: "Database lock", group: "Databases", story: "Top disc lifts, lock snaps", color: "#FF8A4C", accent: "#5B7CFF",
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
    <g data-part="shackle">
    <path class="sh" d="M30.5 37.6 V31.2 A5.3 5.3 0 0 1 41.1 31.2 V37.6 H38.3 V31.2 A2.5 2.5 0 0 0 33.3 31.2 V37.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M30.5 37.6 V31.2 A5.3 5.3 0 0 1 41.1 31.2 V37.6 H38.3 V31.2 A2.5 2.5 0 0 0 33.3 31.2 V37.6 Z" fill="#5B7CFF"/>
    </g>
    <path class="sh" d="M31.4 33 H40.2 A2.6 2.6 0 0 1 42.8 35.6 V40.8 A2.6 2.6 0 0 1 40.2 43.4 H31.4 A2.6 2.6 0 0 1 28.8 40.8 V35.6 A2.6 2.6 0 0 1 31.4 33 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M31.4 33 H40.2 A2.6 2.6 0 0 1 42.8 35.6 V40.8 A2.6 2.6 0 0 1 40.2 43.4 H31.4 A2.6 2.6 0 0 1 28.8 40.8 V35.6 A2.6 2.6 0 0 1 31.4 33 Z" fill="#5B7CFF"/>
    <path d="M34.2 38.1 A1.6 1.6 0 1 0 37.4 38.1 A1.6 1.6 0 1 0 34.2 38.1 Z" fill="#fff"/>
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
    <g data-part="shackle">
    <path class="gap" d="M30.5 37.6 V31.2 A5.3 5.3 0 0 1 41.1 31.2 V37.6 H38.3 V31.2 A2.5 2.5 0 0 0 33.3 31.2 V37.6 Z"/>
    <path d="M30.5 37.6 V31.2 A5.3 5.3 0 0 1 41.1 31.2 V37.6 H38.3 V31.2 A2.5 2.5 0 0 0 33.3 31.2 V37.6 Z"/>
    </g>
    <path class="gap" d="M31.4 33 H40.2 A2.6 2.6 0 0 1 42.8 35.6 V40.8 A2.6 2.6 0 0 1 40.2 43.4 H31.4 A2.6 2.6 0 0 1 28.8 40.8 V35.6 A2.6 2.6 0 0 1 31.4 33 Z"/>
    <path d="M31.4 33 H40.2 A2.6 2.6 0 0 1 42.8 35.6 V40.8 A2.6 2.6 0 0 1 40.2 43.4 H31.4 A2.6 2.6 0 0 1 28.8 40.8 V35.6 A2.6 2.6 0 0 1 31.4 33 Z"/>
    <path class="ko" d="M34.1 38.1 A1.7 1.7 0 1 0 37.5 38.1 A1.7 1.7 0 1 0 34.1 38.1 Z"/>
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
    <g data-part="shackle">
    <path d="M31.8 34.6 V31.2 A4 4 0 0 1 39.8 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.4 33 H40.2 A2.6 2.6 0 0 1 42.8 35.6 V40.8 A2.6 2.6 0 0 1 40.2 43.4 H31.4 A2.6 2.6 0 0 1 28.8 40.8 V35.6 A2.6 2.6 0 0 1 31.4 33 Z"/>
    <circle class="dot" cx="35.8" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { can: null, top: null, mark: null, shackle: "mark" },
  motion: [
    { verb: "slide", part: "top", by: [0, -3.4], hold: 120, material: "drawer" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
