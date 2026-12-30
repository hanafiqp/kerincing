// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "quarter-circle", label: "Quarter circle", group: "Basic shapes", story: "Swings a quarter turn", color: "#16B8C4",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shape">
    <path class="sh" d="M10 5 A33.5 33.5 0 0 1 43 38 A4.6 4.6 0 0 1 38.4 42.6 H10 A4.6 4.6 0 0 1 5.4 38 V9.6 A4.6 4.6 0 0 1 10 5 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M10 5 A33.5 33.5 0 0 1 43 38 A4.6 4.6 0 0 1 38.4 42.6 H10 A4.6 4.6 0 0 1 5.4 38 V9.6 A4.6 4.6 0 0 1 10 5 Z" fill="#16B8C4"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shape">
    <path class="gap" d="M10 5 A33.5 33.5 0 0 1 43 38 A4.6 4.6 0 0 1 38.4 42.6 H10 A4.6 4.6 0 0 1 5.4 38 V9.6 A4.6 4.6 0 0 1 10 5 Z"/>
    <path d="M10 5 A33.5 33.5 0 0 1 43 38 A4.6 4.6 0 0 1 38.4 42.6 H10 A4.6 4.6 0 0 1 5.4 38 V9.6 A4.6 4.6 0 0 1 10 5 Z"/>
    </g>`,
  line: `
    <g data-part="shape">
    <path class="s" d="M10 5 A33.5 33.5 0 0 1 43 38 A4.6 4.6 0 0 1 38.4 42.6 H10 A4.6 4.6 0 0 1 5.4 38 V9.6 A4.6 4.6 0 0 1 10 5 Z"/>
    </g>`,
  pen: { 0: [24.2, 7.4] },
  parts: { shape: null },
  motion: [
    { verb: "ring", part: "shape", pivot: [8, 40], amp: 18, cycles: 1, tone: "none", sfx: "round" },
  ],
};
