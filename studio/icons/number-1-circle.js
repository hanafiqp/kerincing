// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "number-1-circle", label: "Number 1 circle", group: "Basic numbers", story: "Button swells, number chimes", color: "#3F9BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M20.76 19.47 Q21.37 20.44 22.33 19.82 L22.63 19.64 Q23.3 19.21 23.3 20.01 L23.3 30.23 Q23.3 31.98 25.05 31.98 L25.05 31.98 Q26.8 31.98 26.8 30.23 L26.8 13.63 Q26.8 12.83 26.13 13.26 L20.97 16.54 Q19.49 17.48 20.43 18.96 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M20.76 19.47 Q21.37 20.44 22.33 19.82 L22.63 19.64 Q23.3 19.21 23.3 20.01 L23.3 30.23 Q23.3 31.98 25.05 31.98 L25.05 31.98 Q26.8 31.98 26.8 30.23 L26.8 13.63 Q26.8 12.83 26.13 13.26 L20.97 16.54 Q19.49 17.48 20.43 18.96 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M20.43 18.96 L25.05 16.02 L25.05 31.98"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 587, delay: 150 },
  ],
};
