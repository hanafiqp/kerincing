// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "road-sign-warning", label: "Road sign warning", group: "Hexagon & road signs", story: "Sign wobbles, warning wobbles", color: "#FFAE1F",
  body: "metal", size: 1.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z" fill="#c18623" transform="translate(0 1.7)"/>
    <path d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M22.25 16.19 A1.75 1.75 0 0 1 25.75 16.19 L25.75 25.3 A1.75 1.75 0 0 1 22.25 25.3 Z" fill="#ffedce"/>
    <path d="M21.97 31.44 A2.03 2.03 0 1 0 26.03 31.44 A2.03 2.03 0 1 0 21.97 31.44 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z"/>
    <g data-part="mark">
    <path class="ko" d="M22.25 16.19 A1.75 1.75 0 0 1 25.75 16.19 L25.75 25.3 A1.75 1.75 0 0 1 22.25 25.3 Z"/>
    <path class="ko" d="M21.97 31.44 A2.03 2.03 0 1 0 26.03 31.44 A2.03 2.03 0 1 0 21.97 31.44 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M19.76 6.64 Q24 2.4 28.24 6.64 L41.36 19.76 Q45.6 24 41.36 28.24 L28.24 41.36 Q24 45.6 19.76 41.36 L6.64 28.24 Q2.4 24 6.64 19.76 Z"/>
    <g data-part="mark">
    <path d="M24 16.19 L24 25.3"/>
    <circle class="dot" cx="24" cy="31.44" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [18.2, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "ring", part: "face1", pivot: [24, 45], amp: 6, cycles: 2, tone: "none", sfx: "none" },
    { verb: "ring", part: "mark", pivot: [24, 33.3], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150 },
  ],
};
