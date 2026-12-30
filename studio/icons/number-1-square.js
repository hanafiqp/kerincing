// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "number-1-square", label: "Number 1 square", group: "Basic numbers", story: "Button presses, number chimes", color: "#3F9BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M21 19.82 Q21.54 20.68 22.39 20.13 L22.58 20.02 Q23.25 19.59 23.25 20.39 L23.25 29.85 Q23.25 31.6 25 31.6 L25 31.6 Q26.75 31.6 26.75 29.85 L26.75 14.01 Q26.75 13.21 26.08 13.64 L21.14 16.78 Q19.66 17.72 20.6 19.2 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M21 19.82 Q21.54 20.68 22.39 20.13 L22.58 20.02 Q23.25 19.59 23.25 20.39 L23.25 29.85 Q23.25 31.6 25 31.6 L25 31.6 Q26.75 31.6 26.75 29.85 L26.75 14.01 Q26.75 13.21 26.08 13.64 L21.14 16.78 Q19.66 17.72 20.6 19.2 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M20.6 19.2 L25 16.4 L25 31.6"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 587, delay: 150 },
  ],
};
