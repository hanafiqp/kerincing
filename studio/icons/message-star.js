// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-star", label: "Message star", group: "Messages", story: "Bubble pops, star twirls", color: "#8B6CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#6b55c9" transform="translate(0 1.8)"/>
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#8B6CFF"/>
    <g data-part="mark">
    <path d="M24 6.27 L28.09 14.56 L37.25 15.89 L30.63 22.35 L32.19 31.47 L24 27.17 L15.81 31.47 L17.37 22.35 L10.75 15.89 L19.91 14.56 Z" fill="#e5dfff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 6.27 L28.09 14.56 L37.25 15.89 L30.63 22.35 L32.19 31.47 L24 27.17 L15.81 31.47 L17.37 22.35 L10.75 15.89 L19.91 14.56 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M24 6.27 L28.09 14.56 L37.25 15.89 L30.63 22.35 L32.19 31.47 L24 27.17 L15.81 31.47 L17.37 22.35 L10.75 15.89 L19.91 14.56 Z"/>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop" },
    { verb: "spin", part: "mark", pivot: [24, 20.200000000000003], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
