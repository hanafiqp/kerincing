// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-enter", label: "Arrow enter", group: "Arrows & navigation", story: "Steps inside", color: "#2FC274", accent: "#5B6BD6",
  body: "ui", size: 0.2,
  glass: { front: ["arrow"], back: ["door"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="door">
    <path class="sh" d="M27 6.6 Q27 9.2 29.6 9.2 L35.2 9.2 Q38.2 9.2 38.2 12.2 L38.2 35.8 Q38.2 38.8 35.2 38.8 L29.6 38.8 Q27 38.8 27 41.4 L27 41.8 Q27 44.4 29.6 44.4 L40.8 44.4 Q43.8 44.4 43.8 41.4 L43.8 6.6 Q43.8 3.6 40.8 3.6 L29.6 3.6 Q27 3.6 27 6.2 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M27 6.6 Q27 9.2 29.6 9.2 L35.2 9.2 Q38.2 9.2 38.2 12.2 L38.2 35.8 Q38.2 38.8 35.2 38.8 L29.6 38.8 Q27 38.8 27 41.4 L27 41.8 Q27 44.4 29.6 44.4 L40.8 44.4 Q43.8 44.4 43.8 41.4 L43.8 6.6 Q43.8 3.6 40.8 3.6 L29.6 3.6 Q27 3.6 27 6.2 Z" fill="#5B6BD6"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M4 27 A3 3 0 0 1 4 21 L22 21 A3 3 0 0 1 22 27 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M4 27 A3 3 0 0 1 4 21 L22 21 A3 3 0 0 1 22 27 Z" fill="#2FC274"/>
    <path class="sh" d="M31.74 23.44 Q32.8 24 31.74 24.56 L17.88 31.9 Q16.82 32.46 16.82 31.26 L16.82 16.74 Q16.82 15.54 17.88 16.1 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M31.74 23.44 Q32.8 24 31.74 24.56 L17.88 31.9 Q16.82 32.46 16.82 31.26 L16.82 16.74 Q16.82 15.54 17.88 16.1 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="door">
    <path class="gap" d="M27 6.6 Q27 9.2 29.6 9.2 L35.2 9.2 Q38.2 9.2 38.2 12.2 L38.2 35.8 Q38.2 38.8 35.2 38.8 L29.6 38.8 Q27 38.8 27 41.4 L27 41.8 Q27 44.4 29.6 44.4 L40.8 44.4 Q43.8 44.4 43.8 41.4 L43.8 6.6 Q43.8 3.6 40.8 3.6 L29.6 3.6 Q27 3.6 27 6.2 Z"/>
    <path d="M27 6.6 Q27 9.2 29.6 9.2 L35.2 9.2 Q38.2 9.2 38.2 12.2 L38.2 35.8 Q38.2 38.8 35.2 38.8 L29.6 38.8 Q27 38.8 27 41.4 L27 41.8 Q27 44.4 29.6 44.4 L40.8 44.4 Q43.8 44.4 43.8 41.4 L43.8 6.6 Q43.8 3.6 40.8 3.6 L29.6 3.6 Q27 3.6 27 6.2 Z"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M4 27 A3 3 0 0 1 4 21 L22 21 A3 3 0 0 1 22 27 Z"/>
    <path d="M4 27 A3 3 0 0 1 4 21 L22 21 A3 3 0 0 1 22 27 Z"/>
    <path class="gap" d="M31.74 23.44 Q32.8 24 31.74 24.56 L17.88 31.9 Q16.82 32.46 16.82 31.26 L16.82 16.74 Q16.82 15.54 17.88 16.1 Z"/>
    <path d="M31.74 23.44 Q32.8 24 31.74 24.56 L17.88 31.9 Q16.82 32.46 16.82 31.26 L16.82 16.74 Q16.82 15.54 17.88 16.1 Z"/>
    </g>`,
  line: `
    <g data-part="door">
    <path class="s ac" d="M27 6.6 Q27 9.2 29.6 9.2 L35.2 9.2 Q38.2 9.2 38.2 12.2 L38.2 35.8 Q38.2 38.8 35.2 38.8 L29.6 38.8 Q27 38.8 27 41.4 L27 41.8 Q27 44.4 29.6 44.4 L40.8 44.4 Q43.8 44.4 43.8 41.4 L43.8 6.6 Q43.8 3.6 40.8 3.6 L29.6 3.6 Q27 3.6 27 6.2 Z"/>
    </g>
    <g data-part="arrow">
    <path class="s" d="M4 27 A3 3 0 0 1 4 21 L22 21 A3 3 0 0 1 22 27 Z"/>
    <path class="s" d="M31.74 23.44 Q32.8 24 31.74 24.56 L17.88 31.9 Q16.82 32.46 16.82 31.26 L16.82 16.74 Q16.82 15.54 17.88 16.1 Z"/>
    </g>`,
  parts: { door: null, arrow: null },
  motion: [
    { verb: "slide", part: "arrow", by: [4, 0], hold: 50, material: "drawer", sfx: "latch" },
  ],
};
