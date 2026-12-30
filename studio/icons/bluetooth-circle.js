// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bluetooth-circle", label: "Bluetooth circle", group: "Basic circles", story: "Button swells, rune pulses", color: "#3F9BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M18.96 19.17 Q18.04 20.13 19 21.05 L26.33 28.07 Q26.91 28.62 26.33 29.17 L25.91 29.57 Q25.33 30.13 25.33 29.33 L25.33 18.67 Q25.33 17.87 25.91 18.43 L26.33 18.83 Q26.91 19.38 26.33 19.93 L19 26.95 Q18.04 27.87 18.96 28.83 L18.96 28.83 Q19.88 29.79 20.84 28.87 L30.18 19.93 Q30.75 19.38 30.18 18.83 L23.25 12.2 Q22.67 11.65 22.67 12.45 L22.67 35.55 Q22.67 36.35 23.25 35.8 L30.18 29.17 Q30.75 28.62 30.18 28.07 L20.84 19.13 Q19.88 18.21 18.96 19.17 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.96 19.17 Q18.04 20.13 19 21.05 L26.33 28.07 Q26.91 28.62 26.33 29.17 L25.91 29.57 Q25.33 30.13 25.33 29.33 L25.33 18.67 Q25.33 17.87 25.91 18.43 L26.33 18.83 Q26.91 19.38 26.33 19.93 L19 26.95 Q18.04 27.87 18.96 28.83 L18.96 28.83 Q19.88 29.79 20.84 28.87 L30.18 19.93 Q30.75 19.38 30.18 18.83 L23.25 12.2 Q22.67 11.65 22.67 12.45 L22.67 35.55 Q22.67 36.35 23.25 35.8 L30.18 29.17 Q30.75 28.62 30.18 28.07 L20.84 19.13 Q19.88 18.21 18.96 19.17 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M18.96 19.17 L28.83 28.62 L24 33.24 L24 14.76 L28.83 19.38 L18.96 28.83"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "pop", scale: 1.2, beats: 2, gap: 160, sfx: "connect", delay: 150 },
  ],
};
