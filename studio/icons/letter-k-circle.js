// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-k-circle", label: "Letter k circle", group: "Letters", story: "Button swells, letter chimes", color: "#16B8C4",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#148d9e" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#16B8C4"/>
    <g data-part="mark">
    <path d="M18.96 16.02 Q17.35 16.02 17.35 17.63 L17.35 30.37 Q17.35 31.98 18.96 31.98 L18.96 31.98 Q20.57 31.98 20.57 30.37 L20.57 17.63 Q20.57 16.02 18.96 16.02 Z" fill="#cceff2"/>
    <path d="M29.46 16.02 Q28.35 14.86 27.18 15.97 L19.43 23.4 Q18.27 24.52 19.38 25.68 L19.38 25.68 Q20.49 26.84 21.66 25.73 L29.41 18.3 Q30.57 17.18 29.46 16.02 Z" fill="#cceff2"/>
    <path d="M22.53 22.74 Q21.27 23.74 22.27 25 L27.62 31.72 Q28.62 32.98 29.88 31.98 L29.88 31.98 Q31.14 30.98 30.14 29.72 L24.79 23 Q23.79 21.74 22.53 22.74 Z" fill="#cceff2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.96 16.02 Q17.35 16.02 17.35 17.63 L17.35 30.37 Q17.35 31.98 18.96 31.98 L18.96 31.98 Q20.57 31.98 20.57 30.37 L20.57 17.63 Q20.57 16.02 18.96 16.02 Z"/>
    <path class="ko" d="M29.46 16.02 Q28.35 14.86 27.18 15.97 L19.43 23.4 Q18.27 24.52 19.38 25.68 L19.38 25.68 Q20.49 26.84 21.66 25.73 L29.41 18.3 Q30.57 17.18 29.46 16.02 Z"/>
    <path class="ko" d="M22.53 22.74 Q21.27 23.74 22.27 25 L27.62 31.72 Q28.62 32.98 29.88 31.98 L29.88 31.98 Q31.14 30.98 30.14 29.72 L24.79 23 Q23.79 21.74 22.53 22.74 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M18.96 16.02 L18.96 31.98 M29.46 16.02 L19.38 25.68 M22.53 22.74 L29.88 31.98"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 784, delay: 150 },
  ],
};
