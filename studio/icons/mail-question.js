// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mail-question", label: "Mail question", group: "Mail actions", story: "Flap lifts, question tilts", color: "#4C8DFF", accent: "#FFC83D",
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
    <path d="M35.65 33.76 A1.45 1.45 0 0 1 38.35 34.84 L37.95 35.84 A1.45 1.45 0 0 1 35.25 34.76 Z" fill="#fff"/>
    <path d="M32.71 31.21 A3.95 3.95 0 1 1 37.95 35.61 L36.96 32.89 A1.05 1.05 0 1 0 35.57 31.72 Z" fill="#fff"/>
    <path d="M34.92 38.1 A1.68 1.68 0 1 0 38.28 38.1 A1.68 1.68 0 1 0 34.92 38.1 Z" fill="#fff"/>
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
    <path class="ko" d="M35.65 33.76 A1.45 1.45 0 0 1 38.35 34.84 L37.95 35.84 A1.45 1.45 0 0 1 35.25 34.76 Z"/>
    <path class="ko" d="M32.71 31.21 A3.95 3.95 0 1 1 37.95 35.61 L36.96 32.89 A1.05 1.05 0 1 0 35.57 31.72 Z"/>
    <path class="ko" d="M34.92 38.1 A1.68 1.68 0 1 0 38.28 38.1 A1.68 1.68 0 1 0 34.92 38.1 Z"/>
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
    <path d="M34.14 31.47 A2.5 2.5 0 1 1 37.46 34.25 L36.6 35.3"/>
    <circle class="dot" cx="36.6" cy="38.1" r="1.4"/>
    </g>`,
  pen: { 0: [41.6, 7.4] },
  parts: { mail: null, flap: null, mark: null },
  motion: [
    { verb: "open", part: "flap", hinge: [24, 7.5], mode: "fold", fold: 0.45, hold: 160, material: "paper" },
    { verb: "ring", part: "mark", pivot: [36.6, 37.8], amp: 18, cycles: 2, tone: "none", sfx: "query", delay: 150 },
  ],
};
