// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "edit-square", label: "Edit square", group: "Basic squares", story: "Button presses, pencil scribbles", color: "#FF8F4A",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M14.77 33.23 L15.33 26.4 L27.69 14.03 Q29.72 12 31.75 14.03 L33.97 16.25 Q36 18.28 33.97 20.31 L21.6 32.67 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M14.77 33.23 L15.33 26.4 L27.69 14.03 Q29.72 12 31.75 14.03 L33.97 16.25 Q36 18.28 33.97 20.31 L21.6 32.67 Z"/>
    <path d="M24.65 17.44 A.9 .9 0 0 1 25.93 16.16 L31.84 22.07 A.9 .9 0 0 1 30.56 23.35 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M14.77 33.23 L15.33 26.4 L27.69 14.03 Q29.72 12 31.75 14.03 L33.97 16.25 Q36 18.28 33.97 20.31 L21.6 32.67 Z"/>
    <path class="dt" d="M15.33 26.4 L21.6 32.67"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { verb: "ring", part: "mark", pivot: [31.83, 16.17], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
