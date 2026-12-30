// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chevron-up-square", label: "Chevron up square", group: "Basic squares", story: "Button presses, chevron nudges", color: "#2FC274",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M16.6 27.8 Q17.85 29.02 19.07 27.77 L23.44 23.28 Q24 22.71 24.56 23.28 L28.93 27.77 Q30.15 29.02 31.4 27.8 L31.4 27.8 Q32.65 26.58 31.43 25.33 L24.56 18.26 Q24 17.69 23.44 18.26 L16.57 25.33 Q15.35 26.58 16.6 27.8 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.6 27.8 Q17.85 29.02 19.07 27.77 L23.44 23.28 Q24 22.71 24.56 23.28 L28.93 27.77 Q30.15 29.02 31.4 27.8 L31.4 27.8 Q32.65 26.58 31.43 25.33 L24.56 18.26 Q24 17.69 23.44 18.26 L16.57 25.33 Q15.35 26.58 16.6 27.8 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M16.6 27.8 L24 20.2 L31.4 27.8"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -4.4], hold: 70, sfx: "stepup", delay: 150 },
  ],
};
