// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-map-pin", label: "Message map pin", group: "Message actions", story: "Bubble pops, pin lands", color: "#8B6CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#6b55c9" transform="translate(0 1.8)"/>
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#8B6CFF"/>
    <g data-part="mark">
    <path d="M24 27.38 C21.41 24.14 18.01 21.06 18.01 17.66 A5.99 5.99 0 0 1 29.99 17.66 C29.99 21.06 26.59 24.14 24 27.38 Z M21.81 17.66 A2.19 2.19 0 1 0 26.19 17.66 A2.19 2.19 0 1 0 21.81 17.66 Z" fill="#e5dfff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 27.38 C21.41 24.14 18.01 21.06 18.01 17.66 A5.99 5.99 0 0 1 29.99 17.66 C29.99 21.06 26.59 24.14 24 27.38 Z M21.81 17.66 A2.19 2.19 0 1 0 26.19 17.66 A2.19 2.19 0 1 0 21.81 17.66 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M24 27.38 C21.41 24.14 18.01 21.06 18.01 17.66 A5.99 5.99 0 0 1 29.99 17.66 C29.99 21.06 26.59 24.14 24 27.38 Z"/>
    <path class="s" d="M21.81 17.66 A2.19 2.19 0 1 0 26.19 17.66 A2.19 2.19 0 1 0 21.81 17.66 Z"/>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop" },
    { part: "mark", verb: "slide", by: [0, -4], hold: 70, sfx: "drop", delay: 150 },
  ],
};
