// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-square-lock", label: "Message square lock", group: "Basic messages", story: "Bubble swells, lock snaps", color: "#16B8A6",
  body: "ui", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#148d87" transform="translate(0 1.8)"/>
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#16B8A6"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M17.16 23.67 V15.41 A6.84 6.84 0 0 1 30.84 15.41 V23.67 H27.23 V15.41 A3.23 3.23 0 0 0 20.77 15.41 V23.67 Z" fill="#ccefeb"/>
    </g>
    <path d="M18.32 17.74 H29.68 A3.35 3.35 0 0 1 33.03 21.09 V27.8 A3.35 3.35 0 0 1 29.68 31.15 H18.32 A3.35 3.35 0 0 1 14.97 27.8 V21.09 A3.35 3.35 0 0 1 18.32 17.74 Z" fill="#ccefeb"/>
    <path d="M21.94 24.32 A2.06 2.06 0 1 0 26.06 24.32 A2.06 2.06 0 1 0 21.94 24.32 Z" fill="#16B8A6"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="ko" d="M17.16 23.67 V15.41 A6.84 6.84 0 0 1 30.84 15.41 V23.67 H27.23 V15.41 A3.23 3.23 0 0 0 20.77 15.41 V23.67 Z"/>
    </g>
    <path class="ko" d="M18.32 17.74 H29.68 A3.35 3.35 0 0 1 33.03 21.09 V27.8 A3.35 3.35 0 0 1 29.68 31.15 H18.32 A3.35 3.35 0 0 1 14.97 27.8 V21.09 A3.35 3.35 0 0 1 18.32 17.74 Z"/>
    <path d="M21.81 24.32 A2.19 2.19 0 1 0 26.19 24.32 A2.19 2.19 0 1 0 21.81 24.32 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M18.84 19.8 V15.41 A5.16 5.16 0 0 1 29.16 15.41 V19.8"/>
    </g>
    <path class="s lt" d="M18.32 17.74 H29.68 A3.35 3.35 0 0 1 33.03 21.09 V27.8 A3.35 3.35 0 0 1 29.68 31.15 H18.32 A3.35 3.35 0 0 1 14.97 27.8 V21.09 A3.35 3.35 0 0 1 18.32 17.74 Z"/>
    <circle class="dot" cx="24" cy="24.32" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [38.6, 7.4] },
  parts: { bubble: null, mark: "bubble", shackle: "mark" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "touch" },
    { verb: "slide", part: "shackle", by: [0, -3.87], hold: 320, sfx: "latch", delay: 150 },
  ],
};
