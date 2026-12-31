// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "star-user", label: "Star user", group: "Goals & flags", story: "Star twinkles, face nods", color: "#FFB931", accent: "#20C997",
  body: "glass", size: 0.6,
  glass: { front: ["mark"], back: ["star"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="star">
    <path class="sh" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z" fill="#c18e31" transform="translate(0 1.6)"/>
    <path d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z" fill="#FFB931"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.48 43.58 V42.28 A6.24 6.24 0 0 1 33.72 36.56 H37.88 A6.24 6.24 0 0 1 44.12 42.28 V43.58 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.48 43.58 V42.28 A6.24 6.24 0 0 1 33.72 36.56 H37.88 A6.24 6.24 0 0 1 44.12 42.28 V43.58 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.51 30.58 A4.29 4.29 0 1 0 40.09 30.58 A4.29 4.29 0 1 0 31.51 30.58 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.51 30.58 A4.29 4.29 0 1 0 40.09 30.58 A4.29 4.29 0 1 0 31.51 30.58 Z" fill="#20C997"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="star">
    <path class="gap" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    <path d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.48 43.58 V42.28 A6.24 6.24 0 0 1 33.72 36.56 H37.88 A6.24 6.24 0 0 1 44.12 42.28 V43.58 Z"/>
    <path d="M27.48 43.58 V42.28 A6.24 6.24 0 0 1 33.72 36.56 H37.88 A6.24 6.24 0 0 1 44.12 42.28 V43.58 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.51 30.58 A4.29 4.29 0 1 0 40.09 30.58 A4.29 4.29 0 1 0 31.51 30.58 Z"/>
    <path d="M31.51 30.58 A4.29 4.29 0 1 0 40.09 30.58 A4.29 4.29 0 1 0 31.51 30.58 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="star">
    <path class="s" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.48 43.58 V42.28 A6.24 6.24 0 0 1 33.72 36.56 H37.88 A6.24 6.24 0 0 1 44.12 42.28 V43.58 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.51 30.58 A4.29 4.29 0 1 0 40.09 30.58 A4.29 4.29 0 1 0 31.51 30.58 Z"/>
    </g>
    </g>`,
  pen: { 0: [17, 7.4] },
  parts: { star: null, mark: null, face: "mark" },
  motion: [
    { verb: "ring", part: "star", pivot: [24, 25.6], amp: 10, cycles: 2, tone: "none", sfx: "sparkle" },
    { verb: "ring", part: "face", pivot: [35.8, 35], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
