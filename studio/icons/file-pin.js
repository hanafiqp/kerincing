// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-pin", label: "File pin", group: "File types & states", story: "Page lifts, pin is pushed in", color: "#4D8BF5", accent: "#FF8F4A",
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
    <path d="M34.8 36.2 Q33.93 36.2 33.93 37.07 L33.93 38.33 Q33.93 39.2 34.8 39.2 L34.8 39.2 Q35.67 39.2 35.67 38.33 L35.67 37.07 Q35.67 36.2 34.8 36.2 Z" fill="#fff"/>
    <path d="M32.53 30.59 Q32.4 30 33 30 L36.6 30 Q37.2 30 37.07 30.59 L36.59 32.81 Q36.5 33.2 36.69 33.55 L37.71 35.38 Q38 35.9 37.4 35.9 L32.2 35.9 Q31.6 35.9 31.89 35.38 L32.91 33.55 Q33.1 33.2 33.01 32.81 Z" fill="#fff"/>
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
    <path class="ko" d="M34.8 36.2 Q33.93 36.2 33.93 37.07 L33.93 38.33 Q33.93 39.2 34.8 39.2 L34.8 39.2 Q35.67 39.2 35.67 38.33 L35.67 37.07 Q35.67 36.2 34.8 36.2 Z"/>
    <path class="ko" d="M32.53 30.59 Q32.4 30 33 30 L36.6 30 Q37.2 30 37.07 30.59 L36.59 32.81 Q36.5 33.2 36.69 33.55 L37.71 35.38 Q38 35.9 37.4 35.9 L32.2 35.9 Q31.6 35.9 31.89 35.38 L32.91 33.55 Q33.1 33.2 33.01 32.81 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="s lt" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <circle class="s ac" cx="34.8" cy="34.6" r="8.7"/>
    <path class="s lt" d="M32.53 30.59 Q32.4 30 33 30 L36.6 30 Q37.2 30 37.07 30.59 L36.59 32.81 Q36.5 33.2 36.69 33.55 L37.71 35.38 Q38 35.9 37.4 35.9 L32.2 35.9 Q31.6 35.9 31.89 35.38 L32.91 33.55 Q33.1 33.2 33.01 32.81 Z"/>
    <path d="M34.8 36.2 L34.8 39.2"/>
    </g>
    </g>`,
  pen: { 0: [0.8, 7.4] },
  parts: { page: null, mark: "page" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { part: "mark", verb: "press", depth: 1.8, sfx: "latch", delay: 150 },
  ],
};
