// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "number-14-circle", label: "Number 14 circle", group: "Numbers & rings", story: "Button presses, number chimes", color: "#FF6FA5",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c15787" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF6FA5"/>
    <g data-part="mark">
    <path d="M16.61 19.92 Q17.15 20.65 17.88 20.11 L17.97 20.04 Q18.62 19.57 18.62 20.37 L18.62 29.64 Q18.62 30.86 19.84 30.86 L19.84 30.86 Q21.07 30.86 21.07 29.64 L21.07 15.51 Q21.07 14.71 20.42 15.18 L16.68 17.95 Q15.69 18.68 16.42 19.67 Z" fill="#ffdfeb"/>
    <path d="M30.96 31.04 Q32.18 31.04 32.18 29.82 L32.18 18.72 Q32.18 17.5 30.96 17.5 L30.96 17.5 Q29.73 17.5 29.73 18.72 L29.73 29.82 Q29.73 31.04 30.96 31.04 Z" fill="#ffdfeb"/>
    <path d="M30.96 17.5 Q29.92 16.84 29.26 17.88 L24.51 25.38 Q23.86 26.41 24.89 27.07 L24.89 27.07 Q25.93 27.73 26.58 26.69 L31.33 19.19 Q31.99 18.15 30.96 17.5 Z" fill="#ffdfeb"/>
    <path d="M24.89 27.07 Q24.89 28.3 26.12 28.3 L32.37 28.3 Q33.6 28.3 33.6 27.07 L33.6 27.07 Q33.6 25.85 32.37 25.85 L26.12 25.85 Q24.89 25.85 24.89 27.07 Z" fill="#ffdfeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.61 19.92 Q17.15 20.65 17.88 20.11 L17.97 20.04 Q18.62 19.57 18.62 20.37 L18.62 29.64 Q18.62 30.86 19.84 30.86 L19.84 30.86 Q21.07 30.86 21.07 29.64 L21.07 15.51 Q21.07 14.71 20.42 15.18 L16.68 17.95 Q15.69 18.68 16.42 19.67 Z"/>
    <path class="ko" d="M30.96 31.04 Q32.18 31.04 32.18 29.82 L32.18 18.72 Q32.18 17.5 30.96 17.5 L30.96 17.5 Q29.73 17.5 29.73 18.72 L29.73 29.82 Q29.73 31.04 30.96 31.04 Z"/>
    <path class="ko" d="M30.96 17.5 Q29.92 16.84 29.26 17.88 L24.51 25.38 Q23.86 26.41 24.89 27.07 L24.89 27.07 Q25.93 27.73 26.58 26.69 L31.33 19.19 Q31.99 18.15 30.96 17.5 Z"/>
    <path class="ko" d="M24.89 27.07 Q24.89 28.3 26.12 28.3 L32.37 28.3 Q33.6 28.3 33.6 27.07 L33.6 27.07 Q33.6 25.85 32.37 25.85 L26.12 25.85 Q24.89 25.85 24.89 27.07 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M16.42 19.67 L19.84 17.14 L19.84 30.86 M30.96 31.04 L30.96 17.5 M30.96 17.5 L24.89 27.07 M24.89 27.07 L33.6 27.07"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 10, cycles: 1, tone: "bell", pitch: 1761, delay: 150 },
  ],
};
