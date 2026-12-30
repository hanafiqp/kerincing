// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "rectangle-vertical", label: "Rectangle vertical", group: "Basic shapes", story: "Stands up straight", color: "#3F9BFF",
  body: "metal", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shape">
    <path class="sh" d="M15 3.4 H33 A5 5 0 0 1 38 8.4 V39.6 A5 5 0 0 1 33 44.6 H15 A5 5 0 0 1 10 39.6 V8.4 A5 5 0 0 1 15 3.4 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M15 3.4 H33 A5 5 0 0 1 38 8.4 V39.6 A5 5 0 0 1 33 44.6 H15 A5 5 0 0 1 10 39.6 V8.4 A5 5 0 0 1 15 3.4 Z" fill="#3F9BFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shape">
    <path class="gap" d="M15 3.4 H33 A5 5 0 0 1 38 8.4 V39.6 A5 5 0 0 1 33 44.6 H15 A5 5 0 0 1 10 39.6 V8.4 A5 5 0 0 1 15 3.4 Z"/>
    <path d="M15 3.4 H33 A5 5 0 0 1 38 8.4 V39.6 A5 5 0 0 1 33 44.6 H15 A5 5 0 0 1 10 39.6 V8.4 A5 5 0 0 1 15 3.4 Z"/>
    </g>`,
  line: `
    <g data-part="shape">
    <path class="s" d="M15 3.4 H33 A5 5 0 0 1 38 8.4 V39.6 A5 5 0 0 1 33 44.6 H15 A5 5 0 0 1 10 39.6 V8.4 A5 5 0 0 1 15 3.4 Z"/>
    </g>`,
  pen: { 0: [27.2, 7.4] },
  parts: { shape: null },
  motion: [
    { verb: "ring", part: "shape", pivot: [24, 44], amp: 7, cycles: 1, tone: "none", sfx: "corners" },
  ],
};
