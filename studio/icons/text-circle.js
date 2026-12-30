// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "text-circle", label: "Text circle", group: "Basic circles", story: "Button swells, letter types in", color: "#9B6BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M17.8 19.38 Q18.47 19.38 18.47 18.71 L18.47 18.71 Q18.47 18.05 19.13 18.05 L28.87 18.05 Q29.53 18.05 29.53 18.71 L29.53 18.71 Q29.53 19.38 30.2 19.38 L31.14 19.38 Q32.75 19.38 32.75 17.77 L32.75 15.63 Q32.75 14.83 31.95 14.83 L16.05 14.83 Q15.25 14.83 15.25 15.63 L15.25 17.77 Q15.25 19.38 16.86 19.38 Z" fill="#e9deff"/>
    <path d="M24 16.44 Q22.39 16.44 22.39 18.05 L22.39 30.37 Q22.39 31.98 24 31.98 L24 31.98 Q25.61 31.98 25.61 30.37 L25.61 18.05 Q25.61 16.44 24 16.44 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.8 19.38 Q18.47 19.38 18.47 18.71 L18.47 18.71 Q18.47 18.05 19.13 18.05 L28.87 18.05 Q29.53 18.05 29.53 18.71 L29.53 18.71 Q29.53 19.38 30.2 19.38 L31.14 19.38 Q32.75 19.38 32.75 17.77 L32.75 15.63 Q32.75 14.83 31.95 14.83 L16.05 14.83 Q15.25 14.83 15.25 15.63 L15.25 17.77 Q15.25 19.38 16.86 19.38 Z"/>
    <path class="ko" d="M24 16.44 Q22.39 16.44 22.39 18.05 L22.39 30.37 Q22.39 31.98 24 31.98 L24 31.98 Q25.61 31.98 25.61 30.37 L25.61 18.05 Q25.61 16.44 24 16.44 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M16.86 19.38 L16.86 16.44 L31.14 16.44 L31.14 19.38 M24 16.44 L24 31.98"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "press", depth: 1.8, sfx: "key", delay: 150 },
  ],
};
