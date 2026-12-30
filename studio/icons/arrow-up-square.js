// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-up-square", label: "Arrow up square", group: "Basic squares", story: "Button presses, arrow darts", color: "#2FC274",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M24 32.2 Q25.75 32.2 25.75 30.45 L25.75 18.35 Q25.75 16.6 24 16.6 L24 16.6 Q22.25 16.6 22.25 18.35 L22.25 30.45 Q22.25 32.2 24 32.2 Z" fill="#d1f2e0"/>
    <path d="M17 23.2 Q18.24 24.44 19.47 23.2 L23.43 19.24 Q24 18.67 24.57 19.24 L28.53 23.2 Q29.76 24.44 31 23.2 L31 23.2 Q32.24 21.96 31 20.73 L24.57 14.29 Q24 13.73 23.43 14.29 L17 20.73 Q15.76 21.96 17 23.2 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 32.2 Q25.75 32.2 25.75 30.45 L25.75 18.35 Q25.75 16.6 24 16.6 L24 16.6 Q22.25 16.6 22.25 18.35 L22.25 30.45 Q22.25 32.2 24 32.2 Z"/>
    <path class="ko" d="M17 23.2 Q18.24 24.44 19.47 23.2 L23.43 19.24 Q24 18.67 24.57 19.24 L28.53 23.2 Q29.76 24.44 31 23.2 L31 23.2 Q32.24 21.96 31 20.73 L24.57 14.29 Q24 13.73 23.43 14.29 L17 20.73 Q15.76 21.96 17 23.2 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M24 32.2 L24 16.6 M17 23.2 L24 16.2 L31 23.2"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -5], hold: 70, sfx: "rise", delay: 150 },
  ],
};
