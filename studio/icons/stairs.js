// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "stairs", label: "Stairs", group: "Buildings", story: "Climb one step at a time", color: "#8B5CF6",
  body: "stone", size: 3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="body">
    <path class="sh" d="M4 36 H14 V27 H24 V18 H34 V9 H42 A2 2 0 0 1 44 11 V42 A2 2 0 0 1 42 44 H6 A2 2 0 0 1 4 42 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M4 36 H14 V27 H24 V18 H34 V9 H42 A2 2 0 0 1 44 11 V42 A2 2 0 0 1 42 44 H6 A2 2 0 0 1 4 42 Z" fill="#8B5CF6"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="body">
    <path class="gap" d="M4 36 H14 V27 H24 V18 H34 V9 H42 A2 2 0 0 1 44 11 V42 A2 2 0 0 1 42 44 H6 A2 2 0 0 1 4 42 Z"/>
    <path d="M4 36 H14 V27 H24 V18 H34 V9 H42 A2 2 0 0 1 44 11 V42 A2 2 0 0 1 42 44 H6 A2 2 0 0 1 4 42 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="body">
    <path class="s" d="M4 36 H14 V27 H24 V18 H34 V9 H42 A2 2 0 0 1 44 11 V42 A2 2 0 0 1 42 44 H6 A2 2 0 0 1 4 42 Z"/>
    </g>
    </g>`,
  pen: { 0: [69.8, 7.4] },
  parts: { all: null, body: "all" },
  motion: [
    { verb: "slide", part: "all", by: [3, -3], hold: 50, sfx: "chop", beats: 2 },
  ],
};
