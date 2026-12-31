// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-home", label: "File home", group: "File types & states", story: "Page lifts, house hops", color: "#4D8BF5", accent: "#FF8F4A",
  body: "paper", size: 0.9,
  glass: { front: ["mark"], back: ["page"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#3d6cc2" transform="translate(0 1.6)"/>
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#4D8BF5"/>
    <path d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z" fill="#d8e5fd"/>
    <g data-part="mark">
    <path class="sh" d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M26.1 34.6 A8.7 8.7 0 1 0 43.5 34.6 A8.7 8.7 0 1 0 26.1 34.6 Z" fill="#FF8F4A"/>
    <path d="M34.11 30.48 Q34.8 29.9 35.49 30.48 L39.12 33.58 Q39.5 33.9 39.03 34.06 L38.49 34.24 Q38.3 34.3 38.3 34.5 L38.3 37.6 Q38.3 38.6 37.3 38.6 L32.3 38.6 Q31.3 38.6 31.3 37.6 L31.3 34.5 Q31.3 34.3 31.11 34.24 L30.57 34.06 Q30.1 33.9 30.48 33.58 Z M33.75 38.6 Q33.75 38.6 33.75 38.6 L35.85 38.6 Q35.85 38.6 35.85 38.6 L35.85 36.3 Q35.85 35.5 35.05 35.5 L34.55 35.5 Q33.75 35.5 33.75 36.3 Z" fill="#fff"/>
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
    <path class="ko" d="M34.11 30.48 Q34.8 29.9 35.49 30.48 L39.12 33.58 Q39.5 33.9 39.03 34.06 L38.49 34.24 Q38.3 34.3 38.3 34.5 L38.3 37.6 Q38.3 38.6 37.3 38.6 L32.3 38.6 Q31.3 38.6 31.3 37.6 L31.3 34.5 Q31.3 34.3 31.11 34.24 L30.57 34.06 Q30.1 33.9 30.48 33.58 Z M33.75 38.6 Q33.75 38.6 33.75 38.6 L35.85 38.6 Q35.85 38.6 35.85 38.6 L35.85 36.3 Q35.85 35.5 35.05 35.5 L34.55 35.5 Q33.75 35.5 33.75 36.3 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="s lt" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <circle class="s ac" cx="34.8" cy="34.6" r="8.7"/>
    <path class="s lt" d="M34.11 30.48 Q34.8 29.9 35.49 30.48 L39.12 33.58 Q39.5 33.9 39.03 34.06 L38.49 34.24 Q38.3 34.3 38.3 34.5 L38.3 37.6 Q38.3 38.6 37.3 38.6 L32.3 38.6 Q31.3 38.6 31.3 37.6 L31.3 34.5 Q31.3 34.3 31.11 34.24 L30.57 34.06 Q30.1 33.9 30.48 33.58 Z"/>
    <path class="s" d="M33.75 38.6 Q33.75 38.6 33.75 38.6 L35.85 38.6 Q35.85 38.6 35.85 38.6 L35.85 36.3 Q35.85 35.5 35.05 35.5 L34.55 35.5 Q33.75 35.5 33.75 36.3 Z"/>
    </g>
    </g>`,
  pen: { 0: [0.8, 7.4] },
  parts: { page: null, mark: "page" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "knock", origin: "50% 100%", delay: 150 },
  ],
};
