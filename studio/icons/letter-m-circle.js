// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-m-circle", label: "Letter m circle", group: "Letters", story: "Button swells, letter chimes", color: "#2FC274",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M16.86 31.98 Q18.33 31.98 18.33 30.51 L18.33 21.28 Q18.33 20.48 18.81 21.13 L23.52 27.51 Q24 28.15 24.48 27.51 L29.19 21.13 Q29.67 20.48 29.67 21.28 L29.67 30.51 Q29.67 31.98 31.14 31.98 L31.14 31.98 Q32.61 31.98 32.61 30.51 L32.61 12.36 Q32.61 11.56 32.13 12.2 L24.48 22.56 Q24 23.21 23.52 22.56 L15.87 12.2 Q15.39 11.56 15.39 12.36 L15.39 30.51 Q15.39 31.98 16.86 31.98 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.86 31.98 Q18.33 31.98 18.33 30.51 L18.33 21.28 Q18.33 20.48 18.81 21.13 L23.52 27.51 Q24 28.15 24.48 27.51 L29.19 21.13 Q29.67 20.48 29.67 21.28 L29.67 30.51 Q29.67 31.98 31.14 31.98 L31.14 31.98 Q32.61 31.98 32.61 30.51 L32.61 12.36 Q32.61 11.56 32.13 12.2 L24.48 22.56 Q24 23.21 23.52 22.56 L15.87 12.2 Q15.39 11.56 15.39 12.36 L15.39 30.51 Q15.39 31.98 16.86 31.98 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M16.86 31.98 L16.86 16.02 L24 25.68 L31.14 16.02 L31.14 31.98"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 880, delay: 150 },
  ],
};
