// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "battery-circle", label: "Battery circle", group: "Things on a circle", story: "Button swells, charge fills up", color: "#2FC274",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M18.05 18.61 H28.09 A2.6 2.6 0 0 1 30.7 21.21 V26.79 A2.6 2.6 0 0 1 28.09 29.39 H18.05 A2.6 2.6 0 0 1 15.44 26.79 V21.21 A2.6 2.6 0 0 1 18.05 18.61 Z M32.28 21.77 H32.46 A.84 .84 0 0 1 33.3 22.61 V25.39 A.84 .84 0 0 1 32.46 26.23 H32.28 A.84 .84 0 0 1 31.44 25.39 V22.61 A.84 .84 0 0 1 32.28 21.77 Z M25.3 21.21 Q24.56 21.21 24.56 21.95 L24.56 26.05 Q24.56 26.79 25.3 26.79 L27.53 26.79 Q28.28 26.79 28.28 26.05 L28.28 21.95 Q28.28 21.21 27.53 21.21 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.05 18.61 H28.09 A2.6 2.6 0 0 1 30.7 21.21 V26.79 A2.6 2.6 0 0 1 28.09 29.39 H18.05 A2.6 2.6 0 0 1 15.44 26.79 V21.21 A2.6 2.6 0 0 1 18.05 18.61 Z M32.28 21.77 H32.46 A.84 .84 0 0 1 33.3 22.61 V25.39 A.84 .84 0 0 1 32.46 26.23 H32.28 A.84 .84 0 0 1 31.44 25.39 V22.61 A.84 .84 0 0 1 32.28 21.77 Z M25.3 21.21 Q24.56 21.21 24.56 21.95 L24.56 26.05 Q24.56 26.79 25.3 26.79 L27.53 26.79 Q28.28 26.79 28.28 26.05 L28.28 21.95 Q28.28 21.21 27.53 21.21 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M18.05 18.61 H28.09 A2.6 2.6 0 0 1 30.7 21.21 V26.79 A2.6 2.6 0 0 1 28.09 29.39 H18.05 A2.6 2.6 0 0 1 15.44 26.79 V21.21 A2.6 2.6 0 0 1 18.05 18.61 Z"/>
    <path class="s lt" d="M32.28 21.77 H32.46 A.84 .84 0 0 1 33.3 22.61 V25.39 A.84 .84 0 0 1 32.46 26.23 H32.28 A.84 .84 0 0 1 31.44 25.39 V22.61 A.84 .84 0 0 1 32.28 21.77 Z"/>
    <path class="s" d="M25.3 21.21 Q24.56 21.21 24.56 21.95 L24.56 26.05 Q24.56 26.79 25.3 26.79 L27.53 26.79 Q28.28 26.79 28.28 26.05 L28.28 21.95 Q28.28 21.21 27.53 21.21 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "pop", scale: 1.2, sfx: "charge", delay: 150 },
  ],
};
