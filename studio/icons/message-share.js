// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-share", label: "Message share", group: "Message actions", story: "Bubble pops, share spreads", color: "#8B6CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#6b55c9" transform="translate(0 1.8)"/>
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#8B6CFF"/>
    <g data-part="mark">
    <path d="M28.7 14.74 Q28.22 13.81 27.28 14.29 L17.73 19.23 Q17.02 19.6 17.73 19.97 L27.28 24.91 Q28.22 25.39 28.7 24.46 L28.7 24.46 Q29.18 23.53 28.25 23.04 L22.3 19.97 Q21.59 19.6 22.3 19.23 L28.25 16.16 Q29.18 15.67 28.7 14.74 Z" fill="#e5dfff"/>
    <path d="M26.19 14.74 A2.51 2.51 0 1 0 31.21 14.74 A2.51 2.51 0 1 0 26.19 14.74 Z" fill="#e5dfff"/>
    <path d="M16.79 19.6 A2.51 2.51 0 1 0 21.81 19.6 A2.51 2.51 0 1 0 16.79 19.6 Z" fill="#e5dfff"/>
    <path d="M26.19 24.46 A2.51 2.51 0 1 0 31.21 24.46 A2.51 2.51 0 1 0 26.19 24.46 Z" fill="#e5dfff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path class="ko" d="M28.7 14.74 Q28.22 13.81 27.28 14.29 L17.73 19.23 Q17.02 19.6 17.73 19.97 L27.28 24.91 Q28.22 25.39 28.7 24.46 L28.7 24.46 Q29.18 23.53 28.25 23.04 L22.3 19.97 Q21.59 19.6 22.3 19.23 L28.25 16.16 Q29.18 15.67 28.7 14.74 Z"/>
    <path class="ko" d="M26.19 14.74 A2.51 2.51 0 1 0 31.21 14.74 A2.51 2.51 0 1 0 26.19 14.74 Z"/>
    <path class="ko" d="M16.79 19.6 A2.51 2.51 0 1 0 21.81 19.6 A2.51 2.51 0 1 0 16.79 19.6 Z"/>
    <path class="ko" d="M26.19 24.46 A2.51 2.51 0 1 0 31.21 24.46 A2.51 2.51 0 1 0 26.19 24.46 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <path d="M28.7 14.74 L19.3 19.6 L28.7 24.46"/>
    <circle class="s lt" cx="28.7" cy="14.74" r="2.26"/>
    <circle class="s lt" cx="19.3" cy="19.6" r="2.26"/>
    <circle class="s lt" cx="28.7" cy="24.46" r="2.26"/>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop" },
    { part: "mark", verb: "pop", scale: 1.2, sfx: "spread", delay: 150 },
  ],
};
