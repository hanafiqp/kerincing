// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-w-square", label: "Letter w square", group: "Letters", story: "Button presses, letter chimes", color: "#9B6BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M16.2 16.4 Q14.88 16.73 15.21 18.06 L19.55 35.44 Q19.75 36.21 20.02 35.46 L23.72 25.48 Q24 24.73 24.28 25.48 L27.98 35.46 Q28.25 36.21 28.45 35.44 L32.79 18.06 Q33.12 16.73 31.8 16.4 L31.8 16.4 Q30.48 16.07 30.14 17.39 L27.94 26.21 Q27.75 26.99 27.47 26.24 L24.28 17.62 Q24 16.87 23.72 17.62 L20.53 26.24 Q20.25 26.99 20.06 26.21 L17.86 17.39 Q17.52 16.07 16.2 16.4 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.2 16.4 Q14.88 16.73 15.21 18.06 L19.55 35.44 Q19.75 36.21 20.02 35.46 L23.72 25.48 Q24 24.73 24.28 25.48 L27.98 35.46 Q28.25 36.21 28.45 35.44 L32.79 18.06 Q33.12 16.73 31.8 16.4 L31.8 16.4 Q30.48 16.07 30.14 17.39 L27.94 26.21 Q27.75 26.99 27.47 26.24 L24.28 17.62 Q24 16.87 23.72 17.62 L20.53 26.24 Q20.25 26.99 20.06 26.21 L17.86 17.39 Q17.52 16.07 16.2 16.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M16.2 16.4 L20 31.6 L24 20.8 L28 31.6 L31.8 16.4"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2 },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 1760, delay: 150 },
  ],
};
