// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "gap-horizontal", label: "Gap horizontal", group: "Align & justify", story: "The gap between two columns", color: "#FF8F4A", accent: "#4B5BD6",
  body: "ui", size: 0.7,
  glass: { front: ["blocks"], back: ["gap"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="blocks">
    <path class="sh" d="M7 6 H13.4 A3 3 0 0 1 16.4 9 V39 A3 3 0 0 1 13.4 42 H7 A3 3 0 0 1 4 39 V9 A3 3 0 0 1 7 6 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M7 6 H13.4 A3 3 0 0 1 16.4 9 V39 A3 3 0 0 1 13.4 42 H7 A3 3 0 0 1 4 39 V9 A3 3 0 0 1 7 6 Z" fill="#FF8F4A"/>
    <path class="sh" d="M34.6 6 H41 A3 3 0 0 1 44 9 V39 A3 3 0 0 1 41 42 H34.6 A3 3 0 0 1 31.6 39 V9 A3 3 0 0 1 34.6 6 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M34.6 6 H41 A3 3 0 0 1 44 9 V39 A3 3 0 0 1 41 42 H34.6 A3 3 0 0 1 31.6 39 V9 A3 3 0 0 1 34.6 6 Z" fill="#FF8F4A"/>
    </g>
    <g data-part="gap">
    <path class="sh" d="M21.7 10 A2.3 2.3 0 0 1 26.3 10 L26.3 38 A2.3 2.3 0 0 1 21.7 38 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M21.7 10 A2.3 2.3 0 0 1 26.3 10 L26.3 38 A2.3 2.3 0 0 1 21.7 38 Z" fill="#4B5BD6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="blocks">
    <path class="gap" d="M7 6 H13.4 A3 3 0 0 1 16.4 9 V39 A3 3 0 0 1 13.4 42 H7 A3 3 0 0 1 4 39 V9 A3 3 0 0 1 7 6 Z"/>
    <path d="M7 6 H13.4 A3 3 0 0 1 16.4 9 V39 A3 3 0 0 1 13.4 42 H7 A3 3 0 0 1 4 39 V9 A3 3 0 0 1 7 6 Z"/>
    <path class="gap" d="M34.6 6 H41 A3 3 0 0 1 44 9 V39 A3 3 0 0 1 41 42 H34.6 A3 3 0 0 1 31.6 39 V9 A3 3 0 0 1 34.6 6 Z"/>
    <path d="M34.6 6 H41 A3 3 0 0 1 44 9 V39 A3 3 0 0 1 41 42 H34.6 A3 3 0 0 1 31.6 39 V9 A3 3 0 0 1 34.6 6 Z"/>
    </g>
    <g data-part="gap">
    <path class="gap" d="M21.7 10 A2.3 2.3 0 0 1 26.3 10 L26.3 38 A2.3 2.3 0 0 1 21.7 38 Z"/>
    <path d="M21.7 10 A2.3 2.3 0 0 1 26.3 10 L26.3 38 A2.3 2.3 0 0 1 21.7 38 Z"/>
    </g>`,
  line: `
    <g data-part="blocks">
    <path class="s" d="M7 6 H13.4 A3 3 0 0 1 16.4 9 V39 A3 3 0 0 1 13.4 42 H7 A3 3 0 0 1 4 39 V9 A3 3 0 0 1 7 6 Z"/>
    <path class="s" d="M34.6 6 H41 A3 3 0 0 1 44 9 V39 A3 3 0 0 1 41 42 H34.6 A3 3 0 0 1 31.6 39 V9 A3 3 0 0 1 34.6 6 Z"/>
    </g>
    <g data-part="gap">
    <path class="s ac" d="M21.7 10 A2.3 2.3 0 0 1 26.3 10 L26.3 38 A2.3 2.3 0 0 1 21.7 38 Z"/>
    </g>`,
  pen: { 0: [12.8, 6.6], 1: [12.8, 6.6], 2: "M24 9.2 L24 38.8" },
  parts: { blocks: null, gap: null },
  motion: [
    { verb: "pop", part: "gap", scale: 1.2, sfx: "near" },
  ],
};
