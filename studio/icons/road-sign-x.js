// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "road-sign-x", label: "Road sign x", group: "Hexagon & road signs", story: "Sign wobbles, x shakes no", color: "#FF5263",
  body: "metal", size: 1.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z" fill="#c14256" transform="translate(0 1.7)"/>
    <path d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M17.37 19.84 A1.75 1.75 0 0 1 19.84 17.37 L30.63 28.16 A1.75 1.75 0 0 1 28.16 30.63 Z" fill="#ffd9dd"/>
    <path d="M28.16 17.37 A1.75 1.75 0 0 1 30.63 19.84 L19.84 30.63 A1.75 1.75 0 0 1 17.37 28.16 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.37 19.84 A1.75 1.75 0 0 1 19.84 17.37 L30.63 28.16 A1.75 1.75 0 0 1 28.16 30.63 Z"/>
    <path class="ko" d="M28.16 17.37 A1.75 1.75 0 0 1 30.63 19.84 L19.84 30.63 A1.75 1.75 0 0 1 17.37 28.16 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z"/>
    <g data-part="mark">
    <path d="M18.61 18.61 L29.39 29.39 M29.39 18.61 L18.61 29.39"/>
    </g>
    </g>`,
  pen: { 0: [18.2, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "ring", part: "face1", pivot: [24, 45], amp: 6, cycles: 2, tone: "none", sfx: "none" },
    { verb: "ring", part: "mark", pivot: [24, 24], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
