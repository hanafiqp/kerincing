// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "trend-down-circle", label: "Trend down circle", group: "Signs on a circle", story: "Button swells, line drops", color: "#FF5263",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c14256" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M16.19 18.79 Q15.17 19.75 16.12 20.77 L20.98 25.96 Q21.52 26.54 22.1 25.99 L24.57 23.65 Q25.15 23.1 25.65 23.73 L29.47 28.6 Q30.34 29.7 31.44 28.84 L31.44 28.84 Q32.54 27.97 31.68 26.87 L25.95 19.58 Q25.45 18.95 24.87 19.5 L22.22 22.02 Q21.64 22.57 21.09 21.99 L18.17 18.86 Q17.21 17.84 16.19 18.79 Z" fill="#ffd9dd"/>
    <path d="M26.05 29.39 Q26.05 30.79 27.45 30.79 L32.41 30.79 Q33.21 30.79 33.21 29.99 L33.21 25.03 Q33.21 23.63 31.81 23.63 L31.81 23.63 Q30.41 23.63 30.41 25.03 L30.41 27.19 Q30.41 27.99 29.61 27.99 L27.45 27.99 Q26.05 27.99 26.05 29.39 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.19 18.79 Q15.17 19.75 16.12 20.77 L20.98 25.96 Q21.52 26.54 22.1 25.99 L24.57 23.65 Q25.15 23.1 25.65 23.73 L29.47 28.6 Q30.34 29.7 31.44 28.84 L31.44 28.84 Q32.54 27.97 31.68 26.87 L25.95 19.58 Q25.45 18.95 24.87 19.5 L22.22 22.02 Q21.64 22.57 21.09 21.99 L18.17 18.86 Q17.21 17.84 16.19 18.79 Z"/>
    <path class="ko" d="M26.05 29.39 Q26.05 30.79 27.45 30.79 L32.41 30.79 Q33.21 30.79 33.21 29.99 L33.21 25.03 Q33.21 23.63 31.81 23.63 L31.81 23.63 Q30.41 23.63 30.41 25.03 L30.41 27.19 Q30.41 27.99 29.61 27.99 L27.45 27.99 Q26.05 27.99 26.05 29.39 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M16.19 18.79 L21.58 24.56 L25.3 21.02 L31.44 28.84 M26.05 29.39 L31.81 29.39 L31.81 23.63"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [3, 3], hold: 70, sfx: "fall", delay: 150 },
  ],
};
