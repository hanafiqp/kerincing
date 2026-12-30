// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shapes", label: "Shapes", group: "Basic shapes", story: "Three shapes hop in turn", color: "#FF6FA5", accent: "#3F9BFF",
  body: "ui", size: 0.7,
  glass: { front: ["tip"], back: ["square", "dot"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="square">
    <path class="sh" d="M8.6 25.4 H19 A4 4 0 0 1 23 29.4 V39.8 A4 4 0 0 1 19 43.8 H8.6 A4 4 0 0 1 4.6 39.8 V29.4 A4 4 0 0 1 8.6 25.4 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M8.6 25.4 H19 A4 4 0 0 1 23 29.4 V39.8 A4 4 0 0 1 19 43.8 H8.6 A4 4 0 0 1 4.6 39.8 V29.4 A4 4 0 0 1 8.6 25.4 Z" fill="#3F9BFF"/>
    </g>
    <g data-part="dot">
    <path class="sh" d="M25.4 34.6 A9.4 9.4 0 1 0 44.2 34.6 A9.4 9.4 0 1 0 25.4 34.6 Z" fill="#c18724" transform="translate(0 1.6)"/>
    <path d="M25.4 34.6 A9.4 9.4 0 1 0 44.2 34.6 A9.4 9.4 0 1 0 25.4 34.6 Z" fill="#FFB020"/>
    </g>
    <g data-part="tip">
    <path class="sh" d="M22.26 6.32 Q24 3.4 25.74 6.32 L33.26 18.88 Q35 21.8 31.6 21.8 L16.4 21.8 Q13 21.8 14.74 18.88 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M22.26 6.32 Q24 3.4 25.74 6.32 L33.26 18.88 Q35 21.8 31.6 21.8 L16.4 21.8 Q13 21.8 14.74 18.88 Z" fill="#FF6FA5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="square">
    <path class="gap" d="M8.6 25.4 H19 A4 4 0 0 1 23 29.4 V39.8 A4 4 0 0 1 19 43.8 H8.6 A4 4 0 0 1 4.6 39.8 V29.4 A4 4 0 0 1 8.6 25.4 Z"/>
    <path d="M8.6 25.4 H19 A4 4 0 0 1 23 29.4 V39.8 A4 4 0 0 1 19 43.8 H8.6 A4 4 0 0 1 4.6 39.8 V29.4 A4 4 0 0 1 8.6 25.4 Z"/>
    </g>
    <g data-part="dot">
    <path class="gap" d="M25.4 34.6 A9.4 9.4 0 1 0 44.2 34.6 A9.4 9.4 0 1 0 25.4 34.6 Z"/>
    <path d="M25.4 34.6 A9.4 9.4 0 1 0 44.2 34.6 A9.4 9.4 0 1 0 25.4 34.6 Z"/>
    </g>
    <g data-part="tip">
    <path class="gap" d="M22.26 6.32 Q24 3.4 25.74 6.32 L33.26 18.88 Q35 21.8 31.6 21.8 L16.4 21.8 Q13 21.8 14.74 18.88 Z"/>
    <path d="M22.26 6.32 Q24 3.4 25.74 6.32 L33.26 18.88 Q35 21.8 31.6 21.8 L16.4 21.8 Q13 21.8 14.74 18.88 Z"/>
    </g>`,
  line: `
    <g data-part="square">
    <path class="s ac" d="M8.6 25.4 H19 A4 4 0 0 1 23 29.4 V39.8 A4 4 0 0 1 19 43.8 H8.6 A4 4 0 0 1 4.6 39.8 V29.4 A4 4 0 0 1 8.6 25.4 Z"/>
    </g>
    <g data-part="dot">
    <path class="s ac" d="M25.4 34.6 A9.4 9.4 0 1 0 44.2 34.6 A9.4 9.4 0 1 0 25.4 34.6 Z"/>
    </g>
    <g data-part="tip">
    <path class="s" d="M22.26 6.32 Q24 3.4 25.74 6.32 L33.26 18.88 Q35 21.8 31.6 21.8 L16.4 21.8 Q13 21.8 14.74 18.88 Z"/>
    </g>`,
  pen: { 0: [3.2, 5.6], 1: [32, 5.6] },
  parts: { square: null, dot: null, tip: null },
  motion: [
    { verb: "slide", part: "tip", by: [0, -3.4], hold: 30, delay: 0, sfx: "corners" },
    { verb: "slide", part: "dot", by: [0, -3.4], hold: 30, delay: 120, sfx: "none" },
    { verb: "slide", part: "square", by: [0, -3.4], hold: 30, delay: 240, sfx: "none" },
  ],
};
