// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bottle", label: "Bottle", group: "Kitchen things", story: "Glug, glug", color: "#2FC274", accent: "#FF8A3D",
  body: "glass", size: 0.7,
  glass: { front: ["bottle"], back: ["cap"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="cap">
    <path class="sh" d="M20.2 2.8 H27.8 A2.2 2.2 0 0 1 30 5 V7.6 A2.2 2.2 0 0 1 27.8 9.8 H20.2 A2.2 2.2 0 0 1 18 7.6 V5 A2.2 2.2 0 0 1 20.2 2.8 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M20.2 2.8 H27.8 A2.2 2.2 0 0 1 30 5 V7.6 A2.2 2.2 0 0 1 27.8 9.8 H20.2 A2.2 2.2 0 0 1 18 7.6 V5 A2.2 2.2 0 0 1 20.2 2.8 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="bottle">
    <path class="sh" d="M19 10.4 H29 V16 C33 19 34.6 22 34.6 26 V40.4 A4 4 0 0 1 30.6 44.4 H17.4 A4 4 0 0 1 13.4 40.4 V26 C13.4 22 15 19 19 16 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M19 10.4 H29 V16 C33 19 34.6 22 34.6 26 V40.4 A4 4 0 0 1 30.6 44.4 H17.4 A4 4 0 0 1 13.4 40.4 V26 C13.4 22 15 19 19 16 Z" fill="#2FC274"/>
    <path d="M14.2 27 H33.8 A0.8 0.8 0 0 1 34.6 27.8 V36.2 A0.8 0.8 0 0 1 33.8 37 H14.2 A0.8 0.8 0 0 1 13.4 36.2 V27.8 A0.8 0.8 0 0 1 14.2 27 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="cap">
    <path class="gap" d="M20.2 2.8 H27.8 A2.2 2.2 0 0 1 30 5 V7.6 A2.2 2.2 0 0 1 27.8 9.8 H20.2 A2.2 2.2 0 0 1 18 7.6 V5 A2.2 2.2 0 0 1 20.2 2.8 Z"/>
    <path d="M20.2 2.8 H27.8 A2.2 2.2 0 0 1 30 5 V7.6 A2.2 2.2 0 0 1 27.8 9.8 H20.2 A2.2 2.2 0 0 1 18 7.6 V5 A2.2 2.2 0 0 1 20.2 2.8 Z"/>
    </g>
    <g data-part="bottle">
    <path class="gap" d="M19 10.4 H29 V16 C33 19 34.6 22 34.6 26 V40.4 A4 4 0 0 1 30.6 44.4 H17.4 A4 4 0 0 1 13.4 40.4 V26 C13.4 22 15 19 19 16 Z"/>
    <path d="M19 10.4 H29 V16 C33 19 34.6 22 34.6 26 V40.4 A4 4 0 0 1 30.6 44.4 H17.4 A4 4 0 0 1 13.4 40.4 V26 C13.4 22 15 19 19 16 Z"/>
    <path class="ko" d="M14.2 27 H33.8 A0.8 0.8 0 0 1 34.6 27.8 V36.2 A0.8 0.8 0 0 1 33.8 37 H14.2 A0.8 0.8 0 0 1 13.4 36.2 V27.8 A0.8 0.8 0 0 1 14.2 27 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="cap">
    <path class="s ac" d="M20.2 2.8 H27.8 A2.2 2.2 0 0 1 30 5 V7.6 A2.2 2.2 0 0 1 27.8 9.8 H20.2 A2.2 2.2 0 0 1 18 7.6 V5 A2.2 2.2 0 0 1 20.2 2.8 Z"/>
    </g>
    <g data-part="bottle">
    <path class="s" d="M19 10.4 H29 V16 C33 19 34.6 22 34.6 26 V40.4 A4 4 0 0 1 30.6 44.4 H17.4 A4 4 0 0 1 13.4 40.4 V26 C13.4 22 15 19 19 16 Z"/>
    <path class="s lt" d="M14.2 27 H33.8 A0.8 0.8 0 0 1 34.6 27.8 V36.2 A0.8 0.8 0 0 1 33.8 37 H14.2 A0.8 0.8 0 0 1 13.4 36.2 V27.8 A0.8 0.8 0 0 1 14.2 27 Z"/>
    </g>
    </g>`,
  pen: { 1: [50, 7] },
  parts: { all: null, cap: "all", bottle: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 42], amp: 9, cycles: 2, tone: "none", sfx: "bubble" },
  ],
};
