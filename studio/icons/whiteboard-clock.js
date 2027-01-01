// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "whiteboard-clock", label: "Whiteboard clock", group: "Desk & paper actions", story: "Board squeaks, hands tick", color: "#4A90FF", accent: "#B98CFF", accent2: "#FF8A3D",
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
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
    </g>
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
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [41, 7.4], 3: "M15.24 32.34 L10.76 44.66", 4: "M32.76 32.34 L37.24 44.66" },
  parts: { base: null, board: "base", legs: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "press", depth: 1.6, sfx: "write", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
