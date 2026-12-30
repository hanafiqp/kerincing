// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-e-circle", label: "Letter e circle", group: "Letters", story: "Button swells, letter chimes", color: "#9B6BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M29.04 16.02 Q29.04 14.41 27.43 14.41 L18.57 14.41 Q17.77 14.41 17.77 15.21 L17.77 32.79 Q17.77 33.59 18.57 33.59 L27.43 33.59 Q29.04 33.59 29.04 31.98 L29.04 31.98 Q29.04 30.37 27.43 30.37 L21.79 30.37 Q20.99 30.37 20.99 29.57 L20.99 18.43 Q20.99 17.63 21.79 17.63 L27.43 17.63 Q29.04 17.63 29.04 16.02 Z" fill="#e9deff"/>
    <path d="M19.38 24 Q19.38 25.61 20.99 25.61 L25.96 25.61 Q27.57 25.61 27.57 24 L27.57 24 Q27.57 22.39 25.96 22.39 L20.99 22.39 Q19.38 22.39 19.38 24 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M29.04 16.02 Q29.04 14.41 27.43 14.41 L18.57 14.41 Q17.77 14.41 17.77 15.21 L17.77 32.79 Q17.77 33.59 18.57 33.59 L27.43 33.59 Q29.04 33.59 29.04 31.98 L29.04 31.98 Q29.04 30.37 27.43 30.37 L21.79 30.37 Q20.99 30.37 20.99 29.57 L20.99 18.43 Q20.99 17.63 21.79 17.63 L27.43 17.63 Q29.04 17.63 29.04 16.02 Z"/>
    <path class="ko" d="M19.38 24 Q19.38 25.61 20.99 25.61 L25.96 25.61 Q27.57 25.61 27.57 24 L27.57 24 Q27.57 22.39 25.96 22.39 L20.99 22.39 Q19.38 22.39 19.38 24 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M29.04 16.02 L19.38 16.02 L19.38 31.98 L29.04 31.98 M19.38 24 L27.57 24"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 508, delay: 150 },
  ],
};
