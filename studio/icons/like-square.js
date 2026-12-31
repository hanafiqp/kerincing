// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "like-square", label: "Like square", group: "Signs on a square", story: "Button presses, thumb goes up", color: "#2FC274",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M21.02 22.88 L24.56 15.63 C26.98 15.63 27.91 17.68 27.35 19.91 L26.79 21.77 H30.32 A2.05 2.05 0 0 1 32.37 24.19 L31.07 29.95 A2.6 2.6 0 0 1 28.46 32 H21.02 Z" fill="#d1f2e0"/>
    <path d="M16.93 22.51 H18.05 A1.3 1.3 0 0 1 19.35 23.81 V30.7 A1.3 1.3 0 0 1 18.05 32 H16.93 A1.3 1.3 0 0 1 15.63 30.7 V23.81 A1.3 1.3 0 0 1 16.93 22.51 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M21.02 22.88 L24.56 15.63 C26.98 15.63 27.91 17.68 27.35 19.91 L26.79 21.77 H30.32 A2.05 2.05 0 0 1 32.37 24.19 L31.07 29.95 A2.6 2.6 0 0 1 28.46 32 H21.02 Z"/>
    <path class="ko" d="M16.93 22.51 H18.05 A1.3 1.3 0 0 1 19.35 23.81 V30.7 A1.3 1.3 0 0 1 18.05 32 H16.93 A1.3 1.3 0 0 1 15.63 30.7 V23.81 A1.3 1.3 0 0 1 16.93 22.51 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M21.02 22.88 L24.56 15.63 C26.98 15.63 27.91 17.68 27.35 19.91 L26.79 21.77 H30.32 A2.05 2.05 0 0 1 32.37 24.19 L31.07 29.95 A2.6 2.6 0 0 1 28.46 32 H21.02 Z"/>
    <path class="s lt" d="M16.93 22.51 H18.05 A1.3 1.3 0 0 1 19.35 23.81 V30.7 A1.3 1.3 0 0 1 18.05 32 H16.93 A1.3 1.3 0 0 1 15.63 30.7 V23.81 A1.3 1.3 0 0 1 16.93 22.51 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -4], hold: 70, sfx: "success", delay: 150 },
  ],
};
