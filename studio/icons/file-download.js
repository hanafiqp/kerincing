// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-download", label: "File download", group: "File types & states", story: "Page lifts, arrow drops in", color: "#4D8BF5", accent: "#2FC274",
  body: "paper", size: 0.9,
  glass: { front: ["mark"], back: ["page"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#3d6cc2" transform="translate(0 1.6)"/>
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#4D8BF5"/>
    <path d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z" fill="#d8e5fd"/>
    <g data-part="mark">
    <path class="sh" d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z" fill="#2FC274"/>
    <path d="M33.35 30.4 A1.45 1.45 0 0 1 36.25 30.4 L36.25 38.2 A1.45 1.45 0 0 1 33.35 38.2 Z" fill="#fff"/>
    <path d="M30.59 36.34 A1.45 1.45 0 0 1 32.61 34.26 L35.81 37.36 A1.45 1.45 0 0 1 33.79 39.44 Z" fill="#fff"/>
    <path d="M36.99 34.26 A1.45 1.45 0 0 1 39.01 36.34 L35.81 39.44 A1.45 1.45 0 0 1 33.79 37.36 Z" fill="#fff"/>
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
    <path class="ko" d="M33.35 30.4 A1.45 1.45 0 0 1 36.25 30.4 L36.25 38.2 A1.45 1.45 0 0 1 33.35 38.2 Z"/>
    <path class="ko" d="M30.59 36.34 A1.45 1.45 0 0 1 32.61 34.26 L35.81 37.36 A1.45 1.45 0 0 1 33.79 39.44 Z"/>
    <path class="ko" d="M36.99 34.26 A1.45 1.45 0 0 1 39.01 36.34 L35.81 39.44 A1.45 1.45 0 0 1 33.79 37.36 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="s lt" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <circle class="s ac" cx="34.8" cy="34.6" r="8.7"/>
    <path d="M34.8 30.4 L34.8 38.2 M31.6 35.3 L34.8 38.4 M38 35.3 L34.8 38.4"/>
    </g>
    </g>`,
  pen: { 0: [0.8, 7.4] },
  parts: { page: null, mark: "page" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { verb: "slide", part: "mark", by: [0, 3.5], hold: 80, sfx: "drop", delay: 150 },
  ],
};
