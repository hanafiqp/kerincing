// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shield-circle", label: "Shield circle", group: "Things on a circle", story: "Button swells, shield holds", color: "#5B7CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#4861c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M24 15.44 C26.23 16.39 28.28 16.99 30.08 17.19 A1.15 1.15 0 0 1 31.11 18.35 V23.14 C31.11 27.52 28.19 30.75 24 32.72 C19.81 30.75 16.89 27.52 16.89 23.14 V18.35 A1.15 1.15 0 0 1 17.92 17.19 C19.72 16.99 21.77 16.39 24 15.44 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 15.44 C26.23 16.39 28.28 16.99 30.08 17.19 A1.15 1.15 0 0 1 31.11 18.35 V23.14 C31.11 27.52 28.19 30.75 24 32.72 C19.81 30.75 16.89 27.52 16.89 23.14 V18.35 A1.15 1.15 0 0 1 17.92 17.19 C19.72 16.99 21.77 16.39 24 15.44 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M24 15.44 C26.23 16.39 28.28 16.99 30.08 17.19 A1.15 1.15 0 0 1 31.11 18.35 V23.14 C31.11 27.52 28.19 30.75 24 32.72 C19.81 30.75 16.89 27.52 16.89 23.14 V18.35 A1.15 1.15 0 0 1 17.92 17.19 C19.72 16.99 21.77 16.39 24 15.44 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "press", depth: 1.8, sfx: "clink", delay: 150 },
  ],
};
