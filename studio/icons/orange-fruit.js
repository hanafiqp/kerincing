// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "orange-fruit", label: "Orange fruit", group: "Fruits & vegetables", story: "Rolls and drops a leaf", color: "#FF8A3D", accent: "#2FC274",
  body: "food", size: 0.3,
  glass: { front: ["fruit"], back: ["leaf"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="leaf">
    <path class="sh" d="M25 11 C26 5 32 2.6 38.4 4 C38 10 32.4 13 25 11 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M25 11 C26 5 32 2.6 38.4 4 C38 10 32.4 13 25 11 Z" fill="#2FC274"/>
    </g>
    <g data-part="fruit">
    <path class="sh" d="M6.2 27.4 A16.8 16.8 0 1 0 39.8 27.4 A16.8 16.8 0 1 0 6.2 27.4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M6.2 27.4 A16.8 16.8 0 1 0 39.8 27.4 A16.8 16.8 0 1 0 6.2 27.4 Z" fill="#FF8A3D"/>
    <circle cx="16.6" cy="22" r="1.7" fill="#C95E12"/>
    <circle cx="15.4" cy="30" r="1.7" fill="#C95E12"/>
    <circle cx="22.6" cy="34" r="1.7" fill="#C95E12"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="leaf">
    <path class="gap" d="M25 11 C26 5 32 2.6 38.4 4 C38 10 32.4 13 25 11 Z"/>
    <path d="M25 11 C26 5 32 2.6 38.4 4 C38 10 32.4 13 25 11 Z"/>
    </g>
    <g data-part="fruit">
    <path class="gap" d="M6.2 27.4 A16.8 16.8 0 1 0 39.8 27.4 A16.8 16.8 0 1 0 6.2 27.4 Z"/>
    <path d="M6.2 27.4 A16.8 16.8 0 1 0 39.8 27.4 A16.8 16.8 0 1 0 6.2 27.4 Z"/>
    <circle class="ko" cx="16.6" cy="22" r="1.7"/>
    <circle class="ko" cx="15.4" cy="30" r="1.7"/>
    <circle class="ko" cx="22.6" cy="34" r="1.7"/>
    </g>`,
  line: `
    <g data-part="leaf">
    <path class="s ac" d="M25 11 C26 5 32 2.6 38.4 4 C38 10 32.4 13 25 11 Z"/>
    </g>
    <g data-part="fruit">
    <path class="s" d="M6.2 27.4 A16.8 16.8 0 1 0 39.8 27.4 A16.8 16.8 0 1 0 6.2 27.4 Z"/>
    <circle class="dot" cx="16.6" cy="22" r="1.44"/>
    <circle class="dot" cx="15.4" cy="30" r="1.44"/>
    <circle class="dot" cx="22.6" cy="34" r="1.44"/>
    </g>`,
  pen: { 0: "M36.07 3.69 L34.57 5.4 Q33.07 7.12 30.92 7.85 L25.88 9.56", 1: [59, 7.3] },
  parts: { leaf: null, fruit: null },
  motion: [
    { verb: "spin", part: "fruit", pivot: [23, 27.4], turns: 0.3, duration: 800, sfx: "squish" },
    { verb: "ring", part: "leaf", pivot: [25, 11], amp: 12, cycles: 2, tone: "none", sfx: "none" },
  ],
};
