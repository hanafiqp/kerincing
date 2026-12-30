// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "magic-hat", label: "Magic hat", group: "Games & toys", story: "A rabbit pops out", color: "#8B5CF6", accent: "#FF5C93",
  body: "cloth", size: 0.4,
  glass: { front: ["hat"], back: ["ears"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ears">
    <path class="sh" d="M14 21 C10 13 11 5 15 4 C20 4 21 13 21 21 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M14 21 C10 13 11 5 15 4 C20 4 21 13 21 21 Z" fill="#FF5C93"/>
    <path class="sh" d="M34 21 C38 13 37 5 33 4 C28 4 27 13 27 21 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M34 21 C38 13 37 5 33 4 C28 4 27 13 27 21 Z" fill="#FF5C93"/>
    </g>
    <g data-part="hat">
    <path class="sh" d="M10 24 H38 L35 42 A2.6 2.6 0 0 1 32.4 44.4 H15.6 A2.6 2.6 0 0 1 13 42 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M10 24 H38 L35 42 A2.6 2.6 0 0 1 32.4 44.4 H15.6 A2.6 2.6 0 0 1 13 42 Z" fill="#8B5CF6"/>
    <path class="sh" d="M6.6 19.6 H41.4 A3 3 0 0 1 44.4 22.6 V23 A3 3 0 0 1 41.4 26 H6.6 A3 3 0 0 1 3.6 23 V22.6 A3 3 0 0 1 6.6 19.6 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M6.6 19.6 H41.4 A3 3 0 0 1 44.4 22.6 V23 A3 3 0 0 1 41.4 26 H6.6 A3 3 0 0 1 3.6 23 V22.6 A3 3 0 0 1 6.6 19.6 Z" fill="#8B5CF6"/>
    <path d="M14 33 L34 33" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ears">
    <path class="gap" d="M14 21 C10 13 11 5 15 4 C20 4 21 13 21 21 Z"/>
    <path d="M14 21 C10 13 11 5 15 4 C20 4 21 13 21 21 Z"/>
    <path class="gap" d="M34 21 C38 13 37 5 33 4 C28 4 27 13 27 21 Z"/>
    <path d="M34 21 C38 13 37 5 33 4 C28 4 27 13 27 21 Z"/>
    </g>
    <g data-part="hat">
    <path class="gap" d="M10 24 H38 L35 42 A2.6 2.6 0 0 1 32.4 44.4 H15.6 A2.6 2.6 0 0 1 13 42 Z"/>
    <path d="M10 24 H38 L35 42 A2.6 2.6 0 0 1 32.4 44.4 H15.6 A2.6 2.6 0 0 1 13 42 Z"/>
    <path class="gap" d="M6.6 19.6 H41.4 A3 3 0 0 1 44.4 22.6 V23 A3 3 0 0 1 41.4 26 H6.6 A3 3 0 0 1 3.6 23 V22.6 A3 3 0 0 1 6.6 19.6 Z"/>
    <path d="M6.6 19.6 H41.4 A3 3 0 0 1 44.4 22.6 V23 A3 3 0 0 1 41.4 26 H6.6 A3 3 0 0 1 3.6 23 V22.6 A3 3 0 0 1 6.6 19.6 Z"/>
    <path class="ko" d="M14 33.13 Q14 34.73 15.6 34.73 L32.4 34.73 Q34 34.73 34 33.13 L34 32.87 Q34 31.27 32.4 31.27 L15.6 31.27 Q14 31.27 14 32.87 Z"/>
    </g>`,
  line: `
    <g data-part="ears">
    <path class="s ac" d="M14 21 C10 13 11 5 15 4 C20 4 21 13 21 21 Z"/>
    <path class="s ac" d="M34 21 C38 13 37 5 33 4 C28 4 27 13 27 21 Z"/>
    </g>
    <g data-part="hat">
    <path class="s" d="M10 24 H38 L35 42 A2.6 2.6 0 0 1 32.4 44.4 H15.6 A2.6 2.6 0 0 1 13 42 Z"/>
    <path class="s" d="M6.6 19.6 H41.4 A3 3 0 0 1 44.4 22.6 V23 A3 3 0 0 1 41.4 26 H6.6 A3 3 0 0 1 3.6 23 V22.6 A3 3 0 0 1 6.6 19.6 Z"/>
    <path d="M14 33 L34 33"/>
    </g>`,
  pen: { 0: "M17.39 20.3 L16.4 14.55 Q15.88 11.51 16.06 8.44 L16.24 5.37", 1: "M30.61 20.3 L31.6 14.55 Q32.12 11.51 31.94 8.44 L31.76 5.37", 2: [51.8, 6.5], 3: "M43.1 22.8 L4.9 22.8" },
  parts: { ears: null, hat: null },
  motion: [
    { verb: "slide", part: "ears", by: [0, -4], hold: 160, sfx: "pop" },
  ],
};
