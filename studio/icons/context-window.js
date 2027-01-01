// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "context-window", label: "Context window", group: "AI & data", story: "This much fits, no more", color: "#2FC274", accent: "#7C8DB5",
  body: "ui", size: 0.5,
  glass: { front: ["pane"], back: ["text"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="text">
    <path class="sh" d="M6 8.1 A2.1 2.1 0 0 1 6 3.9 L42 3.9 A2.1 2.1 0 0 1 42 8.1 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M6 8.1 A2.1 2.1 0 0 1 6 3.9 L42 3.9 A2.1 2.1 0 0 1 42 8.1 Z" fill="#7C8DB5"/>
    <path class="sh" d="M6 44.1 A2.1 2.1 0 0 1 6 39.9 L30 39.9 A2.1 2.1 0 0 1 30 44.1 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M6 44.1 A2.1 2.1 0 0 1 6 39.9 L30 39.9 A2.1 2.1 0 0 1 30 44.1 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="pane">
    <path class="sh" d="M8 13 H40 A5 5 0 0 1 45 18 V30 A5 5 0 0 1 40 35 H8 A5 5 0 0 1 3 30 V18 A5 5 0 0 1 8 13 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M8 13 H40 A5 5 0 0 1 45 18 V30 A5 5 0 0 1 40 35 H8 A5 5 0 0 1 3 30 V18 A5 5 0 0 1 8 13 Z" fill="#2FC274"/>
    <path d="M11 20.4 L37 20.4 M11 28 L28 28" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="text">
    <path class="gap" d="M6 8.1 A2.1 2.1 0 0 1 6 3.9 L42 3.9 A2.1 2.1 0 0 1 42 8.1 Z"/>
    <path d="M6 8.1 A2.1 2.1 0 0 1 6 3.9 L42 3.9 A2.1 2.1 0 0 1 42 8.1 Z"/>
    <path class="gap" d="M6 44.1 A2.1 2.1 0 0 1 6 39.9 L30 39.9 A2.1 2.1 0 0 1 30 44.1 Z"/>
    <path d="M6 44.1 A2.1 2.1 0 0 1 6 39.9 L30 39.9 A2.1 2.1 0 0 1 30 44.1 Z"/>
    </g>
    <g data-part="pane">
    <path class="gap" d="M8 13 H40 A5 5 0 0 1 45 18 V30 A5 5 0 0 1 40 35 H8 A5 5 0 0 1 3 30 V18 A5 5 0 0 1 8 13 Z"/>
    <path d="M8 13 H40 A5 5 0 0 1 45 18 V30 A5 5 0 0 1 40 35 H8 A5 5 0 0 1 3 30 V18 A5 5 0 0 1 8 13 Z"/>
    <path class="ko" d="M11 20.54 Q11 22.24 12.7 22.24 L35.3 22.24 Q37 22.24 37 20.54 L37 20.26 Q37 18.56 35.3 18.56 L12.7 18.56 Q11 18.56 11 20.26 Z"/>
    <path class="ko" d="M11 28.14 Q11 29.84 12.7 29.84 L26.3 29.84 Q28 29.84 28 28.14 L28 27.86 Q28 26.16 26.3 26.16 L12.7 26.16 Q11 26.16 11 27.86 Z"/>
    </g>`,
  line: `
    <g data-part="text">
    <path class="s ac" d="M6 8.1 A2.1 2.1 0 0 1 6 3.9 L42 3.9 A2.1 2.1 0 0 1 42 8.1 Z"/>
    <path class="s ac" d="M6 44.1 A2.1 2.1 0 0 1 6 39.9 L30 39.9 A2.1 2.1 0 0 1 30 44.1 Z"/>
    </g>
    <g data-part="pane">
    <path class="s" d="M8 13 H40 A5 5 0 0 1 45 18 V30 A5 5 0 0 1 40 35 H8 A5 5 0 0 1 3 30 V18 A5 5 0 0 1 8 13 Z"/>
    <path d="M11 20.4 L37 20.4 M11 28 L28 28"/>
    </g>`,
  pen: { 0: "M5.4 6 L42.6 6", 1: "M5.4 42 L30.6 42", 2: [23, 7.4] },
  parts: { text: null, pane: null },
  motion: [
    { verb: "slide", part: "pane", by: [0, 3], hold: 50, sfx: "glide" },
  ],
};
