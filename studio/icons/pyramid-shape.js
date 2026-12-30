// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pyramid-shape", label: "Pyramid shape", group: "Basic shapes", story: "Side slides open", color: "#FFB020",
  body: "stone", size: 2.4,
  glass: { front: ["left"], back: ["right"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="left">
    <path class="sh" d="M23.85 5.64 Q25 4 25.1 6 L26.85 40.4 Q27 43.4 24.19 42.34 L6.41 35.66 Q3.6 34.6 5.32 32.14 Z" fill="#c18724" transform="translate(0 1.6)"/>
    <path d="M23.85 5.64 Q25 4 25.1 6 L26.85 40.4 Q27 43.4 24.19 42.34 L6.41 35.66 Q3.6 34.6 5.32 32.14 Z" fill="#FFB020"/>
    </g>
    <g data-part="right">
    <path class="sh" d="M25.1 6 Q25 4 26.1 5.67 L42.94 31.1 Q44.6 33.6 41.98 35.06 L29.62 41.94 Q27 43.4 26.85 40.4 Z" fill="#9d7126" transform="translate(0 1.6)"/>
    <path d="M25.1 6 Q25 4 26.1 5.67 L42.94 31.1 Q44.6 33.6 41.98 35.06 L29.62 41.94 Q27 43.4 26.85 40.4 Z" fill="#cf9123"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="left">
    <path class="gap" d="M23.85 5.64 Q25 4 25.1 6 L26.85 40.4 Q27 43.4 24.19 42.34 L6.41 35.66 Q3.6 34.6 5.32 32.14 Z"/>
    <path d="M23.85 5.64 Q25 4 25.1 6 L26.85 40.4 Q27 43.4 24.19 42.34 L6.41 35.66 Q3.6 34.6 5.32 32.14 Z"/>
    </g>
    <g data-part="right">
    <path class="gap" d="M25.1 6 Q25 4 26.1 5.67 L42.94 31.1 Q44.6 33.6 41.98 35.06 L29.62 41.94 Q27 43.4 26.85 40.4 Z"/>
    <path d="M25.1 6 Q25 4 26.1 5.67 L42.94 31.1 Q44.6 33.6 41.98 35.06 L29.62 41.94 Q27 43.4 26.85 40.4 Z"/>
    </g>`,
  line: `
    <g data-part="left">
    <path class="s" d="M23.85 5.64 Q25 4 25.1 6 L26.85 40.4 Q27 43.4 24.19 42.34 L6.41 35.66 Q3.6 34.6 5.32 32.14 Z"/>
    </g>
    <g data-part="right">
    <path class="s" d="M25.1 6 Q25 4 26.1 5.67 L42.94 31.1 Q44.6 33.6 41.98 35.06 L29.62 41.94 Q27 43.4 26.85 40.4 Z"/>
    </g>`,
  pen: { 0: [81.2, 6.9], 1: [17.6, 6.5] },
  parts: { left: null, right: null },
  motion: [
    { verb: "slide", part: "right", by: [2, 1.4], hold: 160, material: "drawer", sfx: "corners" },
  ],
};
