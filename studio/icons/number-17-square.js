// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "number-17-square", label: "Number 17 square", group: "Numbers & rings", story: "Button swells, number chimes", color: "#3F9BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M17.03 20.21 Q17.51 20.86 18.16 20.38 L18.17 20.37 Q18.81 19.89 18.81 20.69 L18.81 29.31 Q18.81 30.54 20.04 30.54 L20.04 30.54 Q21.27 30.54 21.27 29.31 L21.27 15.83 Q21.27 15.03 20.62 15.51 L17.04 18.16 Q16.06 18.89 16.78 19.87 Z" fill="#d5e9ff"/>
    <path d="M25.15 17.64 Q25.15 18.86 26.37 18.86 L29.85 18.86 Q30.65 18.86 30.37 19.61 L26.94 28.96 Q26.51 30.11 27.66 30.54 L27.66 30.54 Q28.81 30.96 29.24 29.81 L33.88 17.16 Q34.15 16.41 33.35 16.41 L26.37 16.41 Q25.15 16.41 25.15 17.64 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.03 20.21 Q17.51 20.86 18.16 20.38 L18.17 20.37 Q18.81 19.89 18.81 20.69 L18.81 29.31 Q18.81 30.54 20.04 30.54 L20.04 30.54 Q21.27 30.54 21.27 29.31 L21.27 15.83 Q21.27 15.03 20.62 15.51 L17.04 18.16 Q16.06 18.89 16.78 19.87 Z"/>
    <path class="ko" d="M25.15 17.64 Q25.15 18.86 26.37 18.86 L29.85 18.86 Q30.65 18.86 30.37 19.61 L26.94 28.96 Q26.51 30.11 27.66 30.54 L27.66 30.54 Q28.81 30.96 29.24 29.81 L33.88 17.16 Q34.15 16.41 33.35 16.41 L26.37 16.41 Q25.15 16.41 25.15 17.64 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M16.78 19.87 L20.04 17.46 L20.04 30.54 M25.15 17.64 L32.4 17.64 L27.66 30.54"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2 },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 10, cycles: 1, tone: "bell", pitch: 2094, delay: 150 },
  ],
};
