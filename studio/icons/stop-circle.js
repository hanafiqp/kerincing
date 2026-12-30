// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "stop-circle", label: "Stop circle", group: "Basic circles", story: "Button swells, block thuds", color: "#FF5263",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c14256" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M19.8 16.86 H28.2 A2.94 2.94 0 0 1 31.14 19.8 V28.2 A2.94 2.94 0 0 1 28.2 31.14 H19.8 A2.94 2.94 0 0 1 16.86 28.2 V19.8 A2.94 2.94 0 0 1 19.8 16.86 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.8 16.86 H28.2 A2.94 2.94 0 0 1 31.14 19.8 V28.2 A2.94 2.94 0 0 1 28.2 31.14 H19.8 A2.94 2.94 0 0 1 16.86 28.2 V19.8 A2.94 2.94 0 0 1 19.8 16.86 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M19.8 16.86 H28.2 A2.94 2.94 0 0 1 31.14 19.8 V28.2 A2.94 2.94 0 0 1 28.2 31.14 H19.8 A2.94 2.94 0 0 1 16.86 28.2 V19.8 A2.94 2.94 0 0 1 19.8 16.86 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "press", depth: 1.8, sfx: "halt", delay: 150 },
  ],
};
