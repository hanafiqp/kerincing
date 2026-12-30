// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-m-square", label: "Letter m square", group: "Letters", story: "Button presses, letter chimes", color: "#2FC274",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M17.2 31.6 Q18.67 31.6 18.67 30.13 L18.67 21.66 Q18.67 20.86 19.15 21.51 L23.52 27.43 Q24 28.07 24.48 27.43 L28.85 21.51 Q29.33 20.86 29.33 21.66 L29.33 30.13 Q29.33 31.6 30.8 31.6 L30.8 31.6 Q32.27 31.6 32.27 30.13 L32.27 12.74 Q32.27 11.94 31.79 12.58 L24.48 22.48 Q24 23.13 23.52 22.48 L16.21 12.58 Q15.73 11.94 15.73 12.74 L15.73 30.13 Q15.73 31.6 17.2 31.6 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.2 31.6 Q18.67 31.6 18.67 30.13 L18.67 21.66 Q18.67 20.86 19.15 21.51 L23.52 27.43 Q24 28.07 24.48 27.43 L28.85 21.51 Q29.33 20.86 29.33 21.66 L29.33 30.13 Q29.33 31.6 30.8 31.6 L30.8 31.6 Q32.27 31.6 32.27 30.13 L32.27 12.74 Q32.27 11.94 31.79 12.58 L24.48 22.48 Q24 23.13 23.52 22.48 L16.21 12.58 Q15.73 11.94 15.73 12.74 L15.73 30.13 Q15.73 31.6 17.2 31.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M17.2 31.6 L17.2 16.4 L24 25.6 L30.8 16.4 L30.8 31.6"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2 },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 880, delay: 150 },
  ],
};
