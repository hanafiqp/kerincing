// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "justify-vertical-start", label: "Justify vertical start", group: "Align & justify", story: "Blocks gather at the start", color: "#3F9BFF", accent: "#A9B8E0",
  body: "ui", size: 0.7,
  glass: { front: ["blocks"], back: ["walls"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="walls">
    <path class="sh" d="M7.3 3.3 H40.7 A1.9 1.9 0 0 1 42.6 5.2 V5.4 A1.9 1.9 0 0 1 40.7 7.3 H7.3 A1.9 1.9 0 0 1 5.4 5.4 V5.2 A1.9 1.9 0 0 1 7.3 3.3 Z" fill="#818db2" transform="translate(0 1.6)"/>
    <path d="M7.3 3.3 H40.7 A1.9 1.9 0 0 1 42.6 5.2 V5.4 A1.9 1.9 0 0 1 40.7 7.3 H7.3 A1.9 1.9 0 0 1 5.4 5.4 V5.2 A1.9 1.9 0 0 1 7.3 3.3 Z" fill="#A9B8E0"/>
    </g>
    <g data-part="blocks">
    <path class="sh" d="M17.4 9.2 H30.6 A2.4 2.4 0 0 1 33 11.6 V14.4 A2.4 2.4 0 0 1 30.6 16.8 H17.4 A2.4 2.4 0 0 1 15 14.4 V11.6 A2.4 2.4 0 0 1 17.4 9.2 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M17.4 9.2 H30.6 A2.4 2.4 0 0 1 33 11.6 V14.4 A2.4 2.4 0 0 1 30.6 16.8 H17.4 A2.4 2.4 0 0 1 15 14.4 V11.6 A2.4 2.4 0 0 1 17.4 9.2 Z" fill="#3F9BFF"/>
    <path class="sh" d="M17.4 21.2 H30.6 A2.4 2.4 0 0 1 33 23.6 V26.4 A2.4 2.4 0 0 1 30.6 28.8 H17.4 A2.4 2.4 0 0 1 15 26.4 V23.6 A2.4 2.4 0 0 1 17.4 21.2 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M17.4 21.2 H30.6 A2.4 2.4 0 0 1 33 23.6 V26.4 A2.4 2.4 0 0 1 30.6 28.8 H17.4 A2.4 2.4 0 0 1 15 26.4 V23.6 A2.4 2.4 0 0 1 17.4 21.2 Z" fill="#3F9BFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="walls">
    <path class="gap" d="M7.3 3.3 H40.7 A1.9 1.9 0 0 1 42.6 5.2 V5.4 A1.9 1.9 0 0 1 40.7 7.3 H7.3 A1.9 1.9 0 0 1 5.4 5.4 V5.2 A1.9 1.9 0 0 1 7.3 3.3 Z"/>
    <path d="M7.3 3.3 H40.7 A1.9 1.9 0 0 1 42.6 5.2 V5.4 A1.9 1.9 0 0 1 40.7 7.3 H7.3 A1.9 1.9 0 0 1 5.4 5.4 V5.2 A1.9 1.9 0 0 1 7.3 3.3 Z"/>
    </g>
    <g data-part="blocks">
    <path class="gap" d="M17.4 9.2 H30.6 A2.4 2.4 0 0 1 33 11.6 V14.4 A2.4 2.4 0 0 1 30.6 16.8 H17.4 A2.4 2.4 0 0 1 15 14.4 V11.6 A2.4 2.4 0 0 1 17.4 9.2 Z"/>
    <path d="M17.4 9.2 H30.6 A2.4 2.4 0 0 1 33 11.6 V14.4 A2.4 2.4 0 0 1 30.6 16.8 H17.4 A2.4 2.4 0 0 1 15 14.4 V11.6 A2.4 2.4 0 0 1 17.4 9.2 Z"/>
    <path class="gap" d="M17.4 21.2 H30.6 A2.4 2.4 0 0 1 33 23.6 V26.4 A2.4 2.4 0 0 1 30.6 28.8 H17.4 A2.4 2.4 0 0 1 15 26.4 V23.6 A2.4 2.4 0 0 1 17.4 21.2 Z"/>
    <path d="M17.4 21.2 H30.6 A2.4 2.4 0 0 1 33 23.6 V26.4 A2.4 2.4 0 0 1 30.6 28.8 H17.4 A2.4 2.4 0 0 1 15 26.4 V23.6 A2.4 2.4 0 0 1 17.4 21.2 Z"/>
    </g>`,
  line: `
    <g data-part="walls">
    <path class="s ac" d="M7.3 3.3 H40.7 A1.9 1.9 0 0 1 42.6 5.2 V5.4 A1.9 1.9 0 0 1 40.7 7.3 H7.3 A1.9 1.9 0 0 1 5.4 5.4 V5.2 A1.9 1.9 0 0 1 7.3 3.3 Z"/>
    </g>
    <g data-part="blocks">
    <path class="s" d="M17.4 9.2 H30.6 A2.4 2.4 0 0 1 33 11.6 V14.4 A2.4 2.4 0 0 1 30.6 16.8 H17.4 A2.4 2.4 0 0 1 15 14.4 V11.6 A2.4 2.4 0 0 1 17.4 9.2 Z"/>
    <path class="s" d="M17.4 21.2 H30.6 A2.4 2.4 0 0 1 33 23.6 V26.4 A2.4 2.4 0 0 1 30.6 28.8 H17.4 A2.4 2.4 0 0 1 15 26.4 V23.6 A2.4 2.4 0 0 1 17.4 21.2 Z"/>
    </g>`,
  pen: { 0: "M6.7 5.3 L41.3 5.3", 1: [5, 6.2] },
  parts: { walls: null, blocks: null },
  motion: [
    { verb: "slide", part: "blocks", by: [0, -2], hold: 60, sfx: "rows" },
  ],
};
