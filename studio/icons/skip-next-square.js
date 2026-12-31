// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "skip-next-square", label: "Skip next square", group: "Signs on a square", story: "Button presses, jumps to the next", color: "#2FC274",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M16.56 18.42 Q16.56 16.56 18.1 17.58 L26.18 22.98 Q27.72 24 26.18 25.02 L18.1 30.42 Q16.56 31.44 16.56 29.58 Z" fill="#d1f2e0"/>
    <path d="M29.95 16.56 H30.32 A1.67 1.67 0 0 1 32 18.23 V29.77 A1.67 1.67 0 0 1 30.32 31.44 H29.95 A1.67 1.67 0 0 1 28.28 29.77 V18.23 A1.67 1.67 0 0 1 29.95 16.56 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.56 18.42 Q16.56 16.56 18.1 17.58 L26.18 22.98 Q27.72 24 26.18 25.02 L18.1 30.42 Q16.56 31.44 16.56 29.58 Z"/>
    <path class="ko" d="M29.95 16.56 H30.32 A1.67 1.67 0 0 1 32 18.23 V29.77 A1.67 1.67 0 0 1 30.32 31.44 H29.95 A1.67 1.67 0 0 1 28.28 29.77 V18.23 A1.67 1.67 0 0 1 29.95 16.56 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M16.56 18.42 Q16.56 16.56 18.1 17.58 L26.18 22.98 Q27.72 24 26.18 25.02 L18.1 30.42 Q16.56 31.44 16.56 29.58 Z"/>
    <path class="s lt" d="M29.95 16.56 H30.32 A1.67 1.67 0 0 1 32 18.23 V29.77 A1.67 1.67 0 0 1 30.32 31.44 H29.95 A1.67 1.67 0 0 1 28.28 29.77 V18.23 A1.67 1.67 0 0 1 29.95 16.56 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [4, 0], hold: 70, sfx: "leap", delay: 150 },
  ],
};
