// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "video-user", label: "Video user", group: "Photo & film actions", story: "Camera shuts, face nods", color: "#6366F1", accent: "#20C997",
  body: "plastic", size: 0.9,
  glass: { front: ["mark"], back: ["lens", "body"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="lens">
    <path class="sh" d="M30 21.6 L40.4 14.4 Q44 12.2 44 16.4 V31.6 Q44 35.8 40.4 33.6 L30 26.4 Z" fill="#4d51bf" transform="translate(0 1.6)"/>
    <path d="M30 21.6 L40.4 14.4 Q44 12.2 44 16.4 V31.6 Q44 35.8 40.4 33.6 L30 26.4 Z" fill="#6366F1"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M9.6 10 H27 A6 6 0 0 1 33 16 V32 A6 6 0 0 1 27 38 H9.6 A6 6 0 0 1 3.6 32 V16 A6 6 0 0 1 9.6 10 Z" fill="#4d51bf" transform="translate(0 1.6)"/>
    <path d="M9.6 10 H27 A6 6 0 0 1 33 16 V32 A6 6 0 0 1 27 38 H9.6 A6 6 0 0 1 3.6 32 V16 A6 6 0 0 1 9.6 10 Z" fill="#6366F1"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.68 42.58 V41.28 A6.24 6.24 0 0 1 32.92 35.56 H37.08 A6.24 6.24 0 0 1 43.32 41.28 V42.58 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M26.68 42.58 V41.28 A6.24 6.24 0 0 1 32.92 35.56 H37.08 A6.24 6.24 0 0 1 43.32 41.28 V42.58 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M30.71 29.58 A4.29 4.29 0 1 0 39.29 29.58 A4.29 4.29 0 1 0 30.71 29.58 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M30.71 29.58 A4.29 4.29 0 1 0 39.29 29.58 A4.29 4.29 0 1 0 30.71 29.58 Z" fill="#20C997"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="lens">
    <path class="gap" d="M30 21.6 L40.4 14.4 Q44 12.2 44 16.4 V31.6 Q44 35.8 40.4 33.6 L30 26.4 Z"/>
    <path d="M30 21.6 L40.4 14.4 Q44 12.2 44 16.4 V31.6 Q44 35.8 40.4 33.6 L30 26.4 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M9.6 10 H27 A6 6 0 0 1 33 16 V32 A6 6 0 0 1 27 38 H9.6 A6 6 0 0 1 3.6 32 V16 A6 6 0 0 1 9.6 10 Z"/>
    <path d="M9.6 10 H27 A6 6 0 0 1 33 16 V32 A6 6 0 0 1 27 38 H9.6 A6 6 0 0 1 3.6 32 V16 A6 6 0 0 1 9.6 10 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.68 42.58 V41.28 A6.24 6.24 0 0 1 32.92 35.56 H37.08 A6.24 6.24 0 0 1 43.32 41.28 V42.58 Z"/>
    <path d="M26.68 42.58 V41.28 A6.24 6.24 0 0 1 32.92 35.56 H37.08 A6.24 6.24 0 0 1 43.32 41.28 V42.58 Z"/>
    <g data-part="face">
    <path class="gap" d="M30.71 29.58 A4.29 4.29 0 1 0 39.29 29.58 A4.29 4.29 0 1 0 30.71 29.58 Z"/>
    <path d="M30.71 29.58 A4.29 4.29 0 1 0 39.29 29.58 A4.29 4.29 0 1 0 30.71 29.58 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="lens">
    <path class="s" d="M30 21.6 L40.4 14.4 Q44 12.2 44 16.4 V31.6 Q44 35.8 40.4 33.6 L30 26.4 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M9.6 10 H27 A6 6 0 0 1 33 16 V32 A6 6 0 0 1 27 38 H9.6 A6 6 0 0 1 3.6 32 V16 A6 6 0 0 1 9.6 10 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M26.68 42.58 V41.28 A6.24 6.24 0 0 1 32.92 35.56 H37.08 A6.24 6.24 0 0 1 43.32 41.28 V42.58 Z"/>
    <g data-part="face">
    <path class="s ac" d="M30.71 29.58 A4.29 4.29 0 1 0 39.29 29.58 A4.29 4.29 0 1 0 30.71 29.58 Z"/>
    </g>
    </g>`,
  pen: { 1: [8.6, 7.2] },
  parts: { lens: null, body: null, mark: null, face: "mark" },
  motion: [
    { verb: "slide", part: "lens", by: [-3, 0], hold: 80, material: "switch" },
    { verb: "ring", part: "face", pivot: [35, 34], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
