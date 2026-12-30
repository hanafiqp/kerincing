// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-dashed", label: "Arrow dashed", group: "Arrows & navigation", story: "Step by step", color: "#8B5CF6",
  body: "ui", size: 0.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="arrow">
    <path class="sh" d="M5 27.3 A3.3 3.3 0 0 1 5 20.7 L10 20.7 A3.3 3.3 0 0 1 10 27.3 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M5 27.3 A3.3 3.3 0 0 1 5 20.7 L10 20.7 A3.3 3.3 0 0 1 10 27.3 Z" fill="#8B5CF6"/>
    <path class="sh" d="M18 27.3 A3.3 3.3 0 0 1 18 20.7 L24 20.7 A3.3 3.3 0 0 1 24 27.3 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M18 27.3 A3.3 3.3 0 0 1 18 20.7 L24 20.7 A3.3 3.3 0 0 1 24 27.3 Z" fill="#8B5CF6"/>
    <path class="sh" d="M45.34 23.44 Q46.4 24 45.34 24.56 L28.08 33.7 Q27.02 34.26 27.02 33.06 L27.02 14.94 Q27.02 13.74 28.08 14.3 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M45.34 23.44 Q46.4 24 45.34 24.56 L28.08 33.7 Q27.02 34.26 27.02 33.06 L27.02 14.94 Q27.02 13.74 28.08 14.3 Z" fill="#8B5CF6"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="arrow">
    <path class="gap" d="M5 27.3 A3.3 3.3 0 0 1 5 20.7 L10 20.7 A3.3 3.3 0 0 1 10 27.3 Z"/>
    <path d="M5 27.3 A3.3 3.3 0 0 1 5 20.7 L10 20.7 A3.3 3.3 0 0 1 10 27.3 Z"/>
    <path class="gap" d="M18 27.3 A3.3 3.3 0 0 1 18 20.7 L24 20.7 A3.3 3.3 0 0 1 24 27.3 Z"/>
    <path d="M18 27.3 A3.3 3.3 0 0 1 18 20.7 L24 20.7 A3.3 3.3 0 0 1 24 27.3 Z"/>
    <path class="gap" d="M45.34 23.44 Q46.4 24 45.34 24.56 L28.08 33.7 Q27.02 34.26 27.02 33.06 L27.02 14.94 Q27.02 13.74 28.08 14.3 Z"/>
    <path d="M45.34 23.44 Q46.4 24 45.34 24.56 L28.08 33.7 Q27.02 34.26 27.02 33.06 L27.02 14.94 Q27.02 13.74 28.08 14.3 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="arrow">
    <path class="s" d="M5 27.3 A3.3 3.3 0 0 1 5 20.7 L10 20.7 A3.3 3.3 0 0 1 10 27.3 Z"/>
    <path class="s" d="M18 27.3 A3.3 3.3 0 0 1 18 20.7 L24 20.7 A3.3 3.3 0 0 1 24 27.3 Z"/>
    <path class="s" d="M45.34 23.44 Q46.4 24 45.34 24.56 L28.08 33.7 Q27.02 34.26 27.02 33.06 L27.02 14.94 Q27.02 13.74 28.08 14.3 Z"/>
    </g>
    </g>`,
  pen: { 0: "M3.2 24 L11.8 24", 1: "M16.2 24 L25.8 24", 2: "M25.8 24 L44.24 23.87 M28.04 33.21 L44.24 23.87 L28.15 14.68" },
  parts: { all: null, arrow: "all" },
  motion: [
    { verb: "slide", part: "all", by: [4, 0], hold: 50, sfx: "typing" },
  ],
};
