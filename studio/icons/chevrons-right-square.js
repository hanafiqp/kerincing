// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chevrons-right-square", label: "Chevrons right square", group: "Basic squares", story: "Button presses, chevrons skip twice", color: "#3F9BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M24.2 17 Q22.94 18.22 24.16 19.47 L28 23.43 Q28.56 24 28 24.57 L24.16 28.53 Q22.94 29.78 24.2 31 L24.2 31 Q25.46 32.22 26.67 30.96 L32.88 24.57 Q33.44 24 32.88 23.43 L26.67 17.04 Q25.46 15.78 24.2 17 Z" fill="#d5e9ff"/>
    <path d="M15.6 17 Q14.34 18.22 15.56 19.47 L19.4 23.43 Q19.96 24 19.4 24.57 L15.56 28.53 Q14.34 29.78 15.6 31 L15.6 31 Q16.86 32.22 18.07 30.96 L24.28 24.57 Q24.84 24 24.28 23.43 L18.07 17.04 Q16.86 15.78 15.6 17 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24.2 17 Q22.94 18.22 24.16 19.47 L28 23.43 Q28.56 24 28 24.57 L24.16 28.53 Q22.94 29.78 24.2 31 L24.2 31 Q25.46 32.22 26.67 30.96 L32.88 24.57 Q33.44 24 32.88 23.43 L26.67 17.04 Q25.46 15.78 24.2 17 Z"/>
    <path class="ko" d="M15.6 17 Q14.34 18.22 15.56 19.47 L19.4 23.43 Q19.96 24 19.4 24.57 L15.56 28.53 Q14.34 29.78 15.6 31 L15.6 31 Q16.86 32.22 18.07 30.96 L24.28 24.57 Q24.84 24 24.28 23.43 L18.07 17.04 Q16.86 15.78 15.6 17 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M24.2 17 L31 24 L24.2 31 M15.6 17 L22.4 24 L15.6 31"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [4, 0], hold: 70, beats: 2, sfx: "leap", delay: 150 },
  ],
};
