// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "check-circle", label: "Check circle", group: "Alerts & status", story: "Button swells, check lands", color: "#2FC274",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M12.93 25.99 A1.75 1.75 0 0 1 15.41 23.52 L21.96 30.07 A1.75 1.75 0 0 1 19.49 32.55 Z" fill="#d1f2e0"/>
    <path d="M22.02 32.49 A1.75 1.75 0 0 1 19.43 30.13 L32.54 15.76 A1.75 1.75 0 0 1 35.12 18.12 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M12.93 25.99 A1.75 1.75 0 0 1 15.41 23.52 L21.96 30.07 A1.75 1.75 0 0 1 19.49 32.55 Z"/>
    <path class="ko" d="M22.02 32.49 A1.75 1.75 0 0 1 19.43 30.13 L32.54 15.76 A1.75 1.75 0 0 1 35.12 18.12 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M14.17 24.76 L20.72 31.31 L33.83 16.94"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150 },
  ],
};
