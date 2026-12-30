// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "anchor-point", label: "Anchor point", group: "Drawing tools", story: "Point slides on its handle", color: "#FF6FA5", accent: "#4B5BD6",
  body: "ui", size: 0.4,
  glass: { front: ["bar", "knot"], back: ["ends"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="bar">
    <path class="sh" d="M8 26.5 A2.5 2.5 0 0 1 8 21.5 L40 21.5 A2.5 2.5 0 0 1 40 26.5 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M8 26.5 A2.5 2.5 0 0 1 8 21.5 L40 21.5 A2.5 2.5 0 0 1 40 26.5 Z" fill="#FF6FA5"/>
    </g>
    <g data-part="ends">
    <path class="sh" d="M2.4 24 A5.6 5.6 0 1 0 13.6 24 A5.6 5.6 0 1 0 2.4 24 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M2.4 24 A5.6 5.6 0 1 0 13.6 24 A5.6 5.6 0 1 0 2.4 24 Z" fill="#4B5BD6"/>
    <path class="sh" d="M34.4 24 A5.6 5.6 0 1 0 45.6 24 A5.6 5.6 0 1 0 34.4 24 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M34.4 24 A5.6 5.6 0 1 0 45.6 24 A5.6 5.6 0 1 0 34.4 24 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="knot">
    <path class="sh" d="M20 16.6 H28 A3.4 3.4 0 0 1 31.4 20 V28 A3.4 3.4 0 0 1 28 31.4 H20 A3.4 3.4 0 0 1 16.6 28 V20 A3.4 3.4 0 0 1 20 16.6 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M20 16.6 H28 A3.4 3.4 0 0 1 31.4 20 V28 A3.4 3.4 0 0 1 28 31.4 H20 A3.4 3.4 0 0 1 16.6 28 V20 A3.4 3.4 0 0 1 20 16.6 Z" fill="#FF6FA5"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="bar">
    <path class="gap" d="M8 26.5 A2.5 2.5 0 0 1 8 21.5 L40 21.5 A2.5 2.5 0 0 1 40 26.5 Z"/>
    <path d="M8 26.5 A2.5 2.5 0 0 1 8 21.5 L40 21.5 A2.5 2.5 0 0 1 40 26.5 Z"/>
    </g>
    <g data-part="ends">
    <path class="gap" d="M2.4 24 A5.6 5.6 0 1 0 13.6 24 A5.6 5.6 0 1 0 2.4 24 Z"/>
    <path d="M2.4 24 A5.6 5.6 0 1 0 13.6 24 A5.6 5.6 0 1 0 2.4 24 Z"/>
    <path class="gap" d="M34.4 24 A5.6 5.6 0 1 0 45.6 24 A5.6 5.6 0 1 0 34.4 24 Z"/>
    <path d="M34.4 24 A5.6 5.6 0 1 0 45.6 24 A5.6 5.6 0 1 0 34.4 24 Z"/>
    </g>
    <g data-part="knot">
    <path class="gap" d="M20 16.6 H28 A3.4 3.4 0 0 1 31.4 20 V28 A3.4 3.4 0 0 1 28 31.4 H20 A3.4 3.4 0 0 1 16.6 28 V20 A3.4 3.4 0 0 1 20 16.6 Z"/>
    <path d="M20 16.6 H28 A3.4 3.4 0 0 1 31.4 20 V28 A3.4 3.4 0 0 1 28 31.4 H20 A3.4 3.4 0 0 1 16.6 28 V20 A3.4 3.4 0 0 1 20 16.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="bar">
    <path class="s" d="M8 26.5 A2.5 2.5 0 0 1 8 21.5 L40 21.5 A2.5 2.5 0 0 1 40 26.5 Z"/>
    </g>
    <g data-part="ends">
    <path class="s ac" d="M2.4 24 A5.6 5.6 0 1 0 13.6 24 A5.6 5.6 0 1 0 2.4 24 Z"/>
    <path class="s ac" d="M34.4 24 A5.6 5.6 0 1 0 45.6 24 A5.6 5.6 0 1 0 34.4 24 Z"/>
    </g>
    <g data-part="knot">
    <path class="s" d="M20 16.6 H28 A3.4 3.4 0 0 1 31.4 20 V28 A3.4 3.4 0 0 1 28 31.4 H20 A3.4 3.4 0 0 1 16.6 28 V20 A3.4 3.4 0 0 1 20 16.6 Z"/>
    </g>
    </g>`,
  pen: { 0: "M7 24 L41 24", 3: [2, 6.2] },
  parts: { all: null, bar: "all", ends: "all", knot: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], amp: 13, cycles: 2, tone: "none", sfx: "click" },
  ],
};
