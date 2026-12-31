// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "plug-circle", label: "Plug circle", group: "Things on a circle", story: "Button swells, plug goes in", color: "#2FC274",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M21.02 15.63 Q19.97 15.63 19.97 16.68 L19.97 18.49 Q19.97 19.54 21.02 19.54 L21.02 19.54 Q22.07 19.54 22.07 18.49 L22.07 16.68 Q22.07 15.63 21.02 15.63 Z" fill="#d1f2e0"/>
    <path d="M26.98 15.63 Q25.93 15.63 25.93 16.68 L25.93 18.49 Q25.93 19.54 26.98 19.54 L26.98 19.54 Q28.03 19.54 28.03 18.49 L28.03 16.68 Q28.03 15.63 26.98 15.63 Z" fill="#d1f2e0"/>
    <path d="M24 29.58 Q22.95 29.58 22.95 30.63 L22.95 31.51 Q22.95 32.56 24 32.56 L24 32.56 Q25.05 32.56 25.05 31.51 L25.05 30.63 Q25.05 29.58 24 29.58 Z" fill="#d1f2e0"/>
    <path d="M17.86 20.28 H30.14 V24.19 A6.14 6.14 0 0 1 17.86 24.19 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M21.02 15.63 Q19.97 15.63 19.97 16.68 L19.97 18.49 Q19.97 19.54 21.02 19.54 L21.02 19.54 Q22.07 19.54 22.07 18.49 L22.07 16.68 Q22.07 15.63 21.02 15.63 Z"/>
    <path class="ko" d="M26.98 15.63 Q25.93 15.63 25.93 16.68 L25.93 18.49 Q25.93 19.54 26.98 19.54 L26.98 19.54 Q28.03 19.54 28.03 18.49 L28.03 16.68 Q28.03 15.63 26.98 15.63 Z"/>
    <path class="ko" d="M24 29.58 Q22.95 29.58 22.95 30.63 L22.95 31.51 Q22.95 32.56 24 32.56 L24 32.56 Q25.05 32.56 25.05 31.51 L25.05 30.63 Q25.05 29.58 24 29.58 Z"/>
    <path class="ko" d="M17.86 20.28 H30.14 V24.19 A6.14 6.14 0 0 1 17.86 24.19 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M17.86 20.28 H30.14 V24.19 A6.14 6.14 0 0 1 17.86 24.19 Z"/>
    <path d="M21.02 15.63 L21.02 19.54 M26.98 15.63 L26.98 19.54 M24 29.58 L24 32.56"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -3], hold: 70, sfx: "connect", delay: 150 },
  ],
};
