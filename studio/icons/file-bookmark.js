// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-bookmark", label: "File bookmark", group: "File types & states", story: "Page lifts, ribbon drops", color: "#4D8BF5", accent: "#FF5263",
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
    <path d="M31.7 31.2 Q31.7 30.2 32.7 30.2 L36.9 30.2 Q37.9 30.2 37.9 31.2 L37.9 38.5 Q37.9 39.2 37.36 38.76 L35.11 36.95 Q34.8 36.7 34.49 36.95 L32.24 38.76 Q31.7 39.2 31.7 38.5 Z" fill="#fff"/>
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
    <path class="ko" d="M31.7 31.2 Q31.7 30.2 32.7 30.2 L36.9 30.2 Q37.9 30.2 37.9 31.2 L37.9 38.5 Q37.9 39.2 37.36 38.76 L35.11 36.95 Q34.8 36.7 34.49 36.95 L32.24 38.76 Q31.7 39.2 31.7 38.5 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="s lt" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <circle class="s ac" cx="34.8" cy="34.6" r="8.7"/>
    <path class="s lt" d="M31.7 31.2 Q31.7 30.2 32.7 30.2 L36.9 30.2 Q37.9 30.2 37.9 31.2 L37.9 38.5 Q37.9 39.2 37.36 38.76 L35.11 36.95 Q34.8 36.7 34.49 36.95 L32.24 38.76 Q31.7 39.2 31.7 38.5 Z"/>
    </g>
    </g>`,
  pen: { 0: [0.8, 7.4] },
  parts: { page: null, mark: "page" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { part: "mark", verb: "slide", by: [0, 3], hold: 70, sfx: "tuck", delay: 150 },
  ],
};
