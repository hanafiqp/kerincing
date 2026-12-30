// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-question", label: "Message question", group: "Messages", story: "Bubble pops, question tilts", color: "#8B6CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#6b55c9" transform="translate(0 1.8)"/>
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#8B6CFF"/>
    <g data-part="mark">
    <path d="M23.15 19.92 A1.75 1.75 0 0 1 26.4 21.22 L25.62 23.17 A1.75 1.75 0 0 1 22.38 21.87 Z" fill="#e5dfff"/>
    <path d="M17.49 14.76 A6.61 6.61 0 1 1 26.26 22.12 L25.06 18.83 A3.11 3.11 0 1 0 20.94 15.37 Z" fill="#e5dfff"/>
    <path d="M21.97 27.96 A2.03 2.03 0 1 0 26.03 27.96 A2.03 2.03 0 1 0 21.97 27.96 Z" fill="#e5dfff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="ko" d="M23.15 19.92 A1.75 1.75 0 0 1 26.4 21.22 L25.62 23.17 A1.75 1.75 0 0 1 22.38 21.87 Z"/>
    <path class="ko" d="M17.49 14.76 A6.61 6.61 0 1 1 26.26 22.12 L25.06 18.83 A3.11 3.11 0 1 0 20.94 15.37 Z"/>
    <path class="ko" d="M21.97 27.96 A2.03 2.03 0 1 0 26.03 27.96 A2.03 2.03 0 1 0 21.97 27.96 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path d="M19.21 15.06 A4.86 4.86 0 1 1 25.66 20.47 L24 22.52"/>
    <circle class="dot" cx="24" cy="27.96" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop" },
    { verb: "ring", part: "mark", pivot: [24, 27.376], amp: 18, cycles: 2, tone: "none", sfx: "query", delay: 150 },
  ],
};
