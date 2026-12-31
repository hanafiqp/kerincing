// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pie-square", label: "Pie square", group: "Signs on a square", story: "Button presses, pie turns round", color: "#FF6FA5",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c15787" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF6FA5"/>
    <g data-part="mark">
    <path d="M22.7 17.12 V25.3 H30.88 A8.18 8.18 0 1 1 22.7 17.12 Z" fill="#ffdfeb"/>
    <path d="M26.05 15.26 A6.88 6.88 0 0 1 32.93 22.14 H26.05 Z" fill="#ffdfeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M22.7 17.12 V25.3 H30.88 A8.18 8.18 0 1 1 22.7 17.12 Z"/>
    <path class="ko" d="M26.05 15.26 A6.88 6.88 0 0 1 32.93 22.14 H26.05 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M22.7 17.12 V25.3 H30.88 A8.18 8.18 0 1 1 22.7 17.12 Z"/>
    <path class="s lt" d="M26.05 15.26 A6.88 6.88 0 0 1 32.93 22.14 H26.05 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "spin", pivot: [24, 24], turns: 1, duration: 480, sfx: "round", delay: 150 },
  ],
};
