// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "leaf-blower", label: "Leaf blower", group: "More tools", story: "Blows the leaves off", color: "#2FC274", accent: "#FF8A3D",
  body: "plastic", size: 3,
  glass: { front: ["blower"], back: ["leaf"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="leaf">
    <path class="sh" d="M35 8 C40 6 44 8 45 13 C40 15 36 13 35 8 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M35 8 C40 6 44 8 45 13 C40 15 36 13 35 8 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="blower">
    <path class="sh" d="M8 12 H22 A8 8 0 0 1 29.4 17 L45 26 V34 L26 31 A8 8 0 0 1 19 34.6 H9 A6 6 0 0 1 3 28.6 V17 A5 5 0 0 1 8 12 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M8 12 H22 A8 8 0 0 1 29.4 17 L45 26 V34 L26 31 A8 8 0 0 1 19 34.6 H9 A6 6 0 0 1 3 28.6 V17 A5 5 0 0 1 8 12 Z" fill="#2FC274"/>
    <circle cx="14.6" cy="23.4" r="4" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="leaf">
    <path class="gap" d="M35 8 C40 6 44 8 45 13 C40 15 36 13 35 8 Z"/>
    <path d="M35 8 C40 6 44 8 45 13 C40 15 36 13 35 8 Z"/>
    </g>
    <g data-part="blower">
    <path class="gap" d="M8 12 H22 A8 8 0 0 1 29.4 17 L45 26 V34 L26 31 A8 8 0 0 1 19 34.6 H9 A6 6 0 0 1 3 28.6 V17 A5 5 0 0 1 8 12 Z"/>
    <path d="M8 12 H22 A8 8 0 0 1 29.4 17 L45 26 V34 L26 31 A8 8 0 0 1 19 34.6 H9 A6 6 0 0 1 3 28.6 V17 A5 5 0 0 1 8 12 Z"/>
    <circle class="ko" cx="14.6" cy="23.4" r="4"/>
    </g>`,
  line: `
    <g data-part="leaf">
    <path class="s ac" d="M35 8 C40 6 44 8 45 13 C40 15 36 13 35 8 Z"/>
    </g>
    <g data-part="blower">
    <path class="s" d="M8 12 H22 A8 8 0 0 1 29.4 17 L45 26 V34 L26 31 A8 8 0 0 1 19 34.6 H9 A6 6 0 0 1 3 28.6 V17 A5 5 0 0 1 8 12 Z"/>
    <circle class="dot" cx="14.6" cy="23.4" r="3.4"/>
    </g>`,
  parts: { leaf: null, blower: null },
  motion: [
    { verb: "slide", part: "blower", by: [-1.6, 0], hold: 50, sfx: "wind" },
    { verb: "slide", part: "leaf", by: [2, -4], hold: 160, sfx: "none" },
  ],
};
