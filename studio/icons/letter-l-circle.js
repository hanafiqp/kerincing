// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-l-circle", label: "Letter l circle", group: "Letters", story: "Button swells, letter chimes", color: "#FF6FA5",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c15787" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF6FA5"/>
    <g data-part="mark">
    <path d="M19.8 16.02 Q18.12 16.02 18.12 17.7 L18.12 32.86 Q18.12 33.66 18.92 33.66 L27.57 33.66 Q29.25 33.66 29.25 31.98 L29.25 31.98 Q29.25 30.3 27.57 30.3 L22.28 30.3 Q21.48 30.3 21.48 29.5 L21.48 17.7 Q21.48 16.02 19.8 16.02 Z" fill="#ffdfeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.8 16.02 Q18.12 16.02 18.12 17.7 L18.12 32.86 Q18.12 33.66 18.92 33.66 L27.57 33.66 Q29.25 33.66 29.25 31.98 L29.25 31.98 Q29.25 30.3 27.57 30.3 L22.28 30.3 Q21.48 30.3 21.48 29.5 L21.48 17.7 Q21.48 16.02 19.8 16.02 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M19.8 16.02 L19.8 31.98 L29.25 31.98"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 831, delay: 150 },
  ],
};
