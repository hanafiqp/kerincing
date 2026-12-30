// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "queue-jobs", label: "Queue jobs", group: "Developer", story: "Next, please", color: "#8B5CF6", accent: "#FF8A3D",
  body: "ui", size: 0.4,
  glass: { front: ["next"], back: ["rest", "out"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="rest">
    <path class="sh" d="M6.6 16 H9.6 A3 3 0 0 1 12.6 19 V29 A3 3 0 0 1 9.6 32 H6.6 A3 3 0 0 1 3.6 29 V19 A3 3 0 0 1 6.6 16 Z" fill="#9991c2" transform="translate(0 1.6)"/>
    <path d="M6.6 16 H9.6 A3 3 0 0 1 12.6 19 V29 A3 3 0 0 1 9.6 32 H6.6 A3 3 0 0 1 3.6 29 V19 A3 3 0 0 1 6.6 16 Z" fill="#C9BDF5"/>
    <path class="sh" d="M18.4 16 H21.4 A3 3 0 0 1 24.4 19 V29 A3 3 0 0 1 21.4 32 H18.4 A3 3 0 0 1 15.4 29 V19 A3 3 0 0 1 18.4 16 Z" fill="#9991c2" transform="translate(0 1.6)"/>
    <path d="M18.4 16 H21.4 A3 3 0 0 1 24.4 19 V29 A3 3 0 0 1 21.4 32 H18.4 A3 3 0 0 1 15.4 29 V19 A3 3 0 0 1 18.4 16 Z" fill="#C9BDF5"/>
    </g>
    <g data-part="next">
    <path class="sh" d="M30.6 12 H34.8 A3.4 3.4 0 0 1 38.2 15.4 V32.6 A3.4 3.4 0 0 1 34.8 36 H30.6 A3.4 3.4 0 0 1 27.2 32.6 V15.4 A3.4 3.4 0 0 1 30.6 12 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M30.6 12 H34.8 A3.4 3.4 0 0 1 38.2 15.4 V32.6 A3.4 3.4 0 0 1 34.8 36 H30.6 A3.4 3.4 0 0 1 27.2 32.6 V15.4 A3.4 3.4 0 0 1 30.6 12 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="out">
    <path class="sh" d="M46.54 23.44 Q47.6 24 46.54 24.56 L40.84 27.58 Q39.78 28.14 39.78 26.94 L39.78 21.06 Q39.78 19.86 40.84 20.42 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M46.54 23.44 Q47.6 24 46.54 24.56 L40.84 27.58 Q39.78 28.14 39.78 26.94 L39.78 21.06 Q39.78 19.86 40.84 20.42 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="rest">
    <path class="gap" d="M6.6 16 H9.6 A3 3 0 0 1 12.6 19 V29 A3 3 0 0 1 9.6 32 H6.6 A3 3 0 0 1 3.6 29 V19 A3 3 0 0 1 6.6 16 Z"/>
    <path d="M6.6 16 H9.6 A3 3 0 0 1 12.6 19 V29 A3 3 0 0 1 9.6 32 H6.6 A3 3 0 0 1 3.6 29 V19 A3 3 0 0 1 6.6 16 Z"/>
    <path class="gap" d="M18.4 16 H21.4 A3 3 0 0 1 24.4 19 V29 A3 3 0 0 1 21.4 32 H18.4 A3 3 0 0 1 15.4 29 V19 A3 3 0 0 1 18.4 16 Z"/>
    <path d="M18.4 16 H21.4 A3 3 0 0 1 24.4 19 V29 A3 3 0 0 1 21.4 32 H18.4 A3 3 0 0 1 15.4 29 V19 A3 3 0 0 1 18.4 16 Z"/>
    </g>
    <g data-part="next">
    <path class="gap" d="M30.6 12 H34.8 A3.4 3.4 0 0 1 38.2 15.4 V32.6 A3.4 3.4 0 0 1 34.8 36 H30.6 A3.4 3.4 0 0 1 27.2 32.6 V15.4 A3.4 3.4 0 0 1 30.6 12 Z"/>
    <path d="M30.6 12 H34.8 A3.4 3.4 0 0 1 38.2 15.4 V32.6 A3.4 3.4 0 0 1 34.8 36 H30.6 A3.4 3.4 0 0 1 27.2 32.6 V15.4 A3.4 3.4 0 0 1 30.6 12 Z"/>
    </g>
    <g data-part="out">
    <path class="gap" d="M46.54 23.44 Q47.6 24 46.54 24.56 L40.84 27.58 Q39.78 28.14 39.78 26.94 L39.78 21.06 Q39.78 19.86 40.84 20.42 Z"/>
    <path d="M46.54 23.44 Q47.6 24 46.54 24.56 L40.84 27.58 Q39.78 28.14 39.78 26.94 L39.78 21.06 Q39.78 19.86 40.84 20.42 Z"/>
    </g>`,
  line: `
    <g data-part="rest">
    <path class="s ac" d="M6.6 16 H9.6 A3 3 0 0 1 12.6 19 V29 A3 3 0 0 1 9.6 32 H6.6 A3 3 0 0 1 3.6 29 V19 A3 3 0 0 1 6.6 16 Z"/>
    <path class="s ac" d="M18.4 16 H21.4 A3 3 0 0 1 24.4 19 V29 A3 3 0 0 1 21.4 32 H18.4 A3 3 0 0 1 15.4 29 V19 A3 3 0 0 1 18.4 16 Z"/>
    </g>
    <g data-part="next">
    <path class="s" d="M30.6 12 H34.8 A3.4 3.4 0 0 1 38.2 15.4 V32.6 A3.4 3.4 0 0 1 34.8 36 H30.6 A3.4 3.4 0 0 1 27.2 32.6 V15.4 A3.4 3.4 0 0 1 30.6 12 Z"/>
    </g>
    <g data-part="out">
    <path class="s ac" d="M46.54 23.44 Q47.6 24 46.54 24.56 L40.84 27.58 Q39.78 28.14 39.78 26.94 L39.78 21.06 Q39.78 19.86 40.84 20.42 Z"/>
    </g>`,
  pen: { 0: [33.2, 5.6], 2: [1.4, 5.6] },
  parts: { rest: null, next: null, out: null },
  motion: [
    { verb: "slide", part: "next", by: [3, 0], hold: 50, sfx: "click" },
    { verb: "slide", part: "rest", by: [3, 0], hold: 50, sfx: "none", delay: 90 },
  ],
};
