// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "video-clock", label: "Video clock", group: "Photo & film actions", story: "Camera shuts, hands tick", color: "#6366F1", accent: "#FFC83D",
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
    <path class="sh" d="M26 34 A9 9 0 1 0 44 34 A9 9 0 1 0 26 34 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M26 34 A9 9 0 1 0 44 34 A9 9 0 1 0 26 34 Z" fill="#FFC83D"/>
    <g data-part="hands">
    <path d="M36.1 34 A1.1 1.1 0 0 1 33.9 34 L33.9 29.32 A1.1 1.1 0 0 1 36.1 29.32 Z" fill="#fff"/>
    <path d="M34.49 34.97 A1.1 1.1 0 0 1 35.51 33.03 L38.93 34.83 A1.1 1.1 0 0 1 37.91 36.77 Z" fill="#fff"/>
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
    <path class="gap" d="M26 34 A9 9 0 1 0 44 34 A9 9 0 1 0 26 34 Z"/>
    <path d="M26 34 A9 9 0 1 0 44 34 A9 9 0 1 0 26 34 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.3 34 A1.3 1.3 0 0 1 33.7 34 L33.7 29.32 A1.3 1.3 0 0 1 36.3 29.32 Z"/>
    <path class="ko" d="M34.39 35.15 A1.3 1.3 0 0 1 35.61 32.85 L39.03 34.65 A1.3 1.3 0 0 1 37.81 36.95 Z"/>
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
    <circle class="s ac" cx="35" cy="34" r="9"/>
    <g data-part="hands">
    <path d="M35 29.32 V34 L38.42 35.8"/>
    </g>
    </g>`,
  pen: { 1: [8.6, 7.2] },
  parts: { lens: null, body: null, mark: null, hands: "mark" },
  motion: [
    { verb: "slide", part: "lens", by: [-3, 0], hold: 80, material: "switch" },
    { verb: "spin", part: "hands", pivot: [35, 34], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
