// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-star", label: "File star", group: "File types & states", story: "Page lifts, star twirls", color: "#4D8BF5", accent: "#FFC83D",
  body: "paper", size: 0.9,
  glass: { front: ["mark"], back: ["page"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#3d6cc2" transform="translate(0 1.6)"/>
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z" fill="#4D8BF5"/>
    <path d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z" fill="#d8e5fd"/>
    <g data-part="mark">
    <path class="sh" d="M34.8 24.8 L37.86 30.99 L44.69 31.99 L39.75 36.81 L40.91 43.61 L34.8 40.4 L28.69 43.61 L29.85 36.81 L24.91 31.99 L31.74 30.99 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M34.8 24.8 L37.86 30.99 L44.69 31.99 L39.75 36.81 L40.91 43.61 L34.8 40.4 L28.69 43.61 L29.85 36.81 L24.91 31.99 L31.74 30.99 Z" fill="#FFC83D"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="ko" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <path class="gap" d="M34.8 24.8 L37.86 30.99 L44.69 31.99 L39.75 36.81 L40.91 43.61 L34.8 40.4 L28.69 43.61 L29.85 36.81 L24.91 31.99 L31.74 30.99 Z"/>
    <path d="M34.8 24.8 L37.86 30.99 L44.69 31.99 L39.75 36.81 L40.91 43.61 L34.8 40.4 L28.69 43.61 L29.85 36.81 L24.91 31.99 L31.74 30.99 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M10 4 H25.6 L35 13.4 V40.6 A3.4 3.4 0 0 1 31.6 44 H10 A3.4 3.4 0 0 1 6.6 40.6 V7.4 A3.4 3.4 0 0 1 10 4 Z"/>
    <path class="s lt" d="M25.6 4 V10.6 A2.8 2.8 0 0 0 28.4 13.4 H35 Z"/>
    <g data-part="mark">
    <path class="s ac" d="M34.8 24.8 L37.86 30.99 L44.69 31.99 L39.75 36.81 L40.91 43.61 L34.8 40.4 L28.69 43.61 L29.85 36.81 L24.91 31.99 L31.74 30.99 Z"/>
    </g>
    </g>`,
  pen: { 0: [0.8, 7.4] },
  parts: { page: null, mark: "page" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { verb: "spin", part: "mark", pivot: [34.8, 35.2], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
