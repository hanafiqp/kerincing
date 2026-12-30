// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-search", label: "Message search", group: "Messages", story: "Bubble pops, lens looks round", color: "#8B6CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#6b55c9" transform="translate(0 1.8)"/>
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#8B6CFF"/>
    <g data-part="mark">
    <path d="M27.58 25.86 A1.9 1.9 0 0 1 30.26 23.18 L36.04 28.95 A1.9 1.9 0 0 1 33.35 31.64 Z" fill="#e5dfff"/>
    <path d="M13.63 17.66 A8.42 8.42 0 1 0 30.48 17.66 A8.42 8.42 0 1 0 13.63 17.66 Z" fill="#e5dfff"/>
    <path d="M17.17 17.66 A4.89 4.89 0 1 0 26.94 17.66 A4.89 4.89 0 1 0 17.17 17.66 Z" fill="#8B6CFF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="ko" d="M27.58 25.86 A1.9 1.9 0 0 1 30.26 23.18 L36.04 28.95 A1.9 1.9 0 0 1 33.35 31.64 Z"/>
    <path class="ko" d="M13.63 17.66 A8.42 8.42 0 1 0 30.48 17.66 A8.42 8.42 0 1 0 13.63 17.66 Z"/>
    <path d="M17.42 17.66 A4.63 4.63 0 1 0 26.69 17.66 A4.63 4.63 0 1 0 17.42 17.66 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path d="M28.12 23.72 L34.69 30.29"/>
    <circle class="s lt" cx="22.06" cy="17.66" r="8.42"/>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop" },
    { verb: "slide", part: "mark", by: [-4, -3], hold: 160, sfx: "look", delay: 150 },
  ],
};
