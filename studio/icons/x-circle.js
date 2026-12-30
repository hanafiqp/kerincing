// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "x-circle", label: "X circle", group: "Alerts & status", story: "Button swells, x shakes no", color: "#FF5263",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c14256" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M15.45 17.93 A1.75 1.75 0 0 1 17.93 15.45 L32.55 30.07 A1.75 1.75 0 0 1 30.07 32.55 Z" fill="#ffd9dd"/>
    <path d="M30.07 15.45 A1.75 1.75 0 0 1 32.55 17.93 L17.93 32.55 A1.75 1.75 0 0 1 15.45 30.07 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.45 17.93 A1.75 1.75 0 0 1 17.93 15.45 L32.55 30.07 A1.75 1.75 0 0 1 30.07 32.55 Z"/>
    <path class="ko" d="M30.07 15.45 A1.75 1.75 0 0 1 32.55 17.93 L17.93 32.55 A1.75 1.75 0 0 1 15.45 30.07 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M16.69 16.69 L31.31 31.31 M31.31 16.69 L16.69 31.31"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { verb: "ring", part: "mark", pivot: [24, 24], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
