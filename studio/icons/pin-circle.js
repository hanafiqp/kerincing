// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pin-circle", label: "Pin circle", group: "Things on a circle", story: "Button swells, pin is pushed in", color: "#FF8F4A",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M24 26.98 Q22.95 26.98 22.95 28.03 L22.95 31.51 Q22.95 32.56 24 32.56 L24 32.56 Q25.05 32.56 25.05 31.51 L25.05 28.03 Q25.05 26.98 24 26.98 Z" fill="#ffe6d7"/>
    <path d="M19.78 16.54 Q19.54 15.44 20.65 15.44 L27.35 15.44 Q28.46 15.44 28.22 16.54 L27.33 20.67 Q27.16 21.4 27.52 22.05 L29.41 25.45 Q29.95 26.42 28.84 26.42 L19.16 26.42 Q18.05 26.42 18.59 25.45 L20.48 22.05 Q20.84 21.4 20.67 20.67 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 26.98 Q22.95 26.98 22.95 28.03 L22.95 31.51 Q22.95 32.56 24 32.56 L24 32.56 Q25.05 32.56 25.05 31.51 L25.05 28.03 Q25.05 26.98 24 26.98 Z"/>
    <path class="ko" d="M19.78 16.54 Q19.54 15.44 20.65 15.44 L27.35 15.44 Q28.46 15.44 28.22 16.54 L27.33 20.67 Q27.16 21.4 27.52 22.05 L29.41 25.45 Q29.95 26.42 28.84 26.42 L19.16 26.42 Q18.05 26.42 18.59 25.45 L20.48 22.05 Q20.84 21.4 20.67 20.67 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M19.78 16.54 Q19.54 15.44 20.65 15.44 L27.35 15.44 Q28.46 15.44 28.22 16.54 L27.33 20.67 Q27.16 21.4 27.52 22.05 L29.41 25.45 Q29.95 26.42 28.84 26.42 L19.16 26.42 Q18.05 26.42 18.59 25.45 L20.48 22.05 Q20.84 21.4 20.67 20.67 Z"/>
    <path d="M24 26.98 L24 32.56"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "press", depth: 1.8, sfx: "latch", delay: 150 },
  ],
};
