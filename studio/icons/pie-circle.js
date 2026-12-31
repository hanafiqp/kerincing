// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pie-circle", label: "Pie circle", group: "Signs on a circle", story: "Button swells, pie turns round", color: "#FF6FA5",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c15787" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF6FA5"/>
    <g data-part="mark">
    <path d="M22.7 17.12 V25.3 H30.88 A8.18 8.18 0 1 1 22.7 17.12 Z" fill="#ffdfeb"/>
    <path d="M26.05 15.26 A6.88 6.88 0 0 1 32.93 22.14 H26.05 Z" fill="#ffdfeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M22.7 17.12 V25.3 H30.88 A8.18 8.18 0 1 1 22.7 17.12 Z"/>
    <path class="ko" d="M26.05 15.26 A6.88 6.88 0 0 1 32.93 22.14 H26.05 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M22.7 17.12 V25.3 H30.88 A8.18 8.18 0 1 1 22.7 17.12 Z"/>
    <path class="s lt" d="M26.05 15.26 A6.88 6.88 0 0 1 32.93 22.14 H26.05 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "spin", pivot: [24, 24], turns: 1, duration: 400, sfx: "round", delay: 150 },
  ],
};
