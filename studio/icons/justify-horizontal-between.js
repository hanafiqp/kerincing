// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "justify-horizontal-between", label: "Justify horizontal between", group: "Align & justify", story: "Blocks push to the walls", color: "#FF6FA5", accent: "#A9B8E0",
  body: "ui", size: 0.7,
  glass: { front: ["blocks"], back: ["walls"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="walls">
    <path class="sh" d="M5.2 5.4 H5.4 A1.9 1.9 0 0 1 7.3 7.3 V40.7 A1.9 1.9 0 0 1 5.4 42.6 H5.2 A1.9 1.9 0 0 1 3.3 40.7 V7.3 A1.9 1.9 0 0 1 5.2 5.4 Z" fill="#818db2" transform="translate(0 1.6)"/>
    <path d="M5.2 5.4 H5.4 A1.9 1.9 0 0 1 7.3 7.3 V40.7 A1.9 1.9 0 0 1 5.4 42.6 H5.2 A1.9 1.9 0 0 1 3.3 40.7 V7.3 A1.9 1.9 0 0 1 5.2 5.4 Z" fill="#A9B8E0"/>
    <path class="sh" d="M42.6 5.4 H42.8 A1.9 1.9 0 0 1 44.7 7.3 V40.7 A1.9 1.9 0 0 1 42.8 42.6 H42.6 A1.9 1.9 0 0 1 40.7 40.7 V7.3 A1.9 1.9 0 0 1 42.6 5.4 Z" fill="#818db2" transform="translate(0 1.6)"/>
    <path d="M42.6 5.4 H42.8 A1.9 1.9 0 0 1 44.7 7.3 V40.7 A1.9 1.9 0 0 1 42.8 42.6 H42.6 A1.9 1.9 0 0 1 40.7 40.7 V7.3 A1.9 1.9 0 0 1 42.6 5.4 Z" fill="#A9B8E0"/>
    </g>
    <g data-part="blocks">
    <path class="sh" d="M11 15 H13.8 A2.4 2.4 0 0 1 16.2 17.4 V30.6 A2.4 2.4 0 0 1 13.8 33 H11 A2.4 2.4 0 0 1 8.6 30.6 V17.4 A2.4 2.4 0 0 1 11 15 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M11 15 H13.8 A2.4 2.4 0 0 1 16.2 17.4 V30.6 A2.4 2.4 0 0 1 13.8 33 H11 A2.4 2.4 0 0 1 8.6 30.6 V17.4 A2.4 2.4 0 0 1 11 15 Z" fill="#FF6FA5"/>
    <path class="sh" d="M34.2 15 H37 A2.4 2.4 0 0 1 39.4 17.4 V30.6 A2.4 2.4 0 0 1 37 33 H34.2 A2.4 2.4 0 0 1 31.8 30.6 V17.4 A2.4 2.4 0 0 1 34.2 15 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M34.2 15 H37 A2.4 2.4 0 0 1 39.4 17.4 V30.6 A2.4 2.4 0 0 1 37 33 H34.2 A2.4 2.4 0 0 1 31.8 30.6 V17.4 A2.4 2.4 0 0 1 34.2 15 Z" fill="#FF6FA5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="walls">
    <path class="gap" d="M5.2 5.4 H5.4 A1.9 1.9 0 0 1 7.3 7.3 V40.7 A1.9 1.9 0 0 1 5.4 42.6 H5.2 A1.9 1.9 0 0 1 3.3 40.7 V7.3 A1.9 1.9 0 0 1 5.2 5.4 Z"/>
    <path d="M5.2 5.4 H5.4 A1.9 1.9 0 0 1 7.3 7.3 V40.7 A1.9 1.9 0 0 1 5.4 42.6 H5.2 A1.9 1.9 0 0 1 3.3 40.7 V7.3 A1.9 1.9 0 0 1 5.2 5.4 Z"/>
    <path class="gap" d="M42.6 5.4 H42.8 A1.9 1.9 0 0 1 44.7 7.3 V40.7 A1.9 1.9 0 0 1 42.8 42.6 H42.6 A1.9 1.9 0 0 1 40.7 40.7 V7.3 A1.9 1.9 0 0 1 42.6 5.4 Z"/>
    <path d="M42.6 5.4 H42.8 A1.9 1.9 0 0 1 44.7 7.3 V40.7 A1.9 1.9 0 0 1 42.8 42.6 H42.6 A1.9 1.9 0 0 1 40.7 40.7 V7.3 A1.9 1.9 0 0 1 42.6 5.4 Z"/>
    </g>
    <g data-part="blocks">
    <path class="gap" d="M11 15 H13.8 A2.4 2.4 0 0 1 16.2 17.4 V30.6 A2.4 2.4 0 0 1 13.8 33 H11 A2.4 2.4 0 0 1 8.6 30.6 V17.4 A2.4 2.4 0 0 1 11 15 Z"/>
    <path d="M11 15 H13.8 A2.4 2.4 0 0 1 16.2 17.4 V30.6 A2.4 2.4 0 0 1 13.8 33 H11 A2.4 2.4 0 0 1 8.6 30.6 V17.4 A2.4 2.4 0 0 1 11 15 Z"/>
    <path class="gap" d="M34.2 15 H37 A2.4 2.4 0 0 1 39.4 17.4 V30.6 A2.4 2.4 0 0 1 37 33 H34.2 A2.4 2.4 0 0 1 31.8 30.6 V17.4 A2.4 2.4 0 0 1 34.2 15 Z"/>
    <path d="M34.2 15 H37 A2.4 2.4 0 0 1 39.4 17.4 V30.6 A2.4 2.4 0 0 1 37 33 H34.2 A2.4 2.4 0 0 1 31.8 30.6 V17.4 A2.4 2.4 0 0 1 34.2 15 Z"/>
    </g>`,
  line: `
    <g data-part="walls">
    <path class="s ac" d="M5.2 5.4 H5.4 A1.9 1.9 0 0 1 7.3 7.3 V40.7 A1.9 1.9 0 0 1 5.4 42.6 H5.2 A1.9 1.9 0 0 1 3.3 40.7 V7.3 A1.9 1.9 0 0 1 5.2 5.4 Z"/>
    <path class="s ac" d="M42.6 5.4 H42.8 A1.9 1.9 0 0 1 44.7 7.3 V40.7 A1.9 1.9 0 0 1 42.8 42.6 H42.6 A1.9 1.9 0 0 1 40.7 40.7 V7.3 A1.9 1.9 0 0 1 42.6 5.4 Z"/>
    </g>
    <g data-part="blocks">
    <path class="s" d="M11 15 H13.8 A2.4 2.4 0 0 1 16.2 17.4 V30.6 A2.4 2.4 0 0 1 13.8 33 H11 A2.4 2.4 0 0 1 8.6 30.6 V17.4 A2.4 2.4 0 0 1 11 15 Z"/>
    <path class="s" d="M34.2 15 H37 A2.4 2.4 0 0 1 39.4 17.4 V30.6 A2.4 2.4 0 0 1 37 33 H34.2 A2.4 2.4 0 0 1 31.8 30.6 V17.4 A2.4 2.4 0 0 1 34.2 15 Z"/>
    </g>`,
  pen: { 0: "M5.3 6.7 L5.3 41.3", 1: "M42.7 6.7 L42.7 41.3", 2: [8, 6.2], 3: [35, 6.2] },
  parts: { walls: null, blocks: null },
  motion: [
    { verb: "pop", part: "blocks", scale: 1.06, sfx: "grow" },
  ],
};
