// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chevron-down-square", label: "Chevron down square", group: "Basic squares", story: "Button presses, chevron nudges", color: "#FF8F4A",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M31.4 20.2 Q30.15 18.98 28.93 20.23 L24.56 24.72 Q24 25.29 23.44 24.72 L19.07 20.23 Q17.85 18.98 16.6 20.2 L16.6 20.2 Q15.35 21.42 16.57 22.67 L23.44 29.74 Q24 30.31 24.56 29.74 L31.43 22.67 Q32.65 21.42 31.4 20.2 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M31.4 20.2 Q30.15 18.98 28.93 20.23 L24.56 24.72 Q24 25.29 23.44 24.72 L19.07 20.23 Q17.85 18.98 16.6 20.2 L16.6 20.2 Q15.35 21.42 16.57 22.67 L23.44 29.74 Q24 30.31 24.56 29.74 L31.43 22.67 Q32.65 21.42 31.4 20.2 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M31.4 20.2 L24 27.8 L16.6 20.2"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [0, 4.4], hold: 70, sfx: "stepdown", delay: 150 },
  ],
};
