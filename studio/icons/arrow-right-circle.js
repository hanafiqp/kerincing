// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-right-circle", label: "Arrow right circle", group: "Basic circles", story: "Button swells, arrow darts", color: "#3F9BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M15.39 24 Q15.39 25.75 17.14 25.75 L30.02 25.75 Q31.77 25.75 31.77 24 L31.77 24 Q31.77 22.25 30.02 22.25 L17.14 22.25 Q15.39 22.25 15.39 24 Z" fill="#d5e9ff"/>
    <path d="M24.84 16.65 Q23.6 17.89 24.84 19.12 L29.15 23.43 Q29.72 24 29.15 24.57 L24.84 28.88 Q23.6 30.11 24.84 31.35 L24.84 31.35 Q26.08 32.59 27.31 31.35 L34.1 24.57 Q34.66 24 34.1 23.43 L27.31 16.65 Q26.08 15.41 24.84 16.65 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.39 24 Q15.39 25.75 17.14 25.75 L30.02 25.75 Q31.77 25.75 31.77 24 L31.77 24 Q31.77 22.25 30.02 22.25 L17.14 22.25 Q15.39 22.25 15.39 24 Z"/>
    <path class="ko" d="M24.84 16.65 Q23.6 17.89 24.84 19.12 L29.15 23.43 Q29.72 24 29.15 24.57 L24.84 28.88 Q23.6 30.11 24.84 31.35 L24.84 31.35 Q26.08 32.59 27.31 31.35 L34.1 24.57 Q34.66 24 34.1 23.43 L27.31 16.65 Q26.08 15.41 24.84 16.65 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M15.39 24 L31.77 24 M24.84 16.65 L32.19 24 L24.84 31.35"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [5, 0], hold: 70, sfx: "glide", delay: 150 },
  ],
};
