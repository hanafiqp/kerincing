// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "lock-circle", label: "Lock circle", group: "Basic circles", story: "Button swells, lock snaps", color: "#FFAE1F",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c18623" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M16.71 28.13 V19.32 A7.29 7.29 0 0 1 31.29 19.32 V28.13 H27.44 V19.32 A3.44 3.44 0 0 0 20.56 19.32 V28.13 Z" fill="#ffedce"/>
    </g>
    <path d="M17.95 21.8 H30.05 A3.58 3.58 0 0 1 33.63 25.38 V32.53 A3.58 3.58 0 0 1 30.05 36.11 H17.95 A3.58 3.58 0 0 1 14.37 32.53 V25.38 A3.58 3.58 0 0 1 17.95 21.8 Z" fill="#ffedce"/>
    <path d="M21.8 28.82 A2.2 2.2 0 1 0 26.2 28.82 A2.2 2.2 0 1 0 21.8 28.82 Z" fill="#FFAE1F"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="ko" d="M16.71 28.13 V19.32 A7.29 7.29 0 0 1 31.29 19.32 V28.13 H27.44 V19.32 A3.44 3.44 0 0 0 20.56 19.32 V28.13 Z"/>
    </g>
    <path class="ko" d="M17.95 21.8 H30.05 A3.58 3.58 0 0 1 33.63 25.38 V32.53 A3.58 3.58 0 0 1 30.05 36.11 H17.95 A3.58 3.58 0 0 1 14.37 32.53 V25.38 A3.58 3.58 0 0 1 17.95 21.8 Z"/>
    <path d="M21.66 28.82 A2.34 2.34 0 1 0 26.34 28.82 A2.34 2.34 0 1 0 21.66 28.82 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M18.5 24 V19.32 A5.5 5.5 0 0 1 29.5 19.32 V24"/>
    </g>
    <path class="s lt" d="M17.95 21.8 H30.05 A3.58 3.58 0 0 1 33.63 25.38 V32.53 A3.58 3.58 0 0 1 30.05 36.11 H17.95 A3.58 3.58 0 0 1 14.37 32.53 V25.38 A3.58 3.58 0 0 1 17.95 21.8 Z"/>
    <circle class="dot" cx="24" cy="28.82" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1", shackle: "mark" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { verb: "slide", part: "shackle", by: [0, -4.128], hold: 320, sfx: "latch", delay: 150 },
  ],
};
