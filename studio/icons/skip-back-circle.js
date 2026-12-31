// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "skip-back-circle", label: "Skip back circle", group: "Signs on a circle", story: "Button swells, jumps to the last", color: "#9B6BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M31.44 29.58 Q31.44 31.44 29.9 30.42 L21.82 25.02 Q20.28 24 21.82 22.98 L29.9 17.58 Q31.44 16.56 31.44 18.42 Z" fill="#e9deff"/>
    <path d="M18.05 31.44 L17.68 31.44 A1.67 1.67 180 0 1 16 29.77 L16 18.23 A1.67 1.67 180 0 1 17.68 16.56 L18.05 16.56 A1.67 1.67 180 0 1 19.72 18.23 L19.72 29.77 A1.67 1.67 180 0 1 18.05 31.44 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M31.44 29.58 Q31.44 31.44 29.9 30.42 L21.82 25.02 Q20.28 24 21.82 22.98 L29.9 17.58 Q31.44 16.56 31.44 18.42 Z"/>
    <path class="ko" d="M18.05 31.44 L17.68 31.44 A1.67 1.67 180 0 1 16 29.77 L16 18.23 A1.67 1.67 180 0 1 17.68 16.56 L18.05 16.56 A1.67 1.67 180 0 1 19.72 18.23 L19.72 29.77 A1.67 1.67 180 0 1 18.05 31.44 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M31.44 29.58 Q31.44 31.44 29.9 30.42 L21.82 25.02 Q20.28 24 21.82 22.98 L29.9 17.58 Q31.44 16.56 31.44 18.42 Z"/>
    <path class="s lt" d="M18.05 31.44 L17.68 31.44 A1.67 1.67 180 0 1 16 29.77 L16 18.23 A1.67 1.67 180 0 1 17.68 16.56 L18.05 16.56 A1.67 1.67 180 0 1 19.72 18.23 L19.72 29.77 A1.67 1.67 180 0 1 18.05 31.44 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [-4, 0], hold: 70, sfx: "leap", delay: 150 },
  ],
};
