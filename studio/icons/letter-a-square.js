// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-a-square", label: "Letter a square", group: "Letters", story: "Button presses, letter chimes", color: "#FF5263",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c14256" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M18 31.6 Q19.56 32.22 20.18 30.65 L23.71 21.72 Q24 20.98 24.29 21.72 L27.82 30.65 Q28.44 32.22 30 31.6 L30 31.6 Q31.56 30.98 30.95 29.42 L24.29 12.57 Q24 11.82 23.71 12.57 L17.05 29.42 Q16.44 30.98 18 31.6 Z" fill="#ffd9dd"/>
    <path d="M20.2 26.8 Q20.2 28.48 21.88 28.48 L26.12 28.48 Q27.8 28.48 27.8 26.8 L27.8 26.8 Q27.8 25.12 26.12 25.12 L21.88 25.12 Q20.2 25.12 20.2 26.8 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18 31.6 Q19.56 32.22 20.18 30.65 L23.71 21.72 Q24 20.98 24.29 21.72 L27.82 30.65 Q28.44 32.22 30 31.6 L30 31.6 Q31.56 30.98 30.95 29.42 L24.29 12.57 Q24 11.82 23.71 12.57 L17.05 29.42 Q16.44 30.98 18 31.6 Z"/>
    <path class="ko" d="M20.2 26.8 Q20.2 28.48 21.88 28.48 L26.12 28.48 Q27.8 28.48 27.8 26.8 L27.8 26.8 Q27.8 25.12 26.12 25.12 L21.88 25.12 Q20.2 25.12 20.2 26.8 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M18 31.6 L24 16.4 L30 31.6 M20.2 26.8 L27.8 26.8"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2 },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 392, delay: 150 },
  ],
};
