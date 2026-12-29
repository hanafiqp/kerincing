// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "corner-left-up", label: "Corner left up", group: "Basic arrows", story: "Turns the corner and heads up", color: "#3CCB6C",
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="arrow">
    <path class="sh" d="M43 34.8 Q43 31.8 40 31.8 L28.2 31.8 Q23.2 31.8 23.2 26.8 L23.2 18.6 Q23.2 18 23.8 18 L28.2 18 Q30.6 18 28.93 16.28 L19.67 6.72 Q18 5 16.33 6.72 L7.07 16.28 Q5.4 18 7.8 18 L12.2 18 Q12.8 18 12.8 18.6 L12.8 37.2 Q12.8 42.2 17.8 42.2 L40 42.2 Q43 42.2 43 39.2 Z" fill="#319b5c" transform="translate(0 1.6)"/>
    <path d="M43 34.8 Q43 31.8 40 31.8 L28.2 31.8 Q23.2 31.8 23.2 26.8 L23.2 18.6 Q23.2 18 23.8 18 L28.2 18 Q30.6 18 28.93 16.28 L19.67 6.72 Q18 5 16.33 6.72 L7.07 16.28 Q5.4 18 7.8 18 L12.2 18 Q12.8 18 12.8 18.6 L12.8 37.2 Q12.8 42.2 17.8 42.2 L40 42.2 Q43 42.2 43 39.2 Z" fill="#3CCB6C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="arrow">
    <path class="gap" d="M43 34.8 Q43 31.8 40 31.8 L28.2 31.8 Q23.2 31.8 23.2 26.8 L23.2 18.6 Q23.2 18 23.8 18 L28.2 18 Q30.6 18 28.93 16.28 L19.67 6.72 Q18 5 16.33 6.72 L7.07 16.28 Q5.4 18 7.8 18 L12.2 18 Q12.8 18 12.8 18.6 L12.8 37.2 Q12.8 42.2 17.8 42.2 L40 42.2 Q43 42.2 43 39.2 Z"/>
    <path d="M43 34.8 Q43 31.8 40 31.8 L28.2 31.8 Q23.2 31.8 23.2 26.8 L23.2 18.6 Q23.2 18 23.8 18 L28.2 18 Q30.6 18 28.93 16.28 L19.67 6.72 Q18 5 16.33 6.72 L7.07 16.28 Q5.4 18 7.8 18 L12.2 18 Q12.8 18 12.8 18.6 L12.8 37.2 Q12.8 42.2 17.8 42.2 L40 42.2 Q43 42.2 43 39.2 Z"/>
    </g>`,
  line: `
    <g data-part="arrow">
    <path class="s" d="M43 34.8 Q43 31.8 40 31.8 L28.2 31.8 Q23.2 31.8 23.2 26.8 L23.2 18.6 Q23.2 18 23.8 18 L28.2 18 Q30.6 18 28.93 16.28 L19.67 6.72 Q18 5 16.33 6.72 L7.07 16.28 Q5.4 18 7.8 18 L12.2 18 Q12.8 18 12.8 18.6 L12.8 37.2 Q12.8 42.2 17.8 42.2 L40 42.2 Q43 42.2 43 39.2 Z"/>
    </g>`,
  parts: { arrow: null },
  motion: [
    { verb: "slide", part: "arrow", by: [0, -3.4], hold: 130, sfx: "whistle" },
  ],
};
