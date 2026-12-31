// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "star-edit", label: "Star edit", group: "Goals & flags", story: "Star twinkles, pencil scribbles", color: "#FFB931", accent: "#5B7CFF",
  body: "glass", size: 0.6,
  glass: { front: ["mark"], back: ["star"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="star">
    <path class="sh" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z" fill="#c18e31" transform="translate(0 1.6)"/>
    <path d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z" fill="#FFB931"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M28.73 42.07 L29.15 36.84 L38.63 27.36 Q40.18 25.81 41.74 27.36 L43.44 29.06 Q44.99 30.62 43.44 32.17 L33.96 41.65 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M28.73 42.07 L29.15 36.84 L38.63 27.36 Q40.18 25.81 41.74 27.36 L43.44 29.06 Q44.99 30.62 43.44 32.17 L33.96 41.65 Z" fill="#5B7CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="star">
    <path class="gap" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    <path d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M28.73 42.07 L29.15 36.84 L38.63 27.36 Q40.18 25.81 41.74 27.36 L43.44 29.06 Q44.99 30.62 43.44 32.17 L33.96 41.65 Z"/>
    <path d="M28.73 42.07 L29.15 36.84 L38.63 27.36 Q40.18 25.81 41.74 27.36 L43.44 29.06 Q44.99 30.62 43.44 32.17 L33.96 41.65 Z"/>
    <path class="ko" d="M36.15 30.12 A.9 .9 0 0 1 37.43 28.84 L41.96 33.37 A.9 .9 0 0 1 40.68 34.65 Z"/>
    </g>`,
  line: `
    <g data-part="star">
    <path class="s" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M28.73 42.07 L29.15 36.84 L38.63 27.36 Q40.18 25.81 41.74 27.36 L43.44 29.06 Q44.99 30.62 43.44 32.17 L33.96 41.65 Z"/>
    <path class="dt" d="M29.15 36.84 L33.96 41.65"/>
    </g>`,
  pen: { 0: [17, 7.4] },
  parts: { star: null, mark: null },
  motion: [
    { verb: "ring", part: "star", pivot: [24, 25.6], amp: 10, cycles: 2, tone: "none", sfx: "sparkle" },
    { verb: "ring", part: "mark", pivot: [41.8, 29], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
