// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mail-circle", label: "Mail circle", group: "Basic circles", story: "Button swells, letter hops", color: "#3F9BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M17.07 16.86 H30.93 A2.52 2.52 0 0 1 33.45 19.38 V28.62 A2.52 2.52 0 0 1 30.93 31.14 H17.07 A2.52 2.52 0 0 1 14.55 28.62 V19.38 A2.52 2.52 0 0 1 17.07 16.86 Z M30.09 21.06 Q29.43 20.2 28.57 20.85 L24.32 24.08 Q24 24.32 23.68 24.08 L19.43 20.85 Q18.57 20.2 17.91 21.06 L17.91 21.06 Q17.25 21.92 18.12 22.58 L23.68 26.8 Q24 27.04 24.32 26.8 L29.88 22.58 Q30.75 21.92 30.09 21.06 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.07 16.86 H30.93 A2.52 2.52 0 0 1 33.45 19.38 V28.62 A2.52 2.52 0 0 1 30.93 31.14 H17.07 A2.52 2.52 0 0 1 14.55 28.62 V19.38 A2.52 2.52 0 0 1 17.07 16.86 Z M30.09 21.06 Q29.43 20.2 28.57 20.85 L24.32 24.08 Q24 24.32 23.68 24.08 L19.43 20.85 Q18.57 20.2 17.91 21.06 L17.91 21.06 Q17.25 21.92 18.12 22.58 L23.68 26.8 Q24 27.04 24.32 26.8 L29.88 22.58 Q30.75 21.92 30.09 21.06 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M17.07 16.86 H30.93 A2.52 2.52 0 0 1 33.45 19.38 V28.62 A2.52 2.52 0 0 1 30.93 31.14 H17.07 A2.52 2.52 0 0 1 14.55 28.62 V19.38 A2.52 2.52 0 0 1 17.07 16.86 Z"/>
    <path d="M17.91 21.06 L24 25.68 L30.09 21.06"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -4], hold: 70, sfx: "rustle", delay: 150 },
  ],
};
