// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "star-arrow-up", label: "Star arrow up", group: "Goals & flags", story: "Star twinkles, arrow darts", color: "#FFB931", accent: "#2FC274",
  body: "glass", size: 0.6,
  glass: { front: ["mark"], back: ["star"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="star">
    <path class="sh" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z" fill="#c18e31" transform="translate(0 1.6)"/>
    <path d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z" fill="#FFB931"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.1 35 A8.7 8.7 0 1 0 44.5 35 A8.7 8.7 0 1 0 27.1 35 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M27.1 35 A8.7 8.7 0 1 0 44.5 35 A8.7 8.7 0 1 0 27.1 35 Z" fill="#2FC274"/>
    <path d="M35.8 39.1 Q37.25 39.1 37.25 37.65 L37.25 32.75 Q37.25 31.3 35.8 31.3 L35.8 31.3 Q34.35 31.3 34.35 32.75 L34.35 37.65 Q34.35 39.1 35.8 39.1 Z" fill="#fff"/>
    <path d="M32.3 34.6 Q33.33 35.63 34.35 34.6 L35.23 33.72 Q35.8 33.15 36.37 33.72 L37.25 34.6 Q38.27 35.63 39.3 34.6 L39.3 34.6 Q40.33 33.57 39.3 32.55 L36.37 29.62 Q35.8 29.05 35.23 29.62 L32.3 32.55 Q31.27 33.57 32.3 34.6 Z" fill="#fff"/>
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
    <path class="ko" d="M35.8 39.1 Q37.25 39.1 37.25 37.65 L37.25 32.75 Q37.25 31.3 35.8 31.3 L35.8 31.3 Q34.35 31.3 34.35 32.75 L34.35 37.65 Q34.35 39.1 35.8 39.1 Z"/>
    <path class="ko" d="M32.3 34.6 Q33.33 35.63 34.35 34.6 L35.23 33.72 Q35.8 33.15 36.37 33.72 L37.25 34.6 Q38.27 35.63 39.3 34.6 L39.3 34.6 Q40.33 33.57 39.3 32.55 L36.37 29.62 Q35.8 29.05 35.23 29.62 L32.3 32.55 Q31.27 33.57 32.3 34.6 Z"/>
    </g>`,
  line: `
    <g data-part="star">
    <path class="s" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.8" cy="35" r="8.7"/>
    <path d="M35.8 39.1 L35.8 31.3 M32.3 34.6 L35.8 31.1 L39.3 34.6"/>
    </g>`,
  pen: { 0: [17, 7.4] },
  parts: { star: null, mark: null },
  motion: [
    { verb: "ring", part: "star", pivot: [24, 25.6], amp: 10, cycles: 2, tone: "none", sfx: "sparkle" },
    { part: "mark", verb: "slide", by: [0, -3.4], hold: 70, sfx: "rise", delay: 150 },
  ],
};
