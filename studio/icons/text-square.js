// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "text-square", label: "Text square", group: "Basic squares", story: "Button presses, letter types in", color: "#9B6BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M18.21 19.6 Q18.81 19.6 18.81 19.01 L18.81 19.01 Q18.81 18.41 19.41 18.41 L28.59 18.41 Q29.19 18.41 29.19 19.01 L29.19 19.01 Q29.19 19.6 29.79 19.6 L30.8 19.6 Q32.41 19.6 32.41 17.99 L32.41 15.99 Q32.41 15.19 31.61 15.19 L16.39 15.19 Q15.59 15.19 15.59 15.99 L15.59 17.99 Q15.59 19.6 17.2 19.6 Z" fill="#e9deff"/>
    <path d="M24 16.8 Q22.39 16.8 22.39 18.41 L22.39 29.99 Q22.39 31.6 24 31.6 L24 31.6 Q25.61 31.6 25.61 29.99 L25.61 18.41 Q25.61 16.8 24 16.8 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.21 19.6 Q18.81 19.6 18.81 19.01 L18.81 19.01 Q18.81 18.41 19.41 18.41 L28.59 18.41 Q29.19 18.41 29.19 19.01 L29.19 19.01 Q29.19 19.6 29.79 19.6 L30.8 19.6 Q32.41 19.6 32.41 17.99 L32.41 15.99 Q32.41 15.19 31.61 15.19 L16.39 15.19 Q15.59 15.19 15.59 15.99 L15.59 17.99 Q15.59 19.6 17.2 19.6 Z"/>
    <path class="ko" d="M24 16.8 Q22.39 16.8 22.39 18.41 L22.39 29.99 Q22.39 31.6 24 31.6 L24 31.6 Q25.61 31.6 25.61 29.99 L25.61 18.41 Q25.61 16.8 24 16.8 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M17.2 19.6 L17.2 16.8 L30.8 16.8 L30.8 19.6 M24 16.8 L24 31.6"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "press", depth: 1.8, sfx: "key", delay: 150 },
  ],
};
