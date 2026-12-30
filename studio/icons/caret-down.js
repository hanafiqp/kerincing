// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "caret-down", label: "Caret down", group: "Basic arrows", story: "Caret taps down", color: "#FF8A3D",
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="caret">
    <path class="sh" d="M26.9 35.93 Q24 40 21.1 35.93 L6.08 14.88 Q2.6 10 8.6 10 L39.4 10 Q45.4 10 41.92 14.88 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M26.9 35.93 Q24 40 21.1 35.93 L6.08 14.88 Q2.6 10 8.6 10 L39.4 10 Q45.4 10 41.92 14.88 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="caret">
    <path class="gap" d="M26.9 35.93 Q24 40 21.1 35.93 L6.08 14.88 Q2.6 10 8.6 10 L39.4 10 Q45.4 10 41.92 14.88 Z"/>
    <path d="M26.9 35.93 Q24 40 21.1 35.93 L6.08 14.88 Q2.6 10 8.6 10 L39.4 10 Q45.4 10 41.92 14.88 Z"/>
    </g>`,
  line: `
    <g data-part="caret">
    <path class="s" d="M26.9 35.93 Q24 40 21.1 35.93 L6.08 14.88 Q2.6 10 8.6 10 L39.4 10 Q45.4 10 41.92 14.88 Z"/>
    </g>`,
  pen: { 0: [80.6, 7.3] },
  parts: { caret: null },
  motion: [
    { verb: "slide", part: "caret", by: [0, 3.4], hold: 50, sfx: "stepdown" },
  ],
};
