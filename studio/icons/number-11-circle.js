// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "number-11-circle", label: "Number 11 circle", group: "Numbers & rings", story: "Button presses, number chimes", color: "#2FC274",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M18.08 19.92 Q18.62 20.65 19.35 20.11 L19.44 20.04 Q20.09 19.57 20.09 20.37 L20.09 29.64 Q20.09 30.86 21.31 30.86 L21.31 30.86 Q22.54 30.86 22.54 29.64 L22.54 15.51 Q22.54 14.71 21.89 15.18 L18.15 17.95 Q17.16 18.68 17.89 19.67 Z" fill="#d1f2e0"/>
    <path d="M25.43 19.92 Q25.97 20.65 26.7 20.11 L26.79 20.04 Q27.44 19.57 27.44 20.37 L27.44 29.64 Q27.44 30.86 28.66 30.86 L28.66 30.86 Q29.89 30.86 29.89 29.64 L29.89 15.51 Q29.89 14.71 29.24 15.18 L25.5 17.95 Q24.51 18.68 25.24 19.67 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.08 19.92 Q18.62 20.65 19.35 20.11 L19.44 20.04 Q20.09 19.57 20.09 20.37 L20.09 29.64 Q20.09 30.86 21.31 30.86 L21.31 30.86 Q22.54 30.86 22.54 29.64 L22.54 15.51 Q22.54 14.71 21.89 15.18 L18.15 17.95 Q17.16 18.68 17.89 19.67 Z"/>
    <path class="ko" d="M25.43 19.92 Q25.97 20.65 26.7 20.11 L26.79 20.04 Q27.44 19.57 27.44 20.37 L27.44 29.64 Q27.44 30.86 28.66 30.86 L28.66 30.86 Q29.89 30.86 29.89 29.64 L29.89 15.51 Q29.89 14.71 29.24 15.18 L25.5 17.95 Q24.51 18.68 25.24 19.67 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M17.89 19.67 L21.31 17.14 L21.31 30.86 M25.24 19.67 L28.66 17.14 L28.66 30.86"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 10, cycles: 1, tone: "bell", pitch: 1481, delay: 150 },
  ],
};
