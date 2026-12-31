// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-question", label: "File question", group: "File types & states", story: "Page lifts, question tilts", color: "#4D8BF5", accent: "#FFC83D",
  body: "paper", size: 0.9,
  glass: { front: ["mark"], back: ["page"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#3d6cc2" transform="translate(0 1.6)"/>
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#4D8BF5"/>
    <path d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z" fill="#d8e5fd"/>
    <g data-part="mark">
    <path class="sh" d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z" fill="#FFC83D"/>
    <path d="M33.85 34.56 A1.45 1.45 0 0 1 36.55 35.64 L36.15 36.64 A1.45 1.45 0 0 1 33.45 35.56 Z" fill="#fff"/>
    <path d="M30.91 32.01 A3.95 3.95 0 1 1 36.15 36.41 L35.16 33.69 A1.05 1.05 0 1 0 33.77 32.52 Z" fill="#fff"/>
    <path d="M33.12 38.9 A1.68 1.68 0 1 0 36.48 38.9 A1.68 1.68 0 1 0 33.12 38.9 Z" fill="#fff"/>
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
    <path class="ko" d="M33.85 34.56 A1.45 1.45 0 0 1 36.55 35.64 L36.15 36.64 A1.45 1.45 0 0 1 33.45 35.56 Z"/>
    <path class="ko" d="M30.91 32.01 A3.95 3.95 0 1 1 36.15 36.41 L35.16 33.69 A1.05 1.05 0 1 0 33.77 32.52 Z"/>
    <path class="ko" d="M33.12 38.9 A1.68 1.68 0 1 0 36.48 38.9 A1.68 1.68 0 1 0 33.12 38.9 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="s lt" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <circle class="s ac" cx="34.8" cy="34.6" r="8.7"/>
    <path d="M32.34 32.27 A2.5 2.5 0 1 1 35.66 35.05 L34.8 36.1"/>
    <circle class="dot" cx="34.8" cy="38.9" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [0.8, 7.4] },
  parts: { page: null, mark: "page" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { verb: "ring", part: "mark", pivot: [34.8, 38.6], amp: 18, cycles: 2, tone: "none", sfx: "query", delay: 150 },
  ],
};
