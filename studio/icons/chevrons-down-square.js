// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chevrons-down-square", label: "Chevrons down square", group: "Basic squares", story: "Button presses, chevrons skip twice", color: "#FF8F4A",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M31 24.2 Q29.78 22.94 28.53 24.16 L24.57 28 Q24 28.56 23.43 28 L19.47 24.16 Q18.22 22.94 17 24.2 L17 24.2 Q15.78 25.46 17.04 26.67 L23.43 32.88 Q24 33.44 24.57 32.88 L30.96 26.67 Q32.22 25.46 31 24.2 Z" fill="#ffe6d7"/>
    <path d="M31 15.6 Q29.78 14.34 28.53 15.56 L24.57 19.4 Q24 19.96 23.43 19.4 L19.47 15.56 Q18.22 14.34 17 15.6 L17 15.6 Q15.78 16.86 17.04 18.07 L23.43 24.28 Q24 24.84 24.57 24.28 L30.96 18.07 Q32.22 16.86 31 15.6 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M31 24.2 Q29.78 22.94 28.53 24.16 L24.57 28 Q24 28.56 23.43 28 L19.47 24.16 Q18.22 22.94 17 24.2 L17 24.2 Q15.78 25.46 17.04 26.67 L23.43 32.88 Q24 33.44 24.57 32.88 L30.96 26.67 Q32.22 25.46 31 24.2 Z"/>
    <path class="ko" d="M31 15.6 Q29.78 14.34 28.53 15.56 L24.57 19.4 Q24 19.96 23.43 19.4 L19.47 15.56 Q18.22 14.34 17 15.6 L17 15.6 Q15.78 16.86 17.04 18.07 L23.43 24.28 Q24 24.84 24.57 24.28 L30.96 18.07 Q32.22 16.86 31 15.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M31 24.2 L24 31 L17 24.2 M31 15.6 L24 22.4 L17 15.6"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [0, 4], hold: 70, beats: 2, sfx: "leapdown", delay: 150 },
  ],
};
