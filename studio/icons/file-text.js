// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-text", label: "File text", group: "File actions", story: "Page lifts, lines write", color: "#4D8BF5",
  body: "paper", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="page">
    <path class="sh" d="M13 4 H28.6 L38 13.4 V40.6 A3.4 3.4 0 0 1 34.6 44 H13 A3.4 3.4 0 0 1 9.6 40.6 V7.4 A3.4 3.4 0 0 1 13 4 Z" fill="#3d6cc2" transform="translate(0 1.6)"/>
    <path d="M13 4 H28.6 L38 13.4 V40.6 A3.4 3.4 0 0 1 34.6 44 H13 A3.4 3.4 0 0 1 9.6 40.6 V7.4 A3.4 3.4 0 0 1 13 4 Z" fill="#4D8BF5"/>
    <path d="M28.6 4 V10.6 A2.8 2.8 0 0 0 31.4 13.4 H38 Z" fill="#d8e5fd"/>
    <g data-part="mark">
    <path d="M15.43 23.48 A1.75 1.75 0 0 1 15.43 19.98 L32.17 19.98 A1.75 1.75 0 0 1 32.17 23.48 Z" fill="#d8e5fd"/>
    <path d="M15.43 29.68 A1.75 1.75 0 0 1 15.43 26.18 L29.38 26.18 A1.75 1.75 0 0 1 29.38 29.68 Z" fill="#d8e5fd"/>
    <path d="M15.43 35.88 A1.75 1.75 0 0 1 15.43 32.38 L22.87 32.38 A1.75 1.75 0 0 1 22.87 35.88 Z" fill="#d8e5fd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="page">
    <path d="M13 4 H28.6 L38 13.4 V40.6 A3.4 3.4 0 0 1 34.6 44 H13 A3.4 3.4 0 0 1 9.6 40.6 V7.4 A3.4 3.4 0 0 1 13 4 Z"/>
    <path class="ko" d="M28.6 4 V10.6 A2.8 2.8 0 0 0 31.4 13.4 H38 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.43 23.48 A1.75 1.75 0 0 1 15.43 19.98 L32.17 19.98 A1.75 1.75 0 0 1 32.17 23.48 Z"/>
    <path class="ko" d="M15.43 29.68 A1.75 1.75 0 0 1 15.43 26.18 L29.38 26.18 A1.75 1.75 0 0 1 29.38 29.68 Z"/>
    <path class="ko" d="M15.43 35.88 A1.75 1.75 0 0 1 15.43 32.38 L22.87 32.38 A1.75 1.75 0 0 1 22.87 35.88 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="page">
    <path class="s" d="M13 4 H28.6 L38 13.4 V40.6 A3.4 3.4 0 0 1 34.6 44 H13 A3.4 3.4 0 0 1 9.6 40.6 V7.4 A3.4 3.4 0 0 1 13 4 Z"/>
    <path class="s lt" d="M28.6 4 V10.6 A2.8 2.8 0 0 0 31.4 13.4 H38 Z"/>
    <g data-part="mark">
    <path d="M15.43 21.73 L32.17 21.73 M15.43 27.93 L29.38 27.93 M15.43 34.13 L22.87 34.13"/>
    </g>
    </g>`,
  pen: { 0: [36.2, 7.4] },
  parts: { page: null, mark: "page" },
  motion: [
    { verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle" },
    { verb: "slide", part: "mark", by: [3, 0], hold: 60, sfx: "write", delay: 150 },
  ],
};
