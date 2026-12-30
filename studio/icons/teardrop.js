// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "teardrop", label: "Teardrop", group: "Basic shapes", story: "Drips", color: "#3F9BFF",
  body: "water", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shape">
    <path class="sh" d="M24 3.6 A3 3 0 0 1 26.2 4.7 C33 13.6 39.4 21.4 39.4 29.4 A15.4 15.4 0 0 1 8.6 29.4 C8.6 21.4 15 13.6 21.8 4.7 A3 3 0 0 1 24 3.6 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M24 3.6 A3 3 0 0 1 26.2 4.7 C33 13.6 39.4 21.4 39.4 29.4 A15.4 15.4 0 0 1 8.6 29.4 C8.6 21.4 15 13.6 21.8 4.7 A3 3 0 0 1 24 3.6 Z" fill="#3F9BFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shape">
    <path class="gap" d="M24 3.6 A3 3 0 0 1 26.2 4.7 C33 13.6 39.4 21.4 39.4 29.4 A15.4 15.4 0 0 1 8.6 29.4 C8.6 21.4 15 13.6 21.8 4.7 A3 3 0 0 1 24 3.6 Z"/>
    <path d="M24 3.6 A3 3 0 0 1 26.2 4.7 C33 13.6 39.4 21.4 39.4 29.4 A15.4 15.4 0 0 1 8.6 29.4 C8.6 21.4 15 13.6 21.8 4.7 A3 3 0 0 1 24 3.6 Z"/>
    </g>`,
  line: `
    <g data-part="shape">
    <path class="s" d="M24 3.6 A3 3 0 0 1 26.2 4.7 C33 13.6 39.4 21.4 39.4 29.4 A15.4 15.4 0 0 1 8.6 29.4 C8.6 21.4 15 13.6 21.8 4.7 A3 3 0 0 1 24 3.6 Z"/>
    </g>`,
  pen: { 0: [11.6, 7.4] },
  parts: { shape: null },
  motion: [
    { verb: "slide", part: "shape", by: [0, 4], hold: 40, sfx: "drip" },
  ],
};
