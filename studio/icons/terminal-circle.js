// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "terminal-circle", label: "Terminal circle", group: "Basic circles", story: "Button swells, cursor types", color: "#2FC274",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M16.23 17.91 Q14.99 19.15 16.23 20.38 L19.28 23.43 Q19.85 24 19.28 24.57 L16.23 27.62 Q14.99 28.85 16.23 30.09 L16.23 30.09 Q17.47 31.33 18.7 30.09 L24.23 24.57 Q24.79 24 24.23 23.43 L18.7 17.91 Q17.47 16.67 16.23 17.91 Z" fill="#d1f2e0"/>
    <path d="M25.47 30.3 Q25.47 32.05 27.22 32.05 L30.44 32.05 Q32.19 32.05 32.19 30.3 L32.19 30.3 Q32.19 28.55 30.44 28.55 L27.22 28.55 Q25.47 28.55 25.47 30.3 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.23 17.91 Q14.99 19.15 16.23 20.38 L19.28 23.43 Q19.85 24 19.28 24.57 L16.23 27.62 Q14.99 28.85 16.23 30.09 L16.23 30.09 Q17.47 31.33 18.7 30.09 L24.23 24.57 Q24.79 24 24.23 23.43 L18.7 17.91 Q17.47 16.67 16.23 17.91 Z"/>
    <path class="ko" d="M25.47 30.3 Q25.47 32.05 27.22 32.05 L30.44 32.05 Q32.19 32.05 32.19 30.3 L32.19 30.3 Q32.19 28.55 30.44 28.55 L27.22 28.55 Q25.47 28.55 25.47 30.3 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M16.23 17.91 L22.32 24 L16.23 30.09 M25.47 30.3 L32.19 30.3"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [3.4, 0], hold: 70, sfx: "typing", delay: 150 },
  ],
};
