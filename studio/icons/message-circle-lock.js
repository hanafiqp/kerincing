// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-circle-lock", label: "Message circle lock", group: "Round messages", story: "Bubble pops, lock snaps", color: "#16B8C4",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#148d9e" transform="translate(0 1.7)"/>
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#16B8C4"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M16.71 27.13 V18.32 A7.29 7.29 0 0 1 31.29 18.32 V27.13 H27.44 V18.32 A3.44 3.44 0 0 0 20.56 18.32 V27.13 Z" fill="#cceff2"/>
    </g>
    <path d="M17.95 20.8 H30.05 A3.58 3.58 0 0 1 33.63 24.38 V31.53 A3.58 3.58 0 0 1 30.05 35.11 H17.95 A3.58 3.58 0 0 1 14.37 31.53 V24.38 A3.58 3.58 0 0 1 17.95 20.8 Z" fill="#cceff2"/>
    <path d="M21.8 27.82 A2.2 2.2 0 1 0 26.2 27.82 A2.2 2.2 0 1 0 21.8 27.82 Z" fill="#16B8C4"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="ko" d="M16.71 27.13 V18.32 A7.29 7.29 0 0 1 31.29 18.32 V27.13 H27.44 V18.32 A3.44 3.44 0 0 0 20.56 18.32 V27.13 Z"/>
    </g>
    <path class="ko" d="M17.95 20.8 H30.05 A3.58 3.58 0 0 1 33.63 24.38 V31.53 A3.58 3.58 0 0 1 30.05 35.11 H17.95 A3.58 3.58 0 0 1 14.37 31.53 V24.38 A3.58 3.58 0 0 1 17.95 20.8 Z"/>
    <path d="M21.66 27.82 A2.34 2.34 0 1 0 26.34 27.82 A2.34 2.34 0 1 0 21.66 27.82 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M18.5 23 V18.32 A5.5 5.5 0 0 1 29.5 18.32 V23"/>
    </g>
    <path class="s lt" d="M17.95 20.8 H30.05 A3.58 3.58 0 0 1 33.63 24.38 V31.53 A3.58 3.58 0 0 1 30.05 35.11 H17.95 A3.58 3.58 0 0 1 14.37 31.53 V24.38 A3.58 3.58 0 0 1 17.95 20.8 Z"/>
    <circle class="dot" cx="24" cy="27.82" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { face1: null, mark: "face1", shackle: "mark" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop" },
    { verb: "slide", part: "shackle", by: [0, -4.128], hold: 320, sfx: "latch", delay: 150 },
  ],
};
