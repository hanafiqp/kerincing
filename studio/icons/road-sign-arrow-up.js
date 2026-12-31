// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "road-sign-arrow-up", label: "Road sign arrow up", group: "Hexagon & road signs", story: "Sign wobbles, arrow darts", color: "#FFAE1F",
  body: "metal", size: 1.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z" fill="#c18623" transform="translate(0 1.7)"/>
    <path d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M24 30.36 Q25.75 30.36 25.75 28.61 L25.75 20.02 Q25.75 18.27 24 18.27 L24 18.27 Q22.25 18.27 22.25 20.02 L22.25 28.61 Q22.25 30.36 24 30.36 Z" fill="#ffedce"/>
    <path d="M18.57 23.38 Q19.81 24.62 21.05 23.38 L23.43 21 Q24 20.43 24.57 21 L26.95 23.38 Q28.19 24.62 29.43 23.38 L29.43 23.38 Q30.66 22.14 29.43 20.91 L24.57 16.05 Q24 15.48 23.43 16.05 L18.57 20.91 Q17.34 22.14 18.57 23.38 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 30.36 Q25.75 30.36 25.75 28.61 L25.75 20.02 Q25.75 18.27 24 18.27 L24 18.27 Q22.25 18.27 22.25 20.02 L22.25 28.61 Q22.25 30.36 24 30.36 Z"/>
    <path class="ko" d="M18.57 23.38 Q19.81 24.62 21.05 23.38 L23.43 21 Q24 20.43 24.57 21 L26.95 23.38 Q28.19 24.62 29.43 23.38 L29.43 23.38 Q30.66 22.14 29.43 20.91 L24.57 16.05 Q24 15.48 23.43 16.05 L18.57 20.91 Q17.34 22.14 18.57 23.38 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z"/>
    <g data-part="mark">
    <path d="M24 30.36 L24 18.27 M18.57 23.38 L24 17.95 L29.43 23.38"/>
    </g>
    </g>`,
  pen: { 0: [18.2, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "ring", part: "face1", pivot: [24, 45], amp: 6, cycles: 2, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -5], hold: 70, sfx: "rise", delay: 150 },
  ],
};
