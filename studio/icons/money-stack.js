// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "money-stack", label: "Money stack", group: "Money", story: "Counts the notes", color: "#2FC274", accent: "#1E9A5A",
  body: "paper", size: 0.6,
  glass: { front: ["top"], back: ["low"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="low">
    <path class="sh" d="M5 27 H43 V31 A3 3 0 0 1 40 34 H8 A3 3 0 0 1 5 31 Z" fill="#1a774f" transform="translate(0 1.6)"/>
    <path d="M5 27 H43 V31 A3 3 0 0 1 40 34 H8 A3 3 0 0 1 5 31 Z" fill="#1E9A5A"/>
    <path class="sh" d="M5 36 H43 V40 A3 3 0 0 1 40 43 H8 A3 3 0 0 1 5 40 Z" fill="#1a774f" transform="translate(0 1.6)"/>
    <path d="M5 36 H43 V40 A3 3 0 0 1 40 43 H8 A3 3 0 0 1 5 40 Z" fill="#1E9A5A"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M7.2 5 H40.8 A3.6 3.6 0 0 1 44.4 8.6 V21.4 A3.6 3.6 0 0 1 40.8 25 H7.2 A3.6 3.6 0 0 1 3.6 21.4 V8.6 A3.6 3.6 0 0 1 7.2 5 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M7.2 5 H40.8 A3.6 3.6 0 0 1 44.4 8.6 V21.4 A3.6 3.6 0 0 1 40.8 25 H7.2 A3.6 3.6 0 0 1 3.6 21.4 V8.6 A3.6 3.6 0 0 1 7.2 5 Z" fill="#2FC274"/>
    <path d="M19 15 A5 5 0 1 0 29 15 A5 5 0 1 0 19 15 Z" fill="#d1f2e0"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="low">
    <path class="gap" d="M5 27 H43 V31 A3 3 0 0 1 40 34 H8 A3 3 0 0 1 5 31 Z"/>
    <path d="M5 27 H43 V31 A3 3 0 0 1 40 34 H8 A3 3 0 0 1 5 31 Z"/>
    <path class="gap" d="M5 36 H43 V40 A3 3 0 0 1 40 43 H8 A3 3 0 0 1 5 40 Z"/>
    <path d="M5 36 H43 V40 A3 3 0 0 1 40 43 H8 A3 3 0 0 1 5 40 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M7.2 5 H40.8 A3.6 3.6 0 0 1 44.4 8.6 V21.4 A3.6 3.6 0 0 1 40.8 25 H7.2 A3.6 3.6 0 0 1 3.6 21.4 V8.6 A3.6 3.6 0 0 1 7.2 5 Z"/>
    <path d="M7.2 5 H40.8 A3.6 3.6 0 0 1 44.4 8.6 V21.4 A3.6 3.6 0 0 1 40.8 25 H7.2 A3.6 3.6 0 0 1 3.6 21.4 V8.6 A3.6 3.6 0 0 1 7.2 5 Z"/>
    <path class="ko" d="M19 15 A5 5 0 1 0 29 15 A5 5 0 1 0 19 15 Z"/>
    </g>`,
  line: `
    <g data-part="low">
    <path class="s ac" d="M5 27 H43 V31 A3 3 0 0 1 40 34 H8 A3 3 0 0 1 5 31 Z"/>
    <path class="s ac" d="M5 36 H43 V40 A3 3 0 0 1 40 43 H8 A3 3 0 0 1 5 40 Z"/>
    </g>
    <g data-part="top">
    <path class="s" d="M7.2 5 H40.8 A3.6 3.6 0 0 1 44.4 8.6 V21.4 A3.6 3.6 0 0 1 40.8 25 H7.2 A3.6 3.6 0 0 1 3.6 21.4 V8.6 A3.6 3.6 0 0 1 7.2 5 Z"/>
    <path class="s lt" d="M19 15 A5 5 0 1 0 29 15 A5 5 0 1 0 19 15 Z"/>
    </g>`,
  pen: { 0: "M6.3 30.5 L41.7 30.5", 1: "M6.3 39.5 L41.7 39.5", 2: [24.2, 7.4] },
  parts: { low: null, top: null },
  motion: [
    { verb: "slide", part: "top", by: [0, -3], hold: 50, sfx: "rustle" },
  ],
};
