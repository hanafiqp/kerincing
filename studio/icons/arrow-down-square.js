// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-down-square", label: "Arrow down square", group: "Basic squares", story: "Button presses, arrow darts", color: "#FF8F4A",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M24 15.8 Q22.25 15.8 22.25 17.55 L22.25 29.65 Q22.25 31.4 24 31.4 L24 31.4 Q25.75 31.4 25.75 29.65 L25.75 17.55 Q25.75 15.8 24 15.8 Z" fill="#ffe6d7"/>
    <path d="M31 24.8 Q29.76 23.56 28.53 24.8 L24.57 28.76 Q24 29.33 23.43 28.76 L19.47 24.8 Q18.24 23.56 17 24.8 L17 24.8 Q15.76 26.04 17 27.27 L23.43 33.71 Q24 34.27 24.57 33.71 L31 27.27 Q32.24 26.04 31 24.8 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 15.8 Q22.25 15.8 22.25 17.55 L22.25 29.65 Q22.25 31.4 24 31.4 L24 31.4 Q25.75 31.4 25.75 29.65 L25.75 17.55 Q25.75 15.8 24 15.8 Z"/>
    <path class="ko" d="M31 24.8 Q29.76 23.56 28.53 24.8 L24.57 28.76 Q24 29.33 23.43 28.76 L19.47 24.8 Q18.24 23.56 17 24.8 L17 24.8 Q15.76 26.04 17 27.27 L23.43 33.71 Q24 34.27 24.57 33.71 L31 27.27 Q32.24 26.04 31 24.8 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M24 15.8 L24 31.4 M31 24.8 L24 31.8 L17 24.8"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [0, 5], hold: 70, sfx: "fall", delay: 150 },
  ],
};
