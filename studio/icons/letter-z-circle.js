// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-z-circle", label: "Letter z circle", group: "Letters", story: "Button swells, letter chimes", color: "#FF8F4A",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M18.54 16.02 Q18.54 17.7 20.22 17.7 L25.47 17.7 Q26.27 17.7 25.82 18.36 L15.81 33 Q15.35 33.66 16.15 33.66 L27.78 33.66 Q29.46 33.66 29.46 31.98 L29.46 31.98 Q29.46 30.3 27.78 30.3 L22.53 30.3 Q21.73 30.3 22.18 29.64 L32.19 15 Q32.65 14.34 31.85 14.34 L20.22 14.34 Q18.54 14.34 18.54 16.02 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.54 16.02 Q18.54 17.7 20.22 17.7 L25.47 17.7 Q26.27 17.7 25.82 18.36 L15.81 33 Q15.35 33.66 16.15 33.66 L27.78 33.66 Q29.46 33.66 29.46 31.98 L29.46 31.98 Q29.46 30.3 27.78 30.3 L22.53 30.3 Q21.73 30.3 22.18 29.64 L32.19 15 Q32.65 14.34 31.85 14.34 L20.22 14.34 Q18.54 14.34 18.54 16.02 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M18.54 16.02 L29.46 16.02 L18.54 31.98 L29.46 31.98"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 2217, delay: 150 },
  ],
};
