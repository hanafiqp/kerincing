// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-k-square", label: "Letter k square", group: "Letters", story: "Button presses, letter chimes", color: "#16B8C4",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#148d9e" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#16B8C4"/>
    <g data-part="mark">
    <path d="M19.2 16.4 Q17.59 16.4 17.59 18.01 L17.59 29.99 Q17.59 31.6 19.2 31.6 L19.2 31.6 Q20.81 31.6 20.81 29.99 L20.81 18.01 Q20.81 16.4 19.2 16.4 Z" fill="#cceff2"/>
    <path d="M29.2 16.4 Q28.09 15.24 26.92 16.35 L19.65 23.32 Q18.49 24.44 19.6 25.6 L19.6 25.6 Q20.71 26.76 21.88 25.65 L29.15 18.68 Q30.31 17.56 29.2 16.4 Z" fill="#cceff2"/>
    <path d="M22.6 22.8 Q21.34 23.8 22.34 25.06 L27.34 31.34 Q28.34 32.6 29.6 31.6 L29.6 31.6 Q30.86 30.6 29.86 29.34 L24.86 23.06 Q23.86 21.8 22.6 22.8 Z" fill="#cceff2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.2 16.4 Q17.59 16.4 17.59 18.01 L17.59 29.99 Q17.59 31.6 19.2 31.6 L19.2 31.6 Q20.81 31.6 20.81 29.99 L20.81 18.01 Q20.81 16.4 19.2 16.4 Z"/>
    <path class="ko" d="M29.2 16.4 Q28.09 15.24 26.92 16.35 L19.65 23.32 Q18.49 24.44 19.6 25.6 L19.6 25.6 Q20.71 26.76 21.88 25.65 L29.15 18.68 Q30.31 17.56 29.2 16.4 Z"/>
    <path class="ko" d="M22.6 22.8 Q21.34 23.8 22.34 25.06 L27.34 31.34 Q28.34 32.6 29.6 31.6 L29.6 31.6 Q30.86 30.6 29.86 29.34 L24.86 23.06 Q23.86 21.8 22.6 22.8 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M19.2 16.4 L19.2 31.6 M29.2 16.4 L19.6 25.6 M22.6 22.8 L29.6 31.6"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2 },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 784, delay: 150 },
  ],
};
