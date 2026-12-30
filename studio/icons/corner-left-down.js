// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "corner-left-down", label: "Corner left down", group: "Basic arrows", story: "Turns the corner and heads down", color: "#FF8A3D",
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="arrow">
    <path class="sh" d="M43 8.8 Q43 5.8 40 5.8 L17.8 5.8 Q12.8 5.8 12.8 10.8 L12.8 29.4 Q12.8 30 12.2 30 L7.8 30 Q5.4 30 7.07 31.72 L16.33 41.28 Q18 43 19.67 41.28 L28.93 31.72 Q30.6 30 28.2 30 L23.8 30 Q23.2 30 23.2 29.4 L23.2 21.2 Q23.2 16.2 28.2 16.2 L40 16.2 Q43 16.2 43 13.2 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M43 8.8 Q43 5.8 40 5.8 L17.8 5.8 Q12.8 5.8 12.8 10.8 L12.8 29.4 Q12.8 30 12.2 30 L7.8 30 Q5.4 30 7.07 31.72 L16.33 41.28 Q18 43 19.67 41.28 L28.93 31.72 Q30.6 30 28.2 30 L23.8 30 Q23.2 30 23.2 29.4 L23.2 21.2 Q23.2 16.2 28.2 16.2 L40 16.2 Q43 16.2 43 13.2 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="arrow">
    <path class="gap" d="M43 8.8 Q43 5.8 40 5.8 L17.8 5.8 Q12.8 5.8 12.8 10.8 L12.8 29.4 Q12.8 30 12.2 30 L7.8 30 Q5.4 30 7.07 31.72 L16.33 41.28 Q18 43 19.67 41.28 L28.93 31.72 Q30.6 30 28.2 30 L23.8 30 Q23.2 30 23.2 29.4 L23.2 21.2 Q23.2 16.2 28.2 16.2 L40 16.2 Q43 16.2 43 13.2 Z"/>
    <path d="M43 8.8 Q43 5.8 40 5.8 L17.8 5.8 Q12.8 5.8 12.8 10.8 L12.8 29.4 Q12.8 30 12.2 30 L7.8 30 Q5.4 30 7.07 31.72 L16.33 41.28 Q18 43 19.67 41.28 L28.93 31.72 Q30.6 30 28.2 30 L23.8 30 Q23.2 30 23.2 29.4 L23.2 21.2 Q23.2 16.2 28.2 16.2 L40 16.2 Q43 16.2 43 13.2 Z"/>
    </g>`,
  line: `
    <g data-part="arrow">
    <path class="s" d="M43 8.8 Q43 5.8 40 5.8 L17.8 5.8 Q12.8 5.8 12.8 10.8 L12.8 29.4 Q12.8 30 12.2 30 L7.8 30 Q5.4 30 7.07 31.72 L16.33 41.28 Q18 43 19.67 41.28 L28.93 31.72 Q30.6 30 28.2 30 L23.8 30 Q23.2 30 23.2 29.4 L23.2 21.2 Q23.2 16.2 28.2 16.2 L40 16.2 Q43 16.2 43 13.2 Z"/>
    </g>`,
  pen: { 0: "M43 11 L23 11 Q18 11 18 16 L18 41.4 M5.52 28.92 L18 41.4 L30.48 28.92" },
  parts: { arrow: null },
  motion: [
    { verb: "slide", part: "arrow", by: [0, 3.4], hold: 130, sfx: "bend" },
  ],
};
