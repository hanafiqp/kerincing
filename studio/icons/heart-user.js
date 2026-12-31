// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "heart-user", label: "Heart user", group: "Goals & flags", story: "Heart beats, face nods", color: "#FF4D7D", accent: "#20C997",
  body: "creature", size: 0.6,
  glass: { front: ["mark"], back: ["heart"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="heart">
    <path class="sh" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z" fill="#c13e69" transform="translate(0 1.6)"/>
    <path d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z" fill="#FF4D7D"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.48 42.98 V41.68 A6.24 6.24 0 0 1 33.72 35.96 H37.88 A6.24 6.24 0 0 1 44.12 41.68 V42.98 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.48 42.98 V41.68 A6.24 6.24 0 0 1 33.72 35.96 H37.88 A6.24 6.24 0 0 1 44.12 41.68 V42.98 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.51 29.98 A4.29 4.29 0 1 0 40.09 29.98 A4.29 4.29 0 1 0 31.51 29.98 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.51 29.98 A4.29 4.29 0 1 0 40.09 29.98 A4.29 4.29 0 1 0 31.51 29.98 Z" fill="#20C997"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="heart">
    <path class="gap" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    <path d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.48 42.98 V41.68 A6.24 6.24 0 0 1 33.72 35.96 H37.88 A6.24 6.24 0 0 1 44.12 41.68 V42.98 Z"/>
    <path d="M27.48 42.98 V41.68 A6.24 6.24 0 0 1 33.72 35.96 H37.88 A6.24 6.24 0 0 1 44.12 41.68 V42.98 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.51 29.98 A4.29 4.29 0 1 0 40.09 29.98 A4.29 4.29 0 1 0 31.51 29.98 Z"/>
    <path d="M31.51 29.98 A4.29 4.29 0 1 0 40.09 29.98 A4.29 4.29 0 1 0 31.51 29.98 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="heart">
    <path class="s" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.48 42.98 V41.68 A6.24 6.24 0 0 1 33.72 35.96 H37.88 A6.24 6.24 0 0 1 44.12 41.68 V42.98 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.51 29.98 A4.29 4.29 0 1 0 40.09 29.98 A4.29 4.29 0 1 0 31.51 29.98 Z"/>
    </g>
    </g>`,
  pen: { 0: [78.8, 7.4] },
  parts: { heart: null, mark: null, face: "mark" },
  motion: [
    { verb: "pop", part: "heart", scale: 1.12, tone: "beat", beats: 2, gap: 190 },
    { verb: "ring", part: "face", pivot: [35.8, 34.4], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
