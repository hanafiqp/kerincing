// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-bell", label: "Message bell", group: "Message actions", story: "Bubble pops, bell rings", color: "#8B6CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#6b55c9" transform="translate(0 1.8)"/>
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#8B6CFF"/>
    <g data-part="mark">
    <path d="M19.45 21.75 V18.03 A4.55 4.55 0 0 1 28.55 18.03 V21.75 L30.03 23.49 A.83 .83 0 0 1 29.41 24.85 H18.59 A.83 .83 0 0 1 17.97 23.49 Z" fill="#e5dfff"/>
    <path d="M22.1 26.29 H25.9 A1.9 1.9 0 0 1 22.1 26.29 Z" fill="#e5dfff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.45 21.75 V18.03 A4.55 4.55 0 0 1 28.55 18.03 V21.75 L30.03 23.49 A.83 .83 0 0 1 29.41 24.85 H18.59 A.83 .83 0 0 1 17.97 23.49 Z"/>
    <path class="ko" d="M22.1 26.29 H25.9 A1.9 1.9 0 0 1 22.1 26.29 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M19.45 21.75 V18.03 A4.55 4.55 0 0 1 28.55 18.03 V21.75 L30.03 23.49 A.83 .83 0 0 1 29.41 24.85 H18.59 A.83 .83 0 0 1 17.97 23.49 Z"/>
    <path class="s lt" d="M22.1 26.29 H25.9 A1.9 1.9 0 0 1 22.1 26.29 Z"/>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop" },
    { part: "mark", verb: "ring", pivot: [24, 19.6], amp: 18, cycles: 3, tone: "none", sfx: "bike-bell", delay: 150 },
  ],
};
