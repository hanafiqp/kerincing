// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-l-square", label: "Letter l square", group: "Letters", story: "Button presses, letter chimes", color: "#FF6FA5",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c15787" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FF6FA5"/>
    <g data-part="mark">
    <path d="M20 16.4 Q18.32 16.4 18.32 18.08 L18.32 32.48 Q18.32 33.28 19.12 33.28 L27.32 33.28 Q29 33.28 29 31.6 L29 31.6 Q29 29.92 27.32 29.92 L22.48 29.92 Q21.68 29.92 21.68 29.12 L21.68 18.08 Q21.68 16.4 20 16.4 Z" fill="#ffdfeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M20 16.4 Q18.32 16.4 18.32 18.08 L18.32 32.48 Q18.32 33.28 19.12 33.28 L27.32 33.28 Q29 33.28 29 31.6 L29 31.6 Q29 29.92 27.32 29.92 L22.48 29.92 Q21.68 29.92 21.68 29.12 L21.68 18.08 Q21.68 16.4 20 16.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M20 16.4 L20 31.6 L29 31.6"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2 },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 831, delay: 150 },
  ],
};
