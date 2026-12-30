// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-h-circle", label: "Letter h circle", group: "Letters", story: "Button swells, letter chimes", color: "#FF8F4A",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M18.33 16.02 Q16.65 16.02 16.65 17.7 L16.65 30.3 Q16.65 31.98 18.33 31.98 L18.33 31.98 Q20.01 31.98 20.01 30.3 L20.01 17.7 Q20.01 16.02 18.33 16.02 Z" fill="#ffe6d7"/>
    <path d="M29.67 16.02 Q27.99 16.02 27.99 17.7 L27.99 30.3 Q27.99 31.98 29.67 31.98 L29.67 31.98 Q31.35 31.98 31.35 30.3 L31.35 17.7 Q31.35 16.02 29.67 16.02 Z" fill="#ffe6d7"/>
    <path d="M18.33 24 Q18.33 25.68 20.01 25.68 L27.99 25.68 Q29.67 25.68 29.67 24 L29.67 24 Q29.67 22.32 27.99 22.32 L20.01 22.32 Q18.33 22.32 18.33 24 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.33 16.02 Q16.65 16.02 16.65 17.7 L16.65 30.3 Q16.65 31.98 18.33 31.98 L18.33 31.98 Q20.01 31.98 20.01 30.3 L20.01 17.7 Q20.01 16.02 18.33 16.02 Z"/>
    <path class="ko" d="M29.67 16.02 Q27.99 16.02 27.99 17.7 L27.99 30.3 Q27.99 31.98 29.67 31.98 L29.67 31.98 Q31.35 31.98 31.35 30.3 L31.35 17.7 Q31.35 16.02 29.67 16.02 Z"/>
    <path class="ko" d="M18.33 24 Q18.33 25.68 20.01 25.68 L27.99 25.68 Q29.67 25.68 29.67 24 L29.67 24 Q29.67 22.32 27.99 22.32 L20.01 22.32 Q18.33 22.32 18.33 24 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M18.33 16.02 L18.33 31.98 M29.67 16.02 L29.67 31.98 M18.33 24 L29.67 24"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 622, delay: 150 },
  ],
};
