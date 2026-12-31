// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ink-bottle", label: "Ink bottle", group: "Desk & paper", story: "One dip is enough", color: "#4A90FF", accent: "#FF8A3D",
  body: "glass", size: 0.2,
  glass: { front: ["bottle"], back: ["cap"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="cap">
    <path class="sh" d="M18.6 5 H29.4 A2.6 2.6 0 0 1 32 7.6 V11.4 A2.6 2.6 0 0 1 29.4 14 H18.6 A2.6 2.6 0 0 1 16 11.4 V7.6 A2.6 2.6 0 0 1 18.6 5 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M18.6 5 H29.4 A2.6 2.6 0 0 1 32 7.6 V11.4 A2.6 2.6 0 0 1 29.4 14 H18.6 A2.6 2.6 0 0 1 16 11.4 V7.6 A2.6 2.6 0 0 1 18.6 5 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="bottle">
    <path class="sh" d="M17 14 H31 V18 C38 19 42 24 42 30 V39 A5 5 0 0 1 37 44 H11 A5 5 0 0 1 6 39 V30 C6 24 10 19 17 18 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M17 14 H31 V18 C38 19 42 24 42 30 V39 A5 5 0 0 1 37 44 H11 A5 5 0 0 1 6 39 V30 C6 24 10 19 17 18 Z" fill="#4A90FF"/>
    <path d="M15 27 H33 A2 2 0 0 1 35 29 V34.4 A2 2 0 0 1 33 36.4 H15 A2 2 0 0 1 13 34.4 V29 A2 2 0 0 1 15 27 Z" fill="#d7e7ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="cap">
    <path class="gap" d="M18.6 5 H29.4 A2.6 2.6 0 0 1 32 7.6 V11.4 A2.6 2.6 0 0 1 29.4 14 H18.6 A2.6 2.6 0 0 1 16 11.4 V7.6 A2.6 2.6 0 0 1 18.6 5 Z"/>
    <path d="M18.6 5 H29.4 A2.6 2.6 0 0 1 32 7.6 V11.4 A2.6 2.6 0 0 1 29.4 14 H18.6 A2.6 2.6 0 0 1 16 11.4 V7.6 A2.6 2.6 0 0 1 18.6 5 Z"/>
    </g>
    <g data-part="bottle">
    <path class="gap" d="M17 14 H31 V18 C38 19 42 24 42 30 V39 A5 5 0 0 1 37 44 H11 A5 5 0 0 1 6 39 V30 C6 24 10 19 17 18 Z"/>
    <path d="M17 14 H31 V18 C38 19 42 24 42 30 V39 A5 5 0 0 1 37 44 H11 A5 5 0 0 1 6 39 V30 C6 24 10 19 17 18 Z"/>
    <path class="ko" d="M15 27 H33 A2 2 0 0 1 35 29 V34.4 A2 2 0 0 1 33 36.4 H15 A2 2 0 0 1 13 34.4 V29 A2 2 0 0 1 15 27 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="cap">
    <path class="s ac" d="M18.6 5 H29.4 A2.6 2.6 0 0 1 32 7.6 V11.4 A2.6 2.6 0 0 1 29.4 14 H18.6 A2.6 2.6 0 0 1 16 11.4 V7.6 A2.6 2.6 0 0 1 18.6 5 Z"/>
    </g>
    <g data-part="bottle">
    <path class="s" d="M17 14 H31 V18 C38 19 42 24 42 30 V39 A5 5 0 0 1 37 44 H11 A5 5 0 0 1 6 39 V30 C6 24 10 19 17 18 Z"/>
    <path class="s lt" d="M15 27 H33 A2 2 0 0 1 35 29 V34.4 A2 2 0 0 1 33 36.4 H15 A2 2 0 0 1 13 34.4 V29 A2 2 0 0 1 15 27 Z"/>
    </g>
    </g>`,
  pen: { 1: [22.4, 7.4] },
  parts: { all: null, cap: "all", bottle: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "drip" },
  ],
};
