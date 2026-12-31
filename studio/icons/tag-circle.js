// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tag-circle", label: "Tag circle", group: "Things on a circle", story: "Button swells, tag swings", color: "#2FC274",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M16 18.42 Q16 16 18.42 16 L23.07 16 Q24.19 16 24.97 16.78 L31.05 22.87 Q32.37 24.19 31.05 25.51 L25.51 31.05 Q24.19 32.37 22.87 31.05 L16.78 24.97 Q16 24.19 16 23.07 Z M18.23 20.09 A1.86 1.86 0 1 0 21.95 20.09 A1.86 1.86 0 1 0 18.23 20.09 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16 18.42 Q16 16 18.42 16 L23.07 16 Q24.19 16 24.97 16.78 L31.05 22.87 Q32.37 24.19 31.05 25.51 L25.51 31.05 Q24.19 32.37 22.87 31.05 L16.78 24.97 Q16 24.19 16 23.07 Z M18.23 20.09 A1.86 1.86 0 1 0 21.95 20.09 A1.86 1.86 0 1 0 18.23 20.09 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M16 18.42 Q16 16 18.42 16 L23.07 16 Q24.19 16 24.97 16.78 L31.05 22.87 Q32.37 24.19 31.05 25.51 L25.51 31.05 Q24.19 32.37 22.87 31.05 L16.78 24.97 Q16 24.19 16 23.07 Z"/>
    <path class="s" d="M18.23 20.09 A1.86 1.86 0 1 0 21.95 20.09 A1.86 1.86 0 1 0 18.23 20.09 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 14, cycles: 2, tone: "none", sfx: "tuck", delay: 150 },
  ],
};
