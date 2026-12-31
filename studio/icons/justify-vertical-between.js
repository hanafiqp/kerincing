// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "justify-vertical-between", label: "Justify vertical between", group: "Align & justify", story: "Blocks push to the walls", color: "#5B7CFF", accent: "#A9B8E0",
  body: "ui", size: 0.7,
  glass: { front: ["blocks"], back: ["walls"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="walls">
    <path class="sh" d="M7.3 3.3 H40.7 A1.9 1.9 0 0 1 42.6 5.2 V5.4 A1.9 1.9 0 0 1 40.7 7.3 H7.3 A1.9 1.9 0 0 1 5.4 5.4 V5.2 A1.9 1.9 0 0 1 7.3 3.3 Z" fill="#818db2" transform="translate(0 1.6)"/>
    <path d="M7.3 3.3 H40.7 A1.9 1.9 0 0 1 42.6 5.2 V5.4 A1.9 1.9 0 0 1 40.7 7.3 H7.3 A1.9 1.9 0 0 1 5.4 5.4 V5.2 A1.9 1.9 0 0 1 7.3 3.3 Z" fill="#A9B8E0"/>
    <path class="sh" d="M7.3 40.7 H40.7 A1.9 1.9 0 0 1 42.6 42.6 V42.8 A1.9 1.9 0 0 1 40.7 44.7 H7.3 A1.9 1.9 0 0 1 5.4 42.8 V42.6 A1.9 1.9 0 0 1 7.3 40.7 Z" fill="#818db2" transform="translate(0 1.6)"/>
    <path d="M7.3 40.7 H40.7 A1.9 1.9 0 0 1 42.6 42.6 V42.8 A1.9 1.9 0 0 1 40.7 44.7 H7.3 A1.9 1.9 0 0 1 5.4 42.8 V42.6 A1.9 1.9 0 0 1 7.3 40.7 Z" fill="#A9B8E0"/>
    </g>
    <g data-part="blocks">
    <path class="sh" d="M17.4 8.6 H30.6 A2.4 2.4 0 0 1 33 11 V13.8 A2.4 2.4 0 0 1 30.6 16.2 H17.4 A2.4 2.4 0 0 1 15 13.8 V11 A2.4 2.4 0 0 1 17.4 8.6 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M17.4 8.6 H30.6 A2.4 2.4 0 0 1 33 11 V13.8 A2.4 2.4 0 0 1 30.6 16.2 H17.4 A2.4 2.4 0 0 1 15 13.8 V11 A2.4 2.4 0 0 1 17.4 8.6 Z" fill="#5B7CFF"/>
    <path class="sh" d="M17.4 31.8 H30.6 A2.4 2.4 0 0 1 33 34.2 V37 A2.4 2.4 0 0 1 30.6 39.4 H17.4 A2.4 2.4 0 0 1 15 37 V34.2 A2.4 2.4 0 0 1 17.4 31.8 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M17.4 31.8 H30.6 A2.4 2.4 0 0 1 33 34.2 V37 A2.4 2.4 0 0 1 30.6 39.4 H17.4 A2.4 2.4 0 0 1 15 37 V34.2 A2.4 2.4 0 0 1 17.4 31.8 Z" fill="#5B7CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="walls">
    <path class="gap" d="M7.3 3.3 H40.7 A1.9 1.9 0 0 1 42.6 5.2 V5.4 A1.9 1.9 0 0 1 40.7 7.3 H7.3 A1.9 1.9 0 0 1 5.4 5.4 V5.2 A1.9 1.9 0 0 1 7.3 3.3 Z"/>
    <path d="M7.3 3.3 H40.7 A1.9 1.9 0 0 1 42.6 5.2 V5.4 A1.9 1.9 0 0 1 40.7 7.3 H7.3 A1.9 1.9 0 0 1 5.4 5.4 V5.2 A1.9 1.9 0 0 1 7.3 3.3 Z"/>
    <path class="gap" d="M7.3 40.7 H40.7 A1.9 1.9 0 0 1 42.6 42.6 V42.8 A1.9 1.9 0 0 1 40.7 44.7 H7.3 A1.9 1.9 0 0 1 5.4 42.8 V42.6 A1.9 1.9 0 0 1 7.3 40.7 Z"/>
    <path d="M7.3 40.7 H40.7 A1.9 1.9 0 0 1 42.6 42.6 V42.8 A1.9 1.9 0 0 1 40.7 44.7 H7.3 A1.9 1.9 0 0 1 5.4 42.8 V42.6 A1.9 1.9 0 0 1 7.3 40.7 Z"/>
    </g>
    <g data-part="blocks">
    <path class="gap" d="M17.4 8.6 H30.6 A2.4 2.4 0 0 1 33 11 V13.8 A2.4 2.4 0 0 1 30.6 16.2 H17.4 A2.4 2.4 0 0 1 15 13.8 V11 A2.4 2.4 0 0 1 17.4 8.6 Z"/>
    <path d="M17.4 8.6 H30.6 A2.4 2.4 0 0 1 33 11 V13.8 A2.4 2.4 0 0 1 30.6 16.2 H17.4 A2.4 2.4 0 0 1 15 13.8 V11 A2.4 2.4 0 0 1 17.4 8.6 Z"/>
    <path class="gap" d="M17.4 31.8 H30.6 A2.4 2.4 0 0 1 33 34.2 V37 A2.4 2.4 0 0 1 30.6 39.4 H17.4 A2.4 2.4 0 0 1 15 37 V34.2 A2.4 2.4 0 0 1 17.4 31.8 Z"/>
    <path d="M17.4 31.8 H30.6 A2.4 2.4 0 0 1 33 34.2 V37 A2.4 2.4 0 0 1 30.6 39.4 H17.4 A2.4 2.4 0 0 1 15 37 V34.2 A2.4 2.4 0 0 1 17.4 31.8 Z"/>
    </g>`,
  line: `
    <g data-part="walls">
    <path class="s ac" d="M7.3 3.3 H40.7 A1.9 1.9 0 0 1 42.6 5.2 V5.4 A1.9 1.9 0 0 1 40.7 7.3 H7.3 A1.9 1.9 0 0 1 5.4 5.4 V5.2 A1.9 1.9 0 0 1 7.3 3.3 Z"/>
    <path class="s ac" d="M7.3 40.7 H40.7 A1.9 1.9 0 0 1 42.6 42.6 V42.8 A1.9 1.9 0 0 1 40.7 44.7 H7.3 A1.9 1.9 0 0 1 5.4 42.8 V42.6 A1.9 1.9 0 0 1 7.3 40.7 Z"/>
    </g>
    <g data-part="blocks">
    <path class="s" d="M17.4 8.6 H30.6 A2.4 2.4 0 0 1 33 11 V13.8 A2.4 2.4 0 0 1 30.6 16.2 H17.4 A2.4 2.4 0 0 1 15 13.8 V11 A2.4 2.4 0 0 1 17.4 8.6 Z"/>
    <path class="s" d="M17.4 31.8 H30.6 A2.4 2.4 0 0 1 33 34.2 V37 A2.4 2.4 0 0 1 30.6 39.4 H17.4 A2.4 2.4 0 0 1 15 37 V34.2 A2.4 2.4 0 0 1 17.4 31.8 Z"/>
    </g>`,
  pen: { 0: "M6.7 5.3 L41.3 5.3", 1: "M6.7 42.7 L41.3 42.7", 2: [25.4, 6.2], 3: [5, 6.2] },
  parts: { walls: null, blocks: null },
  motion: [
    { verb: "pop", part: "blocks", scale: 1.06, sfx: "grow" },
  ],
};
