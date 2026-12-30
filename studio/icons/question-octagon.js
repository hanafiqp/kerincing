// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "question-octagon", label: "Question octagon", group: "Basic badges", story: "Sign shudders, question tilts", color: "#9B6BFF",
  body: "metal", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M43.96 27.67 Q43.96 32.27 40.7 35.52 L35.52 40.7 Q32.27 43.96 27.67 43.96 L20.33 43.96 Q15.73 43.96 12.48 40.7 L7.3 35.52 Q4.04 32.27 4.04 27.67 L4.04 20.33 Q4.04 15.73 7.3 12.48 L12.48 7.3 Q15.73 4.04 20.33 4.04 L27.67 4.04 Q32.27 4.04 35.52 7.3 L40.7 12.48 Q43.96 15.73 43.96 20.33 Z" fill="#7754c9" transform="translate(0 1.7)"/>
    <path d="M43.96 27.67 Q43.96 32.27 40.7 35.52 L35.52 40.7 Q32.27 43.96 27.67 43.96 L20.33 43.96 Q15.73 43.96 12.48 40.7 L7.3 35.52 Q4.04 32.27 4.04 27.67 L4.04 20.33 Q4.04 15.73 7.3 12.48 L12.48 7.3 Q15.73 4.04 20.33 4.04 L27.67 4.04 Q32.27 4.04 35.52 7.3 L40.7 12.48 Q43.96 15.73 43.96 20.33 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M23.24 24.43 A1.75 1.75 0 0 1 26.49 25.73 L25.62 27.89 A1.75 1.75 0 0 1 22.38 26.59 Z" fill="#e9deff"/>
    <path d="M16.96 18.65 A7.15 7.15 0 1 1 26.45 26.61 L25.25 23.33 A3.65 3.65 0 1 0 20.41 19.26 Z" fill="#e9deff"/>
    <path d="M21.97 33.29 A2.03 2.03 0 1 0 26.03 33.29 A2.03 2.03 0 1 0 21.97 33.29 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M43.96 27.67 Q43.96 32.27 40.7 35.52 L35.52 40.7 Q32.27 43.96 27.67 43.96 L20.33 43.96 Q15.73 43.96 12.48 40.7 L7.3 35.52 Q4.04 32.27 4.04 27.67 L4.04 20.33 Q4.04 15.73 7.3 12.48 L12.48 7.3 Q15.73 4.04 20.33 4.04 L27.67 4.04 Q32.27 4.04 35.52 7.3 L40.7 12.48 Q43.96 15.73 43.96 20.33 Z"/>
    <g data-part="mark">
    <path class="ko" d="M23.24 24.43 A1.75 1.75 0 0 1 26.49 25.73 L25.62 27.89 A1.75 1.75 0 0 1 22.38 26.59 Z"/>
    <path class="ko" d="M16.96 18.65 A7.15 7.15 0 1 1 26.45 26.61 L25.25 23.33 A3.65 3.65 0 1 0 20.41 19.26 Z"/>
    <path class="ko" d="M21.97 33.29 A2.03 2.03 0 1 0 26.03 33.29 A2.03 2.03 0 1 0 21.97 33.29 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M43.96 27.67 Q43.96 32.27 40.7 35.52 L35.52 40.7 Q32.27 43.96 27.67 43.96 L20.33 43.96 Q15.73 43.96 12.48 40.7 L7.3 35.52 Q4.04 32.27 4.04 27.67 L4.04 20.33 Q4.04 15.73 7.3 12.48 L12.48 7.3 Q15.73 4.04 20.33 4.04 L27.67 4.04 Q32.27 4.04 35.52 7.3 L40.7 12.48 Q43.96 15.73 43.96 20.33 Z"/>
    <g data-part="mark">
    <path d="M18.68 18.96 A5.4 5.4 0 1 1 25.85 24.97 L24 27.24"/>
    <circle class="dot" cx="24" cy="33.29" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [108.8, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "ring", part: "face1", pivot: [24, 24], style: "rattle", amp: 5, cycles: 2, tone: "none", sfx: "none" },
    { verb: "ring", part: "mark", pivot: [24, 32.64], amp: 18, cycles: 2, tone: "none", sfx: "query", delay: 150 },
  ],
};
