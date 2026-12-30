// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-i-square", label: "Letter i square", group: "Letters", story: "Button presses, letter chimes", color: "#3F9BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M24 16.4 Q22.32 16.4 22.32 18.08 L22.32 29.92 Q22.32 31.6 24 31.6 L24 31.6 Q25.68 31.6 25.68 29.92 L25.68 18.08 Q25.68 16.4 24 16.4 Z" fill="#d5e9ff"/>
    <path d="M20.2 16.4 Q20.2 18.08 21.88 18.08 L26.12 18.08 Q27.8 18.08 27.8 16.4 L27.8 16.4 Q27.8 14.72 26.12 14.72 L21.88 14.72 Q20.2 14.72 20.2 16.4 Z" fill="#d5e9ff"/>
    <path d="M20.2 31.6 Q20.2 33.28 21.88 33.28 L26.12 33.28 Q27.8 33.28 27.8 31.6 L27.8 31.6 Q27.8 29.92 26.12 29.92 L21.88 29.92 Q20.2 29.92 20.2 31.6 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 16.4 Q22.32 16.4 22.32 18.08 L22.32 29.92 Q22.32 31.6 24 31.6 L24 31.6 Q25.68 31.6 25.68 29.92 L25.68 18.08 Q25.68 16.4 24 16.4 Z"/>
    <path class="ko" d="M20.2 16.4 Q20.2 18.08 21.88 18.08 L26.12 18.08 Q27.8 18.08 27.8 16.4 L27.8 16.4 Q27.8 14.72 26.12 14.72 L21.88 14.72 Q20.2 14.72 20.2 16.4 Z"/>
    <path class="ko" d="M20.2 31.6 Q20.2 33.28 21.88 33.28 L26.12 33.28 Q27.8 33.28 27.8 31.6 L27.8 31.6 Q27.8 29.92 26.12 29.92 L21.88 29.92 Q20.2 29.92 20.2 31.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M24 16.4 L24 31.6 M20.2 16.4 L27.8 16.4 M20.2 31.6 L27.8 31.6"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2 },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 679, delay: 150 },
  ],
};
