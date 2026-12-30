// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-v-square", label: "Letter v square", group: "Letters", story: "Button presses, letter chimes", color: "#2FC274",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M18 16.4 Q16.44 17.02 17.05 18.58 L23.71 35.43 Q24 36.18 24.29 35.43 L30.95 18.58 Q31.56 17.02 30 16.4 L30 16.4 Q28.44 15.78 27.82 17.35 L24.29 26.28 Q24 27.02 23.71 26.28 L20.18 17.35 Q19.56 15.78 18 16.4 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18 16.4 Q16.44 17.02 17.05 18.58 L23.71 35.43 Q24 36.18 24.29 35.43 L30.95 18.58 Q31.56 17.02 30 16.4 L30 16.4 Q28.44 15.78 27.82 17.35 L24.29 26.28 Q24 27.02 23.71 26.28 L20.18 17.35 Q19.56 15.78 18 16.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M18 16.4 L24 31.6 L30 16.4"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2 },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 1661, delay: 150 },
  ],
};
