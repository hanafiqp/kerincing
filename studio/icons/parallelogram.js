// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "parallelogram", label: "Parallelogram", group: "Basic shapes", story: "Leans in", color: "#2FC274",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shape">
    <path class="sh" d="M11.95 13.36 Q13.4 9 18 9 L40 9 Q44.6 9 43.15 13.36 L36.05 34.64 Q34.6 39 30 39 L8 39 Q3.4 39 4.85 34.64 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M11.95 13.36 Q13.4 9 18 9 L40 9 Q44.6 9 43.15 13.36 L36.05 34.64 Q34.6 39 30 39 L8 39 Q3.4 39 4.85 34.64 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shape">
    <path class="gap" d="M11.95 13.36 Q13.4 9 18 9 L40 9 Q44.6 9 43.15 13.36 L36.05 34.64 Q34.6 39 30 39 L8 39 Q3.4 39 4.85 34.64 Z"/>
    <path d="M11.95 13.36 Q13.4 9 18 9 L40 9 Q44.6 9 43.15 13.36 L36.05 34.64 Q34.6 39 30 39 L8 39 Q3.4 39 4.85 34.64 Z"/>
    </g>`,
  line: `
    <g data-part="shape">
    <path class="s" d="M11.95 13.36 Q13.4 9 18 9 L40 9 Q44.6 9 43.15 13.36 L36.05 34.64 Q34.6 39 30 39 L8 39 Q3.4 39 4.85 34.64 Z"/>
    </g>`,
  pen: { 0: [38, 7.4] },
  parts: { shape: null },
  motion: [
    { verb: "slide", part: "shape", by: [4, 0], hold: 60, sfx: "corners" },
  ],
};
