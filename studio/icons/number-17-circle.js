// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "number-17-circle", label: "Number 17 circle", group: "Numbers & rings", story: "Button presses, number chimes", color: "#3F9BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M16.61 19.92 Q17.15 20.65 17.88 20.11 L17.97 20.04 Q18.62 19.57 18.62 20.37 L18.62 29.64 Q18.62 30.86 19.84 30.86 L19.84 30.86 Q21.07 30.86 21.07 29.64 L21.07 15.51 Q21.07 14.71 20.42 15.18 L16.68 17.95 Q15.69 18.68 16.42 19.67 Z" fill="#d5e9ff"/>
    <path d="M25.21 17.32 Q25.21 18.54 26.43 18.54 L30.27 18.54 Q31.07 18.54 30.79 19.29 L27.12 29.29 Q26.7 30.44 27.85 30.86 L27.85 30.86 Q29 31.28 29.42 30.14 L34.3 16.84 Q34.57 16.09 33.77 16.09 L26.43 16.09 Q25.21 16.09 25.21 17.32 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.61 19.92 Q17.15 20.65 17.88 20.11 L17.97 20.04 Q18.62 19.57 18.62 20.37 L18.62 29.64 Q18.62 30.86 19.84 30.86 L19.84 30.86 Q21.07 30.86 21.07 29.64 L21.07 15.51 Q21.07 14.71 20.42 15.18 L16.68 17.95 Q15.69 18.68 16.42 19.67 Z"/>
    <path class="ko" d="M25.21 17.32 Q25.21 18.54 26.43 18.54 L30.27 18.54 Q31.07 18.54 30.79 19.29 L27.12 29.29 Q26.7 30.44 27.85 30.86 L27.85 30.86 Q29 31.28 29.42 30.14 L34.3 16.84 Q34.57 16.09 33.77 16.09 L26.43 16.09 Q25.21 16.09 25.21 17.32 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M16.42 19.67 L19.84 17.14 L19.84 30.86 M25.21 17.32 L32.82 17.32 L27.85 30.86"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 10, cycles: 1, tone: "bell", pitch: 2094, delay: 150 },
  ],
};
