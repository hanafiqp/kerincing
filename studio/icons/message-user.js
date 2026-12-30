// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-user", label: "Message user", group: "Messages", story: "Bubble pops, face nods", color: "#8B6CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#6b55c9" transform="translate(0 1.8)"/>
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#8B6CFF"/>
    <g data-part="mark">
    <path d="M13.11 30.83 V29.13 A8.16 8.16 0 0 1 21.28 21.64 H26.72 A8.16 8.16 0 0 1 34.89 29.13 V30.83 Z" fill="#e5dfff"/>
    <g data-part="face">
    <path d="M18.39 13.82 A5.61 5.61 0 1 0 29.61 13.82 A5.61 5.61 0 1 0 18.39 13.82 Z" fill="#e5dfff"/>
    </g>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="ko" d="M13.11 30.83 V29.13 A8.16 8.16 0 0 1 21.28 21.64 H26.72 A8.16 8.16 0 0 1 34.89 29.13 V30.83 Z"/>
    <g data-part="face">
    <path class="ko" d="M18.39 13.82 A5.61 5.61 0 1 0 29.61 13.82 A5.61 5.61 0 1 0 18.39 13.82 Z"/>
    </g>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M13.11 30.83 V29.13 A8.16 8.16 0 0 1 21.28 21.64 H26.72 A8.16 8.16 0 0 1 34.89 29.13 V30.83 Z"/>
    <g data-part="face">
    <path class="s lt" d="M18.39 13.82 A5.61 5.61 0 1 0 29.61 13.82 A5.61 5.61 0 1 0 18.39 13.82 Z"/>
    </g>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { bubble: null, mark: "bubble", face: "mark" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop" },
    { verb: "ring", part: "face", pivot: [24, 19.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
