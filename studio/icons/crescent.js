// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "crescent", label: "Crescent", group: "Basic shapes", story: "Rocks to sleep", color: "#8B6CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shape">
    <path class="sh" d="M22.3 4.1 A20 20 0 1 0 43.6 28 A16 16 0 0 1 22.3 4.1 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M22.3 4.1 A20 20 0 1 0 43.6 28 A16 16 0 0 1 22.3 4.1 Z" fill="#8B6CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shape">
    <path class="gap" d="M22.3 4.1 A20 20 0 1 0 43.6 28 A16 16 0 0 1 22.3 4.1 Z"/>
    <path d="M22.3 4.1 A20 20 0 1 0 43.6 28 A16 16 0 0 1 22.3 4.1 Z"/>
    </g>`,
  line: `
    <g data-part="shape">
    <path class="s" d="M22.3 4.1 A20 20 0 1 0 43.6 28 A16 16 0 0 1 22.3 4.1 Z"/>
    </g>`,
  pen: { 0: [78.8, 7.4] },
  parts: { shape: null },
  motion: [
    { verb: "ring", part: "shape", pivot: [24, 24], amp: 10, cycles: 2, tone: "none", sfx: "round" },
  ],
};
