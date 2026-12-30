// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "corner-right-down", label: "Corner right down", group: "Basic arrows", story: "Turns the corner and heads down", color: "#8B5CF6",
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="arrow">
    <path class="sh" d="M5 13.2 Q5 16.2 8 16.2 L19.8 16.2 Q24.8 16.2 24.8 21.2 L24.8 29.4 Q24.8 30 24.2 30 L19.8 30 Q17.4 30 19.07 31.72 L28.33 41.28 Q30 43 31.67 41.28 L40.93 31.72 Q42.6 30 40.2 30 L35.8 30 Q35.2 30 35.2 29.4 L35.2 10.8 Q35.2 5.8 30.2 5.8 L8 5.8 Q5 5.8 5 8.8 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M5 13.2 Q5 16.2 8 16.2 L19.8 16.2 Q24.8 16.2 24.8 21.2 L24.8 29.4 Q24.8 30 24.2 30 L19.8 30 Q17.4 30 19.07 31.72 L28.33 41.28 Q30 43 31.67 41.28 L40.93 31.72 Q42.6 30 40.2 30 L35.8 30 Q35.2 30 35.2 29.4 L35.2 10.8 Q35.2 5.8 30.2 5.8 L8 5.8 Q5 5.8 5 8.8 Z" fill="#8B5CF6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="arrow">
    <path class="gap" d="M5 13.2 Q5 16.2 8 16.2 L19.8 16.2 Q24.8 16.2 24.8 21.2 L24.8 29.4 Q24.8 30 24.2 30 L19.8 30 Q17.4 30 19.07 31.72 L28.33 41.28 Q30 43 31.67 41.28 L40.93 31.72 Q42.6 30 40.2 30 L35.8 30 Q35.2 30 35.2 29.4 L35.2 10.8 Q35.2 5.8 30.2 5.8 L8 5.8 Q5 5.8 5 8.8 Z"/>
    <path d="M5 13.2 Q5 16.2 8 16.2 L19.8 16.2 Q24.8 16.2 24.8 21.2 L24.8 29.4 Q24.8 30 24.2 30 L19.8 30 Q17.4 30 19.07 31.72 L28.33 41.28 Q30 43 31.67 41.28 L40.93 31.72 Q42.6 30 40.2 30 L35.8 30 Q35.2 30 35.2 29.4 L35.2 10.8 Q35.2 5.8 30.2 5.8 L8 5.8 Q5 5.8 5 8.8 Z"/>
    </g>`,
  line: `
    <g data-part="arrow">
    <path class="s" d="M5 13.2 Q5 16.2 8 16.2 L19.8 16.2 Q24.8 16.2 24.8 21.2 L24.8 29.4 Q24.8 30 24.2 30 L19.8 30 Q17.4 30 19.07 31.72 L28.33 41.28 Q30 43 31.67 41.28 L40.93 31.72 Q42.6 30 40.2 30 L35.8 30 Q35.2 30 35.2 29.4 L35.2 10.8 Q35.2 5.8 30.2 5.8 L8 5.8 Q5 5.8 5 8.8 Z"/>
    </g>`,
  pen: { 0: "M5 11 L25 11 Q30 11 30 16 L30 41.4 M17.52 28.92 L30 41.4 L42.48 28.92" },
  parts: { arrow: null },
  motion: [
    { verb: "slide", part: "arrow", by: [0, 3.4], hold: 130, sfx: "bend" },
  ],
};
