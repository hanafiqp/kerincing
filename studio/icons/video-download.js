// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "video-download", label: "Video download", group: "Photo & film actions", story: "Camera shuts, arrow drops in", color: "#6366F1", accent: "#2FC274",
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
    <path class="sh" d="M26.3 34 A8.7 8.7 0 1 0 43.7 34 A8.7 8.7 0 1 0 26.3 34 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.3 34 A8.7 8.7 0 1 0 43.7 34 A8.7 8.7 0 1 0 26.3 34 Z" fill="#2FC274"/>
    <path d="M33.55 29.8 A1.45 1.45 0 0 1 36.45 29.8 L36.45 37.6 A1.45 1.45 0 0 1 33.55 37.6 Z" fill="#fff"/>
    <path d="M30.79 35.74 A1.45 1.45 0 0 1 32.81 33.66 L36.01 36.76 A1.45 1.45 0 0 1 33.99 38.84 Z" fill="#fff"/>
    <path d="M37.19 33.66 A1.45 1.45 0 0 1 39.21 35.74 L36.01 38.84 A1.45 1.45 0 0 1 33.99 36.76 Z" fill="#fff"/>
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
    <path class="gap" d="M26.3 34 A8.7 8.7 0 1 0 43.7 34 A8.7 8.7 0 1 0 26.3 34 Z"/>
    <path d="M26.3 34 A8.7 8.7 0 1 0 43.7 34 A8.7 8.7 0 1 0 26.3 34 Z"/>
    <path class="ko" d="M33.55 29.8 A1.45 1.45 0 0 1 36.45 29.8 L36.45 37.6 A1.45 1.45 0 0 1 33.55 37.6 Z"/>
    <path class="ko" d="M30.79 35.74 A1.45 1.45 0 0 1 32.81 33.66 L36.01 36.76 A1.45 1.45 0 0 1 33.99 38.84 Z"/>
    <path class="ko" d="M37.19 33.66 A1.45 1.45 0 0 1 39.21 35.74 L36.01 38.84 A1.45 1.45 0 0 1 33.99 36.76 Z"/>
    </g>`,
  line: `
    <g data-part="lens">
    <path class="s" d="M30 21.6 L40.4 14.4 Q44 12.2 44 16.4 V31.6 Q44 35.8 40.4 33.6 L30 26.4 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M9.6 10 H27 A6 6 0 0 1 33 16 V32 A6 6 0 0 1 27 38 H9.6 A6 6 0 0 1 3.6 32 V16 A6 6 0 0 1 9.6 10 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35" cy="34" r="8.7"/>
    <path d="M35 29.8 L35 37.6 M31.8 34.7 L35 37.8 M38.2 34.7 L35 37.8"/>
    </g>`,
  pen: { 1: [8.6, 7.2] },
  parts: { lens: null, body: null, mark: null },
  motion: [
    { verb: "slide", part: "lens", by: [-3, 0], hold: 80, material: "switch" },
    { verb: "slide", part: "mark", by: [0, 3.5], hold: 80, sfx: "drop", delay: 150 },
  ],
};
