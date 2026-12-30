// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "x-square", label: "X square", group: "Basics", story: "Button swells, x shakes no", color: "#FF5263",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c14256" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M15.8 18.28 A1.75 1.75 0 0 1 18.28 15.8 L32.2 29.72 A1.75 1.75 0 0 1 29.72 32.2 Z" fill="#ffd9dd"/>
    <path d="M29.72 15.8 A1.75 1.75 0 0 1 32.2 18.28 L18.28 32.2 A1.75 1.75 0 0 1 15.8 29.72 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.8 18.28 A1.75 1.75 0 0 1 18.28 15.8 L32.2 29.72 A1.75 1.75 0 0 1 29.72 32.2 Z"/>
    <path class="ko" d="M29.72 15.8 A1.75 1.75 0 0 1 32.2 18.28 L18.28 32.2 A1.75 1.75 0 0 1 15.8 29.72 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M17.04 17.04 L30.96 30.96 M30.96 17.04 L17.04 30.96"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { verb: "ring", part: "mark", pivot: [24, 24], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
