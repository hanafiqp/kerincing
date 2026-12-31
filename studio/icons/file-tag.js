// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-tag", label: "File tag", group: "File types & states", story: "Page lifts, tag swings", color: "#4D8BF5", accent: "#2FC274",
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
    <path d="M30.5 31.6 Q30.5 30.3 31.8 30.3 L34.3 30.3 Q34.9 30.3 35.32 30.72 L38.59 33.99 Q39.3 34.7 38.59 35.41 L35.61 38.39 Q34.9 39.1 34.19 38.39 L30.92 35.12 Q30.5 34.7 30.5 34.1 Z M31.7 32.5 A1 1 0 1 0 33.7 32.5 A1 1 0 1 0 31.7 32.5 Z" fill="#fff"/>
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
    <path class="ko" d="M30.5 31.6 Q30.5 30.3 31.8 30.3 L34.3 30.3 Q34.9 30.3 35.32 30.72 L38.59 33.99 Q39.3 34.7 38.59 35.41 L35.61 38.39 Q34.9 39.1 34.19 38.39 L30.92 35.12 Q30.5 34.7 30.5 34.1 Z M31.7 32.5 A1 1 0 1 0 33.7 32.5 A1 1 0 1 0 31.7 32.5 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="s lt" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <circle class="s ac" cx="34.8" cy="34.6" r="8.7"/>
    <path class="s lt" d="M30.5 31.6 Q30.5 30.3 31.8 30.3 L34.3 30.3 Q34.9 30.3 35.32 30.72 L38.59 33.99 Q39.3 34.7 38.59 35.41 L35.61 38.39 Q34.9 39.1 34.19 38.39 L30.92 35.12 Q30.5 34.7 30.5 34.1 Z"/>
    <path class="s" d="M31.7 32.5 A1 1 0 1 0 33.7 32.5 A1 1 0 1 0 31.7 32.5 Z"/>
    </g>
    </g>`,
  pen: { 0: [0.8, 7.4] },
  parts: { page: null, mark: "page" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { part: "mark", verb: "ring", pivot: [34.8, 34.6], amp: 14, cycles: 2, tone: "none", sfx: "tuck", delay: 150 },
  ],
};
