// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "number-4-circle", label: "Number 4 circle", group: "Basic numbers", story: "Button swells, number chimes", color: "#FFAE1F",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c18623" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M26.73 32.19 Q28.3 32.19 28.3 30.61 L28.3 12.16 Q28.3 11.36 27.84 12.01 L15.93 28.5 Q15.46 29.14 16.26 29.14 L28.73 29.14 Q30.3 29.14 30.3 27.57 L30.3 27.57 Q30.3 26 28.73 26 L22.42 26 Q21.62 26 22.09 25.35 L24.69 21.75 Q25.16 21.1 25.16 21.9 L25.16 30.61 Q25.16 32.19 26.73 32.19 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M26.73 32.19 Q28.3 32.19 28.3 30.61 L28.3 12.16 Q28.3 11.36 27.84 12.01 L15.93 28.5 Q15.46 29.14 16.26 29.14 L28.73 29.14 Q30.3 29.14 30.3 27.57 L30.3 27.57 Q30.3 26 28.73 26 L22.42 26 Q21.62 26 22.09 25.35 L24.69 21.75 Q25.16 21.1 25.16 21.9 L25.16 30.61 Q25.16 32.19 26.73 32.19 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M26.73 32.19 L26.73 16.23 L18.54 27.57 L30.3 27.57"/>
    </g>
    </g>`,
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 784, delay: 150 },
  ],
};
