// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "caret-up", label: "Caret up", group: "Basic arrows", story: "Caret taps up", color: "#3CCB6C",
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="caret">
    <path class="sh" d="M21.1 12.07 Q24 8 26.9 12.07 L41.92 33.12 Q45.4 38 39.4 38 L8.6 38 Q2.6 38 6.08 33.12 Z" fill="#319b5c" transform="translate(0 1.6)"/>
    <path d="M21.1 12.07 Q24 8 26.9 12.07 L41.92 33.12 Q45.4 38 39.4 38 L8.6 38 Q2.6 38 6.08 33.12 Z" fill="#3CCB6C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="caret">
    <path class="gap" d="M21.1 12.07 Q24 8 26.9 12.07 L41.92 33.12 Q45.4 38 39.4 38 L8.6 38 Q2.6 38 6.08 33.12 Z"/>
    <path d="M21.1 12.07 Q24 8 26.9 12.07 L41.92 33.12 Q45.4 38 39.4 38 L8.6 38 Q2.6 38 6.08 33.12 Z"/>
    </g>`,
  line: `
    <g data-part="caret">
    <path class="s" d="M21.1 12.07 Q24 8 26.9 12.07 L41.92 33.12 Q45.4 38 39.4 38 L8.6 38 Q2.6 38 6.08 33.12 Z"/>
    </g>`,
  pen: { 0: [13.4, 7.3] },
  parts: { caret: null },
  motion: [
    { verb: "slide", part: "caret", by: [0, -3.4], hold: 50, sfx: "stepup" },
  ],
};
