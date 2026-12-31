// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-calendar", label: "File calendar", group: "File types & states", story: "Page lifts, page flips", color: "#4D8BF5", accent: "#FF5263",
  body: "paper", size: 0.9,
  glass: { front: ["mark"], back: ["page"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#3d6cc2" transform="translate(0 1.6)"/>
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#4D8BF5"/>
    <path d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z" fill="#d8e5fd"/>
    <g data-part="mark">
    <path class="sh" d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z" fill="#FF5263"/>
    <path d="M32.1 31.2 H37.5 A1.4 1.4 0 0 1 38.9 32.6 V37.6 A1.4 1.4 0 0 1 37.5 39 H32.1 A1.4 1.4 0 0 1 30.7 37.6 V32.6 A1.4 1.4 0 0 1 32.1 31.2 Z M32.5 29.8 H32.8 A.6 .6 0 0 1 33.4 30.4 V31.2 A.6 .6 0 0 1 32.8 31.8 H32.5 A.6 .6 0 0 1 31.9 31.2 V30.4 A.6 .6 0 0 1 32.5 29.8 Z M36.8 29.8 H37.1 A.6 .6 0 0 1 37.7 30.4 V31.2 A.6 .6 0 0 1 37.1 31.8 H36.8 A.6 .6 0 0 1 36.2 31.2 V30.4 A.6 .6 0 0 1 36.8 29.8 Z M32.6 33.9 Q32 33.9 32 34.5 L32 37 Q32 37.6 32.6 37.6 L37 37.6 Q37.6 37.6 37.6 37 L37.6 34.5 Q37.6 33.9 37 33.9 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="ko" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <path class="gap" d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z"/>
    <path d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z"/>
    <path class="ko" d="M32.1 31.2 H37.5 A1.4 1.4 0 0 1 38.9 32.6 V37.6 A1.4 1.4 0 0 1 37.5 39 H32.1 A1.4 1.4 0 0 1 30.7 37.6 V32.6 A1.4 1.4 0 0 1 32.1 31.2 Z M32.5 29.8 H32.8 A.6 .6 0 0 1 33.4 30.4 V31.2 A.6 .6 0 0 1 32.8 31.8 H32.5 A.6 .6 0 0 1 31.9 31.2 V30.4 A.6 .6 0 0 1 32.5 29.8 Z M36.8 29.8 H37.1 A.6 .6 0 0 1 37.7 30.4 V31.2 A.6 .6 0 0 1 37.1 31.8 H36.8 A.6 .6 0 0 1 36.2 31.2 V30.4 A.6 .6 0 0 1 36.8 29.8 Z M32.6 33.9 Q32 33.9 32 34.5 L32 37 Q32 37.6 32.6 37.6 L37 37.6 Q37.6 37.6 37.6 37 L37.6 34.5 Q37.6 33.9 37 33.9 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="s lt" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <circle class="s ac" cx="34.8" cy="34.6" r="8.7"/>
    <path class="s lt" d="M32.1 31.2 H37.5 A1.4 1.4 0 0 1 38.9 32.6 V37.6 A1.4 1.4 0 0 1 37.5 39 H32.1 A1.4 1.4 0 0 1 30.7 37.6 V32.6 A1.4 1.4 0 0 1 32.1 31.2 Z"/>
    <path class="s lt" d="M32.5 29.8 H32.8 A.6 .6 0 0 1 33.4 30.4 V31.2 A.6 .6 0 0 1 32.8 31.8 H32.5 A.6 .6 0 0 1 31.9 31.2 V30.4 A.6 .6 0 0 1 32.5 29.8 Z"/>
    <path class="s lt" d="M36.8 29.8 H37.1 A.6 .6 0 0 1 37.7 30.4 V31.2 A.6 .6 0 0 1 37.1 31.8 H36.8 A.6 .6 0 0 1 36.2 31.2 V30.4 A.6 .6 0 0 1 36.8 29.8 Z"/>
    <path class="s" d="M32.6 33.9 Q32 33.9 32 34.5 L32 37 Q32 37.6 32.6 37.6 L37 37.6 Q37.6 37.6 37.6 37 L37.6 34.5 Q37.6 33.9 37 33.9 Z"/>
    </g>
    </g>`,
  pen: { 0: [0.8, 7.4] },
  parts: { page: null, mark: "page" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { part: "mark", verb: "slide", by: [0, -2.0999999999999996], hold: 70, sfx: "card", delay: 150 },
  ],
};
