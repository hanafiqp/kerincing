// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "star-arrow-down", label: "Star arrow down", group: "Goals & flags", story: "Star twinkles, arrow darts", color: "#FFB931", accent: "#5B7CFF",
  body: "glass", size: 0.6,
  glass: { front: ["mark"], back: ["star"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="star">
    <path class="sh" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z" fill="#c18e31" transform="translate(0 1.6)"/>
    <path d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z" fill="#FFB931"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.1 35 A8.7 8.7 0 1 0 44.5 35 A8.7 8.7 0 1 0 27.1 35 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M27.1 35 A8.7 8.7 0 1 0 44.5 35 A8.7 8.7 0 1 0 27.1 35 Z" fill="#5B7CFF"/>
    <path d="M35.8 30.9 Q34.35 30.9 34.35 32.35 L34.35 37.25 Q34.35 38.7 35.8 38.7 L35.8 38.7 Q37.25 38.7 37.25 37.25 L37.25 32.35 Q37.25 30.9 35.8 30.9 Z" fill="#fff"/>
    <path d="M39.3 35.4 Q38.27 34.37 37.25 35.4 L36.37 36.28 Q35.8 36.85 35.23 36.28 L34.35 35.4 Q33.33 34.37 32.3 35.4 L32.3 35.4 Q31.27 36.43 32.3 37.45 L35.23 40.38 Q35.8 40.95 36.37 40.38 L39.3 37.45 Q40.33 36.43 39.3 35.4 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="star">
    <path class="gap" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    <path d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.1 35 A8.7 8.7 0 1 0 44.5 35 A8.7 8.7 0 1 0 27.1 35 Z"/>
    <path d="M27.1 35 A8.7 8.7 0 1 0 44.5 35 A8.7 8.7 0 1 0 27.1 35 Z"/>
    <path class="ko" d="M35.8 30.9 Q34.35 30.9 34.35 32.35 L34.35 37.25 Q34.35 38.7 35.8 38.7 L35.8 38.7 Q37.25 38.7 37.25 37.25 L37.25 32.35 Q37.25 30.9 35.8 30.9 Z"/>
    <path class="ko" d="M39.3 35.4 Q38.27 34.37 37.25 35.4 L36.37 36.28 Q35.8 36.85 35.23 36.28 L34.35 35.4 Q33.33 34.37 32.3 35.4 L32.3 35.4 Q31.27 36.43 32.3 37.45 L35.23 40.38 Q35.8 40.95 36.37 40.38 L39.3 37.45 Q40.33 36.43 39.3 35.4 Z"/>
    </g>`,
  line: `
    <g data-part="star">
    <path class="s" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.8" cy="35" r="8.7"/>
    <path d="M35.8 30.9 L35.8 38.7 M39.3 35.4 L35.8 38.9 L32.3 35.4"/>
    </g>`,
  pen: { 0: [17, 7.4] },
  parts: { star: null, mark: null },
  motion: [
    { verb: "ring", part: "star", pivot: [24, 25.6], amp: 10, cycles: 2, tone: "none", sfx: "sparkle" },
    { part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150 },
  ],
};
