// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "justify-horizontal-start", label: "Justify horizontal start", group: "Align & justify", story: "Blocks gather at the start", color: "#5B7CFF", accent: "#A9B8E0",
  body: "ui", size: 0.7,
  glass: { front: ["blocks"], back: ["walls"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="walls">
    <path class="sh" d="M5.2 5.4 H5.4 A1.9 1.9 0 0 1 7.3 7.3 V40.7 A1.9 1.9 0 0 1 5.4 42.6 H5.2 A1.9 1.9 0 0 1 3.3 40.7 V7.3 A1.9 1.9 0 0 1 5.2 5.4 Z" fill="#818db2" transform="translate(0 1.6)"/>
    <path d="M5.2 5.4 H5.4 A1.9 1.9 0 0 1 7.3 7.3 V40.7 A1.9 1.9 0 0 1 5.4 42.6 H5.2 A1.9 1.9 0 0 1 3.3 40.7 V7.3 A1.9 1.9 0 0 1 5.2 5.4 Z" fill="#A9B8E0"/>
    </g>
    <g data-part="blocks">
    <path class="sh" d="M11.6 15 H14.4 A2.4 2.4 0 0 1 16.8 17.4 V30.6 A2.4 2.4 0 0 1 14.4 33 H11.6 A2.4 2.4 0 0 1 9.2 30.6 V17.4 A2.4 2.4 0 0 1 11.6 15 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M11.6 15 H14.4 A2.4 2.4 0 0 1 16.8 17.4 V30.6 A2.4 2.4 0 0 1 14.4 33 H11.6 A2.4 2.4 0 0 1 9.2 30.6 V17.4 A2.4 2.4 0 0 1 11.6 15 Z" fill="#5B7CFF"/>
    <path class="sh" d="M23.6 15 H26.4 A2.4 2.4 0 0 1 28.8 17.4 V30.6 A2.4 2.4 0 0 1 26.4 33 H23.6 A2.4 2.4 0 0 1 21.2 30.6 V17.4 A2.4 2.4 0 0 1 23.6 15 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M23.6 15 H26.4 A2.4 2.4 0 0 1 28.8 17.4 V30.6 A2.4 2.4 0 0 1 26.4 33 H23.6 A2.4 2.4 0 0 1 21.2 30.6 V17.4 A2.4 2.4 0 0 1 23.6 15 Z" fill="#5B7CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="walls">
    <path class="gap" d="M5.2 5.4 H5.4 A1.9 1.9 0 0 1 7.3 7.3 V40.7 A1.9 1.9 0 0 1 5.4 42.6 H5.2 A1.9 1.9 0 0 1 3.3 40.7 V7.3 A1.9 1.9 0 0 1 5.2 5.4 Z"/>
    <path d="M5.2 5.4 H5.4 A1.9 1.9 0 0 1 7.3 7.3 V40.7 A1.9 1.9 0 0 1 5.4 42.6 H5.2 A1.9 1.9 0 0 1 3.3 40.7 V7.3 A1.9 1.9 0 0 1 5.2 5.4 Z"/>
    </g>
    <g data-part="blocks">
    <path class="gap" d="M11.6 15 H14.4 A2.4 2.4 0 0 1 16.8 17.4 V30.6 A2.4 2.4 0 0 1 14.4 33 H11.6 A2.4 2.4 0 0 1 9.2 30.6 V17.4 A2.4 2.4 0 0 1 11.6 15 Z"/>
    <path d="M11.6 15 H14.4 A2.4 2.4 0 0 1 16.8 17.4 V30.6 A2.4 2.4 0 0 1 14.4 33 H11.6 A2.4 2.4 0 0 1 9.2 30.6 V17.4 A2.4 2.4 0 0 1 11.6 15 Z"/>
    <path class="gap" d="M23.6 15 H26.4 A2.4 2.4 0 0 1 28.8 17.4 V30.6 A2.4 2.4 0 0 1 26.4 33 H23.6 A2.4 2.4 0 0 1 21.2 30.6 V17.4 A2.4 2.4 0 0 1 23.6 15 Z"/>
    <path d="M23.6 15 H26.4 A2.4 2.4 0 0 1 28.8 17.4 V30.6 A2.4 2.4 0 0 1 26.4 33 H23.6 A2.4 2.4 0 0 1 21.2 30.6 V17.4 A2.4 2.4 0 0 1 23.6 15 Z"/>
    </g>`,
  line: `
    <g data-part="walls">
    <path class="s ac" d="M5.2 5.4 H5.4 A1.9 1.9 0 0 1 7.3 7.3 V40.7 A1.9 1.9 0 0 1 5.4 42.6 H5.2 A1.9 1.9 0 0 1 3.3 40.7 V7.3 A1.9 1.9 0 0 1 5.2 5.4 Z"/>
    </g>
    <g data-part="blocks">
    <path class="s" d="M11.6 15 H14.4 A2.4 2.4 0 0 1 16.8 17.4 V30.6 A2.4 2.4 0 0 1 14.4 33 H11.6 A2.4 2.4 0 0 1 9.2 30.6 V17.4 A2.4 2.4 0 0 1 11.6 15 Z"/>
    <path class="s" d="M23.6 15 H26.4 A2.4 2.4 0 0 1 28.8 17.4 V30.6 A2.4 2.4 0 0 1 26.4 33 H23.6 A2.4 2.4 0 0 1 21.2 30.6 V17.4 A2.4 2.4 0 0 1 23.6 15 Z"/>
    </g>`,
  pen: { 0: "M5.3 6.7 L5.3 41.3", 1: [8, 6.2] },
  parts: { walls: null, blocks: null },
  motion: [
    { verb: "slide", part: "blocks", by: [-2, 0], hold: 60, sfx: "rows" },
  ],
};
