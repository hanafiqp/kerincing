// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-clock", label: "Message clock", group: "Messages", story: "Bubble pops, hands tick", color: "#8B6CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#6b55c9" transform="translate(0 1.8)"/>
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#8B6CFF"/>
    <g data-part="mark">
    <path d="M13.31 19.6 A10.69 10.69 0 1 0 34.69 19.6 A10.69 10.69 0 1 0 13.31 19.6 Z" fill="#e5dfff"/>
    <g data-part="hands">
    <path d="M25.1 19.6 A1.1 1.1 0 0 1 22.9 19.6 L22.9 14.04 A1.1 1.1 0 0 1 25.1 14.04 Z" fill="#6b55c9"/>
    <path d="M23.49 20.57 A1.1 1.1 0 0 1 24.51 18.63 L28.58 20.76 A1.1 1.1 0 0 1 27.55 22.71 Z" fill="#6b55c9"/>
    </g>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="ko" d="M13.31 19.6 A10.69 10.69 0 1 0 34.69 19.6 A10.69 10.69 0 1 0 13.31 19.6 Z"/>
    <g data-part="hands">
    <path d="M25.5 19.6 A1.5 1.5 0 0 1 22.5 19.6 L22.5 14.04 A1.5 1.5 0 0 1 25.5 14.04 Z"/>
    <path d="M23.3 20.93 A1.5 1.5 0 0 1 24.7 18.27 L28.76 20.41 A1.5 1.5 0 0 1 27.36 23.07 Z"/>
    </g>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <circle class="s lt" cx="24" cy="19.6" r="10.69"/>
    <g data-part="hands">
    <path d="M24 14.04 V19.6 L28.06 21.74"/>
    </g>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { bubble: null, mark: "bubble", hands: "mark" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop" },
    { verb: "spin", part: "hands", pivot: [24, 19.6], style: "tick", step: 90, steps: 4, delay: 150 },
  ],
};
