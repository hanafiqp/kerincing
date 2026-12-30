// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "semicircle", label: "Semicircle", group: "Basic shapes", story: "Rocks like a boat", color: "#FF8F4A",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shape">
    <path class="sh" d="M7 15 H41 A3.4 3.4 0 0 1 44.4 18.6 A20.6 20.6 0 0 1 3.6 18.6 A3.4 3.4 0 0 1 7 15 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M7 15 H41 A3.4 3.4 0 0 1 44.4 18.6 A20.6 20.6 0 0 1 3.6 18.6 A3.4 3.4 0 0 1 7 15 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shape">
    <path class="gap" d="M7 15 H41 A3.4 3.4 0 0 1 44.4 18.6 A20.6 20.6 0 0 1 3.6 18.6 A3.4 3.4 0 0 1 7 15 Z"/>
    <path d="M7 15 H41 A3.4 3.4 0 0 1 44.4 18.6 A20.6 20.6 0 0 1 3.6 18.6 A3.4 3.4 0 0 1 7 15 Z"/>
    </g>`,
  line: `
    <g data-part="shape">
    <path class="s" d="M7 15 H41 A3.4 3.4 0 0 1 44.4 18.6 A20.6 20.6 0 0 1 3.6 18.6 A3.4 3.4 0 0 1 7 15 Z"/>
    </g>`,
  pen: { 0: [25.4, 7.2] },
  parts: { shape: null },
  motion: [
    { verb: "ring", part: "shape", pivot: [24, 18], amp: 14, cycles: 3, tone: "none", sfx: "round" },
  ],
};
