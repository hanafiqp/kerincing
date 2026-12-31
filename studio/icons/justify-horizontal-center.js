// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "justify-horizontal-center", label: "Justify horizontal center", group: "Align & justify", story: "Blocks gather in the middle", color: "#2FC274", accent: "#A9B8E0",
  body: "ui", size: 0.7,
  glass: { front: ["blocks"], back: ["walls"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="walls">
    <path class="sh" d="M5.4 40 H42.6 A2 2 0 0 1 44.6 42 V42.6 A2 2 0 0 1 42.6 44.6 H5.4 A2 2 0 0 1 3.4 42.6 V42 A2 2 0 0 1 5.4 40 Z" fill="#818db2" transform="translate(0 1.6)"/>
    <path d="M5.4 40 H42.6 A2 2 0 0 1 44.6 42 V42.6 A2 2 0 0 1 42.6 44.6 H5.4 A2 2 0 0 1 3.4 42.6 V42 A2 2 0 0 1 5.4 40 Z" fill="#A9B8E0"/>
    </g>
    <g data-part="blocks">
    <path class="sh" d="M16.6 15 H19.4 A2.4 2.4 0 0 1 21.8 17.4 V30.6 A2.4 2.4 0 0 1 19.4 33 H16.6 A2.4 2.4 0 0 1 14.2 30.6 V17.4 A2.4 2.4 0 0 1 16.6 15 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M16.6 15 H19.4 A2.4 2.4 0 0 1 21.8 17.4 V30.6 A2.4 2.4 0 0 1 19.4 33 H16.6 A2.4 2.4 0 0 1 14.2 30.6 V17.4 A2.4 2.4 0 0 1 16.6 15 Z" fill="#2FC274"/>
    <path class="sh" d="M28.6 15 H31.4 A2.4 2.4 0 0 1 33.8 17.4 V30.6 A2.4 2.4 0 0 1 31.4 33 H28.6 A2.4 2.4 0 0 1 26.2 30.6 V17.4 A2.4 2.4 0 0 1 28.6 15 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M28.6 15 H31.4 A2.4 2.4 0 0 1 33.8 17.4 V30.6 A2.4 2.4 0 0 1 31.4 33 H28.6 A2.4 2.4 0 0 1 26.2 30.6 V17.4 A2.4 2.4 0 0 1 28.6 15 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="walls">
    <path class="gap" d="M5.4 40 H42.6 A2 2 0 0 1 44.6 42 V42.6 A2 2 0 0 1 42.6 44.6 H5.4 A2 2 0 0 1 3.4 42.6 V42 A2 2 0 0 1 5.4 40 Z"/>
    <path d="M5.4 40 H42.6 A2 2 0 0 1 44.6 42 V42.6 A2 2 0 0 1 42.6 44.6 H5.4 A2 2 0 0 1 3.4 42.6 V42 A2 2 0 0 1 5.4 40 Z"/>
    </g>
    <g data-part="blocks">
    <path class="gap" d="M16.6 15 H19.4 A2.4 2.4 0 0 1 21.8 17.4 V30.6 A2.4 2.4 0 0 1 19.4 33 H16.6 A2.4 2.4 0 0 1 14.2 30.6 V17.4 A2.4 2.4 0 0 1 16.6 15 Z"/>
    <path d="M16.6 15 H19.4 A2.4 2.4 0 0 1 21.8 17.4 V30.6 A2.4 2.4 0 0 1 19.4 33 H16.6 A2.4 2.4 0 0 1 14.2 30.6 V17.4 A2.4 2.4 0 0 1 16.6 15 Z"/>
    <path class="gap" d="M28.6 15 H31.4 A2.4 2.4 0 0 1 33.8 17.4 V30.6 A2.4 2.4 0 0 1 31.4 33 H28.6 A2.4 2.4 0 0 1 26.2 30.6 V17.4 A2.4 2.4 0 0 1 28.6 15 Z"/>
    <path d="M28.6 15 H31.4 A2.4 2.4 0 0 1 33.8 17.4 V30.6 A2.4 2.4 0 0 1 31.4 33 H28.6 A2.4 2.4 0 0 1 26.2 30.6 V17.4 A2.4 2.4 0 0 1 28.6 15 Z"/>
    </g>`,
  line: `
    <g data-part="walls">
    <path class="s ac" d="M5.4 40 H42.6 A2 2 0 0 1 44.6 42 V42.6 A2 2 0 0 1 42.6 44.6 H5.4 A2 2 0 0 1 3.4 42.6 V42 A2 2 0 0 1 5.4 40 Z"/>
    </g>
    <g data-part="blocks">
    <path class="s" d="M16.6 15 H19.4 A2.4 2.4 0 0 1 21.8 17.4 V30.6 A2.4 2.4 0 0 1 19.4 33 H16.6 A2.4 2.4 0 0 1 14.2 30.6 V17.4 A2.4 2.4 0 0 1 16.6 15 Z"/>
    <path class="s" d="M28.6 15 H31.4 A2.4 2.4 0 0 1 33.8 17.4 V30.6 A2.4 2.4 0 0 1 31.4 33 H28.6 A2.4 2.4 0 0 1 26.2 30.6 V17.4 A2.4 2.4 0 0 1 28.6 15 Z"/>
    </g>`,
  pen: { 0: "M4.7 42.3 L43.3 42.3", 1: [8, 6.2] },
  parts: { walls: null, blocks: null },
  motion: [
    { verb: "slide", part: "blocks", by: [0, -2], hold: 60, sfx: "rows" },
  ],
};
