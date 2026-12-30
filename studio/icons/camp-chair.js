// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "camp-chair", label: "Camp chair", group: "Camping", story: "Unfolds with a snap", color: "#2FC274", accent: "#7C8DB5",
  body: "cloth", size: 1,
  glass: { front: ["seat"], back: ["legs"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="legs">
    <path class="sh" d="M10.72 27.66 A2.1 2.1 0 0 1 13.28 24.34 L35.28 41.34 A2.1 2.1 0 0 1 32.72 44.66 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M10.72 27.66 A2.1 2.1 0 0 1 13.28 24.34 L35.28 41.34 A2.1 2.1 0 0 1 32.72 44.66 Z" fill="#7C8DB5"/>
    <path class="sh" d="M34.72 24.34 A2.1 2.1 0 0 1 37.28 27.66 L15.28 44.66 A2.1 2.1 0 0 1 12.72 41.34 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M34.72 24.34 A2.1 2.1 0 0 1 37.28 27.66 L15.28 44.66 A2.1 2.1 0 0 1 12.72 41.34 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="seat">
    <path class="sh" d="M8 5 A2 2 0 0 1 10 3.4 H38 A2 2 0 0 1 40 5 L38.4 20 H9.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M8 5 A2 2 0 0 1 10 3.4 H38 A2 2 0 0 1 40 5 L38.4 20 H9.6 Z" fill="#2FC274"/>
    <path class="sh" d="M9 20.6 H39 A3 3 0 0 1 42 23.6 V25 A3 3 0 0 1 39 28 H9 A3 3 0 0 1 6 25 V23.6 A3 3 0 0 1 9 20.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M9 20.6 H39 A3 3 0 0 1 42 23.6 V25 A3 3 0 0 1 39 28 H9 A3 3 0 0 1 6 25 V23.6 A3 3 0 0 1 9 20.6 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="legs">
    <path class="gap" d="M10.72 27.66 A2.1 2.1 0 0 1 13.28 24.34 L35.28 41.34 A2.1 2.1 0 0 1 32.72 44.66 Z"/>
    <path d="M10.72 27.66 A2.1 2.1 0 0 1 13.28 24.34 L35.28 41.34 A2.1 2.1 0 0 1 32.72 44.66 Z"/>
    <path class="gap" d="M34.72 24.34 A2.1 2.1 0 0 1 37.28 27.66 L15.28 44.66 A2.1 2.1 0 0 1 12.72 41.34 Z"/>
    <path d="M34.72 24.34 A2.1 2.1 0 0 1 37.28 27.66 L15.28 44.66 A2.1 2.1 0 0 1 12.72 41.34 Z"/>
    </g>
    <g data-part="seat">
    <path class="gap" d="M8 5 A2 2 0 0 1 10 3.4 H38 A2 2 0 0 1 40 5 L38.4 20 H9.6 Z"/>
    <path d="M8 5 A2 2 0 0 1 10 3.4 H38 A2 2 0 0 1 40 5 L38.4 20 H9.6 Z"/>
    <path class="gap" d="M9 20.6 H39 A3 3 0 0 1 42 23.6 V25 A3 3 0 0 1 39 28 H9 A3 3 0 0 1 6 25 V23.6 A3 3 0 0 1 9 20.6 Z"/>
    <path d="M9 20.6 H39 A3 3 0 0 1 42 23.6 V25 A3 3 0 0 1 39 28 H9 A3 3 0 0 1 6 25 V23.6 A3 3 0 0 1 9 20.6 Z"/>
    </g>`,
  line: `
    <g data-part="legs">
    <path class="s ac" d="M10.72 27.66 A2.1 2.1 0 0 1 13.28 24.34 L35.28 41.34 A2.1 2.1 0 0 1 32.72 44.66 Z"/>
    <path class="s ac" d="M34.72 24.34 A2.1 2.1 0 0 1 37.28 27.66 L15.28 44.66 A2.1 2.1 0 0 1 12.72 41.34 Z"/>
    </g>
    <g data-part="seat">
    <path class="s" d="M8 5 A2 2 0 0 1 10 3.4 H38 A2 2 0 0 1 40 5 L38.4 20 H9.6 Z"/>
    <path class="s" d="M9 20.6 H39 A3 3 0 0 1 42 23.6 V25 A3 3 0 0 1 39 28 H9 A3 3 0 0 1 6 25 V23.6 A3 3 0 0 1 9 20.6 Z"/>
    </g>`,
  pen: { 0: "M11.53 25.63 L34.47 43.37", 1: "M36.47 25.63 L13.53 43.37", 2: [22.4, 6.6], 3: "M40.7 24.3 L7.3 24.3" },
  parts: { legs: null, seat: null },
  motion: [
    { verb: "press", part: "seat", depth: 2.4, sfx: "rustle" },
  ],
};
