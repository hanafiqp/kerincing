// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "phone-square", label: "Phone square", group: "Basic squares", story: "Button presses, phone rings", color: "#2FC274",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M18.5 15.66 H20.3 A1.72 1.72 0 0 1 21.94 16.9 L22.7 19.7 A1.72 1.72 0 0 1 22.2 21.42 L20.82 22.62 A11.18 11.18 0 0 0 25.38 27.18 L26.58 25.8 A1.72 1.72 0 0 1 28.3 25.3 L31.1 26.06 A1.72 1.72 0 0 1 32.34 27.7 V29.5 A2.84 2.84 0 0 1 29.34 32.34 C21.86 31.82 16.18 26.14 15.66 18.66 A2.84 2.84 0 0 1 18.5 15.66 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.5 15.66 H20.3 A1.72 1.72 0 0 1 21.94 16.9 L22.7 19.7 A1.72 1.72 0 0 1 22.2 21.42 L20.82 22.62 A11.18 11.18 0 0 0 25.38 27.18 L26.58 25.8 A1.72 1.72 0 0 1 28.3 25.3 L31.1 26.06 A1.72 1.72 0 0 1 32.34 27.7 V29.5 A2.84 2.84 0 0 1 29.34 32.34 C21.86 31.82 16.18 26.14 15.66 18.66 A2.84 2.84 0 0 1 18.5 15.66 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M18.5 15.66 H20.3 A1.72 1.72 0 0 1 21.94 16.9 L22.7 19.7 A1.72 1.72 0 0 1 22.2 21.42 L20.82 22.62 A11.18 11.18 0 0 0 25.38 27.18 L26.58 25.8 A1.72 1.72 0 0 1 28.3 25.3 L31.1 26.06 A1.72 1.72 0 0 1 32.34 27.7 V29.5 A2.84 2.84 0 0 1 29.34 32.34 C21.86 31.82 16.18 26.14 15.66 18.66 A2.84 2.84 0 0 1 18.5 15.66 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 14, cycles: 3, tone: "none", style: "rattle", sfx: "phone-ring", delay: 150 },
  ],
};
