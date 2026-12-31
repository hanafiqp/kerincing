// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "heart-arrow-down", label: "Heart arrow down", group: "Goals & flags", story: "Heart beats, arrow darts", color: "#FF4D7D", accent: "#FF8F4A",
  body: "creature", size: 0.6,
  glass: { front: ["mark"], back: ["heart"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="heart">
    <path class="sh" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z" fill="#c13e69" transform="translate(0 1.6)"/>
    <path d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z" fill="#FF4D7D"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z" fill="#FF8F4A"/>
    <path d="M35.8 30.3 Q34.35 30.3 34.35 31.75 L34.35 36.65 Q34.35 38.1 35.8 38.1 L35.8 38.1 Q37.25 38.1 37.25 36.65 L37.25 31.75 Q37.25 30.3 35.8 30.3 Z" fill="#fff"/>
    <path d="M39.3 34.8 Q38.27 33.77 37.25 34.8 L36.37 35.68 Q35.8 36.25 35.23 35.68 L34.35 34.8 Q33.33 33.77 32.3 34.8 L32.3 34.8 Q31.27 35.83 32.3 36.85 L35.23 39.78 Q35.8 40.35 36.37 39.78 L39.3 36.85 Q40.33 35.83 39.3 34.8 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="heart">
    <path class="gap" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    <path d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z"/>
    <path d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z"/>
    <path class="ko" d="M35.8 30.3 Q34.35 30.3 34.35 31.75 L34.35 36.65 Q34.35 38.1 35.8 38.1 L35.8 38.1 Q37.25 38.1 37.25 36.65 L37.25 31.75 Q37.25 30.3 35.8 30.3 Z"/>
    <path class="ko" d="M39.3 34.8 Q38.27 33.77 37.25 34.8 L36.37 35.68 Q35.8 36.25 35.23 35.68 L34.35 34.8 Q33.33 33.77 32.3 34.8 L32.3 34.8 Q31.27 35.83 32.3 36.85 L35.23 39.78 Q35.8 40.35 36.37 39.78 L39.3 36.85 Q40.33 35.83 39.3 34.8 Z"/>
    </g>`,
  line: `
    <g data-part="heart">
    <path class="s" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.8" cy="34.4" r="8.7"/>
    <path d="M35.8 30.3 L35.8 38.1 M39.3 34.8 L35.8 38.3 L32.3 34.8"/>
    </g>`,
  pen: { 0: [78.8, 7.4] },
  parts: { heart: null, mark: null },
  motion: [
    { verb: "pop", part: "heart", scale: 1.12, tone: "beat", beats: 2, gap: 190 },
    { part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150 },
  ],
};
