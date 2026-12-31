// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mail-arrow-up", label: "Mail arrow up", group: "Mail actions", story: "Flap lifts, arrow darts", color: "#4C8DFF", accent: "#2FC274",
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
    <path class="sh" d="M27.9 33.8 A8.7 8.7 0 1 0 45.3 33.8 A8.7 8.7 0 1 0 27.9 33.8 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M27.9 33.8 A8.7 8.7 0 1 0 45.3 33.8 A8.7 8.7 0 1 0 27.9 33.8 Z" fill="#2FC274"/>
    <path d="M36.6 37.9 Q38.05 37.9 38.05 36.45 L38.05 31.55 Q38.05 30.1 36.6 30.1 L36.6 30.1 Q35.15 30.1 35.15 31.55 L35.15 36.45 Q35.15 37.9 36.6 37.9 Z" fill="#fff"/>
    <path d="M33.1 33.4 Q34.13 34.43 35.15 33.4 L36.03 32.52 Q36.6 31.95 37.17 32.52 L38.05 33.4 Q39.07 34.43 40.1 33.4 L40.1 33.4 Q41.13 32.37 40.1 31.35 L37.17 28.42 Q36.6 27.85 36.03 28.42 L33.1 31.35 Q32.07 32.37 33.1 33.4 Z" fill="#fff"/>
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
    <path class="ko" d="M36.6 37.9 Q38.05 37.9 38.05 36.45 L38.05 31.55 Q38.05 30.1 36.6 30.1 L36.6 30.1 Q35.15 30.1 35.15 31.55 L35.15 36.45 Q35.15 37.9 36.6 37.9 Z"/>
    <path class="ko" d="M33.1 33.4 Q34.13 34.43 35.15 33.4 L36.03 32.52 Q36.6 31.95 37.17 32.52 L38.05 33.4 Q39.07 34.43 40.1 33.4 L40.1 33.4 Q41.13 32.37 40.1 31.35 L37.17 28.42 Q36.6 27.85 36.03 28.42 L33.1 31.35 Q32.07 32.37 33.1 33.4 Z"/>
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
    <path d="M36.6 37.9 L36.6 30.1 M33.1 33.4 L36.6 29.9 L40.1 33.4"/>
    </g>`,
  pen: { 0: [41.6, 7.4] },
  parts: { mail: null, flap: null, mark: null },
  motion: [
    { verb: "open", part: "flap", hinge: [24, 7.5], mode: "fold", fold: 0.45, hold: 160, material: "paper" },
    { part: "mark", verb: "slide", by: [0, -3.4], hold: 70, sfx: "rise", delay: 150 },
  ],
};
