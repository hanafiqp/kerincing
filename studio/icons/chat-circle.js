// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chat-circle", label: "Chat circle", group: "Signs on a circle", story: "Button swells, bubble pops", color: "#9B6BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M19.16 16.19 H28.84 A3.72 3.72 0 0 1 32.56 19.91 V25.49 A3.72 3.72 0 0 1 28.84 29.21 H24.74 L19.72 32.93 V29.21 H19.16 A3.72 3.72 0 0 1 15.44 25.49 V19.91 A3.72 3.72 0 0 1 19.16 16.19 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.16 16.19 H28.84 A3.72 3.72 0 0 1 32.56 19.91 V25.49 A3.72 3.72 0 0 1 28.84 29.21 H24.74 L19.72 32.93 V29.21 H19.16 A3.72 3.72 0 0 1 15.44 25.49 V19.91 A3.72 3.72 0 0 1 19.16 16.19 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M19.16 16.19 H28.84 A3.72 3.72 0 0 1 32.56 19.91 V25.49 A3.72 3.72 0 0 1 28.84 29.21 H24.74 L19.72 32.93 V29.21 H19.16 A3.72 3.72 0 0 1 15.44 25.49 V19.91 A3.72 3.72 0 0 1 19.16 16.19 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "pop", scale: 1.2, sfx: "pop", delay: 150 },
  ],
};
