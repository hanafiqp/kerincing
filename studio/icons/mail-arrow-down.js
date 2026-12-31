// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mail-arrow-down", label: "Mail arrow down", group: "Mail actions", story: "Flap lifts, arrow darts", color: "#4C8DFF", accent: "#FF8F4A",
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
    <path d="M36.6 29.7 Q35.15 29.7 35.15 31.15 L35.15 36.05 Q35.15 37.5 36.6 37.5 L36.6 37.5 Q38.05 37.5 38.05 36.05 L38.05 31.15 Q38.05 29.7 36.6 29.7 Z" fill="#fff"/>
    <path d="M40.1 34.2 Q39.07 33.17 38.05 34.2 L37.17 35.08 Q36.6 35.65 36.03 35.08 L35.15 34.2 Q34.13 33.17 33.1 34.2 L33.1 34.2 Q32.07 35.23 33.1 36.25 L36.03 39.18 Q36.6 39.75 37.17 39.18 L40.1 36.25 Q41.13 35.23 40.1 34.2 Z" fill="#fff"/>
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
    <path class="ko" d="M36.6 29.7 Q35.15 29.7 35.15 31.15 L35.15 36.05 Q35.15 37.5 36.6 37.5 L36.6 37.5 Q38.05 37.5 38.05 36.05 L38.05 31.15 Q38.05 29.7 36.6 29.7 Z"/>
    <path class="ko" d="M40.1 34.2 Q39.07 33.17 38.05 34.2 L37.17 35.08 Q36.6 35.65 36.03 35.08 L35.15 34.2 Q34.13 33.17 33.1 34.2 L33.1 34.2 Q32.07 35.23 33.1 36.25 L36.03 39.18 Q36.6 39.75 37.17 39.18 L40.1 36.25 Q41.13 35.23 40.1 34.2 Z"/>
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
    <path d="M36.6 29.7 L36.6 37.5 M40.1 34.2 L36.6 37.7 L33.1 34.2"/>
    </g>`,
  pen: { 0: [41.6, 7.4] },
  parts: { mail: null, flap: null, mark: null },
  motion: [
    { verb: "open", part: "flap", hinge: [24, 7.5], mode: "fold", fold: 0.45, hold: 160, material: "paper" },
    { part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150 },
  ],
};
