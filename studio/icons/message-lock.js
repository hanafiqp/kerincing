// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-lock", label: "Message lock", group: "Messages", story: "Bubble pops, lock snaps", color: "#8B6CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#6b55c9" transform="translate(0 1.8)"/>
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z" fill="#8B6CFF"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M16.62 23.78 V14.86 A7.38 7.38 0 0 1 31.38 14.86 V23.78 H27.48 V14.86 A3.48 3.48 0 0 0 20.52 14.86 V23.78 Z" fill="#e5dfff"/>
    </g>
    <path d="M17.87 17.37 H30.13 A3.62 3.62 0 0 1 33.75 20.99 V28.24 A3.62 3.62 0 0 1 30.13 31.86 H17.87 A3.62 3.62 0 0 1 14.25 28.24 V20.99 A3.62 3.62 0 0 1 17.87 17.37 Z" fill="#e5dfff"/>
    <path d="M21.77 24.48 A2.23 2.23 0 1 0 26.23 24.48 A2.23 2.23 0 1 0 21.77 24.48 Z" fill="#8B6CFF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="ko" d="M16.62 23.78 V14.86 A7.38 7.38 0 0 1 31.38 14.86 V23.78 H27.48 V14.86 A3.48 3.48 0 0 0 20.52 14.86 V23.78 Z"/>
    </g>
    <path class="ko" d="M17.87 17.37 H30.13 A3.62 3.62 0 0 1 33.75 20.99 V28.24 A3.62 3.62 0 0 1 30.13 31.86 H17.87 A3.62 3.62 0 0 1 14.25 28.24 V20.99 A3.62 3.62 0 0 1 17.87 17.37 Z"/>
    <path d="M21.63 24.48 A2.37 2.37 0 1 0 26.37 24.48 A2.37 2.37 0 1 0 21.63 24.48 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M15 5 H33 A10 10 0 0 1 43 15 V24 A10 10 0 0 1 33 34 H21 L13.6 41 A1.5 1.5 0 0 1 11.1 39.8 L11.6 33.2 A10 10 0 0 1 5 24 V15 A10 10 0 0 1 15 5 Z"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M18.43 19.6 V14.86 A5.57 5.57 0 0 1 29.57 14.86 V19.6"/>
    </g>
    <path class="s lt" d="M17.87 17.37 H30.13 A3.62 3.62 0 0 1 33.75 20.99 V28.24 A3.62 3.62 0 0 1 30.13 31.86 H17.87 A3.62 3.62 0 0 1 14.25 28.24 V20.99 A3.62 3.62 0 0 1 17.87 17.37 Z"/>
    <circle class="dot" cx="24" cy="24.48" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [32, 7.4] },
  parts: { bubble: null, mark: "bubble", shackle: "mark" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop" },
    { verb: "slide", part: "shackle", by: [0, -4.1796], hold: 320, sfx: "latch", delay: 150 },
  ],
};
