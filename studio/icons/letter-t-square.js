// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-t-square", label: "Letter t square", group: "Letters", story: "Button presses, letter chimes", color: "#16B8C4",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#148d9e" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#16B8C4"/>
    <g data-part="mark">
    <path d="M18 16.4 Q18 18.08 19.68 18.08 L28.32 18.08 Q30 18.08 30 16.4 L30 16.4 Q30 14.72 28.32 14.72 L19.68 14.72 Q18 14.72 18 16.4 Z" fill="#cceff2"/>
    <path d="M24 16.4 Q22.32 16.4 22.32 18.08 L22.32 29.92 Q22.32 31.6 24 31.6 L24 31.6 Q25.68 31.6 25.68 29.92 L25.68 18.08 Q25.68 16.4 24 16.4 Z" fill="#cceff2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18 16.4 Q18 18.08 19.68 18.08 L28.32 18.08 Q30 18.08 30 16.4 L30 16.4 Q30 14.72 28.32 14.72 L19.68 14.72 Q18 14.72 18 16.4 Z"/>
    <path class="ko" d="M24 16.4 Q22.32 16.4 22.32 18.08 L22.32 29.92 Q22.32 31.6 24 31.6 L24 31.6 Q25.68 31.6 25.68 29.92 L25.68 18.08 Q25.68 16.4 24 16.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M18 16.4 L30 16.4 M24 16.4 L24 31.6"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2 },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 1438, delay: 150 },
  ],
};
