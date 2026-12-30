// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bell-search", label: "Bell search", group: "Alerts & status", story: "Bell swings, lens looks round", color: "#FFB020", accent: "#46C8FF",
  body: "metal", size: 0.8,
  glass: { front: ["mark"], back: ["bell", "clapper"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bell">
    <path d="M17.4 8.4 A3.2 3.2 0 1 0 23.8 8.4 A3.2 3.2 0 1 0 17.4 8.4 Z" fill="#c18724"/>
    <g data-part="clapper">
    <path d="M16.8 40.2 A3.8 3.8 0 1 0 24.4 40.2 A3.8 3.8 0 1 0 16.8 40.2 Z" fill="#c18724"/>
    </g>
    <path class="sh" d="M9.6 30 V21 A11 11 0 0 1 31.6 21 V30 L35.2 34.2 A2 2 0 0 1 33.7 37.5 H7.5 A2 2 0 0 1 6 34.2 Z" fill="#c18724" transform="translate(0 1.6)"/>
    <path d="M9.6 30 V21 A11 11 0 0 1 31.6 21 V30 L35.2 34.2 A2 2 0 0 1 33.7 37.5 H7.5 A2 2 0 0 1 6 34.2 Z" fill="#FFB020"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M39.14 17.77 A2 2 0 0 1 41.97 14.94 L45.21 18.19 A2 2 0 0 1 42.39 21.01 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M39.14 17.77 A2 2 0 0 1 41.97 14.94 L45.21 18.19 A2 2 0 0 1 42.39 21.01 Z" fill="#46C8FF"/>
    <path class="sh" d="M28.4 10.8 A6.6 6.6 0 1 0 41.6 10.8 A6.6 6.6 0 1 0 28.4 10.8 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M28.4 10.8 A6.6 6.6 0 1 0 41.6 10.8 A6.6 6.6 0 1 0 28.4 10.8 Z" fill="#46C8FF"/>
    <path d="M31.17 10.8 A3.83 3.83 0 1 0 38.83 10.8 A3.83 3.83 0 1 0 31.17 10.8 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bell">
    <path d="M17.4 8.4 A3.2 3.2 0 1 0 23.8 8.4 A3.2 3.2 0 1 0 17.4 8.4 Z"/>
    <g data-part="clapper">
    <path d="M16.8 40.2 A3.8 3.8 0 1 0 24.4 40.2 A3.8 3.8 0 1 0 16.8 40.2 Z"/>
    </g>
    <path class="gap" d="M9.6 30 V21 A11 11 0 0 1 31.6 21 V30 L35.2 34.2 A2 2 0 0 1 33.7 37.5 H7.5 A2 2 0 0 1 6 34.2 Z"/>
    <path d="M9.6 30 V21 A11 11 0 0 1 31.6 21 V30 L35.2 34.2 A2 2 0 0 1 33.7 37.5 H7.5 A2 2 0 0 1 6 34.2 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M39.14 17.77 A2 2 0 0 1 41.97 14.94 L45.21 18.19 A2 2 0 0 1 42.39 21.01 Z"/>
    <path class="gap" d="M28.4 10.8 A6.6 6.6 0 1 0 41.6 10.8 A6.6 6.6 0 1 0 28.4 10.8 Z"/>
    <path d="M39.14 17.77 A2 2 0 0 1 41.97 14.94 L45.21 18.19 A2 2 0 0 1 42.39 21.01 Z"/>
    <path d="M28.4 10.8 A6.6 6.6 0 1 0 41.6 10.8 A6.6 6.6 0 1 0 28.4 10.8 Z"/>
    <path class="ko" d="M31.37 10.8 A3.63 3.63 0 1 0 38.63 10.8 A3.63 3.63 0 1 0 31.37 10.8 Z"/>
    </g>`,
  line: `
    <g data-part="bell">
    <path class="s" d="M17.6 8.4 A3 3 0 1 0 23.6 8.4 A3 3 0 1 0 17.6 8.4 Z"/>
    <g data-part="clapper">
    <path class="s" d="M17 40.2 A3.6 3.6 0 1 0 24.2 40.2 A3.6 3.6 0 1 0 17 40.2 Z"/>
    </g>
    <path class="s" d="M9.6 30 V21 A11 11 0 0 1 31.6 21 V30 L35.2 34.2 A2 2 0 0 1 33.7 37.5 H7.5 A2 2 0 0 1 6 34.2 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M39.14 17.77 A2 2 0 0 1 41.97 14.94 L45.21 18.19 A2 2 0 0 1 42.39 21.01 Z"/>
    <circle class="s lt" cx="35" cy="10.8" r="6.6"/>
    </g>`,
  pen: { 2: [9.2, 6.9], 3: "M40.2 16 L44.15 19.95" },
  parts: { bell: null, clapper: "bell", mark: null },
  motion: [
    { verb: "ring", part: "bell", pivot: [20.6, 7], amp: 12, cycles: 2, tone: "bell", pitch: 1180, lag: { part: "clapper", pivot: [20.6, 33], amp: 16 } },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
