// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-down-circle", label: "Arrow down circle", group: "Basic circles", story: "Button swells, arrow darts", color: "#FF8F4A",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M24 15.39 Q22.25 15.39 22.25 17.14 L22.25 30.02 Q22.25 31.77 24 31.77 L24 31.77 Q25.75 31.77 25.75 30.02 L25.75 17.14 Q25.75 15.39 24 15.39 Z" fill="#ffe6d7"/>
    <path d="M31.35 24.84 Q30.11 23.6 28.88 24.84 L24.57 29.15 Q24 29.72 23.43 29.15 L19.12 24.84 Q17.89 23.6 16.65 24.84 L16.65 24.84 Q15.41 26.08 16.65 27.31 L23.43 34.1 Q24 34.66 24.57 34.1 L31.35 27.31 Q32.59 26.08 31.35 24.84 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 15.39 Q22.25 15.39 22.25 17.14 L22.25 30.02 Q22.25 31.77 24 31.77 L24 31.77 Q25.75 31.77 25.75 30.02 L25.75 17.14 Q25.75 15.39 24 15.39 Z"/>
    <path class="ko" d="M31.35 24.84 Q30.11 23.6 28.88 24.84 L24.57 29.15 Q24 29.72 23.43 29.15 L19.12 24.84 Q17.89 23.6 16.65 24.84 L16.65 24.84 Q15.41 26.08 16.65 27.31 L23.43 34.1 Q24 34.66 24.57 34.1 L31.35 27.31 Q32.59 26.08 31.35 24.84 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M24 15.39 L24 31.77 M31.35 24.84 L24 32.19 L16.65 24.84"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [0, 5], hold: 70, sfx: "fall", delay: 150 },
  ],
};
