// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-code", label: "File code", group: "File actions", story: "Page lifts, brackets type", color: "#4D8BF5",
  body: "paper", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M13 4 H28.6 L38 13.4 V40.6 A3.4 3.4 0 0 1 34.6 44 H13 A3.4 3.4 0 0 1 9.6 40.6 V7.4 A3.4 3.4 0 0 1 13 4 Z" fill="#3d6cc2" transform="translate(0 1.6)"/>
    <path d="M13 4 H28.6 L38 13.4 V40.6 A3.4 3.4 0 0 1 34.6 44 H13 A3.4 3.4 0 0 1 9.6 40.6 V7.4 A3.4 3.4 0 0 1 13 4 Z" fill="#4D8BF5"/>
    <path d="M28.6 4 V10.6 A2.8 2.8 0 0 0 31.4 13.4 H38 Z" fill="#d8e5fd"/>
    <g data-part="mark">
    <path d="M19.31 21.85 A1.75 1.75 0 0 1 21.83 24.29 L17.07 29.22 A1.75 1.75 0 0 1 14.55 26.78 Z" fill="#d8e5fd"/>
    <path d="M14.55 29.22 A1.75 1.75 0 0 1 17.07 26.78 L21.83 31.71 A1.75 1.75 0 0 1 19.31 34.15 Z" fill="#d8e5fd"/>
    <path d="M25.77 24.29 A1.75 1.75 0 0 1 28.29 21.85 L33.05 26.78 A1.75 1.75 0 0 1 30.53 29.22 Z" fill="#d8e5fd"/>
    <path d="M30.53 26.78 A1.75 1.75 0 0 1 33.05 29.22 L28.29 34.15 A1.75 1.75 0 0 1 25.77 31.71 Z" fill="#d8e5fd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path d="M13 4 H28.6 L38 13.4 V40.6 A3.4 3.4 0 0 1 34.6 44 H13 A3.4 3.4 0 0 1 9.6 40.6 V7.4 A3.4 3.4 0 0 1 13 4 Z"/>
    <path class="ko" d="M28.6 4 V10.6 A2.8 2.8 0 0 0 31.4 13.4 H38 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.31 21.85 A1.75 1.75 0 0 1 21.83 24.29 L17.07 29.22 A1.75 1.75 0 0 1 14.55 26.78 Z"/>
    <path class="ko" d="M14.55 29.22 A1.75 1.75 0 0 1 17.07 26.78 L21.83 31.71 A1.75 1.75 0 0 1 19.31 34.15 Z"/>
    <path class="ko" d="M25.77 24.29 A1.75 1.75 0 0 1 28.29 21.85 L33.05 26.78 A1.75 1.75 0 0 1 30.53 29.22 Z"/>
    <path class="ko" d="M30.53 26.78 A1.75 1.75 0 0 1 33.05 29.22 L28.29 34.15 A1.75 1.75 0 0 1 25.77 31.71 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M13 4 H28.6 L38 13.4 V40.6 A3.4 3.4 0 0 1 34.6 44 H13 A3.4 3.4 0 0 1 9.6 40.6 V7.4 A3.4 3.4 0 0 1 13 4 Z"/>
    <path class="s lt" d="M28.6 4 V10.6 A2.8 2.8 0 0 0 31.4 13.4 H38 Z"/>
    <g data-part="mark">
    <path d="M20.57 23.07 L15.81 28 L20.57 32.93 M27.03 23.07 L31.79 28 L27.03 32.93"/>
    </g>
    </g>`,
  pen: { 0: [36.2, 7.4] },
  parts: { page: null, mark: "page" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150 },
  ],
};
