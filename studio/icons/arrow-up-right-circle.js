// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-up-right-circle", label: "Arrow up right circle", group: "Basic circles", story: "Button swells, arrow darts", color: "#16B8C4",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#148d9e" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#16B8C4"/>
    <g data-part="mark">
    <path d="M18.28 29.72 Q19.51 30.96 20.75 29.72 L29.16 21.31 Q30.4 20.07 29.16 18.84 L29.16 18.84 Q27.93 17.6 26.69 18.84 L18.28 27.25 Q17.04 28.49 18.28 29.72 Z" fill="#cceff2"/>
    <path d="M19.67 18.56 Q19.67 20.31 21.42 20.31 L26.89 20.31 Q27.69 20.31 27.69 21.11 L27.69 26.58 Q27.69 28.33 29.44 28.33 L29.44 28.33 Q31.19 28.33 31.19 26.58 L31.19 17.61 Q31.19 16.81 30.39 16.81 L21.42 16.81 Q19.67 16.81 19.67 18.56 Z" fill="#cceff2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.28 29.72 Q19.51 30.96 20.75 29.72 L29.16 21.31 Q30.4 20.07 29.16 18.84 L29.16 18.84 Q27.93 17.6 26.69 18.84 L18.28 27.25 Q17.04 28.49 18.28 29.72 Z"/>
    <path class="ko" d="M19.67 18.56 Q19.67 20.31 21.42 20.31 L26.89 20.31 Q27.69 20.31 27.69 21.11 L27.69 26.58 Q27.69 28.33 29.44 28.33 L29.44 28.33 Q31.19 28.33 31.19 26.58 L31.19 17.61 Q31.19 16.81 30.39 16.81 L21.42 16.81 Q19.67 16.81 19.67 18.56 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M18.28 29.72 L29.16 18.84 M19.67 18.56 L29.44 18.56 L29.44 28.33"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [3.5, -3.5], hold: 70, sfx: "rise", delay: 150 },
  ],
};
