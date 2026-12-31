// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "number-11-square", label: "Number 11 square", group: "Numbers & rings", story: "Button swells, number chimes", color: "#2FC274",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M18.43 20.21 Q18.91 20.86 19.56 20.38 L19.57 20.37 Q20.21 19.89 20.21 20.69 L20.21 29.31 Q20.21 30.54 21.44 30.54 L21.44 30.54 Q22.67 30.54 22.67 29.31 L22.67 15.83 Q22.67 15.03 22.02 15.51 L18.44 18.16 Q17.46 18.89 18.18 19.87 Z" fill="#d1f2e0"/>
    <path d="M25.43 20.21 Q25.91 20.86 26.56 20.38 L26.57 20.37 Q27.22 19.89 27.22 20.69 L27.21 29.31 Q27.21 30.54 28.44 30.54 L28.44 30.54 Q29.67 30.54 29.67 29.31 L29.66 15.83 Q29.66 15.03 29.02 15.51 L25.44 18.16 Q24.46 18.89 25.18 19.87 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.43 20.21 Q18.91 20.86 19.56 20.38 L19.57 20.37 Q20.21 19.89 20.21 20.69 L20.21 29.31 Q20.21 30.54 21.44 30.54 L21.44 30.54 Q22.67 30.54 22.67 29.31 L22.67 15.83 Q22.67 15.03 22.02 15.51 L18.44 18.16 Q17.46 18.89 18.18 19.87 Z"/>
    <path class="ko" d="M25.43 20.21 Q25.91 20.86 26.56 20.38 L26.57 20.37 Q27.22 19.89 27.22 20.69 L27.21 29.31 Q27.21 30.54 28.44 30.54 L28.44 30.54 Q29.67 30.54 29.67 29.31 L29.66 15.83 Q29.66 15.03 29.02 15.51 L25.44 18.16 Q24.46 18.89 25.18 19.87 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M18.18 19.87 L21.44 17.46 L21.44 30.54 M25.18 19.87 L28.44 17.46 L28.44 30.54"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2 },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 10, cycles: 1, tone: "bell", pitch: 1481, delay: 150 },
  ],
};
