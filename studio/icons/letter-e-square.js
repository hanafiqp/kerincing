// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-e-square", label: "Letter e square", group: "Letters", story: "Button presses, letter chimes", color: "#9B6BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M28.8 16.4 Q28.8 14.79 27.19 14.79 L18.79 14.79 Q17.99 14.79 17.99 15.59 L17.99 32.41 Q17.99 33.21 18.79 33.21 L27.19 33.21 Q28.8 33.21 28.8 31.6 L28.8 31.6 Q28.8 29.99 27.19 29.99 L22.01 29.99 Q21.21 29.99 21.21 29.19 L21.21 18.81 Q21.21 18.01 22.01 18.01 L27.19 18.01 Q28.8 18.01 28.8 16.4 Z" fill="#e9deff"/>
    <path d="M19.6 24 Q19.6 25.61 21.21 25.61 L25.79 25.61 Q27.4 25.61 27.4 24 L27.4 24 Q27.4 22.39 25.79 22.39 L21.21 22.39 Q19.6 22.39 19.6 24 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M28.8 16.4 Q28.8 14.79 27.19 14.79 L18.79 14.79 Q17.99 14.79 17.99 15.59 L17.99 32.41 Q17.99 33.21 18.79 33.21 L27.19 33.21 Q28.8 33.21 28.8 31.6 L28.8 31.6 Q28.8 29.99 27.19 29.99 L22.01 29.99 Q21.21 29.99 21.21 29.19 L21.21 18.81 Q21.21 18.01 22.01 18.01 L27.19 18.01 Q28.8 18.01 28.8 16.4 Z"/>
    <path class="ko" d="M19.6 24 Q19.6 25.61 21.21 25.61 L25.79 25.61 Q27.4 25.61 27.4 24 L27.4 24 Q27.4 22.39 25.79 22.39 L21.21 22.39 Q19.6 22.39 19.6 24 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M28.8 16.4 L19.6 16.4 L19.6 31.6 L28.8 31.6 M19.6 24 L27.4 24"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2 },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 508, delay: 150 },
  ],
};
