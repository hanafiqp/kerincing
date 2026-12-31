// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "justify-vertical-center", label: "Justify vertical center", group: "Align & justify", story: "Blocks gather in the middle", color: "#FF6B5E", accent: "#A9B8E0",
  body: "ui", size: 0.7,
  glass: { front: ["blocks"], back: ["walls"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="walls">
    <path class="sh" d="M42 3.4 H42.6 A2 2 0 0 1 44.6 5.4 V42.6 A2 2 0 0 1 42.6 44.6 H42 A2 2 0 0 1 40 42.6 V5.4 A2 2 0 0 1 42 3.4 Z" fill="#818db2" transform="translate(0 1.6)"/>
    <path d="M42 3.4 H42.6 A2 2 0 0 1 44.6 5.4 V42.6 A2 2 0 0 1 42.6 44.6 H42 A2 2 0 0 1 40 42.6 V5.4 A2 2 0 0 1 42 3.4 Z" fill="#A9B8E0"/>
    </g>
    <g data-part="blocks">
    <path class="sh" d="M17.4 14.2 H30.6 A2.4 2.4 0 0 1 33 16.6 V19.4 A2.4 2.4 0 0 1 30.6 21.8 H17.4 A2.4 2.4 0 0 1 15 19.4 V16.6 A2.4 2.4 0 0 1 17.4 14.2 Z" fill="#c15452" transform="translate(0 1.6)"/>
    <path d="M17.4 14.2 H30.6 A2.4 2.4 0 0 1 33 16.6 V19.4 A2.4 2.4 0 0 1 30.6 21.8 H17.4 A2.4 2.4 0 0 1 15 19.4 V16.6 A2.4 2.4 0 0 1 17.4 14.2 Z" fill="#FF6B5E"/>
    <path class="sh" d="M17.4 26.2 H30.6 A2.4 2.4 0 0 1 33 28.6 V31.4 A2.4 2.4 0 0 1 30.6 33.8 H17.4 A2.4 2.4 0 0 1 15 31.4 V28.6 A2.4 2.4 0 0 1 17.4 26.2 Z" fill="#c15452" transform="translate(0 1.6)"/>
    <path d="M17.4 26.2 H30.6 A2.4 2.4 0 0 1 33 28.6 V31.4 A2.4 2.4 0 0 1 30.6 33.8 H17.4 A2.4 2.4 0 0 1 15 31.4 V28.6 A2.4 2.4 0 0 1 17.4 26.2 Z" fill="#FF6B5E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="walls">
    <path class="gap" d="M42 3.4 H42.6 A2 2 0 0 1 44.6 5.4 V42.6 A2 2 0 0 1 42.6 44.6 H42 A2 2 0 0 1 40 42.6 V5.4 A2 2 0 0 1 42 3.4 Z"/>
    <path d="M42 3.4 H42.6 A2 2 0 0 1 44.6 5.4 V42.6 A2 2 0 0 1 42.6 44.6 H42 A2 2 0 0 1 40 42.6 V5.4 A2 2 0 0 1 42 3.4 Z"/>
    </g>
    <g data-part="blocks">
    <path class="gap" d="M17.4 14.2 H30.6 A2.4 2.4 0 0 1 33 16.6 V19.4 A2.4 2.4 0 0 1 30.6 21.8 H17.4 A2.4 2.4 0 0 1 15 19.4 V16.6 A2.4 2.4 0 0 1 17.4 14.2 Z"/>
    <path d="M17.4 14.2 H30.6 A2.4 2.4 0 0 1 33 16.6 V19.4 A2.4 2.4 0 0 1 30.6 21.8 H17.4 A2.4 2.4 0 0 1 15 19.4 V16.6 A2.4 2.4 0 0 1 17.4 14.2 Z"/>
    <path class="gap" d="M17.4 26.2 H30.6 A2.4 2.4 0 0 1 33 28.6 V31.4 A2.4 2.4 0 0 1 30.6 33.8 H17.4 A2.4 2.4 0 0 1 15 31.4 V28.6 A2.4 2.4 0 0 1 17.4 26.2 Z"/>
    <path d="M17.4 26.2 H30.6 A2.4 2.4 0 0 1 33 28.6 V31.4 A2.4 2.4 0 0 1 30.6 33.8 H17.4 A2.4 2.4 0 0 1 15 31.4 V28.6 A2.4 2.4 0 0 1 17.4 26.2 Z"/>
    </g>`,
  line: `
    <g data-part="walls">
    <path class="s ac" d="M42 3.4 H42.6 A2 2 0 0 1 44.6 5.4 V42.6 A2 2 0 0 1 42.6 44.6 H42 A2 2 0 0 1 40 42.6 V5.4 A2 2 0 0 1 42 3.4 Z"/>
    </g>
    <g data-part="blocks">
    <path class="s" d="M17.4 14.2 H30.6 A2.4 2.4 0 0 1 33 16.6 V19.4 A2.4 2.4 0 0 1 30.6 21.8 H17.4 A2.4 2.4 0 0 1 15 19.4 V16.6 A2.4 2.4 0 0 1 17.4 14.2 Z"/>
    <path class="s" d="M17.4 26.2 H30.6 A2.4 2.4 0 0 1 33 28.6 V31.4 A2.4 2.4 0 0 1 30.6 33.8 H17.4 A2.4 2.4 0 0 1 15 31.4 V28.6 A2.4 2.4 0 0 1 17.4 26.2 Z"/>
    </g>`,
  pen: { 0: "M42.3 4.7 L42.3 43.3", 1: [5, 6.2] },
  parts: { walls: null, blocks: null },
  motion: [
    { verb: "slide", part: "blocks", by: [-2, 0], hold: 60, sfx: "rows" },
  ],
};
