// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-z-square", label: "Letter z square", group: "Letters", story: "Button presses, letter chimes", color: "#FF8F4A",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M18.8 16.4 Q18.8 18.08 20.48 18.08 L25.21 18.08 Q26.01 18.08 25.56 18.74 L16.07 32.62 Q15.61 33.28 16.41 33.28 L27.52 33.28 Q29.2 33.28 29.2 31.6 L29.2 31.6 Q29.2 29.92 27.52 29.92 L22.79 29.92 Q21.99 29.92 22.44 29.26 L31.93 15.38 Q32.39 14.72 31.59 14.72 L20.48 14.72 Q18.8 14.72 18.8 16.4 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.8 16.4 Q18.8 18.08 20.48 18.08 L25.21 18.08 Q26.01 18.08 25.56 18.74 L16.07 32.62 Q15.61 33.28 16.41 33.28 L27.52 33.28 Q29.2 33.28 29.2 31.6 L29.2 31.6 Q29.2 29.92 27.52 29.92 L22.79 29.92 Q21.99 29.92 22.44 29.26 L31.93 15.38 Q32.39 14.72 31.59 14.72 L20.48 14.72 Q18.8 14.72 18.8 16.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M18.8 16.4 L29.2 16.4 L18.8 31.6 L29.2 31.6"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2 },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 2217, delay: 150 },
  ],
};
