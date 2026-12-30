// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-right-square", label: "Arrow right square", group: "Basic squares", story: "Button presses, arrow darts", color: "#3F9BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M15.8 24 Q15.8 25.75 17.55 25.75 L29.65 25.75 Q31.4 25.75 31.4 24 L31.4 24 Q31.4 22.25 29.65 22.25 L17.55 22.25 Q15.8 22.25 15.8 24 Z" fill="#d5e9ff"/>
    <path d="M24.8 17 Q23.56 18.24 24.8 19.47 L28.76 23.43 Q29.33 24 28.76 24.57 L24.8 28.53 Q23.56 29.76 24.8 31 L24.8 31 Q26.04 32.24 27.27 31 L33.71 24.57 Q34.27 24 33.71 23.43 L27.27 17 Q26.04 15.76 24.8 17 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.8 24 Q15.8 25.75 17.55 25.75 L29.65 25.75 Q31.4 25.75 31.4 24 L31.4 24 Q31.4 22.25 29.65 22.25 L17.55 22.25 Q15.8 22.25 15.8 24 Z"/>
    <path class="ko" d="M24.8 17 Q23.56 18.24 24.8 19.47 L28.76 23.43 Q29.33 24 28.76 24.57 L24.8 28.53 Q23.56 29.76 24.8 31 L24.8 31 Q26.04 32.24 27.27 31 L33.71 24.57 Q34.27 24 33.71 23.43 L27.27 17 Q26.04 15.76 24.8 17 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M15.8 24 L31.4 24 M24.8 17 L31.8 24 L24.8 31"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [5, 0], hold: 70, sfx: "glide", delay: 150 },
  ],
};
