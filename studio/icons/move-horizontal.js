// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "move-horizontal", label: "Move horizontal", group: "Basic arrows", story: "Slides one way, then the other", color: "#2F9BFF",
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="arrow">
    <path class="sh" d="M4.7 22.3 Q3 24 4.7 25.7 L13.3 34.3 Q15 36 15 33.6 L15 29.4 Q15 28.8 15.6 28.8 L32.4 28.8 Q33 28.8 33 29.4 L33 33.6 Q33 36 34.7 34.3 L43.3 25.7 Q45 24 43.3 22.3 L34.7 13.7 Q33 12 33 14.4 L33 18.6 Q33 19.2 32.4 19.2 L15.6 19.2 Q15 19.2 15 18.6 L15 14.4 Q15 12 13.3 13.7 Z" fill="#2778c9" transform="translate(0 1.6)"/>
    <path d="M4.7 22.3 Q3 24 4.7 25.7 L13.3 34.3 Q15 36 15 33.6 L15 29.4 Q15 28.8 15.6 28.8 L32.4 28.8 Q33 28.8 33 29.4 L33 33.6 Q33 36 34.7 34.3 L43.3 25.7 Q45 24 43.3 22.3 L34.7 13.7 Q33 12 33 14.4 L33 18.6 Q33 19.2 32.4 19.2 L15.6 19.2 Q15 19.2 15 18.6 L15 14.4 Q15 12 13.3 13.7 Z" fill="#2F9BFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="arrow">
    <path class="gap" d="M4.7 22.3 Q3 24 4.7 25.7 L13.3 34.3 Q15 36 15 33.6 L15 29.4 Q15 28.8 15.6 28.8 L32.4 28.8 Q33 28.8 33 29.4 L33 33.6 Q33 36 34.7 34.3 L43.3 25.7 Q45 24 43.3 22.3 L34.7 13.7 Q33 12 33 14.4 L33 18.6 Q33 19.2 32.4 19.2 L15.6 19.2 Q15 19.2 15 18.6 L15 14.4 Q15 12 13.3 13.7 Z"/>
    <path d="M4.7 22.3 Q3 24 4.7 25.7 L13.3 34.3 Q15 36 15 33.6 L15 29.4 Q15 28.8 15.6 28.8 L32.4 28.8 Q33 28.8 33 29.4 L33 33.6 Q33 36 34.7 34.3 L43.3 25.7 Q45 24 43.3 22.3 L34.7 13.7 Q33 12 33 14.4 L33 18.6 Q33 19.2 32.4 19.2 L15.6 19.2 Q15 19.2 15 18.6 L15 14.4 Q15 12 13.3 13.7 Z"/>
    </g>`,
  line: `
    <g data-part="arrow">
    <path class="s" d="M4.7 22.3 Q3 24 4.7 25.7 L13.3 34.3 Q15 36 15 33.6 L15 29.4 Q15 28.8 15.6 28.8 L32.4 28.8 Q33 28.8 33 29.4 L33 33.6 Q33 36 34.7 34.3 L43.3 25.7 Q45 24 43.3 22.3 L34.7 13.7 Q33 12 33 14.4 L33 18.6 Q33 19.2 32.4 19.2 L15.6 19.2 Q15 19.2 15 18.6 L15 14.4 Q15 12 13.3 13.7 Z"/>
    </g>`,
  pen: { 0: "M4.6 24 L43.4 24 M15.64 35.04 L4.6 24 L15.64 12.96 M32.36 35.04 L41.99 25.41 Q43.4 24 41.99 22.59 L32.36 12.96" },
  parts: { arrow: null },
  motion: [
    { verb: "slide", part: "arrow", by: [3.4, 0], hold: 40, sfx: "nudge" },
    { verb: "slide", part: "arrow", by: [-3.4, 0], hold: 40, delay: 320, sfx: "none" },
  ],
};
