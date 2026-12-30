// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-v-circle", label: "Letter v circle", group: "Letters", story: "Button swells, letter chimes", color: "#2FC274",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M17.7 16.02 Q16.14 16.64 16.75 18.2 L23.71 35.81 Q24 36.56 24.29 35.81 L31.25 18.2 Q31.86 16.64 30.3 16.02 L30.3 16.02 Q28.74 15.4 28.12 16.97 L24.29 26.66 Q24 27.4 23.71 26.66 L19.88 16.97 Q19.26 15.4 17.7 16.02 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.7 16.02 Q16.14 16.64 16.75 18.2 L23.71 35.81 Q24 36.56 24.29 35.81 L31.25 18.2 Q31.86 16.64 30.3 16.02 L30.3 16.02 Q28.74 15.4 28.12 16.97 L24.29 26.66 Q24 27.4 23.71 26.66 L19.88 16.97 Q19.26 15.4 17.7 16.02 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M17.7 16.02 L24 31.98 L30.3 16.02"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 1661, delay: 150 },
  ],
};
