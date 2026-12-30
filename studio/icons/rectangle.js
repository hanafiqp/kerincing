// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "rectangle", label: "Rectangle", group: "Basic shapes", story: "Taps the table", color: "#FF8F4A",
  body: "wood", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shape">
    <path class="sh" d="M8.4 10 H39.6 A5 5 0 0 1 44.6 15 V33 A5 5 0 0 1 39.6 38 H8.4 A5 5 0 0 1 3.4 33 V15 A5 5 0 0 1 8.4 10 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M8.4 10 H39.6 A5 5 0 0 1 44.6 15 V33 A5 5 0 0 1 39.6 38 H8.4 A5 5 0 0 1 3.4 33 V15 A5 5 0 0 1 8.4 10 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shape">
    <path class="gap" d="M8.4 10 H39.6 A5 5 0 0 1 44.6 15 V33 A5 5 0 0 1 39.6 38 H8.4 A5 5 0 0 1 3.4 33 V15 A5 5 0 0 1 8.4 10 Z"/>
    <path d="M8.4 10 H39.6 A5 5 0 0 1 44.6 15 V33 A5 5 0 0 1 39.6 38 H8.4 A5 5 0 0 1 3.4 33 V15 A5 5 0 0 1 8.4 10 Z"/>
    </g>`,
  line: `
    <g data-part="shape">
    <path class="s" d="M8.4 10 H39.6 A5 5 0 0 1 44.6 15 V33 A5 5 0 0 1 39.6 38 H8.4 A5 5 0 0 1 3.4 33 V15 A5 5 0 0 1 8.4 10 Z"/>
    </g>`,
  pen: { 0: [40.4, 7.4] },
  parts: { shape: null },
  motion: [
    { verb: "ring", part: "shape", pivot: [24, 24], amp: 7, cycles: 1, tone: "none", sfx: "corners" },
  ],
};
