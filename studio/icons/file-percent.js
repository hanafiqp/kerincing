// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-percent", label: "File percent", group: "File types & states", story: "Page lifts, percent tilts", color: "#4D8BF5", accent: "#9B6BFF",
  body: "paper", size: 0.9,
  glass: { front: ["mark"], back: ["page"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#3d6cc2" transform="translate(0 1.6)"/>
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#4D8BF5"/>
    <path d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z" fill="#d8e5fd"/>
    <g data-part="mark">
    <path class="sh" d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z" fill="#7754c9" transform="translate(0 1.1)"/>
    <path d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z" fill="#9B6BFF"/>
    <path d="M31.8 38.2 Q32.91 39.13 33.84 38.01 L37.99 33.04 Q38.91 31.93 37.8 31 L37.8 31 Q36.69 30.07 35.76 31.19 L31.61 36.16 Q30.69 37.27 31.8 38.2 Z" fill="#fff"/>
    <path d="M30.6 32.2 A1.5 1.5 0 1 0 33.6 32.2 A1.5 1.5 0 1 0 30.6 32.2 Z" fill="#fff"/>
    <path d="M36 37 A1.5 1.5 0 1 0 39 37 A1.5 1.5 0 1 0 36 37 Z" fill="#fff"/>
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
    <path class="ko" d="M31.8 38.2 Q32.91 39.13 33.84 38.01 L37.99 33.04 Q38.91 31.93 37.8 31 L37.8 31 Q36.69 30.07 35.76 31.19 L31.61 36.16 Q30.69 37.27 31.8 38.2 Z"/>
    <path class="ko" d="M30.6 32.2 A1.5 1.5 0 1 0 33.6 32.2 A1.5 1.5 0 1 0 30.6 32.2 Z"/>
    <path class="ko" d="M36 37 A1.5 1.5 0 1 0 39 37 A1.5 1.5 0 1 0 36 37 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="s lt" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <circle class="s ac" cx="34.8" cy="34.6" r="8.7"/>
    <path d="M31.8 38.2 L37.8 31"/>
    <circle class="s lt" cx="32.1" cy="32.2" r="1.35"/>
    <circle class="s lt" cx="37.5" cy="37" r="1.35"/>
    </g>
    </g>`,
  pen: { 0: [0.8, 7.4] },
  parts: { page: null, mark: "page" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { part: "mark", verb: "ring", pivot: [34.8, 34.6], amp: 14, cycles: 2, tone: "none", sfx: "percent", delay: 150 },
  ],
};
