// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shield-square", label: "Shield square", group: "Things on a square", story: "Button presses, shield holds", color: "#5B7CFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#4861c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M24 15.44 C26.23 16.39 28.28 16.99 30.08 17.19 A1.15 1.15 0 0 1 31.11 18.35 V23.14 C31.11 27.52 28.19 30.75 24 32.72 C19.81 30.75 16.89 27.52 16.89 23.14 V18.35 A1.15 1.15 0 0 1 17.92 17.19 C19.72 16.99 21.77 16.39 24 15.44 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 15.44 C26.23 16.39 28.28 16.99 30.08 17.19 A1.15 1.15 0 0 1 31.11 18.35 V23.14 C31.11 27.52 28.19 30.75 24 32.72 C19.81 30.75 16.89 27.52 16.89 23.14 V18.35 A1.15 1.15 0 0 1 17.92 17.19 C19.72 16.99 21.77 16.39 24 15.44 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M24 15.44 C26.23 16.39 28.28 16.99 30.08 17.19 A1.15 1.15 0 0 1 31.11 18.35 V23.14 C31.11 27.52 28.19 30.75 24 32.72 C19.81 30.75 16.89 27.52 16.89 23.14 V18.35 A1.15 1.15 0 0 1 17.92 17.19 C19.72 16.99 21.77 16.39 24 15.44 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "press", depth: 1.8, sfx: "clink", delay: 150 },
  ],
};
