// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-a-circle", label: "Letter a circle", group: "Letters", story: "Button swells, letter chimes", color: "#FF5263",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c14256" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M17.7 31.98 Q19.26 32.6 19.88 31.03 L23.71 21.34 Q24 20.6 24.29 21.34 L28.12 31.03 Q28.74 32.6 30.3 31.98 L30.3 31.98 Q31.86 31.36 31.25 29.8 L24.29 12.19 Q24 11.44 23.71 12.19 L16.75 29.8 Q16.14 31.36 17.7 31.98 Z" fill="#ffd9dd"/>
    <path d="M20.01 26.94 Q20.01 28.62 21.69 28.62 L26.31 28.62 Q27.99 28.62 27.99 26.94 L27.99 26.94 Q27.99 25.26 26.31 25.26 L21.69 25.26 Q20.01 25.26 20.01 26.94 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.7 31.98 Q19.26 32.6 19.88 31.03 L23.71 21.34 Q24 20.6 24.29 21.34 L28.12 31.03 Q28.74 32.6 30.3 31.98 L30.3 31.98 Q31.86 31.36 31.25 29.8 L24.29 12.19 Q24 11.44 23.71 12.19 L16.75 29.8 Q16.14 31.36 17.7 31.98 Z"/>
    <path class="ko" d="M20.01 26.94 Q20.01 28.62 21.69 28.62 L26.31 28.62 Q27.99 28.62 27.99 26.94 L27.99 26.94 Q27.99 25.26 26.31 25.26 L21.69 25.26 Q20.01 25.26 20.01 26.94 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M17.7 31.98 L24 16.02 L30.3 31.98 M20.01 26.94 L27.99 26.94"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 392, delay: 150 },
  ],
};
