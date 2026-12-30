// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "touch-swipe", label: "Touch swipe", group: "Gadgets", story: "Slides to the side", color: "#FF8A3D", accent: "#4A90FF",
  body: "creature", size: 0.2,
  glass: { front: ["finger"], back: ["arrow"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="arrow">
    <path class="sh" d="M8 11.3 A2.3 2.3 0 0 1 8 6.7 L38 6.7 A2.3 2.3 0 0 1 38 11.3 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M8 11.3 A2.3 2.3 0 0 1 8 6.7 L38 6.7 A2.3 2.3 0 0 1 38 11.3 Z" fill="#4A90FF"/>
    <path class="sh" d="M44.94 8.44 Q46 9 44.94 9.56 L36.86 13.84 Q35.8 14.4 35.8 13.2 L35.8 4.8 Q35.8 3.6 36.86 4.16 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M44.94 8.44 Q46 9 44.94 9.56 L36.86 13.84 Q35.8 14.4 35.8 13.2 L35.8 4.8 Q35.8 3.6 36.86 4.16 Z" fill="#4A90FF"/>
    </g>
    <g data-part="finger">
    <path class="sh" d="M17 19 A4.2 4.2 0 0 1 25.4 19 V28 L36 31 A4.6 4.6 0 0 1 39.4 36.4 L38 45 H21 L11 35 A3.2 3.2 0 0 1 15.6 31 L17 32 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M17 19 A4.2 4.2 0 0 1 25.4 19 V28 L36 31 A4.6 4.6 0 0 1 39.4 36.4 L38 45 H21 L11 35 A3.2 3.2 0 0 1 15.6 31 L17 32 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="arrow">
    <path class="gap" d="M8 11.3 A2.3 2.3 0 0 1 8 6.7 L38 6.7 A2.3 2.3 0 0 1 38 11.3 Z"/>
    <path d="M8 11.3 A2.3 2.3 0 0 1 8 6.7 L38 6.7 A2.3 2.3 0 0 1 38 11.3 Z"/>
    <path class="gap" d="M44.94 8.44 Q46 9 44.94 9.56 L36.86 13.84 Q35.8 14.4 35.8 13.2 L35.8 4.8 Q35.8 3.6 36.86 4.16 Z"/>
    <path d="M44.94 8.44 Q46 9 44.94 9.56 L36.86 13.84 Q35.8 14.4 35.8 13.2 L35.8 4.8 Q35.8 3.6 36.86 4.16 Z"/>
    </g>
    <g data-part="finger">
    <path class="gap" d="M17 19 A4.2 4.2 0 0 1 25.4 19 V28 L36 31 A4.6 4.6 0 0 1 39.4 36.4 L38 45 H21 L11 35 A3.2 3.2 0 0 1 15.6 31 L17 32 Z"/>
    <path d="M17 19 A4.2 4.2 0 0 1 25.4 19 V28 L36 31 A4.6 4.6 0 0 1 39.4 36.4 L38 45 H21 L11 35 A3.2 3.2 0 0 1 15.6 31 L17 32 Z"/>
    </g>`,
  line: `
    <g data-part="arrow">
    <path class="s ac" d="M8 11.3 A2.3 2.3 0 0 1 8 6.7 L38 6.7 A2.3 2.3 0 0 1 38 11.3 Z"/>
    <path class="s ac" d="M44.94 8.44 Q46 9 44.94 9.56 L36.86 13.84 Q35.8 14.4 35.8 13.2 L35.8 4.8 Q35.8 3.6 36.86 4.16 Z"/>
    </g>
    <g data-part="finger">
    <path class="s" d="M17 19 A4.2 4.2 0 0 1 25.4 19 V28 L36 31 A4.6 4.6 0 0 1 39.4 36.4 L38 45 H21 L11 35 A3.2 3.2 0 0 1 15.6 31 L17 32 Z"/>
    </g>`,
  pen: { 0: "M7.2 9 L38.8 9", 1: "M38.8 9 L43.84 8.87 M36.79 13.32 L43.84 8.87 L36.91 4.57", 2: [24.2, 7.1] },
  parts: { arrow: null, finger: null },
  motion: [
    { verb: "slide", part: "finger", by: [5, 0], hold: 50, sfx: "swoosh" },
    { verb: "slide", part: "arrow", by: [3, 0], hold: 50, sfx: "none" },
  ],
};
