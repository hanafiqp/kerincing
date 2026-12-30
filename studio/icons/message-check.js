// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-check", label: "Message check", group: "Messages", story: "Bubble pops, check lands", color: "#8B6CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#6b55c9" transform="translate(0 1.8)"/>
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#8B6CFF"/>
    <g data-part="mark">
    <path d="M15.18 21.42 A1.75 1.75 0 0 1 17.66 18.95 L22.71 24 A1.75 1.75 0 0 1 20.24 26.48 Z" fill="#e5dfff"/>
    <path d="M22.77 26.42 A1.75 1.75 0 0 1 20.18 24.06 L30.29 12.98 A1.75 1.75 0 0 1 32.87 15.34 Z" fill="#e5dfff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.18 21.42 A1.75 1.75 0 0 1 17.66 18.95 L22.71 24 A1.75 1.75 0 0 1 20.24 26.48 Z"/>
    <path class="ko" d="M22.77 26.42 A1.75 1.75 0 0 1 20.18 24.06 L30.29 12.98 A1.75 1.75 0 0 1 32.87 15.34 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path d="M16.42 20.18 L21.47 25.24 L31.58 14.16"/>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop" },
    { verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150 },
  ],
};
