// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "align-objects-center", label: "Align objects center", group: "Align & arrange", story: "Blocks center on the line", color: "#8B6CFF", accent: "#4B5BD6",
  body: "ui", size: 0.8,
  glass: { front: ["a", "b"], back: ["guide"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="guide">
    <path class="sh" d="M23.6 3 H24.4 A2.6 2.6 0 0 1 27 5.6 V42.4 A2.6 2.6 0 0 1 24.4 45 H23.6 A2.6 2.6 0 0 1 21 42.4 V5.6 A2.6 2.6 0 0 1 23.6 3 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M23.6 3 H24.4 A2.6 2.6 0 0 1 27 5.6 V42.4 A2.6 2.6 0 0 1 24.4 45 H23.6 A2.6 2.6 0 0 1 21 42.4 V5.6 A2.6 2.6 0 0 1 23.6 3 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="a">
    <path class="sh" d="M7.4 8 H40.6 A3.4 3.4 0 0 1 44 11.4 V16.6 A3.4 3.4 0 0 1 40.6 20 H7.4 A3.4 3.4 0 0 1 4 16.6 V11.4 A3.4 3.4 0 0 1 7.4 8 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M7.4 8 H40.6 A3.4 3.4 0 0 1 44 11.4 V16.6 A3.4 3.4 0 0 1 40.6 20 H7.4 A3.4 3.4 0 0 1 4 16.6 V11.4 A3.4 3.4 0 0 1 7.4 8 Z" fill="#8B6CFF"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M14.4 28 H33.6 A3.4 3.4 0 0 1 37 31.4 V36.6 A3.4 3.4 0 0 1 33.6 40 H14.4 A3.4 3.4 0 0 1 11 36.6 V31.4 A3.4 3.4 0 0 1 14.4 28 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M14.4 28 H33.6 A3.4 3.4 0 0 1 37 31.4 V36.6 A3.4 3.4 0 0 1 33.6 40 H14.4 A3.4 3.4 0 0 1 11 36.6 V31.4 A3.4 3.4 0 0 1 14.4 28 Z" fill="#8B6CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="guide">
    <path class="gap" d="M23.6 3 H24.4 A2.6 2.6 0 0 1 27 5.6 V42.4 A2.6 2.6 0 0 1 24.4 45 H23.6 A2.6 2.6 0 0 1 21 42.4 V5.6 A2.6 2.6 0 0 1 23.6 3 Z"/>
    <path d="M23.6 3 H24.4 A2.6 2.6 0 0 1 27 5.6 V42.4 A2.6 2.6 0 0 1 24.4 45 H23.6 A2.6 2.6 0 0 1 21 42.4 V5.6 A2.6 2.6 0 0 1 23.6 3 Z"/>
    </g>
    <g data-part="a">
    <path class="gap" d="M7.4 8 H40.6 A3.4 3.4 0 0 1 44 11.4 V16.6 A3.4 3.4 0 0 1 40.6 20 H7.4 A3.4 3.4 0 0 1 4 16.6 V11.4 A3.4 3.4 0 0 1 7.4 8 Z"/>
    <path d="M7.4 8 H40.6 A3.4 3.4 0 0 1 44 11.4 V16.6 A3.4 3.4 0 0 1 40.6 20 H7.4 A3.4 3.4 0 0 1 4 16.6 V11.4 A3.4 3.4 0 0 1 7.4 8 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M14.4 28 H33.6 A3.4 3.4 0 0 1 37 31.4 V36.6 A3.4 3.4 0 0 1 33.6 40 H14.4 A3.4 3.4 0 0 1 11 36.6 V31.4 A3.4 3.4 0 0 1 14.4 28 Z"/>
    <path d="M14.4 28 H33.6 A3.4 3.4 0 0 1 37 31.4 V36.6 A3.4 3.4 0 0 1 33.6 40 H14.4 A3.4 3.4 0 0 1 11 36.6 V31.4 A3.4 3.4 0 0 1 14.4 28 Z"/>
    </g>`,
  line: `
    <g data-part="guide">
    <path class="s ac" d="M23.6 3 H24.4 A2.6 2.6 0 0 1 27 5.6 V42.4 A2.6 2.6 0 0 1 24.4 45 H23.6 A2.6 2.6 0 0 1 21 42.4 V5.6 A2.6 2.6 0 0 1 23.6 3 Z"/>
    </g>
    <g data-part="a">
    <path class="s" d="M7.4 8 H40.6 A3.4 3.4 0 0 1 44 11.4 V16.6 A3.4 3.4 0 0 1 40.6 20 H7.4 A3.4 3.4 0 0 1 4 16.6 V11.4 A3.4 3.4 0 0 1 7.4 8 Z"/>
    </g>
    <g data-part="b">
    <path class="s" d="M14.4 28 H33.6 A3.4 3.4 0 0 1 37 31.4 V36.6 A3.4 3.4 0 0 1 33.6 40 H14.4 A3.4 3.4 0 0 1 11 36.6 V31.4 A3.4 3.4 0 0 1 14.4 28 Z"/>
    </g>`,
  pen: { 0: "M24 4.3 L24 43.7", 1: [24.8, 6.9], 2: [21.8, 5.6] },
  parts: { guide: null, a: null, b: null },
  motion: [
    { verb: "slide", part: "a", by: [-3, 0], hold: 40, material: "switch", sfx: "latch" },
    { verb: "slide", part: "b", by: [3, 0], hold: 40, sfx: "none", delay: 90 },
  ],
};
