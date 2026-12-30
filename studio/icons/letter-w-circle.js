// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-w-circle", label: "Letter w circle", group: "Letters", story: "Button swells, letter chimes", color: "#9B6BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M15.81 16.02 Q14.49 16.35 14.82 17.68 L19.35 35.82 Q19.55 36.59 19.82 35.84 L23.72 25.32 Q24 24.57 24.28 25.32 L28.18 35.84 Q28.45 36.59 28.65 35.82 L33.18 17.68 Q33.51 16.35 32.19 16.02 L32.19 16.02 Q30.87 15.69 30.53 17.01 L28.14 26.59 Q27.95 27.37 27.67 26.62 L24.28 17.46 Q24 16.71 23.72 17.46 L20.33 26.62 Q20.05 27.37 19.86 26.59 L17.47 17.01 Q17.13 15.69 15.81 16.02 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.81 16.02 Q14.49 16.35 14.82 17.68 L19.35 35.82 Q19.55 36.59 19.82 35.84 L23.72 25.32 Q24 24.57 24.28 25.32 L28.18 35.84 Q28.45 36.59 28.65 35.82 L33.18 17.68 Q33.51 16.35 32.19 16.02 L32.19 16.02 Q30.87 15.69 30.53 17.01 L28.14 26.59 Q27.95 27.37 27.67 26.62 L24.28 17.46 Q24 16.71 23.72 17.46 L20.33 26.62 Q20.05 27.37 19.86 26.59 L17.47 17.01 Q17.13 15.69 15.81 16.02 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M15.81 16.02 L19.8 31.98 L24 20.64 L28.2 31.98 L32.19 16.02"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 1760, delay: 150 },
  ],
};
