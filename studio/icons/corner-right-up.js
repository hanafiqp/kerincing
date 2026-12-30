// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "corner-right-up", label: "Corner right up", group: "Basic arrows", story: "Turns the corner and heads up", color: "#5B6CFF",
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="arrow">
    <path class="sh" d="M5 39.2 Q5 42.2 8 42.2 L30.2 42.2 Q35.2 42.2 35.2 37.2 L35.2 18.6 Q35.2 18 35.8 18 L40.2 18 Q42.6 18 40.93 16.28 L31.67 6.72 Q30 5 28.33 6.72 L19.07 16.28 Q17.4 18 19.8 18 L24.2 18 Q24.8 18 24.8 18.6 L24.8 26.8 Q24.8 31.8 19.8 31.8 L8 31.8 Q5 31.8 5 34.8 Z" fill="#4855c9" transform="translate(0 1.6)"/>
    <path d="M5 39.2 Q5 42.2 8 42.2 L30.2 42.2 Q35.2 42.2 35.2 37.2 L35.2 18.6 Q35.2 18 35.8 18 L40.2 18 Q42.6 18 40.93 16.28 L31.67 6.72 Q30 5 28.33 6.72 L19.07 16.28 Q17.4 18 19.8 18 L24.2 18 Q24.8 18 24.8 18.6 L24.8 26.8 Q24.8 31.8 19.8 31.8 L8 31.8 Q5 31.8 5 34.8 Z" fill="#5B6CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="arrow">
    <path class="gap" d="M5 39.2 Q5 42.2 8 42.2 L30.2 42.2 Q35.2 42.2 35.2 37.2 L35.2 18.6 Q35.2 18 35.8 18 L40.2 18 Q42.6 18 40.93 16.28 L31.67 6.72 Q30 5 28.33 6.72 L19.07 16.28 Q17.4 18 19.8 18 L24.2 18 Q24.8 18 24.8 18.6 L24.8 26.8 Q24.8 31.8 19.8 31.8 L8 31.8 Q5 31.8 5 34.8 Z"/>
    <path d="M5 39.2 Q5 42.2 8 42.2 L30.2 42.2 Q35.2 42.2 35.2 37.2 L35.2 18.6 Q35.2 18 35.8 18 L40.2 18 Q42.6 18 40.93 16.28 L31.67 6.72 Q30 5 28.33 6.72 L19.07 16.28 Q17.4 18 19.8 18 L24.2 18 Q24.8 18 24.8 18.6 L24.8 26.8 Q24.8 31.8 19.8 31.8 L8 31.8 Q5 31.8 5 34.8 Z"/>
    </g>`,
  line: `
    <g data-part="arrow">
    <path class="s" d="M5 39.2 Q5 42.2 8 42.2 L30.2 42.2 Q35.2 42.2 35.2 37.2 L35.2 18.6 Q35.2 18 35.8 18 L40.2 18 Q42.6 18 40.93 16.28 L31.67 6.72 Q30 5 28.33 6.72 L19.07 16.28 Q17.4 18 19.8 18 L24.2 18 Q24.8 18 24.8 18.6 L24.8 26.8 Q24.8 31.8 19.8 31.8 L8 31.8 Q5 31.8 5 34.8 Z"/>
    </g>`,
  parts: { arrow: null },
  motion: [
    { verb: "slide", part: "arrow", by: [0, -3.4], hold: 130, sfx: "bend" },
  ],
};
