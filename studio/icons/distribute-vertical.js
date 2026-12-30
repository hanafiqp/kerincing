// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "distribute-vertical", label: "Distribute vertical", group: "Align & arrange", story: "Stacks out evenly", color: "#3F9BFF", accent: "#4B5BD6",
  body: "ui", size: 0.8,
  glass: { front: ["mid"], back: ["sides"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="sides">
    <path class="sh" d="M6.4 3 H41.6 A2.4 2.4 0 0 1 44 5.4 V6.2 A2.4 2.4 0 0 1 41.6 8.6 H6.4 A2.4 2.4 0 0 1 4 6.2 V5.4 A2.4 2.4 0 0 1 6.4 3 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M6.4 3 H41.6 A2.4 2.4 0 0 1 44 5.4 V6.2 A2.4 2.4 0 0 1 41.6 8.6 H6.4 A2.4 2.4 0 0 1 4 6.2 V5.4 A2.4 2.4 0 0 1 6.4 3 Z" fill="#4B5BD6"/>
    <path class="sh" d="M6.4 39.4 H41.6 A2.4 2.4 0 0 1 44 41.8 V42.6 A2.4 2.4 0 0 1 41.6 45 H6.4 A2.4 2.4 0 0 1 4 42.6 V41.8 A2.4 2.4 0 0 1 6.4 39.4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M6.4 39.4 H41.6 A2.4 2.4 0 0 1 44 41.8 V42.6 A2.4 2.4 0 0 1 41.6 45 H6.4 A2.4 2.4 0 0 1 4 42.6 V41.8 A2.4 2.4 0 0 1 6.4 39.4 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="mid">
    <path class="sh" d="M14.6 17 H33.4 A3.6 3.6 0 0 1 37 20.6 V27.4 A3.6 3.6 0 0 1 33.4 31 H14.6 A3.6 3.6 0 0 1 11 27.4 V20.6 A3.6 3.6 0 0 1 14.6 17 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M14.6 17 H33.4 A3.6 3.6 0 0 1 37 20.6 V27.4 A3.6 3.6 0 0 1 33.4 31 H14.6 A3.6 3.6 0 0 1 11 27.4 V20.6 A3.6 3.6 0 0 1 14.6 17 Z" fill="#3F9BFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="sides">
    <path class="gap" d="M6.4 3 H41.6 A2.4 2.4 0 0 1 44 5.4 V6.2 A2.4 2.4 0 0 1 41.6 8.6 H6.4 A2.4 2.4 0 0 1 4 6.2 V5.4 A2.4 2.4 0 0 1 6.4 3 Z"/>
    <path d="M6.4 3 H41.6 A2.4 2.4 0 0 1 44 5.4 V6.2 A2.4 2.4 0 0 1 41.6 8.6 H6.4 A2.4 2.4 0 0 1 4 6.2 V5.4 A2.4 2.4 0 0 1 6.4 3 Z"/>
    <path class="gap" d="M6.4 39.4 H41.6 A2.4 2.4 0 0 1 44 41.8 V42.6 A2.4 2.4 0 0 1 41.6 45 H6.4 A2.4 2.4 0 0 1 4 42.6 V41.8 A2.4 2.4 0 0 1 6.4 39.4 Z"/>
    <path d="M6.4 39.4 H41.6 A2.4 2.4 0 0 1 44 41.8 V42.6 A2.4 2.4 0 0 1 41.6 45 H6.4 A2.4 2.4 0 0 1 4 42.6 V41.8 A2.4 2.4 0 0 1 6.4 39.4 Z"/>
    </g>
    <g data-part="mid">
    <path class="gap" d="M14.6 17 H33.4 A3.6 3.6 0 0 1 37 20.6 V27.4 A3.6 3.6 0 0 1 33.4 31 H14.6 A3.6 3.6 0 0 1 11 27.4 V20.6 A3.6 3.6 0 0 1 14.6 17 Z"/>
    <path d="M14.6 17 H33.4 A3.6 3.6 0 0 1 37 20.6 V27.4 A3.6 3.6 0 0 1 33.4 31 H14.6 A3.6 3.6 0 0 1 11 27.4 V20.6 A3.6 3.6 0 0 1 14.6 17 Z"/>
    </g>`,
  line: `
    <g data-part="sides">
    <path class="s ac" d="M6.4 3 H41.6 A2.4 2.4 0 0 1 44 5.4 V6.2 A2.4 2.4 0 0 1 41.6 8.6 H6.4 A2.4 2.4 0 0 1 4 6.2 V5.4 A2.4 2.4 0 0 1 6.4 3 Z"/>
    <path class="s ac" d="M6.4 39.4 H41.6 A2.4 2.4 0 0 1 44 41.8 V42.6 A2.4 2.4 0 0 1 41.6 45 H6.4 A2.4 2.4 0 0 1 4 42.6 V41.8 A2.4 2.4 0 0 1 6.4 39.4 Z"/>
    </g>
    <g data-part="mid">
    <path class="s" d="M14.6 17 H33.4 A3.6 3.6 0 0 1 37 20.6 V27.4 A3.6 3.6 0 0 1 33.4 31 H14.6 A3.6 3.6 0 0 1 11 27.4 V20.6 A3.6 3.6 0 0 1 14.6 17 Z"/>
    </g>`,
  pen: { 0: "M42.7 5.8 L5.3 5.8", 1: "M42.7 42.2 L5.3 42.2", 2: [11.6, 5.7] },
  parts: { sides: null, mid: null },
  motion: [
    { verb: "slide", part: "mid", by: [0, -3], hold: 60, material: "leather", sfx: "dots" },
    { verb: "slide", part: "mid", by: [0, 3], hold: 60, sfx: "none", delay: 330 },
  ],
};
