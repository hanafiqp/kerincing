// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "drop-shadow", label: "Drop shadow", group: "Drawing tools", story: "Lifts off its shadow", color: "#FFB52E", accent: "#8D9BB8",
  body: "paper", size: 0.7,
  glass: { front: ["sheet"], back: ["shade"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shade">
    <path class="sh" d="M19 13 H38 A6 6 0 0 1 44 19 V38 A6 6 0 0 1 38 44 H19 A6 6 0 0 1 13 38 V19 A6 6 0 0 1 19 13 Z" fill="#6d7895" transform="translate(0 1.6)"/>
    <path d="M19 13 H38 A6 6 0 0 1 44 19 V38 A6 6 0 0 1 38 44 H19 A6 6 0 0 1 13 38 V19 A6 6 0 0 1 19 13 Z" fill="#8D9BB8"/>
    </g>
    <g data-part="sheet">
    <path class="sh" d="M10 4 H29 A6 6 0 0 1 35 10 V29 A6 6 0 0 1 29 35 H10 A6 6 0 0 1 4 29 V10 A6 6 0 0 1 10 4 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M10 4 H29 A6 6 0 0 1 35 10 V29 A6 6 0 0 1 29 35 H10 A6 6 0 0 1 4 29 V10 A6 6 0 0 1 10 4 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shade">
    <path class="gap" d="M19 13 H38 A6 6 0 0 1 44 19 V38 A6 6 0 0 1 38 44 H19 A6 6 0 0 1 13 38 V19 A6 6 0 0 1 19 13 Z"/>
    <path d="M19 13 H38 A6 6 0 0 1 44 19 V38 A6 6 0 0 1 38 44 H19 A6 6 0 0 1 13 38 V19 A6 6 0 0 1 19 13 Z"/>
    </g>
    <g data-part="sheet">
    <path class="gap" d="M10 4 H29 A6 6 0 0 1 35 10 V29 A6 6 0 0 1 29 35 H10 A6 6 0 0 1 4 29 V10 A6 6 0 0 1 10 4 Z"/>
    <path d="M10 4 H29 A6 6 0 0 1 35 10 V29 A6 6 0 0 1 29 35 H10 A6 6 0 0 1 4 29 V10 A6 6 0 0 1 10 4 Z"/>
    </g>`,
  line: `
    <g data-part="shade">
    <path class="s ac" d="M19 13 H38 A6 6 0 0 1 44 19 V38 A6 6 0 0 1 38 44 H19 A6 6 0 0 1 13 38 V19 A6 6 0 0 1 19 13 Z"/>
    </g>
    <g data-part="sheet">
    <path class="s" d="M10 4 H29 A6 6 0 0 1 35 10 V29 A6 6 0 0 1 29 35 H10 A6 6 0 0 1 4 29 V10 A6 6 0 0 1 10 4 Z"/>
    </g>`,
  pen: { 0: [30.2, 7.4], 1: [9.8, 7.4] },
  parts: { shade: null, sheet: null },
  motion: [
    { verb: "slide", part: "sheet", by: [-3, -3], hold: 200, sfx: "swoosh" },
  ],
};
