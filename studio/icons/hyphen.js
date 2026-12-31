// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hyphen", label: "Hyphen", group: "Punctuation", story: "Ties two words", color: "#FF8F4A", accent: "#B4C0DC",
  body: "ui", size: 0.3,
  glass: { front: ["sign"], back: ["words"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="words">
    <path class="sh" d="M6.4 12 H11.2 A3.4 3.4 0 0 1 14.6 15.4 V32.6 A3.4 3.4 0 0 1 11.2 36 H6.4 A3.4 3.4 0 0 1 3 32.6 V15.4 A3.4 3.4 0 0 1 6.4 12 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M6.4 12 H11.2 A3.4 3.4 0 0 1 14.6 15.4 V32.6 A3.4 3.4 0 0 1 11.2 36 H6.4 A3.4 3.4 0 0 1 3 32.6 V15.4 A3.4 3.4 0 0 1 6.4 12 Z" fill="#B4C0DC"/>
    <path class="sh" d="M36.8 12 H41.6 A3.4 3.4 0 0 1 45 15.4 V32.6 A3.4 3.4 0 0 1 41.6 36 H36.8 A3.4 3.4 0 0 1 33.4 32.6 V15.4 A3.4 3.4 0 0 1 36.8 12 Z" fill="#8993af" transform="translate(0 1.6)"/>
    <path d="M36.8 12 H41.6 A3.4 3.4 0 0 1 45 15.4 V32.6 A3.4 3.4 0 0 1 41.6 36 H36.8 A3.4 3.4 0 0 1 33.4 32.6 V15.4 A3.4 3.4 0 0 1 36.8 12 Z" fill="#B4C0DC"/>
    </g>
    <g data-part="sign">
    <path class="sh" d="M21.4 20.6 H26.6 A2.8 2.8 0 0 1 29.4 23.4 V24.6 A2.8 2.8 0 0 1 26.6 27.4 H21.4 A2.8 2.8 0 0 1 18.6 24.6 V23.4 A2.8 2.8 0 0 1 21.4 20.6 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M21.4 20.6 H26.6 A2.8 2.8 0 0 1 29.4 23.4 V24.6 A2.8 2.8 0 0 1 26.6 27.4 H21.4 A2.8 2.8 0 0 1 18.6 24.6 V23.4 A2.8 2.8 0 0 1 21.4 20.6 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="words">
    <path class="gap" d="M6.4 12 H11.2 A3.4 3.4 0 0 1 14.6 15.4 V32.6 A3.4 3.4 0 0 1 11.2 36 H6.4 A3.4 3.4 0 0 1 3 32.6 V15.4 A3.4 3.4 0 0 1 6.4 12 Z"/>
    <path d="M6.4 12 H11.2 A3.4 3.4 0 0 1 14.6 15.4 V32.6 A3.4 3.4 0 0 1 11.2 36 H6.4 A3.4 3.4 0 0 1 3 32.6 V15.4 A3.4 3.4 0 0 1 6.4 12 Z"/>
    <path class="gap" d="M36.8 12 H41.6 A3.4 3.4 0 0 1 45 15.4 V32.6 A3.4 3.4 0 0 1 41.6 36 H36.8 A3.4 3.4 0 0 1 33.4 32.6 V15.4 A3.4 3.4 0 0 1 36.8 12 Z"/>
    <path d="M36.8 12 H41.6 A3.4 3.4 0 0 1 45 15.4 V32.6 A3.4 3.4 0 0 1 41.6 36 H36.8 A3.4 3.4 0 0 1 33.4 32.6 V15.4 A3.4 3.4 0 0 1 36.8 12 Z"/>
    </g>
    <g data-part="sign">
    <path class="gap" d="M21.4 20.6 H26.6 A2.8 2.8 0 0 1 29.4 23.4 V24.6 A2.8 2.8 0 0 1 26.6 27.4 H21.4 A2.8 2.8 0 0 1 18.6 24.6 V23.4 A2.8 2.8 0 0 1 21.4 20.6 Z"/>
    <path d="M21.4 20.6 H26.6 A2.8 2.8 0 0 1 29.4 23.4 V24.6 A2.8 2.8 0 0 1 26.6 27.4 H21.4 A2.8 2.8 0 0 1 18.6 24.6 V23.4 A2.8 2.8 0 0 1 21.4 20.6 Z"/>
    </g>`,
  line: `
    <g data-part="words">
    <path class="s ac" d="M6.4 12 H11.2 A3.4 3.4 0 0 1 14.6 15.4 V32.6 A3.4 3.4 0 0 1 11.2 36 H6.4 A3.4 3.4 0 0 1 3 32.6 V15.4 A3.4 3.4 0 0 1 6.4 12 Z"/>
    <path class="s ac" d="M36.8 12 H41.6 A3.4 3.4 0 0 1 45 15.4 V32.6 A3.4 3.4 0 0 1 41.6 36 H36.8 A3.4 3.4 0 0 1 33.4 32.6 V15.4 A3.4 3.4 0 0 1 36.8 12 Z"/>
    </g>
    <g data-part="sign">
    <path class="s" d="M21.4 20.6 H26.6 A2.8 2.8 0 0 1 29.4 23.4 V24.6 A2.8 2.8 0 0 1 26.6 27.4 H21.4 A2.8 2.8 0 0 1 18.6 24.6 V23.4 A2.8 2.8 0 0 1 21.4 20.6 Z"/>
    </g>`,
  pen: { 0: [11.6, 6.2], 1: [11.6, 6.2] },
  parts: { words: null, sign: null },
  motion: [
    { verb: "slide", part: "sign", by: [3, 0], hold: 40, sfx: "tie" },
  ],
};
