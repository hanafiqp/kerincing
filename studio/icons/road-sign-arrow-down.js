// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "road-sign-arrow-down", label: "Road sign arrow down", group: "Hexagon & road signs", story: "Sign wobbles, arrow darts", color: "#FFAE1F",
  body: "metal", size: 1.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z" fill="#c18623" transform="translate(0 1.7)"/>
    <path d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M24 17.64 Q22.25 17.64 22.25 19.39 L22.25 27.98 Q22.25 29.73 24 29.73 L24 29.73 Q25.75 29.73 25.75 27.98 L25.75 19.39 Q25.75 17.64 24 17.64 Z" fill="#ffedce"/>
    <path d="M29.43 24.62 Q28.19 23.38 26.95 24.62 L24.57 27 Q24 27.57 23.43 27 L21.05 24.62 Q19.81 23.38 18.57 24.62 L18.57 24.62 Q17.34 25.86 18.57 27.09 L23.43 31.95 Q24 32.52 24.57 31.95 L29.43 27.09 Q30.66 25.86 29.43 24.62 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 17.64 Q22.25 17.64 22.25 19.39 L22.25 27.98 Q22.25 29.73 24 29.73 L24 29.73 Q25.75 29.73 25.75 27.98 L25.75 19.39 Q25.75 17.64 24 17.64 Z"/>
    <path class="ko" d="M29.43 24.62 Q28.19 23.38 26.95 24.62 L24.57 27 Q24 27.57 23.43 27 L21.05 24.62 Q19.81 23.38 18.57 24.62 L18.57 24.62 Q17.34 25.86 18.57 27.09 L23.43 31.95 Q24 32.52 24.57 31.95 L29.43 27.09 Q30.66 25.86 29.43 24.62 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z"/>
    <g data-part="mark">
    <path d="M24 17.64 L24 29.73 M29.43 24.62 L24 30.05 L18.57 24.62"/>
    </g>
    </g>`,
  pen: { 0: [18.2, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "ring", part: "face1", pivot: [24, 45], amp: 6, cycles: 2, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [0, 5], hold: 70, sfx: "fall", delay: 150 },
  ],
};
