// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "road-sign-question", label: "Road sign question", group: "Hexagon & road signs", story: "Sign wobbles, question tilts", color: "#FFAE1F",
  body: "metal", size: 1.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z" fill="#c18623" transform="translate(0 1.7)"/>
    <path d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M23.12 24.28 A1.75 1.75 0 0 1 26.37 25.58 L25.62 27.44 A1.75 1.75 0 0 1 22.38 26.14 Z" fill="#ffedce"/>
    <path d="M17.7 19.35 A6.4 6.4 0 1 1 26.19 26.48 L24.99 23.19 A2.9 2.9 0 1 0 21.14 19.96 Z" fill="#ffedce"/>
    <path d="M21.97 32 A2.03 2.03 0 1 0 26.03 32 A2.03 2.03 0 1 0 21.97 32 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z"/>
    <g data-part="mark">
    <path class="ko" d="M23.12 24.28 A1.75 1.75 0 0 1 26.37 25.58 L25.62 27.44 A1.75 1.75 0 0 1 22.38 26.14 Z"/>
    <path class="ko" d="M17.7 19.35 A6.4 6.4 0 1 1 26.19 26.48 L24.99 23.19 A2.9 2.9 0 1 0 21.14 19.96 Z"/>
    <path class="ko" d="M21.97 32 A2.03 2.03 0 1 0 26.03 32 A2.03 2.03 0 1 0 21.97 32 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z"/>
    <g data-part="mark">
    <path d="M19.42 19.66 A4.65 4.65 0 1 1 25.59 24.84 L24 26.79"/>
    <circle class="dot" cx="24" cy="32" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [18.2, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "ring", part: "face1", pivot: [24, 45], amp: 6, cycles: 2, tone: "none", sfx: "none" },
    { verb: "ring", part: "mark", pivot: [24, 31.439999999999998], amp: 18, cycles: 2, tone: "none", sfx: "query", delay: 150 },
  ],
};
