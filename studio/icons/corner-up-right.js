// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "corner-up-right", label: "Corner up right", group: "Basic arrows", story: "Turns the corner and heads right", color: "#16C2B0",
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="arrow">
    <path class="sh" d="M13.2 43 Q16.2 43 16.2 40 L16.2 28.2 Q16.2 23.2 21.2 23.2 L29.4 23.2 Q30 23.2 30 23.8 L30 28.2 Q30 30.6 31.72 28.93 L41.28 19.67 Q43 18 41.28 16.33 L31.72 7.07 Q30 5.4 30 7.8 L30 12.2 Q30 12.8 29.4 12.8 L10.8 12.8 Q5.8 12.8 5.8 17.8 L5.8 40 Q5.8 43 8.8 43 Z" fill="#14958f" transform="translate(0 1.6)"/>
    <path d="M13.2 43 Q16.2 43 16.2 40 L16.2 28.2 Q16.2 23.2 21.2 23.2 L29.4 23.2 Q30 23.2 30 23.8 L30 28.2 Q30 30.6 31.72 28.93 L41.28 19.67 Q43 18 41.28 16.33 L31.72 7.07 Q30 5.4 30 7.8 L30 12.2 Q30 12.8 29.4 12.8 L10.8 12.8 Q5.8 12.8 5.8 17.8 L5.8 40 Q5.8 43 8.8 43 Z" fill="#16C2B0"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="arrow">
    <path class="gap" d="M13.2 43 Q16.2 43 16.2 40 L16.2 28.2 Q16.2 23.2 21.2 23.2 L29.4 23.2 Q30 23.2 30 23.8 L30 28.2 Q30 30.6 31.72 28.93 L41.28 19.67 Q43 18 41.28 16.33 L31.72 7.07 Q30 5.4 30 7.8 L30 12.2 Q30 12.8 29.4 12.8 L10.8 12.8 Q5.8 12.8 5.8 17.8 L5.8 40 Q5.8 43 8.8 43 Z"/>
    <path d="M13.2 43 Q16.2 43 16.2 40 L16.2 28.2 Q16.2 23.2 21.2 23.2 L29.4 23.2 Q30 23.2 30 23.8 L30 28.2 Q30 30.6 31.72 28.93 L41.28 19.67 Q43 18 41.28 16.33 L31.72 7.07 Q30 5.4 30 7.8 L30 12.2 Q30 12.8 29.4 12.8 L10.8 12.8 Q5.8 12.8 5.8 17.8 L5.8 40 Q5.8 43 8.8 43 Z"/>
    </g>`,
  line: `
    <g data-part="arrow">
    <path class="s" d="M13.2 43 Q16.2 43 16.2 40 L16.2 28.2 Q16.2 23.2 21.2 23.2 L29.4 23.2 Q30 23.2 30 23.8 L30 28.2 Q30 30.6 31.72 28.93 L41.28 19.67 Q43 18 41.28 16.33 L31.72 7.07 Q30 5.4 30 7.8 L30 12.2 Q30 12.8 29.4 12.8 L10.8 12.8 Q5.8 12.8 5.8 17.8 L5.8 40 Q5.8 43 8.8 43 Z"/>
    </g>`,
  parts: { arrow: null },
  motion: [
    { verb: "slide", part: "arrow", by: [3.4, 0], hold: 130, sfx: "swoosh" },
  ],
};
