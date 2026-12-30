// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-h-square", label: "Letter h square", group: "Letters", story: "Button presses, letter chimes", color: "#FF8F4A",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M18.6 16.4 Q16.92 16.4 16.92 18.08 L16.92 29.92 Q16.92 31.6 18.6 31.6 L18.6 31.6 Q20.28 31.6 20.28 29.92 L20.28 18.08 Q20.28 16.4 18.6 16.4 Z" fill="#ffe6d7"/>
    <path d="M29.4 16.4 Q27.72 16.4 27.72 18.08 L27.72 29.92 Q27.72 31.6 29.4 31.6 L29.4 31.6 Q31.08 31.6 31.08 29.92 L31.08 18.08 Q31.08 16.4 29.4 16.4 Z" fill="#ffe6d7"/>
    <path d="M18.6 24 Q18.6 25.68 20.28 25.68 L27.72 25.68 Q29.4 25.68 29.4 24 L29.4 24 Q29.4 22.32 27.72 22.32 L20.28 22.32 Q18.6 22.32 18.6 24 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.6 16.4 Q16.92 16.4 16.92 18.08 L16.92 29.92 Q16.92 31.6 18.6 31.6 L18.6 31.6 Q20.28 31.6 20.28 29.92 L20.28 18.08 Q20.28 16.4 18.6 16.4 Z"/>
    <path class="ko" d="M29.4 16.4 Q27.72 16.4 27.72 18.08 L27.72 29.92 Q27.72 31.6 29.4 31.6 L29.4 31.6 Q31.08 31.6 31.08 29.92 L31.08 18.08 Q31.08 16.4 29.4 16.4 Z"/>
    <path class="ko" d="M18.6 24 Q18.6 25.68 20.28 25.68 L27.72 25.68 Q29.4 25.68 29.4 24 L29.4 24 Q29.4 22.32 27.72 22.32 L20.28 22.32 Q18.6 22.32 18.6 24 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M18.6 16.4 L18.6 31.6 M29.4 16.4 L29.4 31.6 M18.6 24 L29.4 24"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2 },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 622, delay: 150 },
  ],
};
