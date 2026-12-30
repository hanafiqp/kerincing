// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "money-fly", label: "Money fly", group: "Money", story: "There it goes", color: "#2FC274", accent: "#4A90FF",
  body: "paper", size: 0.1,
  glass: { front: ["note"], back: ["wings"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="wings">
    <path class="sh" d="M13 15 C6 13 2.6 8 3.4 3.4 C10 3 15 7 16 14 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M13 15 C6 13 2.6 8 3.4 3.4 C10 3 15 7 16 14 Z" fill="#4A90FF"/>
    <path class="sh" d="M35 15 C42 13 45.4 8 44.6 3.4 C38 3 33 7 32 14 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M35 15 C42 13 45.4 8 44.6 3.4 C38 3 33 7 32 14 Z" fill="#4A90FF"/>
    </g>
    <g data-part="note">
    <path class="sh" d="M7.6 16 H40.4 A4 4 0 0 1 44.4 20 V36 A4 4 0 0 1 40.4 40 H7.6 A4 4 0 0 1 3.6 36 V20 A4 4 0 0 1 7.6 16 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M7.6 16 H40.4 A4 4 0 0 1 44.4 20 V36 A4 4 0 0 1 40.4 40 H7.6 A4 4 0 0 1 3.6 36 V20 A4 4 0 0 1 7.6 16 Z" fill="#2FC274"/>
    <path d="M18 28 A6 6 0 1 0 30 28 A6 6 0 1 0 18 28 Z" fill="#d1f2e0"/>
    <circle cx="11" cy="28" r="1.9" fill="#279562"/>
    <circle cx="37" cy="28" r="1.9" fill="#279562"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="wings">
    <path class="gap" d="M13 15 C6 13 2.6 8 3.4 3.4 C10 3 15 7 16 14 Z"/>
    <path d="M13 15 C6 13 2.6 8 3.4 3.4 C10 3 15 7 16 14 Z"/>
    <path class="gap" d="M35 15 C42 13 45.4 8 44.6 3.4 C38 3 33 7 32 14 Z"/>
    <path d="M35 15 C42 13 45.4 8 44.6 3.4 C38 3 33 7 32 14 Z"/>
    </g>
    <g data-part="note">
    <path class="gap" d="M7.6 16 H40.4 A4 4 0 0 1 44.4 20 V36 A4 4 0 0 1 40.4 40 H7.6 A4 4 0 0 1 3.6 36 V20 A4 4 0 0 1 7.6 16 Z"/>
    <path d="M7.6 16 H40.4 A4 4 0 0 1 44.4 20 V36 A4 4 0 0 1 40.4 40 H7.6 A4 4 0 0 1 3.6 36 V20 A4 4 0 0 1 7.6 16 Z"/>
    <path class="ko" d="M18 28 A6 6 0 1 0 30 28 A6 6 0 1 0 18 28 Z"/>
    <circle class="ko" cx="11" cy="28" r="1.9"/>
    <circle class="ko" cx="37" cy="28" r="1.9"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="wings">
    <path class="s ac" d="M13 15 C6 13 2.6 8 3.4 3.4 C10 3 15 7 16 14 Z"/>
    <path class="s ac" d="M35 15 C42 13 45.4 8 44.6 3.4 C38 3 33 7 32 14 Z"/>
    </g>
    <g data-part="note">
    <path class="s" d="M7.6 16 H40.4 A4 4 0 0 1 44.4 20 V36 A4 4 0 0 1 40.4 40 H7.6 A4 4 0 0 1 3.6 36 V20 A4 4 0 0 1 7.6 16 Z"/>
    <path class="s lt" d="M18 28 A6 6 0 1 0 30 28 A6 6 0 1 0 18 28 Z"/>
    <circle class="dot" cx="11" cy="28" r="1.61"/>
    <circle class="dot" cx="37" cy="28" r="1.61"/>
    </g>
    </g>`,
  pen: { 0: "M14.75 13.45 L9.95 9.28 Q8.15 7.71 6.98 5.62 L5.82 3.54", 1: "M33.25 13.45 L38.05 9.28 Q39.85 7.71 41.02 5.62 L42.18 3.54", 2: [40.4, 7.4] },
  parts: { all: null, wings: "all", note: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -4], hold: 50, sfx: "swoosh" },
  ],
};
