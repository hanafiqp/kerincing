// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-text", label: "Message text", group: "Messages", story: "Bubble pops, lines write", color: "#8B6CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#6b55c9" transform="translate(0 1.8)"/>
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#8B6CFF"/>
    <g data-part="mark">
    <path d="M13.5 14.74 A1.75 1.75 0 0 1 13.5 11.24 L34.5 11.24 A1.75 1.75 0 0 1 34.5 14.74 Z" fill="#e5dfff"/>
    <path d="M13.5 22.52 A1.75 1.75 0 0 1 13.5 19.02 L31 19.02 A1.75 1.75 0 0 1 31 22.52 Z" fill="#e5dfff"/>
    <path d="M13.5 30.29 A1.75 1.75 0 0 1 13.5 26.79 L22.83 26.79 A1.75 1.75 0 0 1 22.83 30.29 Z" fill="#e5dfff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="ko" d="M13.5 14.74 A1.75 1.75 0 0 1 13.5 11.24 L34.5 11.24 A1.75 1.75 0 0 1 34.5 14.74 Z"/>
    <path class="ko" d="M13.5 22.52 A1.75 1.75 0 0 1 13.5 19.02 L31 19.02 A1.75 1.75 0 0 1 31 22.52 Z"/>
    <path class="ko" d="M13.5 30.29 A1.75 1.75 0 0 1 13.5 26.79 L22.83 26.79 A1.75 1.75 0 0 1 22.83 30.29 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path d="M13.5 12.99 L34.5 12.99 M13.5 20.77 L31 20.77 M13.5 28.54 L22.83 28.54"/>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop" },
    { verb: "slide", part: "mark", by: [3, 0], hold: 60, sfx: "write", delay: 150 },
  ],
};
