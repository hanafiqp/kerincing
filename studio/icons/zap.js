// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "zap", label: "Zap", group: "Basic tools", story: "Jolts", color: "#FFB81C",
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bolt">
    <path class="sh" d="M28.51 5.76 Q29 2.6 26.88 5 L9.52 24.6 Q7.4 27 10.59 27.27 L20.6 28.12 Q21.6 28.2 21.43 29.19 L19.14 42.45 Q18.6 45.6 20.7 43.19 L38.5 22.81 Q40.6 20.4 37.41 20.18 L27.4 19.47 Q26.4 19.4 26.55 18.41 Z" fill="#c18d21" transform="translate(0 1.6)"/>
    <path d="M28.51 5.76 Q29 2.6 26.88 5 L9.52 24.6 Q7.4 27 10.59 27.27 L20.6 28.12 Q21.6 28.2 21.43 29.19 L19.14 42.45 Q18.6 45.6 20.7 43.19 L38.5 22.81 Q40.6 20.4 37.41 20.18 L27.4 19.47 Q26.4 19.4 26.55 18.41 Z" fill="#FFB81C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bolt">
    <path class="gap" d="M28.51 5.76 Q29 2.6 26.88 5 L9.52 24.6 Q7.4 27 10.59 27.27 L20.6 28.12 Q21.6 28.2 21.43 29.19 L19.14 42.45 Q18.6 45.6 20.7 43.19 L38.5 22.81 Q40.6 20.4 37.41 20.18 L27.4 19.47 Q26.4 19.4 26.55 18.41 Z"/>
    <path d="M28.51 5.76 Q29 2.6 26.88 5 L9.52 24.6 Q7.4 27 10.59 27.27 L20.6 28.12 Q21.6 28.2 21.43 29.19 L19.14 42.45 Q18.6 45.6 20.7 43.19 L38.5 22.81 Q40.6 20.4 37.41 20.18 L27.4 19.47 Q26.4 19.4 26.55 18.41 Z"/>
    </g>`,
  line: `
    <g data-part="bolt">
    <path class="s" d="M28.51 5.76 Q29 2.6 26.88 5 L9.52 24.6 Q7.4 27 10.59 27.27 L20.6 28.12 Q21.6 28.2 21.43 29.19 L19.14 42.45 Q18.6 45.6 20.7 43.19 L38.5 22.81 Q40.6 20.4 37.41 20.18 L27.4 19.47 Q26.4 19.4 26.55 18.41 Z"/>
    </g>`,
  pen: { 0: [95, 7.4] },
  parts: { bolt: null },
  motion: [
    { verb: "slide", part: "bolt", by: [0, 3], hold: 30, sfx: "zap" },
  ],
};
