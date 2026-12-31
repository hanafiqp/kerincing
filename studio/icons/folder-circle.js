// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "folder-circle", label: "Folder circle", group: "Things on a circle", story: "Button swells, folder hops", color: "#FF8F4A",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M15.44 19.16 Q15.44 17.12 17.49 17.12 L20.65 17.12 Q21.58 17.12 22.21 17.81 L23.31 19 Q23.81 19.54 24.56 19.54 L30.51 19.54 Q32.56 19.54 32.56 21.58 L32.56 28.84 Q32.56 31.07 30.32 31.07 L17.68 31.07 Q15.44 31.07 15.44 28.84 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.44 19.16 Q15.44 17.12 17.49 17.12 L20.65 17.12 Q21.58 17.12 22.21 17.81 L23.31 19 Q23.81 19.54 24.56 19.54 L30.51 19.54 Q32.56 19.54 32.56 21.58 L32.56 28.84 Q32.56 31.07 30.32 31.07 L17.68 31.07 Q15.44 31.07 15.44 28.84 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M15.44 19.16 Q15.44 17.12 17.49 17.12 L20.65 17.12 Q21.58 17.12 22.21 17.81 L23.31 19 Q23.81 19.54 24.56 19.54 L30.51 19.54 Q32.56 19.54 32.56 21.58 L32.56 28.84 Q32.56 31.07 30.32 31.07 L17.68 31.07 Q15.44 31.07 15.44 28.84 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -3], hold: 70, sfx: "tuck", delay: 150 },
  ],
};
