// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "alert-circle", label: "Alert", group: "Alerts & status", story: "Button swells, warning wobbles", color: "#FF8A3D",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c16b3a" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF8A3D"/>
    <g data-part="mark">
    <path d="M22.25 13.42 A1.75 1.75 0 0 1 25.75 13.42 L25.75 25.76 A1.75 1.75 0 0 1 22.25 25.76 Z" fill="#ffe5d4"/>
    <path d="M21.97 34.08 A2.03 2.03 0 1 0 26.03 34.08 A2.03 2.03 0 1 0 21.97 34.08 Z" fill="#ffe5d4"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M22.25 13.42 A1.75 1.75 0 0 1 25.75 13.42 L25.75 25.76 A1.75 1.75 0 0 1 22.25 25.76 Z"/>
    <path class="ko" d="M21.97 34.08 A2.03 2.03 0 1 0 26.03 34.08 A2.03 2.03 0 1 0 21.97 34.08 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M24 13.42 L24 25.76"/>
    <circle class="dot" cx="24" cy="34.08" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { verb: "ring", part: "mark", pivot: [24, 36.6], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150 },
  ],
};
