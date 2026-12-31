// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "justify-horizontal-end", label: "Justify horizontal end", group: "Align & justify", story: "Blocks gather at the end", color: "#FF8F4A", accent: "#A9B8E0",
  body: "ui", size: 0.7,
  glass: { front: ["blocks"], back: ["walls"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="walls">
    <path class="sh" d="M42.6 5.4 H42.8 A1.9 1.9 0 0 1 44.7 7.3 V40.7 A1.9 1.9 0 0 1 42.8 42.6 H42.6 A1.9 1.9 0 0 1 40.7 40.7 V7.3 A1.9 1.9 0 0 1 42.6 5.4 Z" fill="#818db2" transform="translate(0 1.6)"/>
    <path d="M42.6 5.4 H42.8 A1.9 1.9 0 0 1 44.7 7.3 V40.7 A1.9 1.9 0 0 1 42.8 42.6 H42.6 A1.9 1.9 0 0 1 40.7 40.7 V7.3 A1.9 1.9 0 0 1 42.6 5.4 Z" fill="#A9B8E0"/>
    </g>
    <g data-part="blocks">
    <path class="sh" d="M21.6 15 H24.4 A2.4 2.4 0 0 1 26.8 17.4 V30.6 A2.4 2.4 0 0 1 24.4 33 H21.6 A2.4 2.4 0 0 1 19.2 30.6 V17.4 A2.4 2.4 0 0 1 21.6 15 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M21.6 15 H24.4 A2.4 2.4 0 0 1 26.8 17.4 V30.6 A2.4 2.4 0 0 1 24.4 33 H21.6 A2.4 2.4 0 0 1 19.2 30.6 V17.4 A2.4 2.4 0 0 1 21.6 15 Z" fill="#FF8F4A"/>
    <path class="sh" d="M33.6 15 H36.4 A2.4 2.4 0 0 1 38.8 17.4 V30.6 A2.4 2.4 0 0 1 36.4 33 H33.6 A2.4 2.4 0 0 1 31.2 30.6 V17.4 A2.4 2.4 0 0 1 33.6 15 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M33.6 15 H36.4 A2.4 2.4 0 0 1 38.8 17.4 V30.6 A2.4 2.4 0 0 1 36.4 33 H33.6 A2.4 2.4 0 0 1 31.2 30.6 V17.4 A2.4 2.4 0 0 1 33.6 15 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="walls">
    <path class="gap" d="M42.6 5.4 H42.8 A1.9 1.9 0 0 1 44.7 7.3 V40.7 A1.9 1.9 0 0 1 42.8 42.6 H42.6 A1.9 1.9 0 0 1 40.7 40.7 V7.3 A1.9 1.9 0 0 1 42.6 5.4 Z"/>
    <path d="M42.6 5.4 H42.8 A1.9 1.9 0 0 1 44.7 7.3 V40.7 A1.9 1.9 0 0 1 42.8 42.6 H42.6 A1.9 1.9 0 0 1 40.7 40.7 V7.3 A1.9 1.9 0 0 1 42.6 5.4 Z"/>
    </g>
    <g data-part="blocks">
    <path class="gap" d="M21.6 15 H24.4 A2.4 2.4 0 0 1 26.8 17.4 V30.6 A2.4 2.4 0 0 1 24.4 33 H21.6 A2.4 2.4 0 0 1 19.2 30.6 V17.4 A2.4 2.4 0 0 1 21.6 15 Z"/>
    <path d="M21.6 15 H24.4 A2.4 2.4 0 0 1 26.8 17.4 V30.6 A2.4 2.4 0 0 1 24.4 33 H21.6 A2.4 2.4 0 0 1 19.2 30.6 V17.4 A2.4 2.4 0 0 1 21.6 15 Z"/>
    <path class="gap" d="M33.6 15 H36.4 A2.4 2.4 0 0 1 38.8 17.4 V30.6 A2.4 2.4 0 0 1 36.4 33 H33.6 A2.4 2.4 0 0 1 31.2 30.6 V17.4 A2.4 2.4 0 0 1 33.6 15 Z"/>
    <path d="M33.6 15 H36.4 A2.4 2.4 0 0 1 38.8 17.4 V30.6 A2.4 2.4 0 0 1 36.4 33 H33.6 A2.4 2.4 0 0 1 31.2 30.6 V17.4 A2.4 2.4 0 0 1 33.6 15 Z"/>
    </g>`,
  line: `
    <g data-part="walls">
    <path class="s ac" d="M42.6 5.4 H42.8 A1.9 1.9 0 0 1 44.7 7.3 V40.7 A1.9 1.9 0 0 1 42.8 42.6 H42.6 A1.9 1.9 0 0 1 40.7 40.7 V7.3 A1.9 1.9 0 0 1 42.6 5.4 Z"/>
    </g>
    <g data-part="blocks">
    <path class="s" d="M21.6 15 H24.4 A2.4 2.4 0 0 1 26.8 17.4 V30.6 A2.4 2.4 0 0 1 24.4 33 H21.6 A2.4 2.4 0 0 1 19.2 30.6 V17.4 A2.4 2.4 0 0 1 21.6 15 Z"/>
    <path class="s" d="M33.6 15 H36.4 A2.4 2.4 0 0 1 38.8 17.4 V30.6 A2.4 2.4 0 0 1 36.4 33 H33.6 A2.4 2.4 0 0 1 31.2 30.6 V17.4 A2.4 2.4 0 0 1 33.6 15 Z"/>
    </g>`,
  pen: { 0: "M42.7 6.7 L42.7 41.3", 1: [8, 6.2] },
  parts: { walls: null, blocks: null },
  motion: [
    { verb: "slide", part: "blocks", by: [2, 0], hold: 60, sfx: "rows" },
  ],
};
