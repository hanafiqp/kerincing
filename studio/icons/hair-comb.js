// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hair-comb", label: "Hair comb", group: "Home & furniture", story: "Runs through the tangles", color: "#8B5CF6",
  body: "plastic", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="comb">
    <path class="sh" d="M7 12 A4 4 0 0 1 11 8 H37 A4 4 0 0 1 41 12 V38 A2 2 0 0 1 36.6 38 V22 H33.4 V38 A2 2 0 0 1 29 38 V22 H26.2 V38 A2 2 0 0 1 21.8 38 V22 H19 V38 A2 2 0 0 1 14.6 38 V22 H11.4 V38 A2 2 0 0 1 7 38 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M7 12 A4 4 0 0 1 11 8 H37 A4 4 0 0 1 41 12 V38 A2 2 0 0 1 36.6 38 V22 H33.4 V38 A2 2 0 0 1 29 38 V22 H26.2 V38 A2 2 0 0 1 21.8 38 V22 H19 V38 A2 2 0 0 1 14.6 38 V22 H11.4 V38 A2 2 0 0 1 7 38 Z" fill="#8B5CF6"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="comb">
    <path class="gap" d="M7 12 A4 4 0 0 1 11 8 H37 A4 4 0 0 1 41 12 V38 A2 2 0 0 1 36.6 38 V22 H33.4 V38 A2 2 0 0 1 29 38 V22 H26.2 V38 A2 2 0 0 1 21.8 38 V22 H19 V38 A2 2 0 0 1 14.6 38 V22 H11.4 V38 A2 2 0 0 1 7 38 Z"/>
    <path d="M7 12 A4 4 0 0 1 11 8 H37 A4 4 0 0 1 41 12 V38 A2 2 0 0 1 36.6 38 V22 H33.4 V38 A2 2 0 0 1 29 38 V22 H26.2 V38 A2 2 0 0 1 21.8 38 V22 H19 V38 A2 2 0 0 1 14.6 38 V22 H11.4 V38 A2 2 0 0 1 7 38 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="comb">
    <path class="s" d="M7 12 A4 4 0 0 1 11 8 H37 A4 4 0 0 1 41 12 V38 A2 2 0 0 1 36.6 38 V22 H33.4 V38 A2 2 0 0 1 29 38 V22 H26.2 V38 A2 2 0 0 1 21.8 38 V22 H19 V38 A2 2 0 0 1 14.6 38 V22 H11.4 V38 A2 2 0 0 1 7 38 Z"/>
    </g>
    </g>`,
  pen: { 0: [39.2, 7.4] },
  parts: { all: null, comb: "all" },
  motion: [
    { verb: "slide", part: "all", by: [4, 0], hold: 50, sfx: "rasp" },
  ],
};
