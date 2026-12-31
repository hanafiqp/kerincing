// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-sync", label: "File sync", group: "File types & states", story: "Page lifts, arrows turn", color: "#4D8BF5", accent: "#16C1C8",
  body: "paper", size: 0.9,
  glass: { front: ["mark"], back: ["page"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#3d6cc2" transform="translate(0 1.6)"/>
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#4D8BF5"/>
    <path d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z" fill="#d8e5fd"/>
    <g data-part="mark">
    <path class="sh" d="M25.9 34.6 A8.9 8.9 0 1 0 43.7 34.6 A8.9 8.9 0 1 0 25.9 34.6 Z" fill="#1494a0" transform="translate(0 1.1)"/>
    <path d="M25.9 34.6 A8.9 8.9 0 1 0 43.7 34.6 A8.9 8.9 0 1 0 25.9 34.6 Z" fill="#16C1C8"/>
    <path d="M30.28 31.99 A5.22 5.22 0 0 1 39.77 32.99 L37.63 33.68 A2.97 2.97 0 0 0 32.22 33.11 Z" fill="#fff"/>
    <path d="M39.32 37.21 A5.22 5.22 0 0 1 29.83 36.21 L31.97 35.52 A2.97 2.97 0 0 0 37.38 36.09 Z" fill="#fff"/>
    <path d="M35.95 34.18 L41.35 32.21 L38.6 36.14 Z" fill="#fff"/>
    <path d="M33.65 35.02 L28.25 36.99 L31 33.06 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="ko" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <path class="gap" d="M25.9 34.6 A8.9 8.9 0 1 0 43.7 34.6 A8.9 8.9 0 1 0 25.9 34.6 Z"/>
    <path d="M25.9 34.6 A8.9 8.9 0 1 0 43.7 34.6 A8.9 8.9 0 1 0 25.9 34.6 Z"/>
    <path class="ko" d="M30.17 31.93 A5.35 5.35 0 0 1 39.89 32.95 L37.51 33.72 A2.85 2.85 0 0 0 32.33 33.18 Z"/>
    <path class="ko" d="M39.43 37.27 A5.35 5.35 0 0 1 29.71 36.25 L32.09 35.48 A2.85 2.85 0 0 0 37.27 36.02 Z"/>
    <path class="ko" d="M35.95 34.18 L41.35 32.21 L38.6 36.14 Z"/>
    <path class="ko" d="M33.65 35.02 L28.25 36.99 L31 33.06 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="s lt" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <circle class="s ac" cx="34.8" cy="34.6" r="8.9"/>
    <path d="M30.95 33.2 A4.1 4.1 0 0 1 38.89 34.89 M38.65 36 A4.1 4.1 0 0 1 30.71 34.31 M40.83 32.17 L38.89 34.89 L36.55 33.59 M28.77 37.03 L30.71 34.31 L33.05 35.61"/>
    </g>
    </g>`,
  pen: { 0: [0.8, 7.4] },
  parts: { page: null, mark: "page" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { verb: "spin", part: "mark", pivot: [34.8, 34.6], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
