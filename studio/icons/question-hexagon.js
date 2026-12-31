// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "question-hexagon", label: "Question hexagon", group: "Hexagon & road signs", story: "Nut turns, question tilts", color: "#9B6BFF",
  body: "metal", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#7754c9" transform="translate(0 1.7)"/>
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M23.24 24.43 A1.75 1.75 0 0 1 26.49 25.73 L25.62 27.89 A1.75 1.75 0 0 1 22.38 26.59 Z" fill="#e9deff"/>
    <path d="M16.96 18.65 A7.15 7.15 0 1 1 26.45 26.61 L25.25 23.33 A3.65 3.65 0 1 0 20.41 19.26 Z" fill="#e9deff"/>
    <path d="M21.97 33.29 A2.03 2.03 0 1 0 26.03 33.29 A2.03 2.03 0 1 0 21.97 33.29 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path class="ko" d="M23.24 24.43 A1.75 1.75 0 0 1 26.49 25.73 L25.62 27.89 A1.75 1.75 0 0 1 22.38 26.59 Z"/>
    <path class="ko" d="M16.96 18.65 A7.15 7.15 0 1 1 26.45 26.61 L25.25 23.33 A3.65 3.65 0 1 0 20.41 19.26 Z"/>
    <path class="ko" d="M21.97 33.29 A2.03 2.03 0 1 0 26.03 33.29 A2.03 2.03 0 1 0 21.97 33.29 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M43.05 30 Q43.05 35 38.72 37.5 L28.33 43.5 Q24 46 19.67 43.5 L9.28 37.5 Q4.95 35 4.95 30 L4.95 18 Q4.95 13 9.28 10.5 L19.67 4.5 Q24 2 28.33 4.5 L38.72 10.5 Q43.05 13 43.05 18 Z"/>
    <g data-part="mark">
    <path d="M18.68 18.96 A5.4 5.4 0 1 1 25.85 24.97 L24 27.24"/>
    <circle class="dot" cx="24" cy="33.29" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [98.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "spin", part: "face1", pivot: [24, 24], turns: 1, duration: 700, sfx: "none" },
    { verb: "ring", part: "mark", pivot: [24, 32.64], amp: 18, cycles: 2, tone: "none", sfx: "query", delay: 150 },
  ],
};
