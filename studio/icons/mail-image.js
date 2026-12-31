// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mail-image", label: "Mail image", group: "Mail actions", story: "Flap lifts, picture pops", color: "#4C8DFF", accent: "#FFC83D",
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
    <path class="sh" d="M27.9 33.8 A8.7 8.7 0 1 0 45.3 33.8 A8.7 8.7 0 1 0 27.9 33.8 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.9 33.8 A8.7 8.7 0 1 0 45.3 33.8 A8.7 8.7 0 1 0 27.9 33.8 Z" fill="#FFC83D"/>
    <path d="M33.5 30 H39.7 A1.5 1.5 0 0 1 41.2 31.5 V36.1 A1.5 1.5 0 0 1 39.7 37.6 H33.5 A1.5 1.5 0 0 1 32 36.1 V31.5 A1.5 1.5 0 0 1 33.5 30 Z M37.55 32.2 A.95 .95 0 1 0 39.45 32.2 A.95 .95 0 1 0 37.55 32.2 Z M39.5 35.5 Q40.03 35.01 39.54 34.48 L38.52 33.38 Q38.25 33.08 37.95 33.35 L37.52 33.73 Q37.23 34 36.94 33.72 L35.82 32.59 Q35.54 32.31 35.29 32.63 L33.58 34.78 Q33.13 35.35 33.7 35.8 L33.7 35.8 Q34.27 36.25 34.72 35.68 L35.41 34.8 Q35.66 34.49 35.95 34.77 L36.89 35.72 Q37.17 36 37.47 35.73 L37.86 35.38 Q38.15 35.12 38.43 35.41 L38.56 35.55 Q38.97 35.99 39.41 35.59 Z" fill="#fff"/>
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
    <path class="ko" d="M33.5 30 H39.7 A1.5 1.5 0 0 1 41.2 31.5 V36.1 A1.5 1.5 0 0 1 39.7 37.6 H33.5 A1.5 1.5 0 0 1 32 36.1 V31.5 A1.5 1.5 0 0 1 33.5 30 Z M37.55 32.2 A.95 .95 0 1 0 39.45 32.2 A.95 .95 0 1 0 37.55 32.2 Z M39.5 35.5 Q40.03 35.01 39.54 34.48 L38.52 33.38 Q38.25 33.08 37.95 33.35 L37.52 33.73 Q37.23 34 36.94 33.72 L35.82 32.59 Q35.54 32.31 35.29 32.63 L33.58 34.78 Q33.13 35.35 33.7 35.8 L33.7 35.8 Q34.27 36.25 34.72 35.68 L35.41 34.8 Q35.66 34.49 35.95 34.77 L36.89 35.72 Q37.17 36 37.47 35.73 L37.86 35.38 Q38.15 35.12 38.43 35.41 L38.56 35.55 Q38.97 35.99 39.41 35.59 Z"/>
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
    <path class="s lt" d="M33.5 30 H39.7 A1.5 1.5 0 0 1 41.2 31.5 V36.1 A1.5 1.5 0 0 1 39.7 37.6 H33.5 A1.5 1.5 0 0 1 32 36.1 V31.5 A1.5 1.5 0 0 1 33.5 30 Z"/>
    <path class="s" d="M37.55 32.2 A.95 .95 0 1 0 39.45 32.2 A.95 .95 0 1 0 37.55 32.2 Z"/>
    <path d="M33.7 35.8 L35.6 33.4 L37.2 35 L38.2 34.1 L39.5 35.5"/>
    </g>`,
  pen: { 0: [41.6, 7.4] },
  parts: { mail: null, flap: null, mark: null },
  motion: [
    { verb: "open", part: "flap", hinge: [24, 7.5], mode: "fold", fold: 0.45, hold: 160, material: "paper" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "shutter", delay: 150 },
  ],
};
