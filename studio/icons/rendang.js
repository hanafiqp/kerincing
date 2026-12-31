// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "rendang", label: "Rendang", group: "More food", story: "Hours on low heat", color: "#A9683A", accent: "#2FC274",
  body: "food", size: 0.5,
  glass: { front: ["leaf"], back: [], top: ["meat"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="leaf">
    <path class="sh" d="M4 27 C9 16 37 14 45 24 C41 38 15 43 4 27 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M4 27 C9 16 37 14 45 24 C41 38 15 43 4 27 Z" fill="#2FC274"/>
    </g>
    <g data-part="meat">
    <path class="sh" d="M10.6 25 A6.4 6.4 0 1 0 23.4 25 A6.4 6.4 0 1 0 10.6 25 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M10.6 25 A6.4 6.4 0 1 0 23.4 25 A6.4 6.4 0 1 0 10.6 25 Z" fill="#A9683A"/>
    <path class="sh" d="M22 22 A7 7 0 1 0 36 22 A7 7 0 1 0 22 22 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M22 22 A7 7 0 1 0 36 22 A7 7 0 1 0 22 22 Z" fill="#A9683A"/>
    <path class="sh" d="M21.4 32 A5.6 5.6 0 1 0 32.6 32 A5.6 5.6 0 1 0 21.4 32 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M21.4 32 A5.6 5.6 0 1 0 32.6 32 A5.6 5.6 0 1 0 21.4 32 Z" fill="#A9683A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="leaf">
    <path class="gap" d="M4 27 C9 16 37 14 45 24 C41 38 15 43 4 27 Z"/>
    <path d="M4 27 C9 16 37 14 45 24 C41 38 15 43 4 27 Z"/>
    </g>
    <g data-part="meat">
    <path class="gap" d="M10.6 25 A6.4 6.4 0 1 0 23.4 25 A6.4 6.4 0 1 0 10.6 25 Z"/>
    <path d="M10.6 25 A6.4 6.4 0 1 0 23.4 25 A6.4 6.4 0 1 0 10.6 25 Z"/>
    <path class="gap" d="M22 22 A7 7 0 1 0 36 22 A7 7 0 1 0 22 22 Z"/>
    <path d="M22 22 A7 7 0 1 0 36 22 A7 7 0 1 0 22 22 Z"/>
    <path class="gap" d="M21.4 32 A5.6 5.6 0 1 0 32.6 32 A5.6 5.6 0 1 0 21.4 32 Z"/>
    <path d="M21.4 32 A5.6 5.6 0 1 0 32.6 32 A5.6 5.6 0 1 0 21.4 32 Z"/>
    </g>`,
  line: `
    <g data-part="leaf">
    <path class="s ac" d="M4 27 C9 16 37 14 45 24 C41 38 15 43 4 27 Z"/>
    </g>
    <g data-part="meat">
    <path class="s" d="M10.6 25 A6.4 6.4 0 1 0 23.4 25 A6.4 6.4 0 1 0 10.6 25 Z"/>
    <path class="s" d="M22 22 A7 7 0 1 0 36 22 A7 7 0 1 0 22 22 Z"/>
    <path class="s" d="M21.4 32 A5.6 5.6 0 1 0 32.6 32 A5.6 5.6 0 1 0 21.4 32 Z"/>
    </g>`,
  pen: { 0: [47.6, 6.8] },
  parts: { leaf: null, meat: null },
  motion: [
    { verb: "press", part: "meat", depth: 2.4, sfx: "sizzle" },
  ],
};
