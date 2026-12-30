// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "edit-circle", label: "Edit circle", group: "Basic circles", story: "Button swells, pencil scribbles", color: "#FF8F4A",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M14.77 33.23 L15.33 26.4 L27.69 14.03 Q29.72 12 31.75 14.03 L33.97 16.25 Q36 18.28 33.97 20.31 L21.6 32.67 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M14.77 33.23 L15.33 26.4 L27.69 14.03 Q29.72 12 31.75 14.03 L33.97 16.25 Q36 18.28 33.97 20.31 L21.6 32.67 Z"/>
    <path d="M24.65 17.44 A.9 .9 0 0 1 25.93 16.16 L31.84 22.07 A.9 .9 0 0 1 30.56 23.35 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M14.77 33.23 L15.33 26.4 L27.69 14.03 Q29.72 12 31.75 14.03 L33.97 16.25 Q36 18.28 33.97 20.31 L21.6 32.67 Z"/>
    <path class="dt" d="M15.33 26.4 L21.6 32.67"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { verb: "ring", part: "mark", pivot: [31.83, 16.17], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
