// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "road-sign-check", label: "Road sign check", group: "Hexagon & road signs", story: "Sign wobbles, check lands", color: "#FFAE1F",
  body: "metal", size: 1.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z" fill="#c18623" transform="translate(0 1.7)"/>
    <path d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M15.51 25.8 A1.75 1.75 0 0 1 17.98 23.32 L22.82 28.16 A1.75 1.75 0 0 1 20.34 30.63 Z" fill="#ffedce"/>
    <path d="M22.87 30.57 A1.75 1.75 0 0 1 20.29 28.21 L29.96 17.61 A1.75 1.75 0 0 1 32.55 19.97 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.51 25.8 A1.75 1.75 0 0 1 17.98 23.32 L22.82 28.16 A1.75 1.75 0 0 1 20.34 30.63 Z"/>
    <path class="ko" d="M22.87 30.57 A1.75 1.75 0 0 1 20.29 28.21 L29.96 17.61 A1.75 1.75 0 0 1 32.55 19.97 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z"/>
    <g data-part="mark">
    <path d="M16.75 24.56 L21.58 29.39 L31.25 18.79"/>
    </g>
    </g>`,
  pen: { 0: [18.2, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "ring", part: "face1", pivot: [24, 45], amp: 6, cycles: 2, tone: "none", sfx: "none" },
    { verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150 },
  ],
};
