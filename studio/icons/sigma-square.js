// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sigma-square", label: "Sigma square", group: "Signs on a square", story: "Button presses, sum adds up", color: "#FF8F4A",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M29.58 16.75 Q29.58 15.24 28.07 15.24 L16.03 15.24 Q15.23 15.24 15.77 15.84 L22.56 23.4 Q23.09 24 22.56 24.6 L15.77 32.16 Q15.23 32.76 16.03 32.76 L28.07 32.76 Q29.58 32.76 29.58 31.25 L29.58 31.25 Q29.58 29.75 28.07 29.75 L22.78 29.75 Q21.98 29.75 22.51 29.15 L26.6 24.6 Q27.14 24 26.6 23.4 L22.51 18.85 Q21.98 18.25 22.78 18.25 L28.07 18.25 Q29.58 18.25 29.58 16.75 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M29.58 16.75 Q29.58 15.24 28.07 15.24 L16.03 15.24 Q15.23 15.24 15.77 15.84 L22.56 23.4 Q23.09 24 22.56 24.6 L15.77 32.16 Q15.23 32.76 16.03 32.76 L28.07 32.76 Q29.58 32.76 29.58 31.25 L29.58 31.25 Q29.58 29.75 28.07 29.75 L22.78 29.75 Q21.98 29.75 22.51 29.15 L26.6 24.6 Q27.14 24 26.6 23.4 L22.51 18.85 Q21.98 18.25 22.78 18.25 L28.07 18.25 Q29.58 18.25 29.58 16.75 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M29.58 16.75 L18.61 16.75 L25.12 24 L18.61 31.25 L29.58 31.25"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "pop", scale: 1.2, sfx: "greek", delay: 150 },
  ],
};
