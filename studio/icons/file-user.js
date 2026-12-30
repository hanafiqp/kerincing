// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-user", label: "File user", group: "File actions", story: "Page lifts, face nods", color: "#4D8BF5", accent: "#20C997",
  body: "paper", size: 0.9,
  glass: { front: ["mark"], back: ["page"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#3d6cc2" transform="translate(0 1.6)"/>
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#4D8BF5"/>
    <path d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z" fill="#d8e5fd"/>
    <g data-part="mark">
    <path class="sh" d="M26.48 43.18 V41.88 A6.24 6.24 0 0 1 32.72 36.16 H36.88 A6.24 6.24 0 0 1 43.12 41.88 V43.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M26.48 43.18 V41.88 A6.24 6.24 0 0 1 32.72 36.16 H36.88 A6.24 6.24 0 0 1 43.12 41.88 V43.18 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M30.51 30.18 A4.29 4.29 0 1 0 39.09 30.18 A4.29 4.29 0 1 0 30.51 30.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M30.51 30.18 A4.29 4.29 0 1 0 39.09 30.18 A4.29 4.29 0 1 0 30.51 30.18 Z" fill="#20C997"/>
    </g>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="ko" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <path class="gap" d="M26.48 43.18 V41.88 A6.24 6.24 0 0 1 32.72 36.16 H36.88 A6.24 6.24 0 0 1 43.12 41.88 V43.18 Z"/>
    <path d="M26.48 43.18 V41.88 A6.24 6.24 0 0 1 32.72 36.16 H36.88 A6.24 6.24 0 0 1 43.12 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M30.51 30.18 A4.29 4.29 0 1 0 39.09 30.18 A4.29 4.29 0 1 0 30.51 30.18 Z"/>
    <path d="M30.51 30.18 A4.29 4.29 0 1 0 39.09 30.18 A4.29 4.29 0 1 0 30.51 30.18 Z"/>
    </g>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="s lt" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <path class="s ac" d="M26.48 43.18 V41.88 A6.24 6.24 0 0 1 32.72 36.16 H36.88 A6.24 6.24 0 0 1 43.12 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M30.51 30.18 A4.29 4.29 0 1 0 39.09 30.18 A4.29 4.29 0 1 0 30.51 30.18 Z"/>
    </g>
    </g>
    </g>`,
  pen: { 0: [0.8, 7.4] },
  parts: { page: null, mark: "page", face: "mark" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { verb: "ring", part: "face", pivot: [34.8, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
