// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "justify-vertical-end", label: "Justify vertical end", group: "Align & justify", story: "Blocks gather at the end", color: "#E0559B", accent: "#A9B8E0",
  body: "ui", size: 0.7,
  glass: { front: ["blocks"], back: ["walls"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="walls">
    <path class="sh" d="M7.3 40.7 H40.7 A1.9 1.9 0 0 1 42.6 42.6 V42.8 A1.9 1.9 0 0 1 40.7 44.7 H7.3 A1.9 1.9 0 0 1 5.4 42.8 V42.6 A1.9 1.9 0 0 1 7.3 40.7 Z" fill="#818db2" transform="translate(0 1.6)"/>
    <path d="M7.3 40.7 H40.7 A1.9 1.9 0 0 1 42.6 42.6 V42.8 A1.9 1.9 0 0 1 40.7 44.7 H7.3 A1.9 1.9 0 0 1 5.4 42.8 V42.6 A1.9 1.9 0 0 1 7.3 40.7 Z" fill="#A9B8E0"/>
    </g>
    <g data-part="blocks">
    <path class="sh" d="M17.4 19.2 H30.6 A2.4 2.4 0 0 1 33 21.6 V24.4 A2.4 2.4 0 0 1 30.6 26.8 H17.4 A2.4 2.4 0 0 1 15 24.4 V21.6 A2.4 2.4 0 0 1 17.4 19.2 Z" fill="#aa447f" transform="translate(0 1.6)"/>
    <path d="M17.4 19.2 H30.6 A2.4 2.4 0 0 1 33 21.6 V24.4 A2.4 2.4 0 0 1 30.6 26.8 H17.4 A2.4 2.4 0 0 1 15 24.4 V21.6 A2.4 2.4 0 0 1 17.4 19.2 Z" fill="#E0559B"/>
    <path class="sh" d="M17.4 31.2 H30.6 A2.4 2.4 0 0 1 33 33.6 V36.4 A2.4 2.4 0 0 1 30.6 38.8 H17.4 A2.4 2.4 0 0 1 15 36.4 V33.6 A2.4 2.4 0 0 1 17.4 31.2 Z" fill="#aa447f" transform="translate(0 1.6)"/>
    <path d="M17.4 31.2 H30.6 A2.4 2.4 0 0 1 33 33.6 V36.4 A2.4 2.4 0 0 1 30.6 38.8 H17.4 A2.4 2.4 0 0 1 15 36.4 V33.6 A2.4 2.4 0 0 1 17.4 31.2 Z" fill="#E0559B"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="walls">
    <path class="gap" d="M7.3 40.7 H40.7 A1.9 1.9 0 0 1 42.6 42.6 V42.8 A1.9 1.9 0 0 1 40.7 44.7 H7.3 A1.9 1.9 0 0 1 5.4 42.8 V42.6 A1.9 1.9 0 0 1 7.3 40.7 Z"/>
    <path d="M7.3 40.7 H40.7 A1.9 1.9 0 0 1 42.6 42.6 V42.8 A1.9 1.9 0 0 1 40.7 44.7 H7.3 A1.9 1.9 0 0 1 5.4 42.8 V42.6 A1.9 1.9 0 0 1 7.3 40.7 Z"/>
    </g>
    <g data-part="blocks">
    <path class="gap" d="M17.4 19.2 H30.6 A2.4 2.4 0 0 1 33 21.6 V24.4 A2.4 2.4 0 0 1 30.6 26.8 H17.4 A2.4 2.4 0 0 1 15 24.4 V21.6 A2.4 2.4 0 0 1 17.4 19.2 Z"/>
    <path d="M17.4 19.2 H30.6 A2.4 2.4 0 0 1 33 21.6 V24.4 A2.4 2.4 0 0 1 30.6 26.8 H17.4 A2.4 2.4 0 0 1 15 24.4 V21.6 A2.4 2.4 0 0 1 17.4 19.2 Z"/>
    <path class="gap" d="M17.4 31.2 H30.6 A2.4 2.4 0 0 1 33 33.6 V36.4 A2.4 2.4 0 0 1 30.6 38.8 H17.4 A2.4 2.4 0 0 1 15 36.4 V33.6 A2.4 2.4 0 0 1 17.4 31.2 Z"/>
    <path d="M17.4 31.2 H30.6 A2.4 2.4 0 0 1 33 33.6 V36.4 A2.4 2.4 0 0 1 30.6 38.8 H17.4 A2.4 2.4 0 0 1 15 36.4 V33.6 A2.4 2.4 0 0 1 17.4 31.2 Z"/>
    </g>`,
  line: `
    <g data-part="walls">
    <path class="s ac" d="M7.3 40.7 H40.7 A1.9 1.9 0 0 1 42.6 42.6 V42.8 A1.9 1.9 0 0 1 40.7 44.7 H7.3 A1.9 1.9 0 0 1 5.4 42.8 V42.6 A1.9 1.9 0 0 1 7.3 40.7 Z"/>
    </g>
    <g data-part="blocks">
    <path class="s" d="M17.4 19.2 H30.6 A2.4 2.4 0 0 1 33 21.6 V24.4 A2.4 2.4 0 0 1 30.6 26.8 H17.4 A2.4 2.4 0 0 1 15 24.4 V21.6 A2.4 2.4 0 0 1 17.4 19.2 Z"/>
    <path class="s" d="M17.4 31.2 H30.6 A2.4 2.4 0 0 1 33 33.6 V36.4 A2.4 2.4 0 0 1 30.6 38.8 H17.4 A2.4 2.4 0 0 1 15 36.4 V33.6 A2.4 2.4 0 0 1 17.4 31.2 Z"/>
    </g>`,
  pen: { 0: "M6.7 42.7 L41.3 42.7", 1: [5, 6.2] },
  parts: { walls: null, blocks: null },
  motion: [
    { verb: "slide", part: "blocks", by: [0, 2], hold: 60, sfx: "rows" },
  ],
};
