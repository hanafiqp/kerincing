// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "star-half", label: "Star half", group: "Basic shapes", story: "Half a star lights up", color: "#FFB931", accent: "#C9D2E0",
  body: "glass", size: 0.6,
  glass: { front: ["half"], back: ["back"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="back">
    <path class="sh" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z" fill="#99a1b2" transform="translate(0 1.6)"/>
    <path d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z" fill="#C9D2E0"/>
    </g>
    <g data-part="half">
    <path class="sh" d="M24 3.6 Q24 3.2 23.82 3.56 L17.59 16.18 Q17.42 16.54 17.02 16.6 L3.09 18.62 Q2.7 18.68 2.98 18.96 L13.06 28.78 Q13.35 29.06 13.28 29.46 L10.9 43.33 Q10.83 43.72 11.19 43.54 L23.82 36.89 Q24 36.8 24 36.6 Z" fill="#c18e31" transform="translate(0 1.6)"/>
    <path d="M24 3.6 Q24 3.2 23.82 3.56 L17.59 16.18 Q17.42 16.54 17.02 16.6 L3.09 18.62 Q2.7 18.68 2.98 18.96 L13.06 28.78 Q13.35 29.06 13.28 29.46 L10.9 43.33 Q10.83 43.72 11.19 43.54 L23.82 36.89 Q24 36.8 24 36.6 Z" fill="#FFB931"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="back">
    <path class="gap" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    <path d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    </g>
    <g data-part="half">
    <path class="gap" d="M24 3.6 Q24 3.2 23.82 3.56 L17.59 16.18 Q17.42 16.54 17.02 16.6 L3.09 18.62 Q2.7 18.68 2.98 18.96 L13.06 28.78 Q13.35 29.06 13.28 29.46 L10.9 43.33 Q10.83 43.72 11.19 43.54 L23.82 36.89 Q24 36.8 24 36.6 Z"/>
    <path d="M24 3.6 Q24 3.2 23.82 3.56 L17.59 16.18 Q17.42 16.54 17.02 16.6 L3.09 18.62 Q2.7 18.68 2.98 18.96 L13.06 28.78 Q13.35 29.06 13.28 29.46 L10.9 43.33 Q10.83 43.72 11.19 43.54 L23.82 36.89 Q24 36.8 24 36.6 Z"/>
    </g>`,
  line: `
    <g data-part="back">
    <path class="s ac" d="M24 3.2 L30.58 16.54 L45.3 18.68 L34.65 29.06 L37.17 43.72 L24 36.8 L10.83 43.72 L13.35 29.06 L2.7 18.68 L17.42 16.54 Z"/>
    </g>
    <g data-part="half">
    <path class="s" d="M24 3.6 Q24 3.2 23.82 3.56 L17.59 16.18 Q17.42 16.54 17.02 16.6 L3.09 18.62 Q2.7 18.68 2.98 18.96 L13.06 28.78 Q13.35 29.06 13.28 29.46 L10.9 43.33 Q10.83 43.72 11.19 43.54 L23.82 36.89 Q24 36.8 24 36.6 Z"/>
    </g>`,
  parts: { back: null, half: null },
  motion: [
    { verb: "pop", part: "half", scale: 1.14, sfx: "sparkle" },
  ],
};
