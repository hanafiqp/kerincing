// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "caret-right", label: "Caret right", group: "Basic arrows", story: "Caret taps right", color: "#2F9BFF",
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="caret">
    <path class="sh" d="M35.93 21.1 Q40 24 35.93 26.9 L14.88 41.92 Q10 45.4 10 39.4 L10 8.6 Q10 2.6 14.88 6.08 Z" fill="#2778c9" transform="translate(0 1.6)"/>
    <path d="M35.93 21.1 Q40 24 35.93 26.9 L14.88 41.92 Q10 45.4 10 39.4 L10 8.6 Q10 2.6 14.88 6.08 Z" fill="#2F9BFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="caret">
    <path class="gap" d="M35.93 21.1 Q40 24 35.93 26.9 L14.88 41.92 Q10 45.4 10 39.4 L10 8.6 Q10 2.6 14.88 6.08 Z"/>
    <path d="M35.93 21.1 Q40 24 35.93 26.9 L14.88 41.92 Q10 45.4 10 39.4 L10 8.6 Q10 2.6 14.88 6.08 Z"/>
    </g>`,
  line: `
    <g data-part="caret">
    <path class="s" d="M35.93 21.1 Q40 24 35.93 26.9 L14.88 41.92 Q10 45.4 10 39.4 L10 8.6 Q10 2.6 14.88 6.08 Z"/>
    </g>`,
  pen: { 0: [95.6, 7.3] },
  parts: { caret: null },
  motion: [
    { verb: "slide", part: "caret", by: [3.4, 0], hold: 50, sfx: "step" },
  ],
};
