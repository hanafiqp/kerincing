// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "oval", label: "Oval", group: "Basic shapes", story: "Rolls side to side", color: "#FF6FA5",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shape">
    <path class="sh" d="M3 24 A21 15 0 1 0 45 24 A21 15 0 1 0 3 24 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M3 24 A21 15 0 1 0 45 24 A21 15 0 1 0 3 24 Z" fill="#FF6FA5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shape">
    <path class="gap" d="M3 24 A21 15 0 1 0 45 24 A21 15 0 1 0 3 24 Z"/>
    <path d="M3 24 A21 15 0 1 0 45 24 A21 15 0 1 0 3 24 Z"/>
    </g>`,
  line: `
    <g data-part="shape">
    <path class="s" d="M3 24 A21 15 0 1 0 45 24 A21 15 0 1 0 3 24 Z"/>
    </g>`,
  pen: { 0: [63.2, 7.4] },
  parts: { shape: null },
  motion: [
    { verb: "ring", part: "shape", pivot: [24, 24], amp: 12, cycles: 2, tone: "none", sfx: "round" },
  ],
};
