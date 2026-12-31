// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "road-sign-minus", label: "Road sign minus", group: "Hexagon & road signs", story: "Sign wobbles, minus slides", color: "#FFAE1F",
  body: "metal", size: 1.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z" fill="#c18623" transform="translate(0 1.7)"/>
    <path d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M16.75 25.75 A1.75 1.75 0 0 1 16.75 22.25 L31.25 22.25 A1.75 1.75 0 0 1 31.25 25.75 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.75 25.75 A1.75 1.75 0 0 1 16.75 22.25 L31.25 22.25 A1.75 1.75 0 0 1 31.25 25.75 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z"/>
    <g data-part="mark">
    <path d="M16.75 24 L31.25 24"/>
    </g>
    </g>`,
  pen: { 0: [18.2, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "ring", part: "face1", pivot: [24, 45], amp: 6, cycles: 2, tone: "none", sfx: "none" },
    { verb: "slide", part: "mark", by: [-5, 0], hold: 90, sfx: "remove", delay: 150 },
  ],
};
