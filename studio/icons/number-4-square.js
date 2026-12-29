// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "number-4-square", label: "Number 4 square", group: "Basic numbers", story: "Button presses, number chimes", color: "#FFAE1F",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c18623" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M26.6 31.8 Q28.18 31.8 28.18 30.23 L28.18 12.53 Q28.18 11.73 27.71 12.38 L16.19 28.33 Q15.72 28.97 16.52 28.97 L28.43 28.97 Q30 28.97 30 27.4 L30 27.4 Q30 25.82 28.43 25.82 L22.68 25.82 Q21.88 25.82 22.35 25.18 L24.56 22.12 Q25.03 21.47 25.03 22.27 L25.03 30.23 Q25.03 31.8 26.6 31.8 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M26.6 31.8 Q28.18 31.8 28.18 30.23 L28.18 12.53 Q28.18 11.73 27.71 12.38 L16.19 28.33 Q15.72 28.97 16.52 28.97 L28.43 28.97 Q30 28.97 30 27.4 L30 27.4 Q30 25.82 28.43 25.82 L22.68 25.82 Q21.88 25.82 22.35 25.18 L24.56 22.12 Q25.03 21.47 25.03 22.27 L25.03 30.23 Q25.03 31.8 26.6 31.8 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M26.6 31.8 L26.6 16.6 L18.8 27.4 L30 27.4"/>
    </g>
    </g>`,
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2 },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 784, delay: 150 },
  ],
};
