// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "justify-horizontal-around", label: "Justify horizontal around", group: "Align & justify", story: "Blocks keep the same room around", color: "#8B6CFF", accent: "#A9B8E0",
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
    <path class="sh" d="M14.7 18 H16.5 A2.4 2.4 0 0 1 18.9 20.4 V27.6 A2.4 2.4 0 0 1 16.5 30 H14.7 A2.4 2.4 0 0 1 12.3 27.6 V20.4 A2.4 2.4 0 0 1 14.7 18 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M14.7 18 H16.5 A2.4 2.4 0 0 1 18.9 20.4 V27.6 A2.4 2.4 0 0 1 16.5 30 H14.7 A2.4 2.4 0 0 1 12.3 27.6 V20.4 A2.4 2.4 0 0 1 14.7 18 Z" fill="#8B6CFF"/>
    <path class="sh" d="M31.5 18 H33.3 A2.4 2.4 0 0 1 35.7 20.4 V27.6 A2.4 2.4 0 0 1 33.3 30 H31.5 A2.4 2.4 0 0 1 29.1 27.6 V20.4 A2.4 2.4 0 0 1 31.5 18 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M31.5 18 H33.3 A2.4 2.4 0 0 1 35.7 20.4 V27.6 A2.4 2.4 0 0 1 33.3 30 H31.5 A2.4 2.4 0 0 1 29.1 27.6 V20.4 A2.4 2.4 0 0 1 31.5 18 Z" fill="#8B6CFF"/>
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
    <path class="gap" d="M14.7 18 H16.5 A2.4 2.4 0 0 1 18.9 20.4 V27.6 A2.4 2.4 0 0 1 16.5 30 H14.7 A2.4 2.4 0 0 1 12.3 27.6 V20.4 A2.4 2.4 0 0 1 14.7 18 Z"/>
    <path d="M14.7 18 H16.5 A2.4 2.4 0 0 1 18.9 20.4 V27.6 A2.4 2.4 0 0 1 16.5 30 H14.7 A2.4 2.4 0 0 1 12.3 27.6 V20.4 A2.4 2.4 0 0 1 14.7 18 Z"/>
    <path class="gap" d="M31.5 18 H33.3 A2.4 2.4 0 0 1 35.7 20.4 V27.6 A2.4 2.4 0 0 1 33.3 30 H31.5 A2.4 2.4 0 0 1 29.1 27.6 V20.4 A2.4 2.4 0 0 1 31.5 18 Z"/>
    <path d="M31.5 18 H33.3 A2.4 2.4 0 0 1 35.7 20.4 V27.6 A2.4 2.4 0 0 1 33.3 30 H31.5 A2.4 2.4 0 0 1 29.1 27.6 V20.4 A2.4 2.4 0 0 1 31.5 18 Z"/>
    </g>`,
  line: `
    <g data-part="walls">
    <path class="s ac" d="M5.2 5.4 H5.4 A1.9 1.9 0 0 1 7.3 7.3 V40.7 A1.9 1.9 0 0 1 5.4 42.6 H5.2 A1.9 1.9 0 0 1 3.3 40.7 V7.3 A1.9 1.9 0 0 1 5.2 5.4 Z"/>
    <path class="s ac" d="M42.6 5.4 H42.8 A1.9 1.9 0 0 1 44.7 7.3 V40.7 A1.9 1.9 0 0 1 42.8 42.6 H42.6 A1.9 1.9 0 0 1 40.7 40.7 V7.3 A1.9 1.9 0 0 1 42.6 5.4 Z"/>
    </g>
    <g data-part="blocks">
    <path class="s" d="M14.7 18 H16.5 A2.4 2.4 0 0 1 18.9 20.4 V27.6 A2.4 2.4 0 0 1 16.5 30 H14.7 A2.4 2.4 0 0 1 12.3 27.6 V20.4 A2.4 2.4 0 0 1 14.7 18 Z"/>
    <path class="s" d="M31.5 18 H33.3 A2.4 2.4 0 0 1 35.7 20.4 V27.6 A2.4 2.4 0 0 1 33.3 30 H31.5 A2.4 2.4 0 0 1 29.1 27.6 V20.4 A2.4 2.4 0 0 1 31.5 18 Z"/>
    </g>`,
  pen: { 0: "M5.3 6.7 L5.3 41.3", 1: "M42.7 6.7 L42.7 41.3" },
  parts: { walls: null, blocks: null },
  motion: [
    { verb: "pop", part: "blocks", scale: 1.06, sfx: "grow" },
  ],
};
