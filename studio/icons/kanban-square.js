// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "kanban-square", label: "Kanban square", group: "Basic squares", story: "Button presses, cards drop", color: "#9B6BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M17.2 16 H18.8 A1.6 1.6 0 0 1 20.4 17.6 V30 A1.6 1.6 0 0 1 18.8 31.6 H17.2 A1.6 1.6 0 0 1 15.6 30 V17.6 A1.6 1.6 0 0 1 17.2 16 Z" fill="#e9deff"/>
    <path d="M23.2 16 H24.8 A1.6 1.6 0 0 1 26.4 17.6 V23.6 A1.6 1.6 0 0 1 24.8 25.2 H23.2 A1.6 1.6 0 0 1 21.6 23.6 V17.6 A1.6 1.6 0 0 1 23.2 16 Z" fill="#e9deff"/>
    <path d="M29.2 16 H30.8 A1.6 1.6 0 0 1 32.4 17.6 V26.8 A1.6 1.6 0 0 1 30.8 28.4 H29.2 A1.6 1.6 0 0 1 27.6 26.8 V17.6 A1.6 1.6 0 0 1 29.2 16 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.2 16 H18.8 A1.6 1.6 0 0 1 20.4 17.6 V30 A1.6 1.6 0 0 1 18.8 31.6 H17.2 A1.6 1.6 0 0 1 15.6 30 V17.6 A1.6 1.6 0 0 1 17.2 16 Z"/>
    <path class="ko" d="M23.2 16 H24.8 A1.6 1.6 0 0 1 26.4 17.6 V23.6 A1.6 1.6 0 0 1 24.8 25.2 H23.2 A1.6 1.6 0 0 1 21.6 23.6 V17.6 A1.6 1.6 0 0 1 23.2 16 Z"/>
    <path class="ko" d="M29.2 16 H30.8 A1.6 1.6 0 0 1 32.4 17.6 V26.8 A1.6 1.6 0 0 1 30.8 28.4 H29.2 A1.6 1.6 0 0 1 27.6 26.8 V17.6 A1.6 1.6 0 0 1 29.2 16 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M17.2 16 H18.8 A1.6 1.6 0 0 1 20.4 17.6 V30 A1.6 1.6 0 0 1 18.8 31.6 H17.2 A1.6 1.6 0 0 1 15.6 30 V17.6 A1.6 1.6 0 0 1 17.2 16 Z"/>
    <path class="s lt" d="M23.2 16 H24.8 A1.6 1.6 0 0 1 26.4 17.6 V23.6 A1.6 1.6 0 0 1 24.8 25.2 H23.2 A1.6 1.6 0 0 1 21.6 23.6 V17.6 A1.6 1.6 0 0 1 23.2 16 Z"/>
    <path class="s lt" d="M29.2 16 H30.8 A1.6 1.6 0 0 1 32.4 17.6 V26.8 A1.6 1.6 0 0 1 30.8 28.4 H29.2 A1.6 1.6 0 0 1 27.6 26.8 V17.6 A1.6 1.6 0 0 1 29.2 16 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "card", delay: 150 },
  ],
};
