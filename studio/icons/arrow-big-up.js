// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "arrow-big-up", label: "Arrow big up", group: "Arrows & navigation", story: "A big push up", color: "#2FC274",
  body: "ui", size: 0.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="arrow">
    <path class="sh" d="M22 4.6 A3 3 0 0 1 26 4.6 L43 22 A2.6 2.6 0 0 1 41 26.4 H33 V41 A3 3 0 0 1 30 44 H18 A3 3 0 0 1 15 41 V26.4 H7 A2.6 2.6 0 0 1 5 22 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M22 4.6 A3 3 0 0 1 26 4.6 L43 22 A2.6 2.6 0 0 1 41 26.4 H33 V41 A3 3 0 0 1 30 44 H18 A3 3 0 0 1 15 41 V26.4 H7 A2.6 2.6 0 0 1 5 22 Z" fill="#2FC274"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="arrow">
    <path class="gap" d="M22 4.6 A3 3 0 0 1 26 4.6 L43 22 A2.6 2.6 0 0 1 41 26.4 H33 V41 A3 3 0 0 1 30 44 H18 A3 3 0 0 1 15 41 V26.4 H7 A2.6 2.6 0 0 1 5 22 Z"/>
    <path d="M22 4.6 A3 3 0 0 1 26 4.6 L43 22 A2.6 2.6 0 0 1 41 26.4 H33 V41 A3 3 0 0 1 30 44 H18 A3 3 0 0 1 15 41 V26.4 H7 A2.6 2.6 0 0 1 5 22 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="arrow">
    <path class="s" d="M22 4.6 A3 3 0 0 1 26 4.6 L43 22 A2.6 2.6 0 0 1 41 26.4 H33 V41 A3 3 0 0 1 30 44 H18 A3 3 0 0 1 15 41 V26.4 H7 A2.6 2.6 0 0 1 5 22 Z"/>
    </g>
    </g>`,
  pen: { 0: [15.2, 7.4] },
  parts: { all: null, arrow: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -4], hold: 50, sfx: "rise" },
  ],
};
