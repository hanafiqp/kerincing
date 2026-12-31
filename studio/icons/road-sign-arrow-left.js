// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "road-sign-arrow-left", label: "Road sign arrow left", group: "Hexagon & road signs", story: "Sign wobbles, arrow darts", color: "#FFAE1F",
  body: "metal", size: 1.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z" fill="#c18623" transform="translate(0 1.7)"/>
    <path d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M30.36 24 Q30.36 22.25 28.61 22.25 L20.02 22.25 Q18.27 22.25 18.27 24 L18.27 24 Q18.27 25.75 20.02 25.75 L28.61 25.75 Q30.36 25.75 30.36 24 Z" fill="#ffedce"/>
    <path d="M23.38 29.43 Q24.62 28.19 23.38 26.95 L21 24.57 Q20.43 24 21 23.43 L23.38 21.05 Q24.62 19.81 23.38 18.57 L23.38 18.57 Q22.14 17.34 20.91 18.57 L16.05 23.43 Q15.48 24 16.05 24.57 L20.91 29.43 Q22.14 30.66 23.38 29.43 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z"/>
    <g data-part="mark">
    <path class="ko" d="M30.36 24 Q30.36 22.25 28.61 22.25 L20.02 22.25 Q18.27 22.25 18.27 24 L18.27 24 Q18.27 25.75 20.02 25.75 L28.61 25.75 Q30.36 25.75 30.36 24 Z"/>
    <path class="ko" d="M23.38 29.43 Q24.62 28.19 23.38 26.95 L21 24.57 Q20.43 24 21 23.43 L23.38 21.05 Q24.62 19.81 23.38 18.57 L23.38 18.57 Q22.14 17.34 20.91 18.57 L16.05 23.43 Q15.48 24 16.05 24.57 L20.91 29.43 Q22.14 30.66 23.38 29.43 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z"/>
    <g data-part="mark">
    <path d="M30.36 24 L18.27 24 M23.38 29.43 L17.95 24 L23.38 18.57"/>
    </g>
    </g>`,
  pen: { 0: [18.2, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "ring", part: "face1", pivot: [24, 45], amp: 6, cycles: 2, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [-5, 0], hold: 70, sfx: "glide", delay: 150 },
  ],
};
