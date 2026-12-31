// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-music", label: "Message music", group: "Message actions", story: "Bubble pops, note dances", color: "#8B6CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#6b55c9" transform="translate(0 1.8)"/>
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#8B6CFF"/>
    <g data-part="mark">
    <path d="M19.14 26.73 V11.5 L34.69 9.23 V24.46 H30.48 V15.39 L23.03 16.68 V26.73 Z" fill="#e5dfff"/>
    <path d="M13.31 26.73 A4.21 4.21 0 1 0 21.73 26.73 A4.21 4.21 0 1 0 13.31 26.73 Z" fill="#e5dfff"/>
    <path d="M26.27 24.46 A4.21 4.21 0 1 0 34.69 24.46 A4.21 4.21 0 1 0 26.27 24.46 Z" fill="#e5dfff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.14 26.73 V11.5 L34.69 9.23 V24.46 H30.48 V15.39 L23.03 16.68 V26.73 Z"/>
    <path class="ko" d="M13.31 26.73 A4.21 4.21 0 1 0 21.73 26.73 A4.21 4.21 0 1 0 13.31 26.73 Z"/>
    <path class="ko" d="M26.27 24.46 A4.21 4.21 0 1 0 34.69 24.46 A4.21 4.21 0 1 0 26.27 24.46 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path d="M21.08 26.73 V13.12 L34.04 10.85 V24.46"/>
    <path class="s lt" d="M13.31 26.73 A4.21 4.21 0 1 0 21.73 26.73 A4.21 4.21 0 1 0 13.31 26.73 Z"/>
    <path class="s lt" d="M26.27 24.46 A4.21 4.21 0 1 0 34.69 24.46 A4.21 4.21 0 1 0 26.27 24.46 Z"/>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop" },
    { verb: "ring", part: "mark", pivot: [24, 29.32], amp: 14, cycles: 3, tone: "none", sfx: "music", delay: 150 },
  ],
};
