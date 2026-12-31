// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "road-sign-arrow-right", label: "Road sign arrow right", group: "Hexagon & road signs", story: "Sign wobbles, arrow darts", color: "#FFAE1F",
  body: "metal", size: 1.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z" fill="#c18623" transform="translate(0 1.7)"/>
    <path d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M17.64 24 Q17.64 25.75 19.39 25.75 L27.98 25.75 Q29.73 25.75 29.73 24 L29.73 24 Q29.73 22.25 27.98 22.25 L19.39 22.25 Q17.64 22.25 17.64 24 Z" fill="#ffedce"/>
    <path d="M24.62 18.57 Q23.38 19.81 24.62 21.05 L27 23.43 Q27.57 24 27 24.57 L24.62 26.95 Q23.38 28.19 24.62 29.43 L24.62 29.43 Q25.86 30.66 27.09 29.43 L31.95 24.57 Q32.52 24 31.95 23.43 L27.09 18.57 Q25.86 17.34 24.62 18.57 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.64 24 Q17.64 25.75 19.39 25.75 L27.98 25.75 Q29.73 25.75 29.73 24 L29.73 24 Q29.73 22.25 27.98 22.25 L19.39 22.25 Q17.64 22.25 17.64 24 Z"/>
    <path class="ko" d="M24.62 18.57 Q23.38 19.81 24.62 21.05 L27 23.43 Q27.57 24 27 24.57 L24.62 26.95 Q23.38 28.19 24.62 29.43 L24.62 29.43 Q25.86 30.66 27.09 29.43 L31.95 24.57 Q32.52 24 31.95 23.43 L27.09 18.57 Q25.86 17.34 24.62 18.57 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z"/>
    <g data-part="mark">
    <path d="M17.64 24 L29.73 24 M24.62 18.57 L30.05 24 L24.62 29.43"/>
    </g>
    </g>`,
  pen: { 0: [18.2, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "ring", part: "face1", pivot: [24, 45], amp: 6, cycles: 2, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [5, 0], hold: 70, sfx: "glide", delay: 150 },
  ],
};
