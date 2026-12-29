// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "corner-down-left", label: "Corner down left", group: "Basic arrows", story: "Turns the corner and heads left", color: "#F06595",
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="arrow">
    <path class="sh" d="M34.8 5 Q31.8 5 31.8 8 L31.8 19.8 Q31.8 24.8 26.8 24.8 L18.6 24.8 Q18 24.8 18 24.2 L18 19.8 Q18 17.4 16.28 19.07 L6.72 28.33 Q5 30 6.72 31.67 L16.28 40.93 Q18 42.6 18 40.2 L18 35.8 Q18 35.2 18.6 35.2 L37.2 35.2 Q42.2 35.2 42.2 30.2 L42.2 8 Q42.2 5 39.2 5 Z" fill="#b6507b" transform="translate(0 1.6)"/>
    <path d="M34.8 5 Q31.8 5 31.8 8 L31.8 19.8 Q31.8 24.8 26.8 24.8 L18.6 24.8 Q18 24.8 18 24.2 L18 19.8 Q18 17.4 16.28 19.07 L6.72 28.33 Q5 30 6.72 31.67 L16.28 40.93 Q18 42.6 18 40.2 L18 35.8 Q18 35.2 18.6 35.2 L37.2 35.2 Q42.2 35.2 42.2 30.2 L42.2 8 Q42.2 5 39.2 5 Z" fill="#F06595"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="arrow">
    <path class="gap" d="M34.8 5 Q31.8 5 31.8 8 L31.8 19.8 Q31.8 24.8 26.8 24.8 L18.6 24.8 Q18 24.8 18 24.2 L18 19.8 Q18 17.4 16.28 19.07 L6.72 28.33 Q5 30 6.72 31.67 L16.28 40.93 Q18 42.6 18 40.2 L18 35.8 Q18 35.2 18.6 35.2 L37.2 35.2 Q42.2 35.2 42.2 30.2 L42.2 8 Q42.2 5 39.2 5 Z"/>
    <path d="M34.8 5 Q31.8 5 31.8 8 L31.8 19.8 Q31.8 24.8 26.8 24.8 L18.6 24.8 Q18 24.8 18 24.2 L18 19.8 Q18 17.4 16.28 19.07 L6.72 28.33 Q5 30 6.72 31.67 L16.28 40.93 Q18 42.6 18 40.2 L18 35.8 Q18 35.2 18.6 35.2 L37.2 35.2 Q42.2 35.2 42.2 30.2 L42.2 8 Q42.2 5 39.2 5 Z"/>
    </g>`,
  line: `
    <g data-part="arrow">
    <path class="s" d="M34.8 5 Q31.8 5 31.8 8 L31.8 19.8 Q31.8 24.8 26.8 24.8 L18.6 24.8 Q18 24.8 18 24.2 L18 19.8 Q18 17.4 16.28 19.07 L6.72 28.33 Q5 30 6.72 31.67 L16.28 40.93 Q18 42.6 18 40.2 L18 35.8 Q18 35.2 18.6 35.2 L37.2 35.2 Q42.2 35.2 42.2 30.2 L42.2 8 Q42.2 5 39.2 5 Z"/>
    </g>`,
  parts: { arrow: null },
  motion: [
    { verb: "slide", part: "arrow", by: [-3.4, 0], hold: 130, sfx: "skate" },
  ],
};
