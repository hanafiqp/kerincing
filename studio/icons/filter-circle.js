// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "filter-circle", label: "Filter circle", group: "Signs on a circle", story: "Button swells, lines narrow", color: "#9B6BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M16.56 18.61 Q16.56 20.04 17.99 20.04 L30.01 20.04 Q31.44 20.04 31.44 18.61 L31.44 18.61 Q31.44 17.17 30.01 17.17 L17.99 17.17 Q16.56 17.17 16.56 18.61 Z" fill="#e9deff"/>
    <path d="M19.54 24 Q19.54 25.43 20.97 25.43 L27.03 25.43 Q28.46 25.43 28.46 24 L28.46 24 Q28.46 22.57 27.03 22.57 L20.97 22.57 Q19.54 22.57 19.54 24 Z" fill="#e9deff"/>
    <path d="M22.51 29.39 Q22.51 30.83 23.95 30.83 L24.05 30.83 Q25.49 30.83 25.49 29.39 L25.49 29.39 Q25.49 27.96 24.05 27.96 L23.95 27.96 Q22.51 27.96 22.51 29.39 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.56 18.61 Q16.56 20.04 17.99 20.04 L30.01 20.04 Q31.44 20.04 31.44 18.61 L31.44 18.61 Q31.44 17.17 30.01 17.17 L17.99 17.17 Q16.56 17.17 16.56 18.61 Z"/>
    <path class="ko" d="M19.54 24 Q19.54 25.43 20.97 25.43 L27.03 25.43 Q28.46 25.43 28.46 24 L28.46 24 Q28.46 22.57 27.03 22.57 L20.97 22.57 Q19.54 22.57 19.54 24 Z"/>
    <path class="ko" d="M22.51 29.39 Q22.51 30.83 23.95 30.83 L24.05 30.83 Q25.49 30.83 25.49 29.39 L25.49 29.39 Q25.49 27.96 24.05 27.96 L23.95 27.96 Q22.51 27.96 22.51 29.39 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M16.56 18.61 L31.44 18.61 M19.54 24 L28.46 24 M22.51 29.39 L25.49 29.39"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [0, 3], hold: 70, sfx: "shrink", delay: 150 },
  ],
};
