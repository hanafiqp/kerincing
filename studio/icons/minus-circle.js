// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "minus-circle", label: "Minus circle", group: "Alerts & status", story: "Button swells, minus slides", color: "#FF6FA5",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c15787" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF6FA5"/>
    <g data-part="mark">
    <path d="M14.17 25.75 A1.75 1.75 0 0 1 14.17 22.25 L33.83 22.25 A1.75 1.75 0 0 1 33.83 25.75 Z" fill="#ffdfeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M14.17 25.75 A1.75 1.75 0 0 1 14.17 22.25 L33.83 22.25 A1.75 1.75 0 0 1 33.83 25.75 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M14.17 24 L33.83 24"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { verb: "slide", part: "mark", by: [-5, 0], hold: 90, sfx: "remove", delay: 150 },
  ],
};
