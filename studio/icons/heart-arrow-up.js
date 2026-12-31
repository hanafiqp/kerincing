// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "heart-arrow-up", label: "Heart arrow up", group: "Goals & flags", story: "Heart beats, arrow darts", color: "#FF4D7D", accent: "#2FC274",
  body: "creature", size: 0.6,
  glass: { front: ["mark"], back: ["heart"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="heart">
    <path class="sh" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z" fill="#c13e69" transform="translate(0 1.6)"/>
    <path d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z" fill="#FF4D7D"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z" fill="#2FC274"/>
    <path d="M35.8 38.5 Q37.25 38.5 37.25 37.05 L37.25 32.15 Q37.25 30.7 35.8 30.7 L35.8 30.7 Q34.35 30.7 34.35 32.15 L34.35 37.05 Q34.35 38.5 35.8 38.5 Z" fill="#fff"/>
    <path d="M32.3 34 Q33.33 35.03 34.35 34 L35.23 33.12 Q35.8 32.55 36.37 33.12 L37.25 34 Q38.27 35.03 39.3 34 L39.3 34 Q40.33 32.97 39.3 31.95 L36.37 29.02 Q35.8 28.45 35.23 29.02 L32.3 31.95 Q31.27 32.97 32.3 34 Z" fill="#fff"/>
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
    <path class="ko" d="M35.8 38.5 Q37.25 38.5 37.25 37.05 L37.25 32.15 Q37.25 30.7 35.8 30.7 L35.8 30.7 Q34.35 30.7 34.35 32.15 L34.35 37.05 Q34.35 38.5 35.8 38.5 Z"/>
    <path class="ko" d="M32.3 34 Q33.33 35.03 34.35 34 L35.23 33.12 Q35.8 32.55 36.37 33.12 L37.25 34 Q38.27 35.03 39.3 34 L39.3 34 Q40.33 32.97 39.3 31.95 L36.37 29.02 Q35.8 28.45 35.23 29.02 L32.3 31.95 Q31.27 32.97 32.3 34 Z"/>
    </g>`,
  line: `
    <g data-part="heart">
    <path class="s" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.8" cy="34.4" r="8.7"/>
    <path d="M35.8 38.5 L35.8 30.7 M32.3 34 L35.8 30.5 L39.3 34"/>
    </g>`,
  pen: { 0: [78.8, 7.4] },
  parts: { heart: null, mark: null },
  motion: [
    { verb: "pop", part: "heart", scale: 1.12, tone: "beat", beats: 2, gap: 190 },
    { part: "mark", verb: "slide", by: [0, -3.4], hold: 70, sfx: "rise", delay: 150 },
  ],
};
