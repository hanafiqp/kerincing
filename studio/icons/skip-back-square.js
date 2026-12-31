// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "skip-back-square", label: "Skip back square", group: "Signs on a square", story: "Button presses, jumps to the last", color: "#9B6BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M31.44 29.58 Q31.44 31.44 29.9 30.42 L21.82 25.02 Q20.28 24 21.82 22.98 L29.9 17.58 Q31.44 16.56 31.44 18.42 Z" fill="#e9deff"/>
    <path d="M18.05 31.44 L17.68 31.44 A1.67 1.67 180 0 1 16 29.77 L16 18.23 A1.67 1.67 180 0 1 17.68 16.56 L18.05 16.56 A1.67 1.67 180 0 1 19.72 18.23 L19.72 29.77 A1.67 1.67 180 0 1 18.05 31.44 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M31.44 29.58 Q31.44 31.44 29.9 30.42 L21.82 25.02 Q20.28 24 21.82 22.98 L29.9 17.58 Q31.44 16.56 31.44 18.42 Z"/>
    <path class="ko" d="M18.05 31.44 L17.68 31.44 A1.67 1.67 180 0 1 16 29.77 L16 18.23 A1.67 1.67 180 0 1 17.68 16.56 L18.05 16.56 A1.67 1.67 180 0 1 19.72 18.23 L19.72 29.77 A1.67 1.67 180 0 1 18.05 31.44 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M31.44 29.58 Q31.44 31.44 29.9 30.42 L21.82 25.02 Q20.28 24 21.82 22.98 L29.9 17.58 Q31.44 16.56 31.44 18.42 Z"/>
    <path class="s lt" d="M18.05 31.44 L17.68 31.44 A1.67 1.67 180 0 1 16 29.77 L16 18.23 A1.67 1.67 180 0 1 17.68 16.56 L18.05 16.56 A1.67 1.67 180 0 1 19.72 18.23 L19.72 29.77 A1.67 1.67 180 0 1 18.05 31.44 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [-4, 0], hold: 70, sfx: "leap", delay: 150 },
  ],
};
