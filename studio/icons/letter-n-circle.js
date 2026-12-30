// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-n-circle", label: "Letter n circle", group: "Letters", story: "Button swells, letter chimes", color: "#9B6BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M18.12 31.98 Q19.73 31.98 19.73 30.37 L19.73 21.72 Q19.73 20.92 20.2 21.56 L31.02 36.24 Q31.49 36.88 31.49 36.08 L31.49 17.63 Q31.49 16.02 29.88 16.02 L29.88 16.02 Q28.27 16.02 28.27 17.63 L28.27 26.28 Q28.27 27.08 27.8 26.44 L16.98 11.76 Q16.51 11.12 16.51 11.92 L16.51 30.37 Q16.51 31.98 18.12 31.98 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.12 31.98 Q19.73 31.98 19.73 30.37 L19.73 21.72 Q19.73 20.92 20.2 21.56 L31.02 36.24 Q31.49 36.88 31.49 36.08 L31.49 17.63 Q31.49 16.02 29.88 16.02 L29.88 16.02 Q28.27 16.02 28.27 17.63 L28.27 26.28 Q28.27 27.08 27.8 26.44 L16.98 11.76 Q16.51 11.12 16.51 11.92 L16.51 30.37 Q16.51 31.98 18.12 31.98 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M18.12 31.98 L18.12 16.02 L29.88 31.98 L29.88 16.02"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 960, delay: 150 },
  ],
};
