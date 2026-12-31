// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "trend-up-circle", label: "Trend up circle", group: "Signs on a circle", story: "Button swells, line climbs", color: "#2FC274",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M16.19 29.21 Q17.21 30.16 18.17 29.14 L21.09 26.01 Q21.64 25.43 22.22 25.98 L24.87 28.5 Q25.45 29.05 25.95 28.42 L31.68 21.13 Q32.54 20.03 31.44 19.16 L31.44 19.16 Q30.34 18.3 29.47 19.4 L25.65 24.27 Q25.15 24.9 24.57 24.35 L22.1 22.01 Q21.52 21.46 20.98 22.04 L16.12 27.23 Q15.17 28.25 16.19 29.21 Z" fill="#d1f2e0"/>
    <path d="M26.05 18.61 Q26.05 20.01 27.45 20.01 L29.61 20.01 Q30.41 20.01 30.41 20.81 L30.41 22.97 Q30.41 24.37 31.81 24.37 L31.81 24.37 Q33.21 24.37 33.21 22.97 L33.21 18.01 Q33.21 17.21 32.41 17.21 L27.45 17.21 Q26.05 17.21 26.05 18.61 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.19 29.21 Q17.21 30.16 18.17 29.14 L21.09 26.01 Q21.64 25.43 22.22 25.98 L24.87 28.5 Q25.45 29.05 25.95 28.42 L31.68 21.13 Q32.54 20.03 31.44 19.16 L31.44 19.16 Q30.34 18.3 29.47 19.4 L25.65 24.27 Q25.15 24.9 24.57 24.35 L22.1 22.01 Q21.52 21.46 20.98 22.04 L16.12 27.23 Q15.17 28.25 16.19 29.21 Z"/>
    <path class="ko" d="M26.05 18.61 Q26.05 20.01 27.45 20.01 L29.61 20.01 Q30.41 20.01 30.41 20.81 L30.41 22.97 Q30.41 24.37 31.81 24.37 L31.81 24.37 Q33.21 24.37 33.21 22.97 L33.21 18.01 Q33.21 17.21 32.41 17.21 L27.45 17.21 Q26.05 17.21 26.05 18.61 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M16.19 29.21 L21.58 23.44 L25.3 26.98 L31.44 19.16 M26.05 18.61 L31.81 18.61 L31.81 24.37"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [3, -3], hold: 70, sfx: "rise", delay: 150 },
  ],
};
