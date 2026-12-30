// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "zap-off", label: "Zap off", group: "Basic tools", story: "Bolt jolts, line strikes it out", color: "#FFB81C", accent: "#FF5263",
  body: "ui", size: 0.8,
  glass: { front: ["mark"], back: ["bolt"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bolt">
    <path class="sh" d="M28.51 5.76 Q29 2.6 26.88 5 L9.52 24.6 Q7.4 27 10.59 27.27 L20.6 28.12 Q21.6 28.2 21.43 29.19 L19.14 42.45 Q18.6 45.6 20.7 43.19 L38.5 22.81 Q40.6 20.4 37.41 20.18 L27.4 19.47 Q26.4 19.4 26.55 18.41 Z" fill="#c18d21" transform="translate(0 1.6)"/>
    <path d="M28.51 5.76 Q29 2.6 26.88 5 L9.52 24.6 Q7.4 27 10.59 27.27 L20.6 28.12 Q21.6 28.2 21.43 29.19 L19.14 42.45 Q18.6 45.6 20.7 43.19 L38.5 22.81 Q40.6 20.4 37.41 20.18 L27.4 19.47 Q26.4 19.4 26.55 18.41 Z" fill="#FFB81C"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bolt">
    <path class="gap" d="M28.51 5.76 Q29 2.6 26.88 5 L9.52 24.6 Q7.4 27 10.59 27.27 L20.6 28.12 Q21.6 28.2 21.43 29.19 L19.14 42.45 Q18.6 45.6 20.7 43.19 L38.5 22.81 Q40.6 20.4 37.41 20.18 L27.4 19.47 Q26.4 19.4 26.55 18.41 Z"/>
    <path d="M28.51 5.76 Q29 2.6 26.88 5 L9.52 24.6 Q7.4 27 10.59 27.27 L20.6 28.12 Q21.6 28.2 21.43 29.19 L19.14 42.45 Q18.6 45.6 20.7 43.19 L38.5 22.81 Q40.6 20.4 37.41 20.18 L27.4 19.47 Q26.4 19.4 26.55 18.41 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  line: `
    <g data-part="bolt">
    <path class="s" d="M28.51 5.76 Q29 2.6 26.88 5 L9.52 24.6 Q7.4 27 10.59 27.27 L20.6 28.12 Q21.6 28.2 21.43 29.19 L19.14 42.45 Q18.6 45.6 20.7 43.19 L38.5 22.81 Q40.6 20.4 37.41 20.18 L27.4 19.47 Q26.4 19.4 26.55 18.41 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  pen: { 0: [95, 7.4], 1: "M6.45 5.42 L41.55 42.58" },
  parts: { bolt: null, mark: null },
  motion: [
    { verb: "slide", part: "bolt", by: [0, 3], hold: 30, sfx: "touch" },
    { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150 },
  ],
};
