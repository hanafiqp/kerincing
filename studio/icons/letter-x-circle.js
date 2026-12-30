// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-x-circle", label: "Letter x circle", group: "Letters", story: "Button swells, letter chimes", color: "#FFAE1F",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c18623" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M18.33 16.02 Q16.96 16.99 17.93 18.36 L27.33 31.58 Q28.3 32.95 29.67 31.98 L29.67 31.98 Q31.04 31.01 30.07 29.64 L20.67 16.42 Q19.7 15.05 18.33 16.02 Z" fill="#ffedce"/>
    <path d="M29.67 16.02 Q28.3 15.05 27.33 16.42 L17.93 29.64 Q16.96 31.01 18.33 31.98 L18.33 31.98 Q19.7 32.95 20.67 31.58 L30.07 18.36 Q31.04 16.99 29.67 16.02 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.33 16.02 Q16.96 16.99 17.93 18.36 L27.33 31.58 Q28.3 32.95 29.67 31.98 L29.67 31.98 Q31.04 31.01 30.07 29.64 L20.67 16.42 Q19.7 15.05 18.33 16.02 Z"/>
    <path class="ko" d="M29.67 16.02 Q28.3 15.05 27.33 16.42 L17.93 29.64 Q16.96 31.01 18.33 31.98 L18.33 31.98 Q19.7 32.95 20.67 31.58 L30.07 18.36 Q31.04 16.99 29.67 16.02 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M18.33 16.02 L29.67 31.98 M29.67 16.02 L18.33 31.98"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 1919, delay: 150 },
  ],
};
