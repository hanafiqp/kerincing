// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "database-clock", label: "Database clock", group: "Cloud actions", story: "Top disc lifts, hands tick", color: "#FF8A4C", accent: "#B98CFF",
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
    <path class="sh" d="M26.8 34.6 A9 9 0 1 0 44.8 34.6 A9 9 0 1 0 26.8 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.8 34.6 A9 9 0 1 0 44.8 34.6 A9 9 0 1 0 26.8 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.9 34.6 A1.1 1.1 0 0 1 34.7 34.6 L34.7 29.92 A1.1 1.1 0 0 1 36.9 29.92 Z" fill="#fff"/>
    <path d="M35.29 35.57 A1.1 1.1 0 0 1 36.31 33.63 L39.73 35.43 A1.1 1.1 0 0 1 38.71 37.37 Z" fill="#fff"/>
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
    <path class="gap" d="M26.8 34.6 A9 9 0 1 0 44.8 34.6 A9 9 0 1 0 26.8 34.6 Z"/>
    <path d="M26.8 34.6 A9 9 0 1 0 44.8 34.6 A9 9 0 1 0 26.8 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M37.1 34.6 A1.3 1.3 0 0 1 34.5 34.6 L34.5 29.92 A1.3 1.3 0 0 1 37.1 29.92 Z"/>
    <path class="ko" d="M35.19 35.75 A1.3 1.3 0 0 1 36.41 33.45 L39.83 35.25 A1.3 1.3 0 0 1 38.61 37.55 Z"/>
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
    <circle class="s ac" cx="35.8" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.8 29.92 V34.6 L39.22 36.4"/>
    </g>
    </g>`,
  pen: { 0: [39.8, 7.4] },
  parts: { can: null, top: null, mark: null, hands: "mark" },
  motion: [
    { verb: "slide", part: "top", by: [0, -3.4], hold: 120, material: "drawer" },
    { verb: "spin", part: "hands", pivot: [35.8, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
