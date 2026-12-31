// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "heart-edit", label: "Heart edit", group: "Goals & flags", story: "Heart beats, pencil scribbles", color: "#FF4D7D", accent: "#FF8F4A",
  body: "creature", size: 0.6,
  glass: { front: ["mark"], back: ["heart"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="heart">
    <path class="sh" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z" fill="#c13e69" transform="translate(0 1.6)"/>
    <path d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z" fill="#FF4D7D"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M28.73 41.47 L29.15 36.24 L38.63 26.76 Q40.18 25.21 41.74 26.76 L43.44 28.46 Q44.99 30.02 43.44 31.57 L33.96 41.05 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M28.73 41.47 L29.15 36.24 L38.63 26.76 Q40.18 25.21 41.74 26.76 L43.44 28.46 Q44.99 30.02 43.44 31.57 L33.96 41.05 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="heart">
    <path class="gap" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    <path d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M28.73 41.47 L29.15 36.24 L38.63 26.76 Q40.18 25.21 41.74 26.76 L43.44 28.46 Q44.99 30.02 43.44 31.57 L33.96 41.05 Z"/>
    <path d="M28.73 41.47 L29.15 36.24 L38.63 26.76 Q40.18 25.21 41.74 26.76 L43.44 28.46 Q44.99 30.02 43.44 31.57 L33.96 41.05 Z"/>
    <path class="ko" d="M36.15 29.52 A.9 .9 0 0 1 37.43 28.24 L41.96 32.77 A.9 .9 0 0 1 40.68 34.05 Z"/>
    </g>`,
  line: `
    <g data-part="heart">
    <path class="s" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M28.73 41.47 L29.15 36.24 L38.63 26.76 Q40.18 25.21 41.74 26.76 L43.44 28.46 Q44.99 30.02 43.44 31.57 L33.96 41.05 Z"/>
    <path class="dt" d="M29.15 36.24 L33.96 41.05"/>
    </g>`,
  pen: { 0: [78.2, 7.4] },
  parts: { heart: null, mark: null },
  motion: [
    { verb: "pop", part: "heart", scale: 1.12, tone: "beat", beats: 2, gap: 190 },
    { verb: "ring", part: "mark", pivot: [41.8, 28.4], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
