// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-n-square", label: "Letter n square", group: "Letters", story: "Button presses, letter chimes", color: "#9B6BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M18.4 31.6 Q20.01 31.6 20.01 29.99 L20.01 22.1 Q20.01 21.3 20.48 21.94 L30.74 35.86 Q31.21 36.5 31.21 35.7 L31.21 18.01 Q31.21 16.4 29.6 16.4 L29.6 16.4 Q27.99 16.4 27.99 18.01 L27.99 25.9 Q27.99 26.7 27.52 26.06 L17.26 12.14 Q16.79 11.5 16.79 12.3 L16.79 29.99 Q16.79 31.6 18.4 31.6 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.4 31.6 Q20.01 31.6 20.01 29.99 L20.01 22.1 Q20.01 21.3 20.48 21.94 L30.74 35.86 Q31.21 36.5 31.21 35.7 L31.21 18.01 Q31.21 16.4 29.6 16.4 L29.6 16.4 Q27.99 16.4 27.99 18.01 L27.99 25.9 Q27.99 26.7 27.52 26.06 L17.26 12.14 Q16.79 11.5 16.79 12.3 L16.79 29.99 Q16.79 31.6 18.4 31.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M18.4 31.6 L18.4 16.4 L29.6 31.6 L29.6 16.4"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2 },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 960, delay: 150 },
  ],
};
