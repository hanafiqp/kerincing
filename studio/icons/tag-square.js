// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tag-square", label: "Tag square", group: "Things on a square", story: "Button presses, tag swings", color: "#2FC274",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M16 18.42 Q16 16 18.42 16 L23.07 16 Q24.19 16 24.97 16.78 L31.05 22.87 Q32.37 24.19 31.05 25.51 L25.51 31.05 Q24.19 32.37 22.87 31.05 L16.78 24.97 Q16 24.19 16 23.07 Z M18.23 20.09 A1.86 1.86 0 1 0 21.95 20.09 A1.86 1.86 0 1 0 18.23 20.09 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16 18.42 Q16 16 18.42 16 L23.07 16 Q24.19 16 24.97 16.78 L31.05 22.87 Q32.37 24.19 31.05 25.51 L25.51 31.05 Q24.19 32.37 22.87 31.05 L16.78 24.97 Q16 24.19 16 23.07 Z M18.23 20.09 A1.86 1.86 0 1 0 21.95 20.09 A1.86 1.86 0 1 0 18.23 20.09 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M16 18.42 Q16 16 18.42 16 L23.07 16 Q24.19 16 24.97 16.78 L31.05 22.87 Q32.37 24.19 31.05 25.51 L25.51 31.05 Q24.19 32.37 22.87 31.05 L16.78 24.97 Q16 24.19 16 23.07 Z"/>
    <path class="s" d="M18.23 20.09 A1.86 1.86 0 1 0 21.95 20.09 A1.86 1.86 0 1 0 18.23 20.09 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 14, cycles: 2, tone: "none", sfx: "tuck", delay: 150 },
  ],
};
