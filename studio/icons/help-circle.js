// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "help-circle", label: "Help", group: "Alerts & status", story: "Button swells, question tilts", color: "#9B6BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M23.38 24.61 A1.75 1.75 0 0 1 26.63 25.91 L25.62 28.43 A1.75 1.75 0 0 1 22.38 27.13 Z" fill="#e9deff"/>
    <path d="M16.07 17.81 A8.05 8.05 0 1 1 26.75 26.78 L25.56 23.49 A4.55 4.55 0 1 0 19.52 18.42 Z" fill="#e9deff"/>
    <path d="M21.97 34.84 A2.03 2.03 0 1 0 26.03 34.84 A2.03 2.03 0 1 0 21.97 34.84 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M23.38 24.61 A1.75 1.75 0 0 1 26.63 25.91 L25.62 28.43 A1.75 1.75 0 0 1 22.38 27.13 Z"/>
    <path class="ko" d="M16.07 17.81 A8.05 8.05 0 1 1 26.75 26.78 L25.56 23.49 A4.55 4.55 0 1 0 19.52 18.42 Z"/>
    <path class="ko" d="M21.97 34.84 A2.03 2.03 0 1 0 26.03 34.84 A2.03 2.03 0 1 0 21.97 34.84 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M17.8 18.12 A6.3 6.3 0 1 1 26.15 25.13 L24 27.78"/>
    <circle class="dot" cx="24" cy="34.84" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { verb: "ring", part: "mark", pivot: [24, 34.08], amp: 18, cycles: 2, tone: "none", sfx: "query", delay: 150 },
  ],
};
