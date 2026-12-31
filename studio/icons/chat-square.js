// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chat-square", label: "Chat square", group: "Signs on a square", story: "Button presses, bubble pops", color: "#9B6BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M19.16 16.19 H28.84 A3.72 3.72 0 0 1 32.56 19.91 V25.49 A3.72 3.72 0 0 1 28.84 29.21 H24.74 L19.72 32.93 V29.21 H19.16 A3.72 3.72 0 0 1 15.44 25.49 V19.91 A3.72 3.72 0 0 1 19.16 16.19 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.16 16.19 H28.84 A3.72 3.72 0 0 1 32.56 19.91 V25.49 A3.72 3.72 0 0 1 28.84 29.21 H24.74 L19.72 32.93 V29.21 H19.16 A3.72 3.72 0 0 1 15.44 25.49 V19.91 A3.72 3.72 0 0 1 19.16 16.19 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M19.16 16.19 H28.84 A3.72 3.72 0 0 1 32.56 19.91 V25.49 A3.72 3.72 0 0 1 28.84 29.21 H24.74 L19.72 32.93 V29.21 H19.16 A3.72 3.72 0 0 1 15.44 25.49 V19.91 A3.72 3.72 0 0 1 19.16 16.19 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "pop", scale: 1.2, sfx: "pop", delay: 150 },
  ],
};
