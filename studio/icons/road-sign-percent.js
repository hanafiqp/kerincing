// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "road-sign-percent", label: "Road sign percent", group: "Hexagon & road signs", story: "Sign wobbles, percent tilts", color: "#FFAE1F",
  body: "metal", size: 1.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z" fill="#c18623" transform="translate(0 1.7)"/>
    <path d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M19.35 29.58 Q20.69 30.7 21.81 29.36 L28.87 20.88 Q29.99 19.54 28.65 18.42 L28.65 18.42 Q27.31 17.3 26.19 18.64 L19.13 27.12 Q18.01 28.46 19.35 29.58 Z" fill="#ffedce"/>
    <path d="M17.49 20.28 A2.33 2.33 0 1 0 22.14 20.28 A2.33 2.33 0 1 0 17.49 20.28 Z" fill="#ffedce"/>
    <path d="M25.86 27.72 A2.33 2.33 0 1 0 30.51 27.72 A2.33 2.33 0 1 0 25.86 27.72 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.35 29.58 Q20.69 30.7 21.81 29.36 L28.87 20.88 Q29.99 19.54 28.65 18.42 L28.65 18.42 Q27.31 17.3 26.19 18.64 L19.13 27.12 Q18.01 28.46 19.35 29.58 Z"/>
    <path class="ko" d="M17.49 20.28 A2.33 2.33 0 1 0 22.14 20.28 A2.33 2.33 0 1 0 17.49 20.28 Z"/>
    <path class="ko" d="M25.86 27.72 A2.33 2.33 0 1 0 30.51 27.72 A2.33 2.33 0 1 0 25.86 27.72 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z"/>
    <g data-part="mark">
    <path d="M19.35 29.58 L28.65 18.42"/>
    <circle class="s lt" cx="19.81" cy="20.28" r="2.09"/>
    <circle class="s lt" cx="28.19" cy="27.72" r="2.09"/>
    </g>
    </g>`,
  pen: { 0: [18.2, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "ring", part: "face1", pivot: [24, 45], amp: 6, cycles: 2, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 14, cycles: 2, tone: "none", sfx: "percent", delay: 150 },
  ],
};
