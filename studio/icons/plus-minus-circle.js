// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "plus-minus-circle", label: "Plus minus circle", group: "Signs on a circle", story: "Button swells, plus and minus trade places", color: "#9B6BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M24 15.63 Q22.67 15.63 22.67 16.96 L22.67 24.72 Q22.67 26.05 24 26.05 L24 26.05 Q25.33 26.05 25.33 24.72 L25.33 16.96 Q25.33 15.63 24 15.63 Z" fill="#e9deff"/>
    <path d="M18.79 20.84 Q18.79 22.17 20.12 22.17 L27.88 22.17 Q29.21 22.17 29.21 20.84 L29.21 20.84 Q29.21 19.51 27.88 19.51 L20.12 19.51 Q18.79 19.51 18.79 20.84 Z" fill="#e9deff"/>
    <path d="M18.79 31.07 Q18.79 32.4 20.12 32.4 L27.88 32.4 Q29.21 32.4 29.21 31.07 L29.21 31.07 Q29.21 29.74 27.88 29.74 L20.12 29.74 Q18.79 29.74 18.79 31.07 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 15.63 Q22.67 15.63 22.67 16.96 L22.67 24.72 Q22.67 26.05 24 26.05 L24 26.05 Q25.33 26.05 25.33 24.72 L25.33 16.96 Q25.33 15.63 24 15.63 Z"/>
    <path class="ko" d="M18.79 20.84 Q18.79 22.17 20.12 22.17 L27.88 22.17 Q29.21 22.17 29.21 20.84 L29.21 20.84 Q29.21 19.51 27.88 19.51 L20.12 19.51 Q18.79 19.51 18.79 20.84 Z"/>
    <path class="ko" d="M18.79 31.07 Q18.79 32.4 20.12 32.4 L27.88 32.4 Q29.21 32.4 29.21 31.07 L29.21 31.07 Q29.21 29.74 27.88 29.74 L20.12 29.74 Q18.79 29.74 18.79 31.07 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M24 15.63 L24 26.05 M18.79 20.84 L29.21 20.84 M18.79 31.07 L29.21 31.07"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -3], hold: 70, sfx: "updown", delay: 150 },
  ],
};
