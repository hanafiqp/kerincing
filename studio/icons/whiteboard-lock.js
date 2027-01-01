// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "whiteboard-lock", label: "Whiteboard lock", group: "Desk & paper actions", story: "Board squeaks, lock snaps", color: "#4A90FF", accent: "#FFC83D", accent2: "#FF8A3D",
  body: "plastic", size: 1.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="board">
    <path class="sh" d="M7.4 4 H40.6 A4 4 0 0 1 44.6 8 V29 A4 4 0 0 1 40.6 33 H7.4 A4 4 0 0 1 3.4 29 V8 A4 4 0 0 1 7.4 4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M7.4 4 H40.6 A4 4 0 0 1 44.6 8 V29 A4 4 0 0 1 40.6 33 H7.4 A4 4 0 0 1 3.4 29 V8 A4 4 0 0 1 7.4 4 Z" fill="#4A90FF"/>
    <path d="M10 8.4 H38 A2 2 0 0 1 40 10.4 V26.4 A2 2 0 0 1 38 28.4 H10 A2 2 0 0 1 8 26.4 V10.4 A2 2 0 0 1 10 8.4 Z" fill="#d7e7ff"/>
    <path d="M13 22.6 L19 15.6 L25 21 L34 13" fill="none" stroke="#3b70c9" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="legs">
    <path class="sh" d="M12.93 32.25 A2.2 2.2 0 0 1 17.07 33.75 L13.07 44.75 A2.2 2.2 0 0 1 8.93 43.25 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M12.93 32.25 A2.2 2.2 0 0 1 17.07 33.75 L13.07 44.75 A2.2 2.2 0 0 1 8.93 43.25 Z" fill="#FF8A3D"/>
    <path class="sh" d="M30.93 33.75 A2.2 2.2 0 0 1 35.07 32.25 L39.07 43.25 A2.2 2.2 0 0 1 34.93 44.75 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M30.93 33.75 A2.2 2.2 0 0 1 35.07 32.25 L39.07 43.25 A2.2 2.2 0 0 1 34.93 44.75 Z" fill="#FF8A3D"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="sh" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z" fill="#FFC83D"/>
    </g>
    <path class="sh" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z" fill="#FFC83D"/>
    <path d="M34 38.1 A1.6 1.6 0 1 0 37.2 38.1 A1.6 1.6 0 1 0 34 38.1 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="board">
    <path class="gap" d="M7.4 4 H40.6 A4 4 0 0 1 44.6 8 V29 A4 4 0 0 1 40.6 33 H7.4 A4 4 0 0 1 3.4 29 V8 A4 4 0 0 1 7.4 4 Z"/>
    <path d="M7.4 4 H40.6 A4 4 0 0 1 44.6 8 V29 A4 4 0 0 1 40.6 33 H7.4 A4 4 0 0 1 3.4 29 V8 A4 4 0 0 1 7.4 4 Z"/>
    <path class="ko" d="M10 8.4 H38 A2 2 0 0 1 40 10.4 V26.4 A2 2 0 0 1 38 28.4 H10 A2 2 0 0 1 8 26.4 V10.4 A2 2 0 0 1 10 8.4 Z"/>
    <path d="M13.08 22.67 Q14.07 23.51 14.91 22.53 L18.61 18.21 Q19.13 17.61 19.72 18.14 L24.4 22.35 Q24.99 22.88 25.59 22.35 L33.96 14.91 Q34.93 14.05 34.07 13.08 L33.93 12.92 Q33.07 11.95 32.1 12.81 L25.6 18.58 Q25.01 19.12 24.41 18.58 L19.46 14.13 Q18.87 13.59 18.35 14.2 L12.78 20.7 Q11.93 21.69 12.92 22.53 Z"/>
    </g>
    <g data-part="legs">
    <path class="gap" d="M12.93 32.25 A2.2 2.2 0 0 1 17.07 33.75 L13.07 44.75 A2.2 2.2 0 0 1 8.93 43.25 Z"/>
    <path d="M12.93 32.25 A2.2 2.2 0 0 1 17.07 33.75 L13.07 44.75 A2.2 2.2 0 0 1 8.93 43.25 Z"/>
    <path class="gap" d="M30.93 33.75 A2.2 2.2 0 0 1 35.07 32.25 L39.07 43.25 A2.2 2.2 0 0 1 34.93 44.75 Z"/>
    <path d="M30.93 33.75 A2.2 2.2 0 0 1 35.07 32.25 L39.07 43.25 A2.2 2.2 0 0 1 34.93 44.75 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="gap" d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    <path d="M30.3 37.6 V31.2 A5.3 5.3 0 0 1 40.9 31.2 V37.6 H38.1 V31.2 A2.5 2.5 0 0 0 33.1 31.2 V37.6 Z"/>
    </g>
    <path class="gap" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <path class="ko" d="M33.9 38.1 A1.7 1.7 0 1 0 37.3 38.1 A1.7 1.7 0 1 0 33.9 38.1 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="board">
    <path class="s" d="M7.4 4 H40.6 A4 4 0 0 1 44.6 8 V29 A4 4 0 0 1 40.6 33 H7.4 A4 4 0 0 1 3.4 29 V8 A4 4 0 0 1 7.4 4 Z"/>
    <path class="s lt" d="M10 8.4 H38 A2 2 0 0 1 40 10.4 V26.4 A2 2 0 0 1 38 28.4 H10 A2 2 0 0 1 8 26.4 V10.4 A2 2 0 0 1 10 8.4 Z"/>
    <path d="M13 22.6 L19 15.6 L25 21 L34 13"/>
    </g>
    <g data-part="legs">
    <path class="s a2" d="M12.93 32.25 A2.2 2.2 0 0 1 17.07 33.75 L13.07 44.75 A2.2 2.2 0 0 1 8.93 43.25 Z"/>
    <path class="s a2" d="M30.93 33.75 A2.2 2.2 0 0 1 35.07 32.25 L39.07 43.25 A2.2 2.2 0 0 1 34.93 44.75 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M31.6 34.6 V31.2 A4 4 0 0 1 39.6 31.2 V34.6"/>
    </g>
    <path class="s ac" d="M31.2 33 H40 A2.6 2.6 0 0 1 42.6 35.6 V40.8 A2.6 2.6 0 0 1 40 43.4 H31.2 A2.6 2.6 0 0 1 28.6 40.8 V35.6 A2.6 2.6 0 0 1 31.2 33 Z"/>
    <circle class="dot" cx="35.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [41, 7.4], 3: "M15.24 32.34 L10.76 44.66", 4: "M32.76 32.34 L37.24 44.66" },
  parts: { base: null, board: "base", legs: "base", mark: null, shackle: "mark" },
  motion: [
    { verb: "press", depth: 1.6, sfx: "write", part: "base" },
    { verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150 },
  ],
};
