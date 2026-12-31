// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sigma-circle", label: "Sigma circle", group: "Signs on a circle", story: "Button swells, sum adds up", color: "#FF8F4A",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M29.58 16.75 Q29.58 15.24 28.07 15.24 L16.03 15.24 Q15.23 15.24 15.77 15.84 L22.56 23.4 Q23.09 24 22.56 24.6 L15.77 32.16 Q15.23 32.76 16.03 32.76 L28.07 32.76 Q29.58 32.76 29.58 31.25 L29.58 31.25 Q29.58 29.75 28.07 29.75 L22.78 29.75 Q21.98 29.75 22.51 29.15 L26.6 24.6 Q27.14 24 26.6 23.4 L22.51 18.85 Q21.98 18.25 22.78 18.25 L28.07 18.25 Q29.58 18.25 29.58 16.75 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M29.58 16.75 Q29.58 15.24 28.07 15.24 L16.03 15.24 Q15.23 15.24 15.77 15.84 L22.56 23.4 Q23.09 24 22.56 24.6 L15.77 32.16 Q15.23 32.76 16.03 32.76 L28.07 32.76 Q29.58 32.76 29.58 31.25 L29.58 31.25 Q29.58 29.75 28.07 29.75 L22.78 29.75 Q21.98 29.75 22.51 29.15 L26.6 24.6 Q27.14 24 26.6 23.4 L22.51 18.85 Q21.98 18.25 22.78 18.25 L28.07 18.25 Q29.58 18.25 29.58 16.75 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M29.58 16.75 L18.61 16.75 L25.12 24 L18.61 31.25 L29.58 31.25"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "pop", scale: 1.2, sfx: "greek", delay: 150 },
  ],
};
