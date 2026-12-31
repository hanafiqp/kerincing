// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-pin", label: "Message pin", group: "Message actions", story: "Bubble pops, pin is pushed in", color: "#8B6CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#6b55c9" transform="translate(0 1.8)"/>
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#8B6CFF"/>
    <g data-part="mark">
    <path d="M24 22.19 Q22.95 22.19 22.95 23.24 L22.95 26 Q22.95 27.05 24 27.05 L24 27.05 Q25.05 27.05 25.05 26 L25.05 23.24 Q25.05 22.19 24 22.19 Z" fill="#e5dfff"/>
    <path d="M20.32 13.1 Q20.11 12.15 21.08 12.15 L26.92 12.15 Q27.89 12.15 27.68 13.1 L26.9 16.7 Q26.75 17.33 27.06 17.9 L28.71 20.86 Q29.18 21.71 28.21 21.71 L19.79 21.71 Q18.82 21.71 19.29 20.86 L20.94 17.9 Q21.25 17.33 21.1 16.7 Z" fill="#e5dfff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 22.19 Q22.95 22.19 22.95 23.24 L22.95 26 Q22.95 27.05 24 27.05 L24 27.05 Q25.05 27.05 25.05 26 L25.05 23.24 Q25.05 22.19 24 22.19 Z"/>
    <path class="ko" d="M20.32 13.1 Q20.11 12.15 21.08 12.15 L26.92 12.15 Q27.89 12.15 27.68 13.1 L26.9 16.7 Q26.75 17.33 27.06 17.9 L28.71 20.86 Q29.18 21.71 28.21 21.71 L19.79 21.71 Q18.82 21.71 19.29 20.86 L20.94 17.9 Q21.25 17.33 21.1 16.7 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M20.32 13.1 Q20.11 12.15 21.08 12.15 L26.92 12.15 Q27.89 12.15 27.68 13.1 L26.9 16.7 Q26.75 17.33 27.06 17.9 L28.71 20.86 Q29.18 21.71 28.21 21.71 L19.79 21.71 Q18.82 21.71 19.29 20.86 L20.94 17.9 Q21.25 17.33 21.1 16.7 Z"/>
    <path d="M24 22.19 L24 27.05"/>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop" },
    { part: "mark", verb: "press", depth: 1.8, sfx: "latch", delay: 150 },
  ],
};
