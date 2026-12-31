// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-camera", label: "File camera", group: "File types & states", story: "Page lifts, shutter snaps", color: "#4D8BF5", accent: "#9B6BFF",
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
    <path d="M30.2 33.05 Q30.2 32 31.25 32 L31.9 32 Q32.3 32 32.52 31.66 L32.88 31.1 Q33.2 30.6 33.8 30.6 L35.8 30.6 Q36.4 30.6 36.72 31.1 L37.08 31.66 Q37.3 32 37.7 32 L38.35 32 Q39.4 32 39.4 33.05 L39.4 37.1 Q39.4 38.3 38.2 38.3 L31.4 38.3 Q30.2 38.3 30.2 37.1 Z M33.05 35.1 A1.75 1.75 0 1 0 36.55 35.1 A1.75 1.75 0 1 0 33.05 35.1 Z" fill="#fff"/>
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
    <path class="ko" d="M30.2 33.05 Q30.2 32 31.25 32 L31.9 32 Q32.3 32 32.52 31.66 L32.88 31.1 Q33.2 30.6 33.8 30.6 L35.8 30.6 Q36.4 30.6 36.72 31.1 L37.08 31.66 Q37.3 32 37.7 32 L38.35 32 Q39.4 32 39.4 33.05 L39.4 37.1 Q39.4 38.3 38.2 38.3 L31.4 38.3 Q30.2 38.3 30.2 37.1 Z M33.05 35.1 A1.75 1.75 0 1 0 36.55 35.1 A1.75 1.75 0 1 0 33.05 35.1 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="s lt" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <circle class="s ac" cx="34.8" cy="34.6" r="8.7"/>
    <path class="s lt" d="M30.2 33.05 Q30.2 32 31.25 32 L31.9 32 Q32.3 32 32.52 31.66 L32.88 31.1 Q33.2 30.6 33.8 30.6 L35.8 30.6 Q36.4 30.6 36.72 31.1 L37.08 31.66 Q37.3 32 37.7 32 L38.35 32 Q39.4 32 39.4 33.05 L39.4 37.1 Q39.4 38.3 38.2 38.3 L31.4 38.3 Q30.2 38.3 30.2 37.1 Z"/>
    <path class="s" d="M33.05 35.1 A1.75 1.75 0 1 0 36.55 35.1 A1.75 1.75 0 1 0 33.05 35.1 Z"/>
    </g>
    </g>`,
  pen: { 0: [0.8, 7.4] },
  parts: { page: null, mark: "page" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "shutter", delay: 150 },
  ],
};
