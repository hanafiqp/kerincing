// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "question-square", label: "Question square", group: "Basic squares", story: "Button presses, question tilts", color: "#9B6BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M23.34 24.55 A1.75 1.75 0 0 1 26.58 25.85 L25.62 28.25 A1.75 1.75 0 0 1 22.38 26.95 Z" fill="#e9deff"/>
    <path d="M16.37 18.09 A7.75 7.75 0 1 1 26.65 26.72 L25.45 23.43 A4.25 4.25 0 1 0 19.81 18.7 Z" fill="#e9deff"/>
    <path d="M21.97 34.32 A2.03 2.03 0 1 0 26.03 34.32 A2.03 2.03 0 1 0 21.97 34.32 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M23.34 24.55 A1.75 1.75 0 0 1 26.58 25.85 L25.62 28.25 A1.75 1.75 0 0 1 22.38 26.95 Z"/>
    <path class="ko" d="M16.37 18.09 A7.75 7.75 0 1 1 26.65 26.72 L25.45 23.43 A4.25 4.25 0 1 0 19.81 18.7 Z"/>
    <path class="ko" d="M21.97 34.32 A2.03 2.03 0 1 0 26.03 34.32 A2.03 2.03 0 1 0 21.97 34.32 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M18.09 18.4 A6 6 0 1 1 26.05 25.08 L24 27.6"/>
    <circle class="dot" cx="24" cy="34.32" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { verb: "ring", part: "mark", pivot: [24, 33.6], amp: 18, cycles: 2, tone: "none", sfx: "query", delay: 150 },
  ],
};
