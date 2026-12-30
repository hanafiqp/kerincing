// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-code", label: "Message code", group: "Messages", story: "Bubble pops, brackets type", color: "#8B6CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#6b55c9" transform="translate(0 1.8)"/>
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#8B6CFF"/>
    <g data-part="mark">
    <path d="M19.05 12.75 A1.75 1.75 0 0 1 21.57 15.18 L16.12 20.82 A1.75 1.75 0 0 1 13.6 18.38 Z" fill="#e5dfff"/>
    <path d="M13.6 20.82 A1.75 1.75 0 0 1 16.12 18.38 L21.57 24.02 A1.75 1.75 0 0 1 19.05 26.45 Z" fill="#e5dfff"/>
    <path d="M26.43 15.18 A1.75 1.75 0 0 1 28.95 12.75 L34.4 18.38 A1.75 1.75 0 0 1 31.88 20.82 Z" fill="#e5dfff"/>
    <path d="M31.88 18.38 A1.75 1.75 0 0 1 34.4 20.82 L28.95 26.45 A1.75 1.75 0 0 1 26.43 24.02 Z" fill="#e5dfff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.05 12.75 A1.75 1.75 0 0 1 21.57 15.18 L16.12 20.82 A1.75 1.75 0 0 1 13.6 18.38 Z"/>
    <path class="ko" d="M13.6 20.82 A1.75 1.75 0 0 1 16.12 18.38 L21.57 24.02 A1.75 1.75 0 0 1 19.05 26.45 Z"/>
    <path class="ko" d="M26.43 15.18 A1.75 1.75 0 0 1 28.95 12.75 L34.4 18.38 A1.75 1.75 0 0 1 31.88 20.82 Z"/>
    <path class="ko" d="M31.88 18.38 A1.75 1.75 0 0 1 34.4 20.82 L28.95 26.45 A1.75 1.75 0 0 1 26.43 24.02 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path d="M20.31 13.96 L14.86 19.6 L20.31 25.24 M27.69 13.96 L33.14 19.6 L27.69 25.24"/>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop" },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150 },
  ],
};
