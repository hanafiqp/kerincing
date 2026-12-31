// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "gap-vertical", label: "Gap vertical", group: "Align & justify", story: "The gap between two rows", color: "#FF6FA5", accent: "#4B5BD6",
  body: "ui", size: 0.7,
  glass: { front: ["blocks"], back: ["gap"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="blocks">
    <path class="sh" d="M9 4 H39 A3 3 0 0 1 42 7 V13.4 A3 3 0 0 1 39 16.4 H9 A3 3 0 0 1 6 13.4 V7 A3 3 0 0 1 9 4 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M9 4 H39 A3 3 0 0 1 42 7 V13.4 A3 3 0 0 1 39 16.4 H9 A3 3 0 0 1 6 13.4 V7 A3 3 0 0 1 9 4 Z" fill="#FF6FA5"/>
    <path class="sh" d="M9 31.6 H39 A3 3 0 0 1 42 34.6 V41 A3 3 0 0 1 39 44 H9 A3 3 0 0 1 6 41 V34.6 A3 3 0 0 1 9 31.6 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M9 31.6 H39 A3 3 0 0 1 42 34.6 V41 A3 3 0 0 1 39 44 H9 A3 3 0 0 1 6 41 V34.6 A3 3 0 0 1 9 31.6 Z" fill="#FF6FA5"/>
    </g>
    <g data-part="gap">
    <path class="sh" d="M10 26.3 A2.3 2.3 0 0 1 10 21.7 L38 21.7 A2.3 2.3 0 0 1 38 26.3 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M10 26.3 A2.3 2.3 0 0 1 10 21.7 L38 21.7 A2.3 2.3 0 0 1 38 26.3 Z" fill="#4B5BD6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="blocks">
    <path class="gap" d="M9 4 H39 A3 3 0 0 1 42 7 V13.4 A3 3 0 0 1 39 16.4 H9 A3 3 0 0 1 6 13.4 V7 A3 3 0 0 1 9 4 Z"/>
    <path d="M9 4 H39 A3 3 0 0 1 42 7 V13.4 A3 3 0 0 1 39 16.4 H9 A3 3 0 0 1 6 13.4 V7 A3 3 0 0 1 9 4 Z"/>
    <path class="gap" d="M9 31.6 H39 A3 3 0 0 1 42 34.6 V41 A3 3 0 0 1 39 44 H9 A3 3 0 0 1 6 41 V34.6 A3 3 0 0 1 9 31.6 Z"/>
    <path d="M9 31.6 H39 A3 3 0 0 1 42 34.6 V41 A3 3 0 0 1 39 44 H9 A3 3 0 0 1 6 41 V34.6 A3 3 0 0 1 9 31.6 Z"/>
    </g>
    <g data-part="gap">
    <path class="gap" d="M10 26.3 A2.3 2.3 0 0 1 10 21.7 L38 21.7 A2.3 2.3 0 0 1 38 26.3 Z"/>
    <path d="M10 26.3 A2.3 2.3 0 0 1 10 21.7 L38 21.7 A2.3 2.3 0 0 1 38 26.3 Z"/>
    </g>`,
  line: `
    <g data-part="blocks">
    <path class="s" d="M9 4 H39 A3 3 0 0 1 42 7 V13.4 A3 3 0 0 1 39 16.4 H9 A3 3 0 0 1 6 13.4 V7 A3 3 0 0 1 9 4 Z"/>
    <path class="s" d="M9 31.6 H39 A3 3 0 0 1 42 34.6 V41 A3 3 0 0 1 39 44 H9 A3 3 0 0 1 6 41 V34.6 A3 3 0 0 1 9 31.6 Z"/>
    </g>
    <g data-part="gap">
    <path class="s ac" d="M10 26.3 A2.3 2.3 0 0 1 10 21.7 L38 21.7 A2.3 2.3 0 0 1 38 26.3 Z"/>
    </g>`,
  pen: { 0: [21.8, 6.6], 1: [21.8, 6.6], 2: "M9.2 24 L38.8 24" },
  parts: { blocks: null, gap: null },
  motion: [
    { verb: "pop", part: "gap", scale: 1.2, sfx: "near" },
  ],
};
