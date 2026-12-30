// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hash-circle", label: "Hash circle", group: "Basic circles", story: "Button swells, hash wiggles", color: "#FF8F4A",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M21.69 15.6 Q20.41 15.44 20.24 16.72 L18.47 30.95 Q18.31 32.24 19.59 32.4 L19.59 32.4 Q20.87 32.56 21.04 31.28 L22.81 17.05 Q22.97 15.76 21.69 15.6 Z" fill="#ffe6d7"/>
    <path d="M28.41 15.6 Q27.13 15.44 26.96 16.72 L25.19 30.95 Q25.03 32.24 26.31 32.4 L26.31 32.4 Q27.59 32.56 27.76 31.28 L29.53 17.05 Q29.69 15.76 28.41 15.6 Z" fill="#ffe6d7"/>
    <path d="M15.6 20.64 Q15.6 21.94 16.89 21.94 L31.1 21.94 Q32.4 21.94 32.4 20.64 L32.4 20.64 Q32.4 19.34 31.1 19.34 L16.89 19.34 Q15.6 19.34 15.6 20.64 Z" fill="#ffe6d7"/>
    <path d="M15.18 27.36 Q15.18 28.66 16.48 28.66 L30.69 28.66 Q31.98 28.66 31.98 27.36 L31.98 27.36 Q31.98 26.06 30.69 26.06 L16.48 26.06 Q15.18 26.06 15.18 27.36 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M21.69 15.6 Q20.41 15.44 20.24 16.72 L18.47 30.95 Q18.31 32.24 19.59 32.4 L19.59 32.4 Q20.87 32.56 21.04 31.28 L22.81 17.05 Q22.97 15.76 21.69 15.6 Z"/>
    <path class="ko" d="M28.41 15.6 Q27.13 15.44 26.96 16.72 L25.19 30.95 Q25.03 32.24 26.31 32.4 L26.31 32.4 Q27.59 32.56 27.76 31.28 L29.53 17.05 Q29.69 15.76 28.41 15.6 Z"/>
    <path class="ko" d="M15.6 20.64 Q15.6 21.94 16.89 21.94 L31.1 21.94 Q32.4 21.94 32.4 20.64 L32.4 20.64 Q32.4 19.34 31.1 19.34 L16.89 19.34 Q15.6 19.34 15.6 20.64 Z"/>
    <path class="ko" d="M15.18 27.36 Q15.18 28.66 16.48 28.66 L30.69 28.66 Q31.98 28.66 31.98 27.36 L31.98 27.36 Q31.98 26.06 30.69 26.06 L16.48 26.06 Q15.18 26.06 15.18 27.36 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M21.69 15.6 L19.59 32.4 M28.41 15.6 L26.31 32.4 M15.6 20.64 L32.4 20.64 M15.18 27.36 L31.98 27.36"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 9, cycles: 3, tone: "none", style: "rattle", sfx: "hash", delay: 150 },
  ],
};
