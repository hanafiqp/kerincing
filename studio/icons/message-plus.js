// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-plus", label: "Message plus", group: "Messages", story: "Bubble pops, plus spins in", color: "#8B6CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#6b55c9" transform="translate(0 1.8)"/>
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#8B6CFF"/>
    <g data-part="mark">
    <path d="M16.42 21.35 A1.75 1.75 0 0 1 16.42 17.85 L31.58 17.85 A1.75 1.75 0 0 1 31.58 21.35 Z" fill="#e5dfff"/>
    <path d="M22.25 12.02 A1.75 1.75 0 0 1 25.75 12.02 L25.75 27.18 A1.75 1.75 0 0 1 22.25 27.18 Z" fill="#e5dfff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.42 21.35 A1.75 1.75 0 0 1 16.42 17.85 L31.58 17.85 A1.75 1.75 0 0 1 31.58 21.35 Z"/>
    <path class="ko" d="M22.25 12.02 A1.75 1.75 0 0 1 25.75 12.02 L25.75 27.18 A1.75 1.75 0 0 1 22.25 27.18 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path d="M16.42 19.6 L31.58 19.6 M24 12.02 L24 27.18"/>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop" },
    { verb: "spin", part: "mark", pivot: [24, 19.6], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
