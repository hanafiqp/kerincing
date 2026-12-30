// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-warning", label: "Message warning", group: "Messages", story: "Bubble pops, warning wobbles", color: "#8B6CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#6b55c9" transform="translate(0 1.8)"/>
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#8B6CFF"/>
    <g data-part="mark">
    <path d="M22.25 11.44 A1.75 1.75 0 0 1 25.75 11.44 L25.75 20.96 A1.75 1.75 0 0 1 22.25 20.96 Z" fill="#e5dfff"/>
    <path d="M21.97 27.38 A2.03 2.03 0 1 0 26.03 27.38 A2.03 2.03 0 1 0 21.97 27.38 Z" fill="#e5dfff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="ko" d="M22.25 11.44 A1.75 1.75 0 0 1 25.75 11.44 L25.75 20.96 A1.75 1.75 0 0 1 22.25 20.96 Z"/>
    <path class="ko" d="M21.97 27.38 A2.03 2.03 0 1 0 26.03 27.38 A2.03 2.03 0 1 0 21.97 27.38 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path d="M24 11.44 L24 20.96"/>
    <circle class="dot" cx="24" cy="27.38" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop" },
    { verb: "ring", part: "mark", pivot: [24, 29.32], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150 },
  ],
};
