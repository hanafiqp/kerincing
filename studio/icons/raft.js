// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "raft", label: "Raft", group: "Boats", story: "Holds together, just about", color: "#B5743A", accent: "#FF5C93",
  body: "wood", size: 1.6,
  glass: { front: ["logs"], back: ["sail"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sail">
    <path class="sh" d="M22 3.4 C32 7 37 14 39 23 H22 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M22 3.4 C32 7 37 14 39 23 H22 Z" fill="#FF5C93"/>
    </g>
    <g data-part="logs">
    <path class="sh" d="M7.6 25 H40.4 A4 4 0 0 1 44.4 29 V29.6 A4 4 0 0 1 40.4 33.6 H7.6 A4 4 0 0 1 3.6 29.6 V29 A4 4 0 0 1 7.6 25 Z" fill="#8a5b37" transform="translate(0 1.6)"/>
    <path d="M7.6 25 H40.4 A4 4 0 0 1 44.4 29 V29.6 A4 4 0 0 1 40.4 33.6 H7.6 A4 4 0 0 1 3.6 29.6 V29 A4 4 0 0 1 7.6 25 Z" fill="#B5743A"/>
    <path class="sh" d="M7.6 34.6 H40.4 A4 4 0 0 1 44.4 38.6 V39.2 A4 4 0 0 1 40.4 43.2 H7.6 A4 4 0 0 1 3.6 39.2 V38.6 A4 4 0 0 1 7.6 34.6 Z" fill="#8a5b37" transform="translate(0 1.6)"/>
    <path d="M7.6 34.6 H40.4 A4 4 0 0 1 44.4 38.6 V39.2 A4 4 0 0 1 40.4 43.2 H7.6 A4 4 0 0 1 3.6 39.2 V38.6 A4 4 0 0 1 7.6 34.6 Z" fill="#B5743A"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sail">
    <path class="gap" d="M22 3.4 C32 7 37 14 39 23 H22 Z"/>
    <path d="M22 3.4 C32 7 37 14 39 23 H22 Z"/>
    </g>
    <g data-part="logs">
    <path class="gap" d="M7.6 25 H40.4 A4 4 0 0 1 44.4 29 V29.6 A4 4 0 0 1 40.4 33.6 H7.6 A4 4 0 0 1 3.6 29.6 V29 A4 4 0 0 1 7.6 25 Z"/>
    <path d="M7.6 25 H40.4 A4 4 0 0 1 44.4 29 V29.6 A4 4 0 0 1 40.4 33.6 H7.6 A4 4 0 0 1 3.6 29.6 V29 A4 4 0 0 1 7.6 25 Z"/>
    <path class="gap" d="M7.6 34.6 H40.4 A4 4 0 0 1 44.4 38.6 V39.2 A4 4 0 0 1 40.4 43.2 H7.6 A4 4 0 0 1 3.6 39.2 V38.6 A4 4 0 0 1 7.6 34.6 Z"/>
    <path d="M7.6 34.6 H40.4 A4 4 0 0 1 44.4 38.6 V39.2 A4 4 0 0 1 40.4 43.2 H7.6 A4 4 0 0 1 3.6 39.2 V38.6 A4 4 0 0 1 7.6 34.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sail">
    <path class="s ac" d="M22 3.4 C32 7 37 14 39 23 H22 Z"/>
    </g>
    <g data-part="logs">
    <path class="s" d="M7.6 25 H40.4 A4 4 0 0 1 44.4 29 V29.6 A4 4 0 0 1 40.4 33.6 H7.6 A4 4 0 0 1 3.6 29.6 V29 A4 4 0 0 1 7.6 25 Z"/>
    <path class="s" d="M7.6 34.6 H40.4 A4 4 0 0 1 44.4 38.6 V39.2 A4 4 0 0 1 40.4 43.2 H7.6 A4 4 0 0 1 3.6 39.2 V38.6 A4 4 0 0 1 7.6 34.6 Z"/>
    </g>
    </g>`,
  pen: { 1: [1.4, 6.6], 2: [47.6, 6.6] },
  parts: { all: null, sail: "all", logs: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 38], amp: 6, cycles: 2, tone: "none", sfx: "water" },
  ],
};
