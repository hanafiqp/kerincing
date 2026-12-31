// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "video-edit", label: "Video edit", group: "Photo & film actions", story: "Camera shuts, pencil scribbles", color: "#6366F1", accent: "#FF8F4A",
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
    <path class="sh" d="M27.93 41.07 L28.35 35.84 L37.83 26.36 Q39.38 24.81 40.94 26.36 L42.64 28.06 Q44.19 29.62 42.64 31.17 L33.16 40.65 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M27.93 41.07 L28.35 35.84 L37.83 26.36 Q39.38 24.81 40.94 26.36 L42.64 28.06 Q44.19 29.62 42.64 31.17 L33.16 40.65 Z" fill="#FF8F4A"/>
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
    <path class="gap" d="M27.93 41.07 L28.35 35.84 L37.83 26.36 Q39.38 24.81 40.94 26.36 L42.64 28.06 Q44.19 29.62 42.64 31.17 L33.16 40.65 Z"/>
    <path d="M27.93 41.07 L28.35 35.84 L37.83 26.36 Q39.38 24.81 40.94 26.36 L42.64 28.06 Q44.19 29.62 42.64 31.17 L33.16 40.65 Z"/>
    <path class="ko" d="M35.35 29.12 A.9 .9 0 0 1 36.63 27.84 L41.16 32.37 A.9 .9 0 0 1 39.88 33.65 Z"/>
    </g>`,
  line: `
    <g data-part="lens">
    <path class="s" d="M30 21.6 L40.4 14.4 Q44 12.2 44 16.4 V31.6 Q44 35.8 40.4 33.6 L30 26.4 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M9.6 10 H27 A6 6 0 0 1 33 16 V32 A6 6 0 0 1 27 38 H9.6 A6 6 0 0 1 3.6 32 V16 A6 6 0 0 1 9.6 10 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.93 41.07 L28.35 35.84 L37.83 26.36 Q39.38 24.81 40.94 26.36 L42.64 28.06 Q44.19 29.62 42.64 31.17 L33.16 40.65 Z"/>
    <path class="dt" d="M28.35 35.84 L33.16 40.65"/>
    </g>`,
  pen: { 1: [8.6, 7.2] },
  parts: { lens: null, body: null, mark: null },
  motion: [
    { verb: "slide", part: "lens", by: [-3, 0], hold: 80, material: "switch" },
    { verb: "ring", part: "mark", pivot: [41, 28], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
