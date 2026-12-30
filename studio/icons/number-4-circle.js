// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "number-4-circle", label: "Number 4 circle", group: "Basic numbers", story: "Button swells, number chimes", color: "#FFAE1F",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c18623" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M26.73 32.19 Q28.3 32.19 28.3 30.61 L28.3 18.01 Q28.3 16.44 26.73 16.44 L26.73 16.44 Q25.16 16.44 25.16 18.01 L25.16 30.61 Q25.16 32.19 26.73 32.19 Z" fill="#ffedce"/>
    <path d="M26.73 16.44 Q25.46 15.51 24.53 16.78 L18.2 25.37 Q17.27 26.64 18.54 27.57 L18.54 27.57 Q19.81 28.5 20.74 27.23 L27.07 18.64 Q28 17.37 26.73 16.44 Z" fill="#ffedce"/>
    <path d="M18.54 27.57 Q18.54 29.14 20.11 29.14 L28.73 29.14 Q30.3 29.14 30.3 27.57 L30.3 27.57 Q30.3 26 28.73 26 L20.11 26 Q18.54 26 18.54 27.57 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M26.73 32.19 Q28.3 32.19 28.3 30.61 L28.3 18.01 Q28.3 16.44 26.73 16.44 L26.73 16.44 Q25.16 16.44 25.16 18.01 L25.16 30.61 Q25.16 32.19 26.73 32.19 Z"/>
    <path class="ko" d="M26.73 16.44 Q25.46 15.51 24.53 16.78 L18.2 25.37 Q17.27 26.64 18.54 27.57 L18.54 27.57 Q19.81 28.5 20.74 27.23 L27.07 18.64 Q28 17.37 26.73 16.44 Z"/>
    <path class="ko" d="M18.54 27.57 Q18.54 29.14 20.11 29.14 L28.73 29.14 Q30.3 29.14 30.3 27.57 L30.3 27.57 Q30.3 26 28.73 26 L20.11 26 Q18.54 26 18.54 27.57 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M26.73 32.19 L26.73 16.44 M26.73 16.44 L18.54 27.57 M18.54 27.57 L30.3 27.57"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 784, delay: 150 },
  ],
};
