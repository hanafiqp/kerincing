// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "flippers", label: "Flippers", group: "Beach & sea", story: "Slap the water", color: "#2FC274", accent: "#FFBE2E",
  body: "rubber", size: 0.7,
  glass: { front: ["left"], back: ["right"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="left">
    <path class="sh" d="M15 4.79 A6 6 6 0 1 23.54 9.71 L22.3 17.62 L24.27 40.96 A3 3 6 0 1 20.32 44.16 L14.18 41.3 L7.59 42.82 A3 3 6 0 1 4.38 38.87 L10.76 16.41 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M15 4.79 A6 6 6 0 1 23.54 9.71 L22.3 17.62 L24.27 40.96 A3 3 6 0 1 20.32 44.16 L14.18 41.3 L7.59 42.82 A3 3 6 0 1 4.38 38.87 L10.76 16.41 Z" fill="#2FC274"/>
    </g>
    <g data-part="right">
    <path class="sh" d="M33 4.79 A6 6 -6 0 0 24.46 9.71 L25.7 17.62 L23.73 40.96 A3 3 -6 0 0 27.68 44.16 L33.82 41.3 L40.41 42.82 A3 3 -6 0 0 43.62 38.87 L37.24 16.41 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M33 4.79 A6 6 -6 0 0 24.46 9.71 L25.7 17.62 L23.73 40.96 A3 3 -6 0 0 27.68 44.16 L33.82 41.3 L40.41 42.82 A3 3 -6 0 0 43.62 38.87 L37.24 16.41 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="left">
    <path class="gap" d="M15 4.79 A6 6 6 0 1 23.54 9.71 L22.3 17.62 L24.27 40.96 A3 3 6 0 1 20.32 44.16 L14.18 41.3 L7.59 42.82 A3 3 6 0 1 4.38 38.87 L10.76 16.41 Z"/>
    <path d="M15 4.79 A6 6 6 0 1 23.54 9.71 L22.3 17.62 L24.27 40.96 A3 3 6 0 1 20.32 44.16 L14.18 41.3 L7.59 42.82 A3 3 6 0 1 4.38 38.87 L10.76 16.41 Z"/>
    </g>
    <g data-part="right">
    <path class="gap" d="M33 4.79 A6 6 -6 0 0 24.46 9.71 L25.7 17.62 L23.73 40.96 A3 3 -6 0 0 27.68 44.16 L33.82 41.3 L40.41 42.82 A3 3 -6 0 0 43.62 38.87 L37.24 16.41 Z"/>
    <path d="M33 4.79 A6 6 -6 0 0 24.46 9.71 L25.7 17.62 L23.73 40.96 A3 3 -6 0 0 27.68 44.16 L33.82 41.3 L40.41 42.82 A3 3 -6 0 0 43.62 38.87 L37.24 16.41 Z"/>
    </g>`,
  line: `
    <g data-part="left">
    <path class="s" d="M15 4.79 A6 6 6 0 1 23.54 9.71 L22.3 17.62 L24.27 40.96 A3 3 6 0 1 20.32 44.16 L14.18 41.3 L7.59 42.82 A3 3 6 0 1 4.38 38.87 L10.76 16.41 Z"/>
    </g>
    <g data-part="right">
    <path class="s ac" d="M33 4.79 A6 6 -6 0 0 24.46 9.71 L25.7 17.62 L23.73 40.96 A3 3 -6 0 0 27.68 44.16 L33.82 41.3 L40.41 42.82 A3 3 -6 0 0 43.62 38.87 L37.24 16.41 Z"/>
    </g>`,
  pen: { 0: [95, 7.2], 1: [86, 7.2] },
  parts: { left: null, right: null },
  motion: [
    { verb: "slide", part: "left", by: [0, -4], hold: 50, sfx: "squish" },
    { verb: "slide", part: "right", by: [0, -4], hold: 50, sfx: "none", delay: 160 },
  ],
};
