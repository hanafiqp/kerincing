// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "check-square", label: "Check square", group: "Basic squares", story: "Button presses, check lands", color: "#2FC274",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M13.4 25.96 A1.75 1.75 0 0 1 15.88 23.48 L22.12 29.72 A1.75 1.75 0 0 1 19.64 32.2 Z" fill="#d1f2e0"/>
    <path d="M22.17 32.14 A1.75 1.75 0 0 1 19.59 29.78 L32.07 16.1 A1.75 1.75 0 0 1 34.65 18.46 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M13.4 25.96 A1.75 1.75 0 0 1 15.88 23.48 L22.12 29.72 A1.75 1.75 0 0 1 19.64 32.2 Z"/>
    <path class="ko" d="M22.17 32.14 A1.75 1.75 0 0 1 19.59 29.78 L32.07 16.1 A1.75 1.75 0 0 1 34.65 18.46 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M14.64 24.72 L20.88 30.96 L33.36 17.28"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150 },
  ],
};
