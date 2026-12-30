// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "terminal-square", label: "Terminal square", group: "Basic squares", story: "Button presses, cursor types", color: "#2FC274",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M16.6 18.2 Q15.36 19.44 16.6 20.67 L19.36 23.43 Q19.93 24 19.36 24.57 L16.6 27.33 Q15.36 28.56 16.6 29.8 L16.6 29.8 Q17.84 31.04 19.07 29.8 L24.31 24.57 Q24.87 24 24.31 23.43 L19.07 18.2 Q17.84 16.96 16.6 18.2 Z" fill="#d1f2e0"/>
    <path d="M25.4 30 Q25.4 31.75 27.15 31.75 L30.05 31.75 Q31.8 31.75 31.8 30 L31.8 30 Q31.8 28.25 30.05 28.25 L27.15 28.25 Q25.4 28.25 25.4 30 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.6 18.2 Q15.36 19.44 16.6 20.67 L19.36 23.43 Q19.93 24 19.36 24.57 L16.6 27.33 Q15.36 28.56 16.6 29.8 L16.6 29.8 Q17.84 31.04 19.07 29.8 L24.31 24.57 Q24.87 24 24.31 23.43 L19.07 18.2 Q17.84 16.96 16.6 18.2 Z"/>
    <path class="ko" d="M25.4 30 Q25.4 31.75 27.15 31.75 L30.05 31.75 Q31.8 31.75 31.8 30 L31.8 30 Q31.8 28.25 30.05 28.25 L27.15 28.25 Q25.4 28.25 25.4 30 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M16.6 18.2 L22.4 24 L16.6 29.8 M25.4 30 L31.8 30"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [3.4, 0], hold: 70, sfx: "typing", delay: 150 },
  ],
};
