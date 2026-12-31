// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mail-pin", label: "Mail pin", group: "Mail actions", story: "Flap lifts, pin is pushed in", color: "#4C8DFF", accent: "#FF8F4A",
  body: "paper", size: 0.6,
  glass: { front: ["flap", "mark"], back: ["mail"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="mail">
    <path class="sh" d="M8 7.5 H40 A4 4 0 0 1 44 11.5 V32.5 A4 4 0 0 1 40 36.5 H8 A4 4 0 0 1 4 32.5 V11.5 A4 4 0 0 1 8 7.5 Z" fill="#3c6ec9" transform="translate(0 1.6)"/>
    <path d="M8 7.5 H40 A4 4 0 0 1 44 11.5 V32.5 A4 4 0 0 1 40 36.5 H8 A4 4 0 0 1 4 32.5 V11.5 A4 4 0 0 1 8 7.5 Z" fill="#4C8DFF"/>
    </g>
    <g data-part="flap">
    <path d="M8 7.5 H40 Q44 7.5 41.6 9.9 L27.4 22.1 A5.2 5.2 0 0 1 20.6 22.1 L6.4 9.9 Q4 7.5 8 7.5 Z" fill="#77a8ff"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.9 33.8 A8.7 8.7 0 1 0 45.3 33.8 A8.7 8.7 0 1 0 27.9 33.8 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M27.9 33.8 A8.7 8.7 0 1 0 45.3 33.8 A8.7 8.7 0 1 0 27.9 33.8 Z" fill="#FF8F4A"/>
    <path d="M36.6 35.4 Q35.73 35.4 35.73 36.27 L35.73 37.53 Q35.73 38.4 36.6 38.4 L36.6 38.4 Q37.47 38.4 37.47 37.53 L37.47 36.27 Q37.47 35.4 36.6 35.4 Z" fill="#fff"/>
    <path d="M34.33 29.79 Q34.2 29.2 34.8 29.2 L38.4 29.2 Q39 29.2 38.87 29.79 L38.39 32.01 Q38.3 32.4 38.49 32.75 L39.51 34.58 Q39.8 35.1 39.2 35.1 L34 35.1 Q33.4 35.1 33.69 34.58 L34.71 32.75 Q34.9 32.4 34.81 32.01 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="mail">
    <path d="M8 7.5 H40 A4 4 0 0 1 44 11.5 V32.5 A4 4 0 0 1 40 36.5 H8 A4 4 0 0 1 4 32.5 V11.5 A4 4 0 0 1 8 7.5 Z"/>
    </g>
    <g data-part="flap">
    <path class="gap" d="M8 7.5 H40 Q44 7.5 41.6 9.9 L27.4 22.1 A5.2 5.2 0 0 1 20.6 22.1 L6.4 9.9 Q4 7.5 8 7.5 Z"/>
    <path d="M8 7.5 H40 Q44 7.5 41.6 9.9 L27.4 22.1 A5.2 5.2 0 0 1 20.6 22.1 L6.4 9.9 Q4 7.5 8 7.5 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.9 33.8 A8.7 8.7 0 1 0 45.3 33.8 A8.7 8.7 0 1 0 27.9 33.8 Z"/>
    <path d="M27.9 33.8 A8.7 8.7 0 1 0 45.3 33.8 A8.7 8.7 0 1 0 27.9 33.8 Z"/>
    <path class="ko" d="M36.6 35.4 Q35.73 35.4 35.73 36.27 L35.73 37.53 Q35.73 38.4 36.6 38.4 L36.6 38.4 Q37.47 38.4 37.47 37.53 L37.47 36.27 Q37.47 35.4 36.6 35.4 Z"/>
    <path class="ko" d="M34.33 29.79 Q34.2 29.2 34.8 29.2 L38.4 29.2 Q39 29.2 38.87 29.79 L38.39 32.01 Q38.3 32.4 38.49 32.75 L39.51 34.58 Q39.8 35.1 39.2 35.1 L34 35.1 Q33.4 35.1 33.69 34.58 L34.71 32.75 Q34.9 32.4 34.81 32.01 Z"/>
    </g>`,
  line: `
    <g data-part="mail">
    <path class="s" d="M8 7.5 H40 A4 4 0 0 1 44 11.5 V32.5 A4 4 0 0 1 40 36.5 H8 A4 4 0 0 1 4 32.5 V11.5 A4 4 0 0 1 8 7.5 Z"/>
    </g>
    <g data-part="flap">
    <path class="s" d="M8 7.5 H40 Q44 7.5 41.6 9.9 L27.4 22.1 A5.2 5.2 0 0 1 20.6 22.1 L6.4 9.9 Q4 7.5 8 7.5 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="36.6" cy="33.8" r="8.7"/>
    <path class="s lt" d="M34.33 29.79 Q34.2 29.2 34.8 29.2 L38.4 29.2 Q39 29.2 38.87 29.79 L38.39 32.01 Q38.3 32.4 38.49 32.75 L39.51 34.58 Q39.8 35.1 39.2 35.1 L34 35.1 Q33.4 35.1 33.69 34.58 L34.71 32.75 Q34.9 32.4 34.81 32.01 Z"/>
    <path d="M36.6 35.4 L36.6 38.4"/>
    </g>`,
  pen: { 0: [41.6, 7.4] },
  parts: { mail: null, flap: null, mark: null },
  motion: [
    { verb: "open", part: "flap", hinge: [24, 7.5], mode: "fold", fold: 0.45, hold: 160, material: "paper" },
    { part: "mark", verb: "press", depth: 1.8, sfx: "latch", delay: 150 },
  ],
};
