// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "folder-square", label: "Folder square", group: "Things on a square", story: "Button presses, folder hops", color: "#FF8F4A",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M15.44 19.16 Q15.44 17.12 17.49 17.12 L20.65 17.12 Q21.58 17.12 22.21 17.81 L23.31 19 Q23.81 19.54 24.56 19.54 L30.51 19.54 Q32.56 19.54 32.56 21.58 L32.56 28.84 Q32.56 31.07 30.32 31.07 L17.68 31.07 Q15.44 31.07 15.44 28.84 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.44 19.16 Q15.44 17.12 17.49 17.12 L20.65 17.12 Q21.58 17.12 22.21 17.81 L23.31 19 Q23.81 19.54 24.56 19.54 L30.51 19.54 Q32.56 19.54 32.56 21.58 L32.56 28.84 Q32.56 31.07 30.32 31.07 L17.68 31.07 Q15.44 31.07 15.44 28.84 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M15.44 19.16 Q15.44 17.12 17.49 17.12 L20.65 17.12 Q21.58 17.12 22.21 17.81 L23.31 19 Q23.81 19.54 24.56 19.54 L30.51 19.54 Q32.56 19.54 32.56 21.58 L32.56 28.84 Q32.56 31.07 30.32 31.07 L17.68 31.07 Q15.44 31.07 15.44 28.84 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -3], hold: 70, sfx: "tuck", delay: 150 },
  ],
};
