// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "video-search", label: "Video search", group: "Photo & film actions", story: "Camera shuts, lens looks round", color: "#6366F1", accent: "#46C8FF",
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
    <path class="sh" d="M37.54 39.37 A2 2 0 0 1 40.37 36.54 L43.61 39.79 A2 2 0 0 1 40.79 42.61 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M37.54 39.37 A2 2 0 0 1 40.37 36.54 L43.61 39.79 A2 2 0 0 1 40.79 42.61 Z" fill="#46C8FF"/>
    <path class="sh" d="M26.8 32.4 A6.6 6.6 0 1 0 40 32.4 A6.6 6.6 0 1 0 26.8 32.4 Z" fill="#3899c9" transform="translate(0 1.1)"/>
    <path d="M26.8 32.4 A6.6 6.6 0 1 0 40 32.4 A6.6 6.6 0 1 0 26.8 32.4 Z" fill="#46C8FF"/>
    <path d="M29.57 32.4 A3.83 3.83 0 1 0 37.23 32.4 A3.83 3.83 0 1 0 29.57 32.4 Z" fill="#fff"/>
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
    <path class="gap" d="M37.54 39.37 A2 2 0 0 1 40.37 36.54 L43.61 39.79 A2 2 0 0 1 40.79 42.61 Z"/>
    <path class="gap" d="M26.8 32.4 A6.6 6.6 0 1 0 40 32.4 A6.6 6.6 0 1 0 26.8 32.4 Z"/>
    <path d="M37.54 39.37 A2 2 0 0 1 40.37 36.54 L43.61 39.79 A2 2 0 0 1 40.79 42.61 Z"/>
    <path d="M26.8 32.4 A6.6 6.6 0 1 0 40 32.4 A6.6 6.6 0 1 0 26.8 32.4 Z"/>
    <path class="ko" d="M29.77 32.4 A3.63 3.63 0 1 0 37.03 32.4 A3.63 3.63 0 1 0 29.77 32.4 Z"/>
    </g>`,
  line: `
    <g data-part="lens">
    <path class="s" d="M30 21.6 L40.4 14.4 Q44 12.2 44 16.4 V31.6 Q44 35.8 40.4 33.6 L30 26.4 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M9.6 10 H27 A6 6 0 0 1 33 16 V32 A6 6 0 0 1 27 38 H9.6 A6 6 0 0 1 3.6 32 V16 A6 6 0 0 1 9.6 10 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M37.54 39.37 A2 2 0 0 1 40.37 36.54 L43.61 39.79 A2 2 0 0 1 40.79 42.61 Z"/>
    <circle class="s lt" cx="33.4" cy="32.4" r="6.6"/>
    </g>`,
  pen: { 1: [8.6, 7.2], 2: "M38.6 37.6 L42.55 41.55" },
  parts: { lens: null, body: null, mark: null },
  motion: [
    { verb: "slide", part: "lens", by: [-3, 0], hold: 80, material: "switch" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
