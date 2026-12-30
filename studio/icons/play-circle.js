// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "play-circle", label: "Play circle", group: "Basic circles", story: "Button swells, play pops", color: "#2FC274",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M18.33 17.07 Q18.33 14.76 20.32 15.94 L31.88 22.82 Q33.87 24 31.88 25.18 L20.32 32.06 Q18.33 33.24 18.33 30.93 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.33 17.07 Q18.33 14.76 20.32 15.94 L31.88 22.82 Q33.87 24 31.88 25.18 L20.32 32.06 Q18.33 33.24 18.33 30.93 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M18.33 17.07 Q18.33 14.76 20.32 15.94 L31.88 22.82 Q33.87 24 31.88 25.18 L20.32 32.06 Q18.33 33.24 18.33 30.93 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "pop", scale: 1.2, sfx: "play", delay: 150 },
  ],
};
