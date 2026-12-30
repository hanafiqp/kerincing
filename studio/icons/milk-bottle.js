// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "milk-bottle", label: "Milk bottle", group: "Drinks", story: "Glugs", color: "#5BA8F0", accent: "#FF5263",
  body: "glass", size: 0.6,
  glass: { front: ["bottle"], back: ["cap"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="cap">
    <path class="sh" d="M18.4 3 H29.6 A2.4 2.4 0 0 1 32 5.4 V7.6 A2.4 2.4 0 0 1 29.6 10 H18.4 A2.4 2.4 0 0 1 16 7.6 V5.4 A2.4 2.4 0 0 1 18.4 3 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M18.4 3 H29.6 A2.4 2.4 0 0 1 32 5.4 V7.6 A2.4 2.4 0 0 1 29.6 10 H18.4 A2.4 2.4 0 0 1 16 7.6 V5.4 A2.4 2.4 0 0 1 18.4 3 Z" fill="#FF5263"/>
    </g>
    <g data-part="bottle">
    <path class="sh" d="M17.6 11 H30.4 V16 C30.4 19.6 36 21 36 27 V40 A4.4 4.4 0 0 1 31.6 44.4 H16.4 A4.4 4.4 0 0 1 12 40 V27 C12 21 17.6 19.6 17.6 16 Z" fill="#4882be" transform="translate(0 1.6)"/>
    <path d="M17.6 11 H30.4 V16 C30.4 19.6 36 21 36 27 V40 A4.4 4.4 0 0 1 31.6 44.4 H16.4 A4.4 4.4 0 0 1 12 40 V27 C12 21 17.6 19.6 17.6 16 Z" fill="#5BA8F0"/>
    <path d="M12 28 C16 25.6 20 30 24 28 C28 26 32 30 36 28 V40 A4.4 4.4 0 0 1 31.6 44.4 H16.4 A4.4 4.4 0 0 1 12 40 Z" fill="#dbecfc"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="cap">
    <path class="gap" d="M18.4 3 H29.6 A2.4 2.4 0 0 1 32 5.4 V7.6 A2.4 2.4 0 0 1 29.6 10 H18.4 A2.4 2.4 0 0 1 16 7.6 V5.4 A2.4 2.4 0 0 1 18.4 3 Z"/>
    <path d="M18.4 3 H29.6 A2.4 2.4 0 0 1 32 5.4 V7.6 A2.4 2.4 0 0 1 29.6 10 H18.4 A2.4 2.4 0 0 1 16 7.6 V5.4 A2.4 2.4 0 0 1 18.4 3 Z"/>
    </g>
    <g data-part="bottle">
    <path class="gap" d="M17.6 11 H30.4 V16 C30.4 19.6 36 21 36 27 V40 A4.4 4.4 0 0 1 31.6 44.4 H16.4 A4.4 4.4 0 0 1 12 40 V27 C12 21 17.6 19.6 17.6 16 Z"/>
    <path d="M17.6 11 H30.4 V16 C30.4 19.6 36 21 36 27 V40 A4.4 4.4 0 0 1 31.6 44.4 H16.4 A4.4 4.4 0 0 1 12 40 V27 C12 21 17.6 19.6 17.6 16 Z"/>
    <path class="ko" d="M12 28 C16 25.6 20 30 24 28 C28 26 32 30 36 28 V40 A4.4 4.4 0 0 1 31.6 44.4 H16.4 A4.4 4.4 0 0 1 12 40 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="cap">
    <path class="s ac" d="M18.4 3 H29.6 A2.4 2.4 0 0 1 32 5.4 V7.6 A2.4 2.4 0 0 1 29.6 10 H18.4 A2.4 2.4 0 0 1 16 7.6 V5.4 A2.4 2.4 0 0 1 18.4 3 Z"/>
    </g>
    <g data-part="bottle">
    <path class="s" d="M17.6 11 H30.4 V16 C30.4 19.6 36 21 36 27 V40 A4.4 4.4 0 0 1 31.6 44.4 H16.4 A4.4 4.4 0 0 1 12 40 V27 C12 21 17.6 19.6 17.6 16 Z"/>
    <path class="s lt" d="M12 28 C16 25.6 20 30 24 28 C28 26 32 30 36 28 V40 A4.4 4.4 0 0 1 31.6 44.4 H16.4 A4.4 4.4 0 0 1 12 40 Z"/>
    </g>
    </g>`,
  pen: { 1: [18.2, 7.2] },
  parts: { all: null, cap: "all", bottle: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "water" },
  ],
};
