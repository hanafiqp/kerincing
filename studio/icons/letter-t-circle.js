// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-t-circle", label: "Letter t circle", group: "Letters", story: "Button swells, letter chimes", color: "#16B8C4",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#148d9e" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#16B8C4"/>
    <g data-part="mark">
    <path d="M17.7 16.02 Q17.7 17.7 19.38 17.7 L28.62 17.7 Q30.3 17.7 30.3 16.02 L30.3 16.02 Q30.3 14.34 28.62 14.34 L19.38 14.34 Q17.7 14.34 17.7 16.02 Z" fill="#cceff2"/>
    <path d="M24 16.02 Q22.32 16.02 22.32 17.7 L22.32 30.3 Q22.32 31.98 24 31.98 L24 31.98 Q25.68 31.98 25.68 30.3 L25.68 17.7 Q25.68 16.02 24 16.02 Z" fill="#cceff2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.7 16.02 Q17.7 17.7 19.38 17.7 L28.62 17.7 Q30.3 17.7 30.3 16.02 L30.3 16.02 Q30.3 14.34 28.62 14.34 L19.38 14.34 Q17.7 14.34 17.7 16.02 Z"/>
    <path class="ko" d="M24 16.02 Q22.32 16.02 22.32 17.7 L22.32 30.3 Q22.32 31.98 24 31.98 L24 31.98 Q25.68 31.98 25.68 30.3 L25.68 17.7 Q25.68 16.02 24 16.02 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M17.7 16.02 L30.3 16.02 M24 16.02 L24 31.98"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 1438, delay: 150 },
  ],
};
