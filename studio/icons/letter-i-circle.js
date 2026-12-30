// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-i-circle", label: "Letter i circle", group: "Letters", story: "Button swells, letter chimes", color: "#3F9BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M24 16.02 Q22.32 16.02 22.32 17.7 L22.32 30.3 Q22.32 31.98 24 31.98 L24 31.98 Q25.68 31.98 25.68 30.3 L25.68 17.7 Q25.68 16.02 24 16.02 Z" fill="#d5e9ff"/>
    <path d="M20.01 16.02 Q20.01 17.7 21.69 17.7 L26.31 17.7 Q27.99 17.7 27.99 16.02 L27.99 16.02 Q27.99 14.34 26.31 14.34 L21.69 14.34 Q20.01 14.34 20.01 16.02 Z" fill="#d5e9ff"/>
    <path d="M20.01 31.98 Q20.01 33.66 21.69 33.66 L26.31 33.66 Q27.99 33.66 27.99 31.98 L27.99 31.98 Q27.99 30.3 26.31 30.3 L21.69 30.3 Q20.01 30.3 20.01 31.98 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 16.02 Q22.32 16.02 22.32 17.7 L22.32 30.3 Q22.32 31.98 24 31.98 L24 31.98 Q25.68 31.98 25.68 30.3 L25.68 17.7 Q25.68 16.02 24 16.02 Z"/>
    <path class="ko" d="M20.01 16.02 Q20.01 17.7 21.69 17.7 L26.31 17.7 Q27.99 17.7 27.99 16.02 L27.99 16.02 Q27.99 14.34 26.31 14.34 L21.69 14.34 Q20.01 14.34 20.01 16.02 Z"/>
    <path class="ko" d="M20.01 31.98 Q20.01 33.66 21.69 33.66 L26.31 33.66 Q27.99 33.66 27.99 31.98 L27.99 31.98 Q27.99 30.3 26.31 30.3 L21.69 30.3 Q20.01 30.3 20.01 31.98 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M24 16.02 L24 31.98 M20.01 16.02 L27.99 16.02 M20.01 31.98 L27.99 31.98"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 679, delay: 150 },
  ],
};
