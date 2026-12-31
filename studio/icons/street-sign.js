// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "street-sign", label: "Street sign", group: "Street", story: "Left or right?", color: "#2FC274", accent: "#4A90FF",
  body: "metal", size: 2,
  glass: { front: ["right"], back: ["pole", "left"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="pole">
    <path class="sh" d="M21.7 4 A2.3 2.3 0 0 1 26.3 4 L26.3 44.4 A2.3 2.3 0 0 1 21.7 44.4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M21.7 4 A2.3 2.3 0 0 1 26.3 4 L26.3 44.4 A2.3 2.3 0 0 1 21.7 44.4 Z" fill="#4A90FF"/>
    </g>
    <g data-part="right">
    <path class="sh" d="M12 7 H37 L43.4 13 L37 19 H12 A2 2 0 0 1 10 17 V9 A2 2 0 0 1 12 7 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M12 7 H37 L43.4 13 L37 19 H12 A2 2 0 0 1 10 17 V9 A2 2 0 0 1 12 7 Z" fill="#2FC274"/>
    </g>
    <g data-part="left">
    <path class="sh" d="M36 22 H11 L4.6 28 L11 34 H36 A2 2 0 0 0 38 32 V24 A2 2 0 0 0 36 22 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M36 22 H11 L4.6 28 L11 34 H36 A2 2 0 0 0 38 32 V24 A2 2 0 0 0 36 22 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="pole">
    <path class="gap" d="M21.7 4 A2.3 2.3 0 0 1 26.3 4 L26.3 44.4 A2.3 2.3 0 0 1 21.7 44.4 Z"/>
    <path d="M21.7 4 A2.3 2.3 0 0 1 26.3 4 L26.3 44.4 A2.3 2.3 0 0 1 21.7 44.4 Z"/>
    </g>
    <g data-part="right">
    <path class="gap" d="M12 7 H37 L43.4 13 L37 19 H12 A2 2 0 0 1 10 17 V9 A2 2 0 0 1 12 7 Z"/>
    <path d="M12 7 H37 L43.4 13 L37 19 H12 A2 2 0 0 1 10 17 V9 A2 2 0 0 1 12 7 Z"/>
    </g>
    <g data-part="left">
    <path class="gap" d="M36 22 H11 L4.6 28 L11 34 H36 A2 2 0 0 0 38 32 V24 A2 2 0 0 0 36 22 Z"/>
    <path d="M36 22 H11 L4.6 28 L11 34 H36 A2 2 0 0 0 38 32 V24 A2 2 0 0 0 36 22 Z"/>
    </g>`,
  line: `
    <g data-part="pole">
    <path class="s ac" d="M21.7 4 A2.3 2.3 0 0 1 26.3 4 L26.3 44.4 A2.3 2.3 0 0 1 21.7 44.4 Z"/>
    </g>
    <g data-part="right">
    <path class="s" d="M12 7 H37 L43.4 13 L37 19 H12 A2 2 0 0 1 10 17 V9 A2 2 0 0 1 12 7 Z"/>
    </g>
    <g data-part="left">
    <path class="s ac" d="M36 22 H11 L4.6 28 L11 34 H36 A2 2 0 0 0 38 32 V24 A2 2 0 0 0 36 22 Z"/>
    </g>`,
  pen: { 0: "M24 3.2 L24 45.2", 1: [17, 6.2], 2: [71.6, 6.2] },
  parts: { pole: null, right: null, left: null },
  motion: [
    { verb: "slide", part: "right", by: [2.4, 0], hold: 50, sfx: "clink" },
    { verb: "slide", part: "left", by: [-2.4, 0], hold: 50, sfx: "none", delay: 90 },
  ],
};
