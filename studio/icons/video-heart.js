// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "video-heart", label: "Video heart", group: "Photo & film actions", story: "Camera shuts, heart beats", color: "#6366F1", accent: "#FF5C93",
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
    <path class="sh" d="M35 42.2 C30.58 39.08 25.9 35.44 25.9 31.28 C25.9 25.82 32.66 24.78 35 29.72 C37.34 24.78 44.1 25.82 44.1 31.28 C44.1 35.44 39.42 39.08 35 42.2 Z" fill="#c14979" transform="translate(0 1.1)"/>
    <path d="M35 42.2 C30.58 39.08 25.9 35.44 25.9 31.28 C25.9 25.82 32.66 24.78 35 29.72 C37.34 24.78 44.1 25.82 44.1 31.28 C44.1 35.44 39.42 39.08 35 42.2 Z" fill="#FF5C93"/>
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
    <path class="gap" d="M35 42.2 C30.58 39.08 25.9 35.44 25.9 31.28 C25.9 25.82 32.66 24.78 35 29.72 C37.34 24.78 44.1 25.82 44.1 31.28 C44.1 35.44 39.42 39.08 35 42.2 Z"/>
    <path d="M35 42.2 C30.58 39.08 25.9 35.44 25.9 31.28 C25.9 25.82 32.66 24.78 35 29.72 C37.34 24.78 44.1 25.82 44.1 31.28 C44.1 35.44 39.42 39.08 35 42.2 Z"/>
    </g>`,
  line: `
    <g data-part="lens">
    <path class="s" d="M30 21.6 L40.4 14.4 Q44 12.2 44 16.4 V31.6 Q44 35.8 40.4 33.6 L30 26.4 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M9.6 10 H27 A6 6 0 0 1 33 16 V32 A6 6 0 0 1 27 38 H9.6 A6 6 0 0 1 3.6 32 V16 A6 6 0 0 1 9.6 10 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M35 42.2 C30.58 39.08 25.9 35.44 25.9 31.28 C25.9 25.82 32.66 24.78 35 29.72 C37.34 24.78 44.1 25.82 44.1 31.28 C44.1 35.44 39.42 39.08 35 42.2 Z"/>
    </g>`,
  pen: { 1: [8.6, 7.2] },
  parts: { lens: null, body: null, mark: null },
  motion: [
    { verb: "slide", part: "lens", by: [-3, 0], hold: 80, material: "switch" },
    { verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150 },
  ],
};
