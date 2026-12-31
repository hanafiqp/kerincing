// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-phone", label: "Message phone", group: "Message actions", story: "Bubble pops, phone rings", color: "#8B6CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#6b55c9" transform="translate(0 1.8)"/>
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#8B6CFF"/>
    <g data-part="mark">
    <path d="M19.55 12.84 H21 A1.39 1.39 0 0 1 22.33 13.85 L22.95 16.12 A1.39 1.39 0 0 1 22.54 17.51 L21.42 18.48 A9.06 9.06 0 0 0 25.12 22.18 L26.09 21.06 A1.39 1.39 0 0 1 27.48 20.65 L29.75 21.27 A1.39 1.39 0 0 1 30.76 22.6 V24.05 A2.3 2.3 0 0 1 28.33 26.36 C22.27 25.93 17.67 21.33 17.24 15.27 A2.3 2.3 0 0 1 19.55 12.84 Z" fill="#e5dfff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.55 12.84 H21 A1.39 1.39 0 0 1 22.33 13.85 L22.95 16.12 A1.39 1.39 0 0 1 22.54 17.51 L21.42 18.48 A9.06 9.06 0 0 0 25.12 22.18 L26.09 21.06 A1.39 1.39 0 0 1 27.48 20.65 L29.75 21.27 A1.39 1.39 0 0 1 30.76 22.6 V24.05 A2.3 2.3 0 0 1 28.33 26.36 C22.27 25.93 17.67 21.33 17.24 15.27 A2.3 2.3 0 0 1 19.55 12.84 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M19.55 12.84 H21 A1.39 1.39 0 0 1 22.33 13.85 L22.95 16.12 A1.39 1.39 0 0 1 22.54 17.51 L21.42 18.48 A9.06 9.06 0 0 0 25.12 22.18 L26.09 21.06 A1.39 1.39 0 0 1 27.48 20.65 L29.75 21.27 A1.39 1.39 0 0 1 30.76 22.6 V24.05 A2.3 2.3 0 0 1 28.33 26.36 C22.27 25.93 17.67 21.33 17.24 15.27 A2.3 2.3 0 0 1 19.55 12.84 Z"/>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop" },
    { part: "mark", verb: "ring", pivot: [24, 19.6], amp: 14, cycles: 3, tone: "none", style: "rattle", sfx: "phone-ring", delay: 150 },
  ],
};
