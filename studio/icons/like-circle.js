// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "like-circle", label: "Like circle", group: "Signs on a circle", story: "Button swells, thumb goes up", color: "#2FC274",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M21.02 22.88 L24.56 15.63 C26.98 15.63 27.91 17.68 27.35 19.91 L26.79 21.77 H30.32 A2.05 2.05 0 0 1 32.37 24.19 L31.07 29.95 A2.6 2.6 0 0 1 28.46 32 H21.02 Z" fill="#d1f2e0"/>
    <path d="M16.93 22.51 H18.05 A1.3 1.3 0 0 1 19.35 23.81 V30.7 A1.3 1.3 0 0 1 18.05 32 H16.93 A1.3 1.3 0 0 1 15.63 30.7 V23.81 A1.3 1.3 0 0 1 16.93 22.51 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M21.02 22.88 L24.56 15.63 C26.98 15.63 27.91 17.68 27.35 19.91 L26.79 21.77 H30.32 A2.05 2.05 0 0 1 32.37 24.19 L31.07 29.95 A2.6 2.6 0 0 1 28.46 32 H21.02 Z"/>
    <path class="ko" d="M16.93 22.51 H18.05 A1.3 1.3 0 0 1 19.35 23.81 V30.7 A1.3 1.3 0 0 1 18.05 32 H16.93 A1.3 1.3 0 0 1 15.63 30.7 V23.81 A1.3 1.3 0 0 1 16.93 22.51 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M21.02 22.88 L24.56 15.63 C26.98 15.63 27.91 17.68 27.35 19.91 L26.79 21.77 H30.32 A2.05 2.05 0 0 1 32.37 24.19 L31.07 29.95 A2.6 2.6 0 0 1 28.46 32 H21.02 Z"/>
    <path class="s lt" d="M16.93 22.51 H18.05 A1.3 1.3 0 0 1 19.35 23.81 V30.7 A1.3 1.3 0 0 1 18.05 32 H16.93 A1.3 1.3 0 0 1 15.63 30.7 V23.81 A1.3 1.3 0 0 1 16.93 22.51 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -4], hold: 70, sfx: "success", delay: 150 },
  ],
};
